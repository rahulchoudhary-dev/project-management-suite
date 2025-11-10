'use client';

import React, { useEffect } from 'react';
import { useFormik } from 'formik';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { getCurrentUser } from '@/lib/auth';
import { createMilestoneValidationSchema } from '@/validation/milestoneValidationSchema';
import { useErrorToast, useSuccessToast } from '@/hooks/use-toast';
import { useCreateMilestone, useUpdateMilestone } from '@/lib/queries/milestones';

// Props Interface
interface MilestoneFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate?: (payload: any) => void;
  onUpdate?: (payload: any) => void;
  projectId?: number | string | null;
  isEditTrue?: boolean;
  editedData?: any;
}

export default function MilestonesModal({
  open,
  onOpenChange,
  onCreate,
  onUpdate,
  projectId = null,
  isEditTrue = false,
  editedData = null,
}: MilestoneFormProps) {
  const successToast = useSuccessToast();
  const errorToast = useErrorToast();
  const [saving, setSaving] = React.useState(false);
  const user = getCurrentUser();

  const createMutation = useCreateMilestone(projectId);
  const updateMutation = useUpdateMilestone(projectId);

  const formik = useFormik({
    initialValues: {
      title: '',
      description: '',
      ownerId: user?.id,
      priority: '',
      status: 'pending',
      startDate: '',
      dueDate: '',
      notes: '',
    },
    validationSchema: createMilestoneValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      setSaving(true);
      try {
        const payload = {
          ...values,
          ownerId: user?.id,
          projectId,
        };

        if (isEditTrue && editedData?.id) {
          const resp = await updateMutation.mutateAsync({ id: editedData.id, payload });
          successToast('Milestone updated successfully!');
          onUpdate?.(resp?.data || resp);
        } else {
          const resp = await createMutation.mutateAsync(payload);
          successToast('Milestone created successfully!');
          onCreate?.(resp?.data || resp);
        }

        resetForm();
        onOpenChange(false);
      } catch (err: any) {
        console.error(err);
        const message = err?.response?.data?.message || err?.message || 'Failed to save milestone.';
        errorToast(message);
      } finally {
        setSaving(false);
      }
    },
  });

  // Populate form when editing
  useEffect(() => {
    if (isEditTrue && editedData) {
      formik.setValues({
        title: editedData?.title || '',
        description: editedData?.description || '',
        ownerId: editedData?.ownerId || user?.id,
        priority: editedData?.priority || '',
        status: editedData?.status || 'pending',
        startDate: editedData?.startDate ? editedData.startDate.split('T')[0] : '',
        dueDate: editedData?.dueDate ? editedData.dueDate.split('T')[0] : '',
        notes: editedData?.notes || '',
      });
    } else {
      formik.resetForm();
    }
  }, [isEditTrue, editedData, open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl h-[60%] overflow-auto shadow-2xl bg-gradient-to-br from-primary/5 to-background/80 border-2 border-primary/20 dark:bg-gray-700">
        <DialogHeader>
          <DialogTitle>{isEditTrue ? 'Edit Milestone' : 'Create New Milestone'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={formik.handleSubmit} className="space-y-4 mt-4">
          {/* Title */}
          <div>
            <Label className="mb-2">Title</Label>
            <Input
              name="title"
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="e.g. Phase 1 - MVP"
              className="bg-input dark:bg-white dark:text-black border-border"
            />
            {formik.touched.title && formik.errors.title && (
              <p className="text-sm text-red-500">{formik.errors.title}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <Label className="mb-2">Description</Label>
            <Textarea
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Describe this milestone..."
              className="bg-input dark:bg-white dark:text-black border-border"
            />
            {formik.touched.description && formik.errors.description && (
              <p className="text-sm text-red-500">{formik.errors.description}</p>
            )}
          </div>

          {/* Priority & Status */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="mb-2">Priority</Label>
              <Select
                onValueChange={(v) => formik.setFieldValue('priority', v)}
                value={formik.values.priority}
              >
                <SelectTrigger className="bg-input dark:bg-white dark:text-black border-border w-full hover:dark:bg-white cursor-pointer">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Low">Low</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="High">High</SelectItem>
                  <SelectItem value="Critical">Critical</SelectItem>
                </SelectContent>
              </Select>
              {formik.touched.priority && formik.errors.priority && (
                <p className="text-sm text-red-500">{formik.errors.priority}</p>
              )}
            </div>

            <div>
              <Label className="mb-2">Status</Label>
              <Select
                onValueChange={(v) => formik.setFieldValue('status', v)}
                value={formik.values.status}
              >
                <SelectTrigger className="bg-input dark:bg-white dark:text-black border-border w-full hover:dark:bg-white cursor-pointer">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
              {formik.touched.status && formik.errors.status && (
                <p className="text-sm text-red-500">{formik.errors.status}</p>
              )}
            </div>
          </div>

          {/* Start & Due Date */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="mb-2">Start Date</Label>
              <Input
                type="date"
                name="startDate"
                value={formik.values.startDate}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="bg-input dark:bg-white dark:text-black border-border"
              />
              {formik.touched.startDate && formik.errors.startDate && (
                <p className="text-sm text-red-500">{formik.errors.startDate}</p>
              )}
            </div>

            <div>
              <Label className="mb-2">Due Date</Label>
              <Input
                type="date"
                name="dueDate"
                value={formik.values.dueDate}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="bg-input dark:bg-white dark:text-black border-border"
              />
              {formik.touched.dueDate && formik.errors.dueDate && (
                <p className="text-sm text-red-500">{formik.errors.dueDate}</p>
              )}
            </div>
          </div>

          {/* Notes */}
          <div>
            <Label className="mb-2">Notes</Label>
            <Textarea
              name="notes"
              value={formik.values.notes}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Optional notes"
              className="bg-input dark:bg-white dark:text-black border-border"
            />
          </div>

          {/* Footer */}
          <DialogFooter className="flex gap-2 mt-4">
            <Button
              type="button"
              onClick={() => onOpenChange(false)}
              disabled={saving}
              className="cursor-pointer bg-red-400 hover:bg-red-500 text-white"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={saving}
              className="cursor-pointer bg-primary text-white hover:bg-primary/80 "
            >
              {saving
                ? isEditTrue
                  ? 'Updating...'
                  : 'Saving...'
                : isEditTrue
                  ? 'Update Milestone'
                  : 'Create Milestone'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
