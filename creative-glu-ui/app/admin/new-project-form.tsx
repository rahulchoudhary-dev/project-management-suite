'use client';

import { useFormik } from 'formik';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { useCreateProjectMutation, useUpdateProjectMutation } from '@/lib/queries/projects';
import { useProjectStatusesQuery } from '@/lib/queries/projectStatus';
import { getCurrentUser } from '@/lib/auth';
import { Calendar, FileText, Tag, ClipboardList, CheckCircle2 } from 'lucide-react';
import { projectValidationSchema } from '@/validation/project';
import { useErrorToast, useSuccessToast } from '@/hooks/use-toast';
import { useAddProjectMemberMutation } from '@/lib/queries/projectMember';
import { formatDate } from '@/utils/formateDate';

type NewProjectFormProps = {
  onSuccess?: () => void;
  onCancel?: () => void;
  isEditMode?: boolean;
  selectedProject?: any;
  refetchProjectData?: any;
};

export default function NewProjectForm({
  onSuccess,
  onCancel,
  isEditMode = false,
  selectedProject,
  refetchProjectData,
}: NewProjectFormProps) {
  const user = getCurrentUser();
  const successToast = useSuccessToast();
  const errorToast = useErrorToast();
  const createProject = useCreateProjectMutation();
  const updateProject = useUpdateProjectMutation();
  const addMemberMutation = useAddProjectMemberMutation();

  const { data: projectStatusList } = useProjectStatusesQuery();

  const formik = useFormik({
    initialValues: {
      name: selectedProject?.name || '',
      description: selectedProject?.description || '',
      statusId: selectedProject?.statusId || 1,
      startDate: formatDate(selectedProject?.startDate),
      endDate: formatDate(selectedProject?.endDate),
    },
    enableReinitialize: true,
    validationSchema: projectValidationSchema(),
    validateOnBlur: true,
    validateOnChange: true,
    onSubmit: async (values) => {
      try {
        const payload = {
          ...values,
          statusId: Number(values.statusId) || undefined,
          startDate: values.startDate || undefined,
          endDate: values.endDate || undefined,
        };

        if (isEditMode && selectedProject?.id) {
          await updateProject.mutateAsync({
            id: selectedProject.id,
            ...payload,
          });
          successToast('Project updated');
        } else {
          const data = await createProject.mutateAsync(payload);

          if (data?.id) {
            await addMemberMutation.mutateAsync({
              projectId: data.id,
              userId: Number(user?.id),
              addedBy: Number(user?.id),
            });
          }

          await refetchProjectData?.();
          successToast('Project created');
        }

        onSuccess?.();
      } catch (err: any) {
        errorToast(`Failed to ${isEditMode ? 'update' : 'create'} project`);
      }
    },
  });

  const { values, errors, touched, handleChange, handleSubmit, setFieldValue, isSubmitting } =
    formik as any;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <form onSubmit={handleSubmit}>
        <Card className="shadow-2xl rounded-2xl border-2 border-primary bg-white/95 dark:bg-gray-800">
          <CardContent>
            <h2 className="text-2xl font-bold text-center mb-8 text-primary">
              {isEditMode ? 'Update Project' : 'Create New Project'}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 min-w-[600px]">
              {/* Project Name */}
              <div className="space-y-2">
                <label className="text-base font-semibold flex items-center gap-2 text-foreground/90">
                  <Tag className="w-4 h-4 text-primary" /> Project Name
                </label>
                <Input
                  name="name"
                  placeholder="Enter project name"
                  value={values.name}
                  onChange={handleChange}
                  className="h-12 text-base dark:bg-gray-100 dark:text-black"
                />
                {touched.name && errors.name && (
                  <p className="text-sm text-destructive mt-1">{errors.name}</p>
                )}
              </div>

              {/* Project Status */}
              <div className="space-y-2">
                <label className="text-base font-semibold flex items-center gap-2 text-foreground/90">
                  <ClipboardList className="w-4 h-4 text-primary" /> Project Status
                </label>
                <Select
                  value={values.statusId?.toString() || '1'}
                  onValueChange={(v) => setFieldValue('statusId', Number(v))}
                  disabled={!projectStatusList}
                >
                  <SelectTrigger className="w-full p-6 cursor-pointer dark:bg-gray-100 dark:text-black">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {projectStatusList?.map((status: any) => (
                      <SelectItem
                        className="cursor-pointer"
                        key={status.id}
                        value={String(status.id)}
                      >
                        {status.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {touched.statusId && errors.statusId && (
                  <p className="text-sm text-destructive mt-1">{errors.statusId}</p>
                )}
              </div>

              {/* Start Date */}
              <div className="space-y-2">
                <label className="text-base font-semibold flex items-center gap-2 text-foreground/90">
                  <Calendar className="w-4 h-4 text-primary dark:text-blue-400" /> Start Date
                </label>
                <div className="relative dark:text-white">
                  <Input
                    type="date"
                    name="startDate"
                    value={values.startDate}
                    onChange={handleChange}
                    className="h-12 text-base  pr-3 dark:bg-gray-100 dark:text-black cursor-pointer"
                  />
                </div>
              </div>

              {/* End Date */}
              <div className="space-y-2">
                <label className="text-base font-semibold flex items-center gap-2 text-foreground/90">
                  <Calendar className="w-4 h-4 text-primary" /> End Date
                </label>
                <Input
                  type="date"
                  name="endDate"
                  value={values.endDate}
                  onChange={handleChange}
                  className="h-12 text-base items-center dark:bg-gray-100 dark:text-black"
                />
                {touched.endDate && errors.endDate && (
                  <p className="text-sm text-destructive mt-1">{errors.endDate}</p>
                )}
              </div>

              {/* Description */}
              <div className="md:col-span-2 space-y-2">
                <label className="text-base font-semibold flex items-center gap-2 text-foreground/90">
                  <FileText className="w-4 h-4 text-primary" /> Project Description
                </label>
                <Textarea
                  name="description"
                  placeholder="Enter project description"
                  value={values.description}
                  onChange={handleChange}
                  className=" h-40 text-base dark:bg-gray-100 dark:text-black"
                />
                {touched.description && errors.description && (
                  <p className="text-sm text-destructive mt-1">{errors.description}</p>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-4 mt-8 pt-4 border-t border-primary/10">
              <Button type="button" variant="outline" className="cursor-pointer" onClick={onCancel}>
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting || createProject.isPending || updateProject.isPending}
                className="flex items-center gap-2 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                {isSubmitting || createProject.isPending || updateProject.isPending
                  ? isEditMode
                    ? 'Updating...'
                    : 'Creating...'
                  : isEditMode
                    ? 'Update Project'
                    : 'Create Project'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
