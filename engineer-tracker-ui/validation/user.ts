import * as Yup from 'yup';

export const userValidationSchema = Yup.object({
  name: Yup.string().required('Name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().min(6, 'Min 6 characters').required('Password is required'),
  roleId: Yup.number().required('Role is required'),
  status: Yup.mixed<'active' | 'inactive'>().oneOf(['active', 'inactive']).optional(),
});
