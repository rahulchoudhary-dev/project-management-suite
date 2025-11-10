'use client';

import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { motion } from 'framer-motion';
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
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, Send } from 'lucide-react';
import { addUpdate } from '@/lib/data';
import { getCurrentUser } from '@/lib/auth';

const updateSchema = Yup.object().shape({
  featureKey: Yup.string()
    .min(3, 'Feature key must be at least 3 characters')
    .required('Feature key is required'),
  featureTitle: Yup.string()
    .min(5, 'Feature title must be at least 5 characters')
    .required('Feature title is required'),
  description: Yup.string()
    .min(20, 'Description must be at least 20 characters')
    .required('Update description is required'),
  status: Yup.string()
    .oneOf(['not-started', 'in-progress', 'testing', 'done'])
    .required('Status is required'),
  priority: Yup.string().oneOf(['low', 'medium', 'high']).required('Priority is required'),
  readyForClient: Yup.boolean(),
});

interface UpdateFormProps {
  onSubmitSuccess?: () => void;
}

export function UpdateForm({ onSubmitSuccess }: UpdateFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const user = getCurrentUser();

  const initialValues = {
    featureKey: '',
    featureTitle: '',
    description: '',
    status: 'in-progress' as const,
    priority: 'medium' as const,
    readyForClient: false,
  };

  const handleSubmit = async (values: typeof initialValues, { resetForm }: any) => {
    if (!user) return;

    try {
      addUpdate({
        engineerId: user.id,
        engineerName: user.name,
        ...values,
      });

      setSubmitted(true);
      resetForm();
      onSubmitSuccess?.();

      // Reset success message after 3 seconds
      setTimeout(() => setSubmitted(false), 3000);
    } catch (error) {
      console.error('Failed to submit update:', error);
    }
  };

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Send className="w-5 h-5 text-primary" />
          Submit New Update
        </CardTitle>
        <CardDescription>Share your progress on current features and tasks</CardDescription>
      </CardHeader>
      <CardContent>
        {submitted && (
          <div className="mb-6">
            <Alert className="border-green-500/20 bg-green-500/10">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <AlertDescription className="text-green-500">
                Update submitted successfully! It will be reviewed by the PM team.
              </AlertDescription>
            </Alert>
          </div>
        )}

        <Formik
          initialValues={initialValues}
          validationSchema={updateSchema}
          onSubmit={handleSubmit}
        >
          {({ values, setFieldValue, isSubmitting, errors, touched }) => (
            <Form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="featureKey">Feature Key</Label>
                  <Field
                    as={Input}
                    id="featureKey"
                    name="featureKey"
                    placeholder="e.g., AUTH-001, API-002"
                    className="bg-input border-border"
                  />
                  <ErrorMessage
                    name="featureKey"
                    component="p"
                    className="text-sm text-destructive"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="featureTitle">Feature Title</Label>
                  <Field
                    as={Input}
                    id="featureTitle"
                    name="featureTitle"
                    placeholder="e.g., User Authentication System"
                    className="bg-input border-border"
                  />
                  <ErrorMessage
                    name="featureTitle"
                    component="p"
                    className="text-sm text-destructive"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Update Description</Label>
                <Field
                  as={Textarea}
                  id="description"
                  name="description"
                  placeholder="Describe what you've accomplished, any challenges faced, and next steps..."
                  rows={4}
                  className="bg-input border-border resize-none"
                />
                <ErrorMessage
                  name="description"
                  component="p"
                  className="text-sm text-destructive"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select
                    value={values.status}
                    onValueChange={(value) => setFieldValue('status', value)}
                  >
                    <SelectTrigger className="bg-input border-border">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="not-started">Not Started</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="testing">Ready for Testing</SelectItem>
                      <SelectItem value="done">Done</SelectItem>
                    </SelectContent>
                  </Select>
                  <ErrorMessage name="status" component="p" className="text-sm text-destructive" />
                </div>

                <div className="space-y-2">
                  <Label>Priority</Label>
                  <Select
                    value={values.priority}
                    onValueChange={(value) => setFieldValue('priority', value)}
                  >
                    <SelectTrigger className="bg-input border-border">
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                  <ErrorMessage
                    name="priority"
                    component="p"
                    className="text-sm text-destructive"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="readyForClient"
                  checked={values.readyForClient}
                  onCheckedChange={(checked) => setFieldValue('readyForClient', checked)}
                />
                <Label
                  htmlFor="readyForClient"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Ready for client review
                </Label>
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto">
                {isSubmitting ? 'Submitting...' : 'Submit Update'}
              </Button>
            </Form>
          )}
        </Formik>
      </CardContent>
    </Card>
  );
}
