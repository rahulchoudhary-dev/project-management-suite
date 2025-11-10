import * as yup from 'yup';

export const createMilestoneValidationSchema = yup.object().shape({
  title: yup.string().required('Title is required'),
  description: yup.string().required('Description is required'),
  priority: yup.string().required('Priority is required'),
  status: yup.string().required('Status is required'),
  startDate: yup.date().required('Start date is required'),
  dueDate: yup
    .date()
    .required('Due date is required')
    .min(yup.ref('startDate'), 'Due date must be after start date'),
});
