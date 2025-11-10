'use client';

import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { UserPlus, Edit, AlertCircle } from 'lucide-react';
import type { User } from '@/lib/auth';
import { addUser, updateUser } from '@/lib/admin';

const userSchema = Yup.object().shape({
  name: Yup.string().min(2, 'Name must be at least 2 characters').required('Name is required'),
  email: Yup.string().email('Invalid email address').required('Email is required'),
  role: Yup.string().oneOf(['engineer', 'pm', 'client', 'admin']).required('Role is required'),
});

interface UserManagementDialogProps {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function UserManagementDialog({
  user,
  isOpen,
  onClose,
  onSuccess,
}: UserManagementDialogProps) {
  const [error, setError] = useState('');
  const isEditing = !!user;

  const initialValues = {
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || 'engineer',
  };

  const handleSubmit = async (values: typeof initialValues) => {
    setError('');

    try {
      if (isEditing && user) {
        updateUser(user.id, values);
      } else {
        addUser(values as Omit<User, 'id'>);
      }

      onSuccess();
      onClose();
    } catch (err) {
      setError('Failed to save user. Please try again.');
    }
  };

  const handleClose = () => {
    onClose();
    setError('');
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {isEditing ? (
              <Edit className="w-5 h-5 text-primary" />
            ) : (
              <UserPlus className="w-5 h-5 text-primary" />
            )}
            {isEditing ? 'Edit User' : 'Add New User'}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? 'Update user information and role permissions.'
              : 'Create a new user account with appropriate role access.'}
          </DialogDescription>
        </DialogHeader>

        <Formik
          initialValues={initialValues}
          validationSchema={userSchema}
          onSubmit={handleSubmit}
          enableReinitialize
        >
          {({ values, setFieldValue, isSubmitting }) => (
            <Form className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Field
                  as={Input}
                  id="name"
                  name="name"
                  placeholder="Enter full name"
                  className="bg-input border-border"
                />
                <ErrorMessage name="name" component="p" className="text-sm text-destructive" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Field
                  as={Input}
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter email address"
                  className="bg-input border-border"
                />
                <ErrorMessage name="email" component="p" className="text-sm text-destructive" />
              </div>

              <div className="space-y-2">
                <Label>Role</Label>
                <Select value={values.role} onValueChange={(value) => setFieldValue('role', value)}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="engineer">Engineer</SelectItem>
                    <SelectItem value="pm">Project Manager</SelectItem>
                    <SelectItem value="client">Client</SelectItem>
                    <SelectItem value="admin">Administrator</SelectItem>
                  </SelectContent>
                </Select>
                <ErrorMessage name="role" component="p" className="text-sm text-destructive" />
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={handleClose} disabled={isSubmitting}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Saving...' : isEditing ? 'Update User' : 'Create User'}
                </Button>
              </DialogFooter>
            </Form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
}
