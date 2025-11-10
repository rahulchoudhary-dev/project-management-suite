'use client';

import { useEffect, useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  CalendarIcon,
  Send,
  Bug,
  Flag,
  User,
  Layers,
  Zap,
  ClipboardList,
  FileText,
  UploadCloud,
  X,
  File as FileIcon,
} from 'lucide-react';
import { createTicket } from '@/lib/queries/createTicket';
import { useUpdateTicket } from '@/lib/queries/updateTicket';
import { getCurrentUser } from '@/lib/auth';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { useProjectMembersQuery } from '@/lib/queries/projects';
import { useErrorToast, useSuccessToast } from '@/hooks/use-toast';
import { buildFormData } from '@/utils/formDataBuilder';
import { pmCreateTicketSchema } from '@/validation/pmCreateTicketSchema';
import { createTicketSchema } from '@/validation/createTicketSchema';
import { useGetMilestones } from '@/lib/queries/milestones';

export function TicketsFormModal({
  open,
  onOpenChange,
  onSubmitSuccess,
  projectId,
  ticket,
  isEditTrue,
}: any) {
  const user = getCurrentUser();
  const canAssign = ['project-manager', 'super-admin'].includes(user?.role?.slug ?? '');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [attachments, setAttachments] = useState<File[]>([]);
  const successToast = useSuccessToast();
  const errorToast = useErrorToast();

  const pID = ticket?.project_id ? ticket?.project_id : projectId;
  const { data: projectMembers } = useProjectMembersQuery(Number(pID));
  const { data: mileStoneList } = useGetMilestones(pID);
  useEffect(() => {
    if (isEditTrue && ticket?.due_date) {
      setSelectedDate(new Date(ticket.due_date));
    } else {
      setSelectedDate(null);
    }
  }, [isEditTrue, ticket]);

  const initialValues = {
    title: ticket?.title ?? '',
    description: ticket?.description ?? '',
    type: ticket?.type ?? 'task',
    priority: ticket?.priority ?? 'medium',
    status: ticket?.status ?? 'open',
    assignee_id: canAssign ? (ticket?.assignee_id ?? '') : (user?.id ?? undefined),
    project_id: ticket?.project_id ?? projectId ?? undefined,
    sprint_id: ticket?.sprint_id ?? undefined,
    due_date: ticket?.due_date ? new Date(ticket.due_date) : null,
    milestone_id: ticket?.milestone_id ?? null,
  };

  const updateMutation = useUpdateTicket();

  //  File handler
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const validTypes = ['image/png', 'image/jpeg', 'application/pdf'];
    const newFiles: File[] = [];

    for (const file of files) {
      if (!validTypes.includes(file.type)) {
        errorToast(`Unsupported file type: ${file.name}`);
        continue;
      }
      if (file.size > 2 * 1024 * 1024) {
        errorToast(`File too large (max 2MB): ${file.name}`);
        continue;
      }
      if (attachments.length + newFiles.length >= 5) {
        errorToast('Maximum 5 files allowed');
        break;
      }
      newFiles.push(file);
    }

    setAttachments((prev) => [...prev, ...newFiles]);
  };

  const removeAttachment = (index: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (values: any, { resetForm, setSubmitting }: any) => {
    if (!user) return;
    try {
      const baseData = {
        title: values.title,
        description: values.description,
        type: values.type,
        priority: values.priority,
        status: values.status,
        project_id: values.project_id,
        assignee_id: values.assignee_id || undefined,
        sprint_id: values.sprint_id || undefined,
        due_date: selectedDate,
        milestone_id: values.milestone_id ? Number(values.milestone_id) : null,
      };
      const formData = buildFormData(baseData);
      attachments.forEach((file) => {
        formData.append('attachments', file);
      });

      if (isEditTrue && ticket?.id) {
        await updateMutation.mutateAsync({ id: ticket.id, data: formData });
        successToast('Ticket Updated Successfully ✅');
      } else {
        await createTicket(formData);
        successToast('Ticket Created Successfully! 🎉');
      }

      resetForm();
      setAttachments([]);
      setSelectedDate(null);
      onOpenChange(false);
      onSubmitSuccess?.();
    } catch (error: any) {
      console.log('error', error);
      errorToast('Failed', 'Could not create ticket. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl h-[80%] overflow-auto shadow-2xl bg-gradient-to-br from-primary/5 to-background/80 border-2 border-primary/20 dark:bg-gray-800">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl font-bold text-primary">
            <ClipboardList className="w-6 h-6 text-primary" />
            {isEditTrue ? 'Edit Ticket' : 'Create New Ticket'}
          </DialogTitle>
          <DialogDescription className="text-base text-muted-foreground">
            {!isEditTrue && 'Fill out the details below to create a new ticket for your project.'}
          </DialogDescription>
        </DialogHeader>

        <Formik
          initialValues={initialValues}
          validationSchema={canAssign ? pmCreateTicketSchema : createTicketSchema}
          onSubmit={handleSubmit}
        >
          {({ values, setFieldValue, isSubmitting }) => (
            <Form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label htmlFor="title" className=" dark:text-white">
                    Title *{' '}
                  </Label>{' '}
                  <Field
                    as={Input}
                    id="title"
                    name="title"
                    placeholder="Ticket title"
                    className="bg-input dark:bg-white dark:text-black border-border"
                  />
                  <ErrorMessage name="title" component="p" className="text-sm text-destructive" />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="type" className=" dark:text-white">
                    Type *
                  </Label>
                  <Select
                    value={values.type}
                    onValueChange={(value) => setFieldValue('type', value)}
                  >
                    <SelectTrigger className="bg-input dark:bg-white dark:text-black border-border w-full cursor-pointer hover:dark:bg-white">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent className="cursor-pointer">
                      <SelectItem value="bug">
                        <Bug className="w-4 h-4 inline" /> Bug
                      </SelectItem>
                      <SelectItem value="task">
                        <ClipboardList className="w-4 h-4 inline" /> Task
                      </SelectItem>
                      <SelectItem value="feature">
                        <Zap className="w-4 h-4 inline" /> Feature
                      </SelectItem>
                      <SelectItem value="story">
                        <Layers className="w-4 h-4 inline" /> Story
                      </SelectItem>
                      <SelectItem value="epic">
                        <FileText className="w-4 h-4 inline" /> Epic
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <ErrorMessage name="type" component="p" className="text-sm text-destructive" />
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="description" className=" dark:text-white">
                  Description *
                </Label>
                <Field
                  as={Textarea}
                  id="description"
                  name="description"
                  placeholder="Describe the issue, task, or feature..."
                  rows={4}
                  className="bg-input dark:bg-white dark:text-black border-border resize-none"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <ErrorMessage name="description" component="span" className="text-destructive" />
                  <span>{values.description.length}/1000</span>
                </div>
              </div>

              {/* Priority, Status, Dates */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label htmlFor="priority" className="dark:text-white">
                    Priority *
                  </Label>
                  <Select
                    value={values.priority}
                    onValueChange={(value) => setFieldValue('priority', value)}
                  >
                    <SelectTrigger className="bg-input dark:bg-white dark:text-black border-border w-full cursor-pointer hover:dark:bg-white">
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">
                        <Flag className="w-4 h-4 inline text-green-500" /> Low
                      </SelectItem>
                      <SelectItem value="medium">
                        <Flag className="w-4 h-4 inline text-yellow-500" /> Medium
                      </SelectItem>
                      <SelectItem value="high">
                        <Flag className="w-4 h-4 inline text-red-500" /> High
                      </SelectItem>
                      <SelectItem value="urgent">
                        <Flag className="w-4 h-4 inline text-pink-500" /> Urgent
                      </SelectItem>
                      <SelectItem value="blocker">
                        <Flag className="w-4 h-4 inline text-black" /> Blocker
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <ErrorMessage
                    name="priority"
                    component="p"
                    className="text-sm text-destructive"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="status" className="dark:text-white">
                    Status *
                  </Label>
                  <Select
                    value={values.status}
                    onValueChange={(value) => setFieldValue('status', value)}
                  >
                    <SelectTrigger className="bg-input dark:bg-white dark:text-black border-border w-full cursor-pointer hover:dark:bg-white">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="open">Open</SelectItem>
                      <SelectItem value="in_progress">In Progress</SelectItem>
                      <SelectItem value="in_review">In Review</SelectItem>
                      <SelectItem value="done">Done</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                      <SelectItem value="reopened">Reopened</SelectItem>
                    </SelectContent>
                  </Select>
                  <ErrorMessage name="status" component="p" className="text-sm text-destructive" />
                </div>
                <div className="space-y-3">
                  <Label className="dark:text-white">Due Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <button
                        type="button"
                        className={cn(
                          'w-full justify-start dark:border-[1px] cursor-pointer dark:bg-white dark:text-black text-left font-normal bg-input border-border px-4 py-1 rounded-md flex items-center gap-2',
                          !selectedDate && 'text-muted-foreground'
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {selectedDate ? format(selectedDate, 'PPP') : 'Pick a date'}
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={selectedDate ?? undefined}
                        onSelect={(date: any) => {
                          setSelectedDate(date);
                          setFieldValue('due_date', date);
                        }}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="sprint_id" className="dark:text-white">
                    Sprint (ID)
                  </Label>
                  <Field
                    as={Input}
                    id="sprint_id"
                    name="sprint_id"
                    type="number"
                    placeholder="Sprint ID (optional)"
                    className="bg-input dark:bg-white dark:text-black border-border text-base"
                  />
                  <ErrorMessage
                    name="sprint_id"
                    component="p"
                    className="text-sm text-destructive"
                  />
                </div>
                {canAssign && (
                  <div className="space-y-3">
                    <Label htmlFor="assignee_id" className="dark:text-white">
                      Assign To *
                    </Label>
                    <Select
                      value={String(values.assignee_id)}
                      onValueChange={(value) => setFieldValue('assignee_id', Number(value))}
                    >
                      <SelectTrigger className="bg-input dark:bg-white hover:dark:bg-white cursor-pointer dark:text-black border-border w-full">
                        <SelectValue placeholder="Select assignee" />
                      </SelectTrigger>
                      <SelectContent>
                        {projectMembers?.map((item: any) => (
                          <SelectItem key={item?.User?.id} value={String(item?.User?.id)}>
                            <User className="w-4 h-4 inline mr-2" />
                            {item?.User?.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <ErrorMessage
                      name="assignee_id"
                      component="p"
                      className="text-sm text-destructive"
                    />
                  </div>
                )}

                <div className="space-y-3">
                  <Label htmlFor="milestone_id" className="dark:text-white">
                    Milestone *
                  </Label>
                  <Select
                    value={String(values.milestone_id)}
                    onValueChange={(value) => setFieldValue('milestone_id', Number(value))}
                  >
                    <SelectTrigger className="bg-input dark:bg-white hover:dark:bg-white dark:text-black border-border w-full">
                      <SelectValue placeholder="Select Milestone" />
                    </SelectTrigger>
                    <SelectContent>
                      {mileStoneList?.map((item: any) => (
                        <SelectItem key={item?.id} value={String(item?.id)}>
                          <User className="w-4 h-4 inline mr-2" />
                          {item?.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {/* <ErrorMessage
                    name="assignee_id"
                    component="p"
                    className="text-sm text-destructive"
                  /> */}
                </div>
              </div>

              {/* 🧩 Attachment Section */}
              <div className="space-y-3">
                <Label className="dark:text-white flex items-center gap-2">
                  <UploadCloud className="w-5 h-5" /> Attachments
                </Label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                  <input
                    type="file"
                    multiple
                    accept=".png,.jpg,.jpeg,.pdf"
                    id="attachments"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <label
                    htmlFor="attachments"
                    className="cursor-pointer flex flex-col items-center gap-2 text-muted-foreground"
                  >
                    <UploadCloud className="w-6 h-6 text-primary" />
                    <span className="text-sm">
                      Drag & drop or <span className="text-primary font-semibold">browse</span>
                    </span>
                    <span className="text-xs text-gray-500">
                      (Max 5 files, PNG/JPG/PDF only, ≤ 2MB each)
                    </span>
                  </label>
                </div>

                {/* File Previews */}
                {attachments.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {attachments.map((file, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-center p-2 bg-gray-100 dark:bg-gray-700 rounded-lg"
                      >
                        <div className="flex items-center gap-2">
                          <FileIcon className="w-4 h-4 text-primary" />
                          <span className="text-sm truncate max-w-[200px]">{file.name}</span>
                          <span className="text-xs text-gray-500">
                            ({(file.size / 1024).toFixed(1)} KB)
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeAttachment(idx)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <div className="flex justify-end gap-3 pt-6 border-t">
                <Button
                  type="button"
                  variant="default"
                  onClick={() => onOpenChange(false)}
                  disabled={isSubmitting}
                  className="dark:bg-white bg-red-500 hover:bg-red-500 dark:text-black cursor-pointer"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-w-[140px] text-lg font-semibold cursor-pointer"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      Submitting...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Send className="w-5 h-5" />
                      {isEditTrue ? 'Update Ticket' : 'Create Ticket'}
                    </div>
                  )}
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
}
