'use client';

import { useState, useCallback, useMemo } from 'react';
import { Sidebar } from '@/components/sidebar';
import ReportGenerator from './_components/ReportGenerator';
import StandupDigest from './_components/StandupDigest';
import { PROJECT_OPTIONS } from '@/constants';

export default function ReportsPage() {
  const defaultProject = useMemo(() => PROJECT_OPTIONS[0], []);

  const [state, setState] = useState({
    digestText: '',
    projectName: defaultProject,
    startDate: '',
    endDate: '',
    isGenerating: false,
  });

  const updateState = useCallback((patch: any) => {
    setState((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleReset = useCallback(() => {
    updateState({
      digestText: '',
      projectName: defaultProject,
      startDate: '',
      endDate: '',
    });
  }, [defaultProject, updateState]);

  return (
    <div className="flex min-h-screen bg-white dark:bg-gray-900">
      <Sidebar />

      <main className="w-full max-w-7xl mx-auto py-1 mt-5 px-4 space-y-8">
        <ReportGenerator
          projectName={state.projectName}
          setProjectName={(v: string) => updateState({ projectName: v })}
          startDate={state.startDate}
          setStartDate={(v: string) => updateState({ startDate: v })}
          endDate={state.endDate}
          setEndDate={(v: string) => updateState({ endDate: v })}
          isGenerating={state.isGenerating}
          setIsGenerating={(v: boolean) => updateState({ isGenerating: v })}
          onResult={(text: string) => updateState({ digestText: text })}
        />

        <div className="pt-6">
          <StandupDigest
            initialText={state.digestText}
            projectName={state.projectName}
            startDate={state.startDate}
            endDate={state.endDate}
            isGenerating={state.isGenerating}
            handleReset={handleReset}
          />
        </div>
      </main>
    </div>
  );
}
