import { BookOpen, ExternalLink, LifeBuoy, MessageSquare, Rocket, ScrollText } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SearchInput } from '../components/ui/Field';

const guides = [
  {
    icon: Rocket,
    title: 'Getting started',
    description: 'Set up your workspace, invite the team and publish a first course in an afternoon.',
    articles: 8,
  },
  {
    icon: BookOpen,
    title: 'Building curriculum',
    description: 'Modules, lessons, assessments and the editorial review workflow end to end.',
    articles: 14,
  },
  {
    icon: ScrollText,
    title: 'Reporting and exports',
    description: 'Build a report, schedule it, and share the right slice with the right people.',
    articles: 11,
  },
  {
    icon: LifeBuoy,
    title: 'Access and security',
    description: 'SSO, SCIM provisioning, role design and the audit trail.',
    articles: 9,
  },
];

const shortcuts = [
  { keys: ['Ctrl', 'K'], action: 'Open search from anywhere' },
  { keys: ['G', 'D'], action: 'Go to the dashboard' },
  { keys: ['G', 'C'], action: 'Go to courses' },
  { keys: ['G', 'L'], action: 'Go to learners' },
  { keys: ['G', 'I'], action: 'Go to instructors' },
  { keys: ['G', 'R'], action: 'Go to reports' },
  { keys: ['G', 'S'], action: 'Go to settings' },
  { keys: ['N'], action: 'Create a new course' },
  { keys: ['Esc'], action: 'Close a panel or dialog' },
];

export function Help() {
  return (
    <div className="space-y-xl">
      <PageHeader
        eyebrow="Support"
        title="Help centre"
        description="Guides, keyboard shortcuts and a direct line to the team when the documentation does not cover it."
        actions={
          <Button>
            <MessageSquare className="h-4 w-4" />
            Contact support
          </Button>
        }
      />

      <Card>
        <CardBody className="flex flex-col items-center gap-lg py-huge text-center">
          <h3 className="font-headline-lg text-headline-lg font-semibold text-on-surface">
            What do you need help with?
          </h3>
          <SearchInput
            placeholder="Search the documentation…"
            wrapperClassName="w-full max-w-[32rem]"
            aria-label="Search documentation"
          />
          <p className="text-[13px] text-secondary">
            Popular: publishing a course · bulk enrolment · SAML setup · certificate templates
          </p>
        </CardBody>
      </Card>

      <section className="grid grid-cols-1 gap-lg sm:grid-cols-2">
        {guides.map((guide) => (
          <article
            key={guide.title}
            className="group flex gap-md rounded-xl border border-hairline bg-surface-container-lowest p-xl shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-fixed text-on-primary-fixed-variant">
              <guide.icon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h3 className="flex items-center gap-sm text-body-lg font-semibold text-on-surface">
                {guide.title}
                <ExternalLink className="h-3.5 w-3.5 text-secondary opacity-0 transition-opacity group-hover:opacity-100" />
              </h3>
              <p className="mt-xs text-[13px] leading-5 text-secondary">{guide.description}</p>
              <Badge tone="muted" className="mt-md">
                {guide.articles} articles
              </Badge>
            </div>
          </article>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-xl lg:grid-cols-2">
        <Card>
          <CardHeader
            title="Keyboard shortcuts"
            description="Move around the console without a mouse"
          />
          <CardBody>
            <ul className="divide-y divide-hairline">
              {shortcuts.map((shortcut) => (
                <li key={shortcut.action} className="flex items-center justify-between gap-md py-md">
                  <span className="text-body-sm text-on-surface">{shortcut.action}</span>
                  <span className="flex items-center gap-xs">
                    {shortcut.keys.map((key) => (
                      <kbd
                        key={key}
                        className="inline-flex h-6 min-w-6 items-center justify-center rounded border border-hairline bg-surface-container-low px-1.5 font-code text-[11px] text-secondary"
                      >
                        {key}
                      </kbd>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Talk to a human" description="Response times for the Enterprise plan" />
          <CardBody className="space-y-lg">
            <div className="rounded-xl border border-hairline p-lg">
              <p className="text-body-sm font-medium text-on-surface">Priority support</p>
              <p className="mt-xs text-[13px] leading-5 text-secondary">
                First response within two business hours, 24/5. Critical incidents are picked up in
                under 30 minutes.
              </p>
              <Button variant="outline" className="mt-lg">
                Open a ticket
              </Button>
            </div>
            <div className="rounded-xl border border-hairline p-lg">
              <p className="text-body-sm font-medium text-on-surface">Your customer engineer</p>
              <p className="mt-xs text-[13px] leading-5 text-secondary">
                Reach out directly for curriculum design reviews and quarterly platform planning.
              </p>
              <Button variant="ghost" className="mt-lg">
                Book a session
              </Button>
            </div>
          </CardBody>
        </Card>
      </section>
    </div>
  );
}
