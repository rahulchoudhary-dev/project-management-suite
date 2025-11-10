'use client';

import { useState } from 'react';
import { useFormik } from 'formik';
import { userValidationSchema } from '@/validation/user';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { useCreateUserMutation } from '@/lib/queries/users';
import { useRolesQuery } from '@/lib/queries/roles';
import { Loader2, UserPlus, Mail, Lock, Activity } from 'lucide-react';
import { useErrorToast, useSuccessToast } from '@/hooks/use-toast';
type NewUserFormProps = {
  onClose?: any;
};

export default function NewUserForm({ onClose }: NewUserFormProps) {
  const createUser = useCreateUserMutation();
  const { data: roles, isLoading: rolesLoading } = useRolesQuery();
  const [initialValues, setInitialValues] = useState({
    name: '',
    email: '',
    password: '',
    roleId: undefined as number | undefined,
    status: 'active' as 'active' | 'inactive',
  });
  const successToast = useSuccessToast();
  const errorToast = useErrorToast();

  const validationSchema = userValidationSchema;

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: true,
    validateOnBlur: true,
    validateOnChange: true,
    validateOnMount: false,
    onSubmit: async (values) => {
      try {
        await createUser.mutateAsync(values);
        successToast('✅ User created successfully!');
        setTimeout(() => {
          onClose();
        }, 500);
      } catch (err) {
        errorToast('Failed to create user', err?.response?.data?.error);
      }
    },
  });

  const { values, errors, touched, handleChange, handleSubmit, setFieldValue, isSubmitting } =
    formik;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 ">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(e);
        }}
      >
        <Card className="shadow-2xl rounded-2xl border-2 border-primary bg-white/95 dark:bg-gray-800">
          <CardContent className="space-y-6 p-8">
            <div className="flex flex-col items-center mb-4">
              <h2 className="text-2xl font-bold text-primary">Create New User</h2>
              <p className="text-muted-foreground text-sm">
                Fill in the details below to add a new user to the system.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 min-w-[600px]">
              <div className="relative flex flex-col">
                <div>
                  <span className="pointer-events-none absolute left-3 top-6 -translate-y-1/2 text-primary flex items-center h-12">
                    <UserPlus className="w-5 h-5" />
                  </span>
                  <Input
                    name="name"
                    placeholder="Full name"
                    value={values.name}
                    onChange={handleChange}
                    className="pl-12 h-12 text-base"
                    autoFocus
                  />
                </div>
                {touched.name && errors.name ? (
                  <div className="flex items-center text-xs text-red-500 mt-1 ml-1 min-h-[20px]">
                    <Activity className="w-4 h-4 mr-1 flex-shrink-0" />
                    <span>{errors.name}</span>
                  </div>
                ) : (
                  <div className="min-h-[20px]" />
                )}
              </div>
              <div className="relative flex flex-col">
                <span className="pointer-events-none absolute left-3 top-6 -translate-y-1/2 text-primary flex items-center h-12">
                  <Mail className="w-5 h-5" />
                </span>
                <Input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={values.email}
                  onChange={handleChange}
                  className="pl-12 h-12 text-base"
                />
                {touched.email && errors.email ? (
                  <div className="flex items-center text-xs text-red-500 mt-1 ml-1 min-h-[20px]">
                    <Activity className="w-4 h-4 mr-1 flex-shrink-0" />
                    <span>{errors.email}</span>
                  </div>
                ) : (
                  <div className="min-h-[20px]" />
                )}
              </div>
              <div className="relative flex flex-col">
                <div>
                  <span className="pointer-events-none absolute left-3 top-6 -translate-y-1/2 text-primary flex items-center h-12">
                    <Lock className="w-5 h-5" />
                  </span>
                  <Input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={values.password}
                    onChange={handleChange}
                    className="pl-12 h-12 text-base"
                  />
                </div>
                {touched.password && errors.password ? (
                  <div className="flex items-center text-xs text-red-500 mt-1 ml-1 min-h-[20px]">
                    <Activity className="w-4 h-4 mr-1 flex-shrink-0" />
                    <span>{errors.password}</span>
                  </div>
                ) : (
                  <div className="min-h-[20px]" />
                )}
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-primary"></span>
                <Select value={values.status} onValueChange={(v) => setFieldValue('status', v)}>
                  <SelectTrigger className=" border-border pl-10 cursor-pointer  w-full p-6">
                    <SelectValue placeholder="Status" className="p-2" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem className="cursor-pointer" value="active">
                      Active
                    </SelectItem>
                    <SelectItem className="cursor-pointer" value="inactive">
                      Inactive
                    </SelectItem>
                  </SelectContent>
                </Select>
                {touched.status && errors.status ? (
                  <p className="text-xs text-red-500 mt-1 ml-1 flex items-center">
                    <Activity className="w-4 h-4 mr-1" />
                    {String(errors.status)}
                  </p>
                ) : null}
              </div>
              <div className="relative md:col-span-2">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-primary"></span>
                <Select
                  value={values.roleId ? String(values.roleId) : ''}
                  onValueChange={(v) => setFieldValue('roleId', v ? Number(v) : undefined)}
                  disabled={rolesLoading}
                >
                  <SelectTrigger className="cursor-pointer border-border pl-10 p-6 w-full">
                    <SelectValue placeholder={rolesLoading ? 'Loading roles...' : 'Select role'} />
                  </SelectTrigger>
                  <SelectContent>
                    {roles?.map((r: any) => (
                      <SelectItem className="cursor-pointer" key={r.id} value={String(r.id)}>
                        {r.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {touched.roleId && errors.roleId ? (
                  <p className="text-xs text-red-500 mt-1 ml-1 flex items-center">
                    <Activity className="w-4 h-4 mr-1" />
                    {String(errors.roleId)}
                  </p>
                ) : null}
              </div>
            </div>
            <div className="flex flex-col md:flex-row justify-end gap-3 mt-8 w-full">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="px-6 py-2 cursor-pointer rounded-lg border-2 border-gray-300 hover:bg-gray-100 w-full md:w-auto"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="px-6 py-2 cursor-pointer rounded-lg bg-primary text-white font-semibold flex items-center gap-2 shadow-md hover:bg-primary/90 w-full md:w-auto"
                disabled={isSubmitting || createUser.isPending}
              >
                {createUser.isPending ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <UserPlus className="w-5 h-5" />
                )}
                Create User
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
