import * as Yup from 'yup';

export const editUserValidationSchema = Yup.object({
  name: Yup.string().required('Name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  roleId: Yup.number().required('Role is required'),
  status: Yup.mixed<'active' | 'inactive'>()
    .oneOf(['active', 'inactive'])
    .required('Status is required'),
});
