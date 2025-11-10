import * as Yup from 'yup';

export const createTicketSchema = Yup.object().shape({
  title: Yup.string().min(5).max(255).required('Title is required'),
  description: Yup.string().min(10).max(1000).required('Description is required'),
  type: Yup.string()
    .oneOf(['bug', 'task', 'feature', 'story', 'epic'])
    .required('Type is required'),
  priority: Yup.string()
    .oneOf(['low', 'medium', 'high', 'urgent', 'blocker'])
    .required('Priority is required'),
  status: Yup.string()
    .oneOf(['open', 'in_progress', 'in_review', 'done', 'closed', 'reopened'])
    .required('Status is required'),
  assignee_id: Yup.number().nullable(),
  project_id: Yup.number().nullable(),
  sprint_id: Yup.number().nullable(),
  due_date: Yup.date().nullable(),
});
