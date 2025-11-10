import * as Yup from 'yup';
import { isBefore } from 'date-fns';

export const projectValidationSchema = () =>
  Yup.object({
    name: Yup.string().trim().required('Project name is required'),

    description: Yup.string().trim().required('Project description is required'),

    statusId: Yup.number()
      .typeError('Status is required')
      .integer('Status must be a valid option')
      .positive('Status must be a valid option')
      .required('Status is required'),

    startDate: Yup.date().typeError('Start date is required').required('Start date is required'),

    endDate: Yup.date()
      .required('End date is required')
      .nullable()
      .test('endDate-after-startDate', 'End date cannot be before start date', function (value) {
        const { startDate } = this.parent;
        if (!value || !startDate) return true;
        return !isBefore(new Date(value), new Date(startDate));
      }),
  });
