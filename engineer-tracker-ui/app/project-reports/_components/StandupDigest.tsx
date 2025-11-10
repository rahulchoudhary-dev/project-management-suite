'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { jsPDF } from 'jspdf';
import { Loader2 } from 'lucide-react';

interface StandupDigestProps {
  initialText?: string;
  projectName: any;
  startDate: string;
  endDate: string;
  handleReset: () => void;
  isGenerating: boolean;
}

export default function StandupDigest({
  initialText = '',
  projectName,
  startDate,
  endDate,
  handleReset,
  isGenerating,
}: StandupDigestProps) {
  console.log('initialText', initialText);
  // ✅ Extract only the `output` property if JSON
  let cleanedInput = initialText;
  try {
    const parsed = JSON.parse(cleanedInput);
    if (parsed?.output) {
      cleanedInput = parsed.output;
    }
  } catch (err) {
    // Not JSON → use as-is
  }

  // ✅ Clean and normalize text
  const cleanText = cleanedInput
    .replace(/\\n/g, '\n') // convert "\n" to real newline
    .replace(/  +/g, ' ') // remove extra spaces
    .trim();

  // ✅ Split sections by --- separator
  const sections = cleanText
    ? cleanText
        .split(/\n-{3,}\n|\n---\n/)
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const handleDownloadPdf = () => {
    const today = new Date().toISOString().split('T')[0];
    const safeProjectName = projectName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    const fileName = `${safeProjectName}_Standup_Report_${today}.pdf`;

    let fixedText = cleanedInput.replace(/\\n/g, '\n').replace(/  +/g, ' ').trim();

    const removePatterns = [
      '📝',
      '🔺',
      '🚧',
      '🔄',
      '📅',
      '✅',
      '▲',
      '⚠️',
      '↻',
      '📆',
      '✔️',
      /[^\x00-\x7F]/g,
    ];
    removePatterns.forEach((pattern) => {
      fixedText = fixedText.replaceAll(pattern, '');
    });

    // ✅ Split sections
    const sections = fixedText
      .split(/\n-{3,}\n|\n---\n/)
      .map((s) => s.trim())
      .filter(Boolean);

    // ✅ PDF CONFIG
    const doc = new jsPDF('p', 'pt', 'a4');
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 40;
    let y = 110; // ✅ leave space for header

    // ✅ HEADER (FIRST PAGE ONLY)
    doc.setFillColor('#1e293b');
    doc.rect(0, 0, pageWidth, 90, 'F');

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor('#ffffff');
    doc.text(`Project: ${projectName}`, margin, 35);

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(12);
    doc.text(`Report Generation Date: ${today}`, margin, 55);

    // ✅ ADD START DATE & END DATE (Selected Range)
    const selectedRange = startDate && endDate ? `Report Period: ${startDate} to ${endDate}` : ''; // handles missing values safely

    if (selectedRange) {
      doc.text(selectedRange, margin, 75);
    }

    // ✅ CONTENT RENDERING
    sections.forEach((sec) => {
      const lines = sec.split('\n');
      const title = lines[0]?.trim() || 'Section';
      const body = lines.slice(1).join('\n');

      // ✅ Section Header
      doc.setFillColor('#4f46e5');
      doc.rect(margin, y, pageWidth - margin * 2, 32, 'F');

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(14);
      doc.setTextColor('#ffffff');
      doc.text(title, margin + 10, y + 20);

      y += 50;

      // ✅ Body Text
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(12);
      doc.setTextColor('#000000');

      const wrappedLines = doc.splitTextToSize(body, pageWidth - margin * 2.2);

      wrappedLines.forEach((line: any) => {
        if (y > 780) {
          doc.addPage();
          y = 40;
        }
        doc.text(line, margin + 10, y);
        y += 16;
      });

      y += 24;
    });

    doc.save(fileName);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 justify-between items-center border-b pb-2 mb-4">
        <div>
          <h2 className="text-xl font-semibold mb-3">Standup Digest</h2>
        </div>
        <div>
          <Button variant="ghost" onClick={handleReset} className="text-sm">
            Reset All
          </Button>
          <Button
            disabled={initialText.length === 0}
            onClick={handleDownloadPdf}
            className="text-sm"
          >
            Download PDF
          </Button>
        </div>
      </div>

      <div>
        {sections.length === 0 ? (
          <p className="text-muted-foreground text-center mt-1 flex items-center justify-center gap-2">
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating digest, please wait...
              </>
            ) : (
              'No digests to show.'
            )}
          </p>
        ) : (
          sections.map((sec, idx) => {
            const [title, ...rest] = sec.split('\n');
            const body = rest.join('\n');

            return (
              <Card key={idx} className="mb-3">
                <CardContent>
                  <h3 className="text-lg font-semibold mb-2">{title}</h3>
                  <pre className="whitespace-pre-wrap text-sm leading-relaxed">{body}</pre>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
