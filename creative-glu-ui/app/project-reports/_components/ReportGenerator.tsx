'use client';

import { useState } from 'react';
import axios from 'axios';

import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';

import { useSuccessToast, useErrorToast } from '@/hooks/use-toast';
import { PROJECT_OPTIONS } from '@/constants';

import { format, differenceInDays, isAfter, isFuture } from 'date-fns';

export default function ReportGenerator({
  onResult,
  projectName,
  setProjectName,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  setIsGenerating,
  isGenerating,
}: any) {
  const successToast = useSuccessToast();
  const errorToast = useErrorToast();

  const webhookUrl =
    process.env.NEXT_PUBLIC_GLU_REPORTS_WEBHOOK ||
    'https://gluagents.xyz/webhook/reports/date-wise';

  // ✅ Validation helper
  const validateDates = () => {
    if (!startDate || !endDate) return 'Please select both start and end dates';

    if (isFuture(new Date(startDate)) || isFuture(new Date(endDate)))
      return 'Future dates cannot be selected';

    if (isAfter(new Date(startDate), new Date(endDate)))
      return 'End date cannot be earlier than start date';

    const diff = differenceInDays(new Date(endDate), new Date(startDate));
    if (diff > 15) return 'Maximum allowed range is 15 days';

    if (!projectName) return 'Please select a project';

    return null;
  };

  const handleGenerate = async () => {
    const validationError = validateDates();
    if (validationError) {
      errorToast(validationError);
      return;
    }

    try {
      setIsGenerating(true);
      const params = {
        startdate: startDate,
        enddate: endDate,
        projectName,
      };

      const res = await axios.get(webhookUrl, { params });
      const parsed = typeof res.data === 'string' ? res.data : JSON.stringify(res.data, null, 2);

      successToast('Report generated successfully');

      if (onResult) onResult(parsed);
    } catch (err: any) {
      errorToast(err?.message || 'Failed to generate report');
    } finally {
      setIsGenerating(false);
    }
  };

  const formatDateLabel = (date: string) =>
    date ? format(new Date(date), 'yyyy-MM-dd') : 'Select date';

  return (
    <div className="max-w-xl mx-auto p-5 bg-card/60 rounded-xl border">
      <h3 className="text-xl font-semibold mb-4">Generate Project-Based Report</h3>

      <p className="text-sm text-muted-foreground mb-6">
        Select a project and a valid date range (up to 15 days) to generate a detailed project
        progress report.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* ✅ Start Date Picker */}
        <div className="flex flex-col gap-2">
          <Label>Start Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start font-normal dark:border-gray-500"
              >
                {formatDateLabel(startDate)}
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="p-0 dark:bg-white dark:text-black">
              <Calendar
                mode="single"
                selected={startDate ? new Date(startDate) : undefined}
                onSelect={(d) => setStartDate(format(d!, 'yyyy-MM-dd'))}
                disabled={(date) => isFuture(date)}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* ✅ End Date Picker */}
        <div className="flex flex-col gap-2">
          <Label>End Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start font-normal dark:border-gray-500"
              >
                {formatDateLabel(endDate)}
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="p-0 dark:border dark:bg-white dark:text-black">
              <Calendar
                mode="single"
                selected={endDate ? new Date(endDate) : undefined}
                onSelect={(d) => setEndDate(format(d!, 'yyyy-MM-dd'))}
                disabled={(date) => isFuture(date)}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* ✅ Project Selector */}
        <div className="sm:col-span-2 flex flex-col gap-2">
          <Label>Select Project</Label>
          <Select value={projectName} onValueChange={setProjectName}>
            <SelectTrigger className="w-full dark:border-gray-500">
              <SelectValue placeholder="Select project" />
            </SelectTrigger>
            <SelectContent className="dark:bg-black">
              {PROJECT_OPTIONS.map((p) => (
                <SelectItem className="cursor-pointer dark:hover:bg-gray-800" key={p} value={p}>
                  {p}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* ✅ Generate Button */}
      <div className="mt-6">
        <Button onClick={handleGenerate} disabled={isGenerating} className="w-full text-md py-3">
          {isGenerating ? 'Generating Report...' : 'Generate Report'}
        </Button>
      </div>
    </div>
  );
}
