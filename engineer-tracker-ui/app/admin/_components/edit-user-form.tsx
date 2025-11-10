'use client';

import { useFormik } from 'formik';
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
import { useUpdateUserMutation } from '@/lib/queries/users';
import { useRolesQuery } from '@/lib/queries/roles';
import { Loader2, UserPlus, Mail, Activity } from 'lucide-react';
import { editUserValidationSchema } from '@/validation/edit-user';
import { useErrorToast, useSuccessToast } from '@/hooks/use-toast';
import { ERROR_ICON, STATUS_OPTIONS } from '@/constants/user-form';

type EditUserFormProps = {
  onClose?: any;
  user: any;
};

export default function EditUserForm({ user, onClose }: EditUserFormProps) {
  const successToast = useSuccessToast();
  const errorToast = useErrorToast();
  const updateUser = useUpdateUserMutation();
  const { data: roleList, isLoading: isRolesLoading } = useRolesQuery();
  const formik = useFormik({
    initialValues: {
      name: user?.name || '',
      email: user?.email || '',
      roleId: user?.roleId || undefined,
      status: user?.status || 'active',
    },
    validationSchema: editUserValidationSchema,
    enableReinitialize: true,
    validateOnBlur: true,
    validateOnChange: true,
    onSubmit: async (values) => {
      try {
        await updateUser.mutateAsync({ id: user.id, ...values });
        console.log('✅ Toast success should show now');
        successToast('User updated');
        onClose();
      } catch (err: any) {
        errorToast('Failed to update user');
      }
    },
  });

  const { values, errors, touched, handleChange, handleSubmit, setFieldValue, isSubmitting } =
    formik as any;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <form onSubmit={handleSubmit}>
        <Card className="shadow-2xl rounded-2xl border-2 border-primary bg-white/95 dark:bg-gray-800">
          <CardContent className="space-y-6 p-8">
            <div className="flex flex-col items-center mb-4">
              {/* <BadgeUser className="w-12 h-12 text-primary mb-2" /> */}
              <h2 className="text-2xl font-bold text-primary">Edit User</h2>
              <p className="text-muted-foreground text-sm">
                Fill in the details below to add a Edit user to the system.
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
                  <p className="text-xs text-red-500 mt-1 ml-1 flex items-center">
                    <Activity className="w-4 h-4 mr-1" />
                    {errors.name}
                  </p>
                ) : null}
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
                  <p className="text-xs text-red-500 mt-1 ml-1 flex items-center">
                    <Activity className="w-4 h-4 mr-1" />
                    {errors.email}
                  </p>
                ) : null}
              </div>
              {/* Status */}
              <div className="relative flex flex-col">
                <Select value={values.status} onValueChange={(v) => setFieldValue('status', v)}>
                  <SelectTrigger className="border-border pl-10 w-full p-6">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUS_OPTIONS.map((status: any) => (
                      <SelectItem key={status.value} value={status.value}>
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {touched.status && errors.status && (
                  <p className="text-xs text-red-500 mt-1 ml-1 flex items-center">
                    <ERROR_ICON className="w-4 h-4 mr-1" />
                    {String(errors.status)}
                  </p>
                )}
              </div>
              <div className="relative  flex flex-col">
                <Select
                  value={values.roleId ? String(values.roleId) : ''}
                  onValueChange={(v) => setFieldValue('roleId', v ? Number(v) : undefined)}
                  disabled={isRolesLoading}
                >
                  <SelectTrigger className="border-border pl-10 w-full p-6">
                    <SelectValue
                      placeholder={isRolesLoading ? 'Loading roles...' : 'Select role'}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {roleList?.map((r: any) => (
                      <SelectItem key={r.id} value={String(r.id)}>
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
                disabled={isSubmitting || updateUser.isPending}
              >
                {updateUser.isPending ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <UserPlus className="w-5 h-5" />
                )}
                Update User
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
