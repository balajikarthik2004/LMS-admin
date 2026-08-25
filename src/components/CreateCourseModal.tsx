import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { Modal } from './ui/Overlay';
import { Button } from './ui/Button';
import { Field, Input, Select, Textarea, Toggle } from './ui/Field';
import { courseCategories } from '../data/courses';
import { instructors } from '../data/instructors';
import { cn } from '../lib/utils';

interface CreateCourseModalProps {
  open: boolean;
  onClose: () => void;
}

const steps = ['Basics', 'Delivery', 'Publishing'] as const;

/** Three-step course creation flow. Local state only — no backend yet. */
export function CreateCourseModal({ open, onClose }: CreateCourseModalProps) {
  const [step, setStep] = useState(0);
  const [certificate, setCertificate] = useState(true);
  const [autoEnrol, setAutoEnrol] = useState(false);
  const [notify, setNotify] = useState(true);

  function close() {
    onClose();
    // Reset after the closing frame so the content does not flicker.
    window.setTimeout(() => setStep(0), 180);
  }

  return (
    <Modal
      open={open}
      onClose={close}
      width="max-w-[42rem]"
      title="Create a course"
      description="Set up the shell now — modules and lessons can be added afterwards."
      footer={
        <>
          <Button variant="ghost" onClick={close}>
            Cancel
          </Button>
          {step > 0 ? (
            <Button variant="outline" onClick={() => setStep((s) => s - 1)}>
              Back
            </Button>
          ) : null}
          {step < steps.length - 1 ? (
            <Button onClick={() => setStep((s) => s + 1)}>Continue</Button>
          ) : (
            <Button onClick={close}>
              <Check className="h-4 w-4" />
              Create draft
            </Button>
          )}
        </>
      }
    >
      <ol className="mb-xl flex items-center gap-sm">
        {steps.map((label, index) => (
          <li key={label} className="flex flex-1 items-center gap-sm">
            <span
              className={cn(
                'flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold transition-colors',
                index < step && 'bg-tertiary text-white',
                index === step && 'bg-primary-container text-white',
                index > step && 'bg-surface-container-high text-secondary',
              )}
            >
              {index < step ? <Check className="h-3.5 w-3.5" /> : index + 1}
            </span>
            <span
              className={cn(
                'text-[13px] font-medium',
                index === step ? 'text-on-surface' : 'text-secondary',
              )}
            >
              {label}
            </span>
            {index < steps.length - 1 ? (
              <span className="ml-sm h-px flex-1 bg-hairline" />
            ) : null}
          </li>
        ))}
      </ol>

      {step === 0 ? (
        <div className="space-y-lg">
          <Field label="Course title" htmlFor="course-title">
            <Input id="course-title" placeholder="e.g. Applied Machine Learning with Python" />
          </Field>
          <div className="grid grid-cols-1 gap-lg sm:grid-cols-2">
            <Field label="Course code" htmlFor="course-code" hint="Shown on certificates and reports.">
              <Input id="course-code" placeholder="AI-410" />
            </Field>
            <Field label="Category" htmlFor="course-category">
              <Select id="course-category" defaultValue="Data & AI">
                {courseCategories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </Select>
            </Field>
          </div>
          <Field label="Summary" htmlFor="course-summary" hint="One or two sentences shown in the catalogue.">
            <Textarea id="course-summary" placeholder="What will a learner be able to do after this course?" />
          </Field>
        </div>
      ) : null}

      {step === 1 ? (
        <div className="space-y-lg">
          <div className="grid grid-cols-1 gap-lg sm:grid-cols-2">
            <Field label="Lead instructor" htmlFor="course-instructor">
              <Select id="course-instructor">
                {instructors
                  .filter((i) => i.status === 'active')
                  .map((instructor) => (
                    <option key={instructor.id}>{instructor.name}</option>
                  ))}
              </Select>
            </Field>
            <Field label="Level" htmlFor="course-level">
              <Select id="course-level" defaultValue="Intermediate">
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </Select>
            </Field>
            <Field label="Estimated duration" htmlFor="course-hours" hint="Total learner hours.">
              <Input id="course-hours" type="number" min={1} placeholder="24" />
            </Field>
            <Field label="Seat capacity" htmlFor="course-capacity">
              <Input id="course-capacity" type="number" min={1} placeholder="1500" />
            </Field>
          </div>
          <div className="divide-y divide-hairline rounded-lg border border-hairline px-lg">
            <Toggle
              checked={certificate}
              onChange={setCertificate}
              label="Issue a certificate on completion"
              description="Learners receive a verifiable certificate once every module is passed."
            />
            <Toggle
              checked={autoEnrol}
              onChange={setAutoEnrol}
              label="Auto-enrol matching cohorts"
              description="New joiners in the selected departments are enrolled automatically."
            />
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="space-y-lg">
          <div className="flex gap-md rounded-xl border border-primary-fixed-dim bg-primary-fixed p-lg">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-on-primary-fixed-variant" />
            <div>
              <p className="text-body-sm font-semibold text-on-primary-fixed">
                The course will be created as a draft
              </p>
              <p className="mt-xs text-[13px] leading-5 text-on-primary-fixed-variant">
                Drafts are invisible to learners. Submit for editorial review once at least one
                module is published.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-lg sm:grid-cols-2">
            <Field label="Planned launch date" htmlFor="course-launch">
              <Input id="course-launch" type="date" defaultValue="2026-09-15" />
            </Field>
            <Field label="List price (USD)" htmlFor="course-price" hint="Set 0 for mandatory training.">
              <Input id="course-price" type="number" min={0} placeholder="349" />
            </Field>
          </div>
          <div className="rounded-lg border border-hairline px-lg">
            <Toggle
              checked={notify}
              onChange={setNotify}
              label="Notify the curriculum team"
              description="Sends a review request to the editorial channel when the draft is created."
            />
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
