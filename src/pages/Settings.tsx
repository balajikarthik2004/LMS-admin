import { useState } from 'react';
import {
  Bell,
  Building2,
  CreditCard,
  Palette,
  Plug,
  Save,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Field, Input, Select, Textarea, Toggle } from '../components/ui/Field';
import { Table, Td, Th, Tr } from '../components/ui/Table';
import { Progress } from '../components/ui/Progress';
import { cn } from '../lib/utils';

type SectionId =
  | 'organisation'
  | 'branding'
  | 'notifications'
  | 'access'
  | 'integrations'
  | 'billing';

const sections = [
  { id: 'organisation' as SectionId, label: 'Organisation', icon: Building2 },
  { id: 'branding' as SectionId, label: 'Branding', icon: Palette },
  { id: 'notifications' as SectionId, label: 'Notifications', icon: Bell },
  { id: 'access' as SectionId, label: 'Roles and access', icon: ShieldCheck },
  { id: 'integrations' as SectionId, label: 'Integrations', icon: Plug },
  { id: 'billing' as SectionId, label: 'Billing and seats', icon: CreditCard },
];

const roles = [
  {
    name: 'Platform admin',
    people: 4,
    description: 'Full control including billing, roles and destructive actions.',
    tone: 'danger' as const,
  },
  {
    name: 'Curriculum manager',
    people: 11,
    description: 'Creates and publishes courses, manages the review queue.',
    tone: 'primary' as const,
  },
  {
    name: 'Instructor',
    people: 10,
    description: 'Edits assigned courses, grades submissions, answers questions.',
    tone: 'info' as const,
  },
  {
    name: 'Success manager',
    people: 6,
    description: 'Reads learner analytics and runs outreach campaigns.',
    tone: 'success' as const,
  },
  {
    name: 'Viewer',
    people: 23,
    description: 'Read-only access to dashboards and published reports.',
    tone: 'muted' as const,
  },
];

const integrations = [
  { name: 'Single sign-on (SAML)', detail: 'Okta · 12,482 users provisioned', connected: true },
  { name: 'SCIM provisioning', detail: 'Syncs departments and cohorts hourly', connected: true },
  { name: 'Slack', detail: 'Alerts to #learning-ops', connected: true },
  { name: 'Zoom', detail: 'Live sessions and attendance capture', connected: true },
  { name: 'Salesforce', detail: 'Push certification data to accounts', connected: false },
  { name: 'Webhooks', detail: 'Course and enrolment events, 4 endpoints', connected: false },
];

export function Settings() {
  const [section, setSection] = useState<SectionId>('organisation');
  const [toggles, setToggles] = useState({
    selfEnrol: true,
    publicCatalogue: false,
    requireApproval: true,
    weeklyDigest: true,
    atRiskAlerts: true,
    courseReviews: true,
    marketingEmails: false,
    enforceMfa: true,
    sessionTimeout: true,
  });

  const set = (key: keyof typeof toggles) => (value: boolean) =>
    setToggles((current) => ({ ...current, [key]: value }));

  return (
    <div className="space-y-xl">
      <PageHeader
        eyebrow="Workspace"
        title="Settings"
        description="Configure how the platform behaves for everyone: branding, access control, integrations and the alerts your team receives."
        actions={
          <>
            <Button variant="outline">Discard changes</Button>
            <Button>
              <Save className="h-4 w-4" />
              Save changes
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-xl lg:grid-cols-[240px_1fr]">
        <nav aria-label="Settings sections" className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <ul className="flex gap-xs overflow-x-auto scrollbar-none rounded-xl border border-hairline bg-surface-container-lowest p-1 shadow-card lg:flex-col lg:overflow-visible">
            {sections.map((item) => {
              const active = item.id === section;
              return (
                <li key={item.id} className="shrink-0 lg:shrink">
                  <button
                    type="button"
                    onClick={() => setSection(item.id)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex w-full items-center gap-md whitespace-nowrap rounded-lg px-md py-2.5 text-body-sm font-medium transition-colors',
                      active
                        ? 'bg-primary-fixed text-on-primary-fixed-variant'
                        : 'text-secondary hover:bg-surface-container-high hover:text-on-surface',
                    )}
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="min-w-0 space-y-xl">
          {section === 'organisation' ? (
            <>
              <Card>
                <CardHeader
                  title="Organisation profile"
                  description="Shown on certificates, invitations and the learner portal"
                />
                <CardBody className="space-y-lg">
                  <div className="grid grid-cols-1 gap-lg sm:grid-cols-2">
                    <Field label="Organisation name" htmlFor="org-name">
                      <Input id="org-name" defaultValue="TeqCertify Learning Systems" />
                    </Field>
                    <Field label="Support email" htmlFor="org-email">
                      <Input id="org-email" type="email" defaultValue="learning@teqcertify.io" />
                    </Field>
                    <Field label="Primary time zone" htmlFor="org-tz">
                      <Select id="org-tz" defaultValue="Asia/Kolkata">
                        <option>Asia/Kolkata</option>
                        <option>Europe/London</option>
                        <option>America/New_York</option>
                        <option>Australia/Sydney</option>
                      </Select>
                    </Field>
                    <Field label="Default language" htmlFor="org-lang">
                      <Select id="org-lang" defaultValue="English (UK)">
                        <option>English (UK)</option>
                        <option>English (US)</option>
                        <option>Español</option>
                        <option>Deutsch</option>
                      </Select>
                    </Field>
                  </div>
                  <Field
                    label="Learner-facing description"
                    htmlFor="org-desc"
                    hint="Appears on the catalogue landing page."
                  >
                    <Textarea
                      id="org-desc"
                      defaultValue="Professional certification and continuous learning for engineering, data and product teams."
                    />
                  </Field>
                </CardBody>
              </Card>

              <Card>
                <CardHeader title="Enrolment rules" description="How learners get into courses" />
                <CardBody className="divide-y divide-hairline py-0">
                  <Toggle
                    checked={toggles.selfEnrol}
                    onChange={set('selfEnrol')}
                    label="Allow self-enrolment"
                    description="Learners can join any published course without an invitation."
                  />
                  <Toggle
                    checked={toggles.requireApproval}
                    onChange={set('requireApproval')}
                    label="Require manager approval for paid courses"
                    description="Enrolments above $250 need line-manager sign-off."
                  />
                  <Toggle
                    checked={toggles.publicCatalogue}
                    onChange={set('publicCatalogue')}
                    label="Publish a public catalogue"
                    description="Makes course titles and summaries visible without signing in."
                  />
                </CardBody>
              </Card>
            </>
          ) : null}

          {section === 'branding' ? (
            <>
              <Card>
                <CardHeader
                  title="Theme"
                  description="The accent colour is applied across the console and the learner portal"
                />
                <CardBody className="space-y-xl">
                  <div>
                    <p className="mb-md text-body-sm font-medium text-on-surface">Accent colour</p>
                    <div className="flex flex-wrap gap-md">
                      {[
                        { hex: '#d97757', name: 'Terracotta (current)' },
                        { hex: '#99462a', name: 'Sienna' },
                        { hex: '#446645', name: 'Forest' },
                        { hex: '#3d5f77', name: 'Slate' },
                        { hex: '#9a6413', name: 'Amber' },
                      ].map((swatch, index) => (
                        <button
                          key={swatch.hex}
                          type="button"
                          title={swatch.name}
                          className={cn(
                            'h-11 w-11 rounded-lg transition-transform hover:scale-105',
                            index === 0
                              ? 'ring-2 ring-primary ring-offset-2 ring-offset-surface-container-lowest'
                              : 'ring-1 ring-hairline',
                          )}
                          style={{ backgroundColor: swatch.hex }}
                        >
                          <span className="sr-only">{swatch.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-lg sm:grid-cols-2">
                    <Field label="Heading typeface" htmlFor="brand-heading">
                      <Select id="brand-heading" defaultValue="Inter">
                        <option>Inter</option>
                        <option>Source Sans 3</option>
                        <option>IBM Plex Sans</option>
                      </Select>
                    </Field>
                    <Field label="Interface density" htmlFor="brand-density">
                      <Select id="brand-density" defaultValue="Comfortable">
                        <option>Comfortable</option>
                        <option>Compact</option>
                      </Select>
                    </Field>
                  </div>

                  <div className="rounded-xl border border-dashed border-secondary-fixed-dim bg-surface-container-low p-xl text-center">
                    <p className="text-body-sm font-medium text-on-surface">Organisation logo</p>
                    <p className="mt-xs text-[13px] text-secondary">
                      SVG or PNG, at least 240×64px. Shown in the sidebar and on certificates.
                    </p>
                    <Button variant="outline" className="mt-lg">
                      Upload logo
                    </Button>
                  </div>
                </CardBody>
              </Card>

              <Card>
                <CardHeader
                  title="Certificate template"
                  description="Applied to every course that issues a certificate"
                />
                <CardBody className="space-y-lg">
                  <div className="grid grid-cols-1 gap-lg sm:grid-cols-2">
                    <Field label="Signatory name" htmlFor="cert-name">
                      <Input id="cert-name" defaultValue="Dr. Priya Raghavan" />
                    </Field>
                    <Field label="Signatory title" htmlFor="cert-title">
                      <Input id="cert-title" defaultValue="Director of Learning" />
                    </Field>
                  </div>
                  <Field
                    label="Verification footer"
                    htmlFor="cert-footer"
                    hint="Every certificate carries a unique verification code."
                  >
                    <Input id="cert-footer" defaultValue="Verify at teqcertify.io/verify" />
                  </Field>
                </CardBody>
              </Card>
            </>
          ) : null}

          {section === 'notifications' ? (
            <Card>
              <CardHeader
                title="Notification preferences"
                description="What the admin team is told, and how often"
              />
              <CardBody className="divide-y divide-hairline py-0">
                <Toggle
                  checked={toggles.weeklyDigest}
                  onChange={set('weeklyDigest')}
                  label="Weekly platform digest"
                  description="Monday summary of enrolments, completions and revenue."
                />
                <Toggle
                  checked={toggles.atRiskAlerts}
                  onChange={set('atRiskAlerts')}
                  label="At-risk learner alerts"
                  description="Raised when a cohort drops below 60% weekly activity."
                />
                <Toggle
                  checked={toggles.courseReviews}
                  onChange={set('courseReviews')}
                  label="Course review requests"
                  description="Notify the editorial channel when a course is submitted."
                />
                <Toggle
                  checked={toggles.marketingEmails}
                  onChange={set('marketingEmails')}
                  label="Product and marketing updates"
                  description="Occasional emails about new platform capabilities."
                />
              </CardBody>
            </Card>
          ) : null}

          {section === 'access' ? (
            <>
              <Card>
                <CardHeader
                  title="Roles"
                  description="54 people across five roles"
                  icon={<Users className="h-4 w-4" />}
                  action={
                    <Button variant="outline" size="sm">
                      Create role
                    </Button>
                  }
                />
                <Table minWidth="min-w-[620px]">
                  <thead>
                    <tr>
                      <Th>Role</Th>
                      <Th>Permissions</Th>
                      <Th align="right">People</Th>
                      <Th align="right" />
                    </tr>
                  </thead>
                  <tbody>
                    {roles.map((role) => (
                      <Tr key={role.name}>
                        <Td>
                          <Badge tone={role.tone}>{role.name}</Badge>
                        </Td>
                        <Td className="text-[13px] text-secondary">{role.description}</Td>
                        <Td align="right" className="tnum font-medium">
                          {role.people}
                        </Td>
                        <Td align="right">
                          <Button variant="ghost" size="sm">
                            Edit
                          </Button>
                        </Td>
                      </Tr>
                    ))}
                  </tbody>
                </Table>
              </Card>

              <Card>
                <CardHeader title="Security" description="Applies to every admin console session" />
                <CardBody className="divide-y divide-hairline py-0">
                  <Toggle
                    checked={toggles.enforceMfa}
                    onChange={set('enforceMfa')}
                    label="Require multi-factor authentication"
                    description="Admins and instructors must complete a second factor at sign-in."
                  />
                  <Toggle
                    checked={toggles.sessionTimeout}
                    onChange={set('sessionTimeout')}
                    label="Sign out idle sessions after 30 minutes"
                    description="Recommended for workspaces holding learner assessment data."
                  />
                </CardBody>
              </Card>
            </>
          ) : null}

          {section === 'integrations' ? (
            <Card>
              <CardHeader
                title="Connected services"
                description="Four of six integrations are live"
              />
              <ul className="divide-y divide-hairline">
                {integrations.map((integration) => (
                  <li
                    key={integration.name}
                    className="flex items-center justify-between gap-lg px-xl py-lg"
                  >
                    <div className="flex min-w-0 items-center gap-md">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-container-high text-secondary">
                        <Plug className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-body-sm font-medium text-on-surface">
                          {integration.name}
                        </p>
                        <p className="truncate text-[13px] text-secondary">{integration.detail}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-md">
                      {integration.connected ? (
                        <Badge tone="success" dot>
                          Connected
                        </Badge>
                      ) : (
                        <Badge tone="muted">Not connected</Badge>
                      )}
                      <Button variant={integration.connected ? 'ghost' : 'outline'} size="sm">
                        {integration.connected ? 'Configure' : 'Connect'}
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}

          {section === 'billing' ? (
            <>
              <Card>
                <CardHeader title="Plan" description="Enterprise, billed annually" />
                <CardBody className="space-y-xl">
                  <div className="flex flex-wrap items-end justify-between gap-lg rounded-xl border border-primary-fixed-dim bg-primary-fixed p-xl">
                    <div>
                      <p className="font-label-caps text-label-caps uppercase text-on-primary-fixed-variant">
                        Current plan
                      </p>
                      <p className="mt-xs font-display-sm text-display-sm font-semibold text-on-primary-fixed">
                        Enterprise
                      </p>
                      <p className="mt-xs text-[13px] text-on-primary-fixed-variant">
                        Renews 24 August 2027 · 15,000 learner seats
                      </p>
                    </div>
                    <Button variant="outline">Manage plan</Button>
                  </div>

                  <div>
                    <div className="mb-sm flex items-baseline justify-between">
                      <span className="text-body-sm text-secondary">Seat usage</span>
                      <span className="tnum text-body-sm font-semibold text-on-surface">
                        12,482 / 15,000
                      </span>
                    </div>
                    <Progress value={83.2} size="md" />
                    <p className="mt-sm text-[13px] text-secondary">
                      2,518 seats remaining. At the current growth rate you will reach the cap in
                      roughly seven months.
                    </p>
                  </div>
                </CardBody>
              </Card>

              <Card>
                <CardHeader title="Billing contacts" description="Who receives invoices" />
                <CardBody className="space-y-md">
                  {billingContacts.map((contact) => (
                    <div
                      key={contact.email}
                      className="flex items-center justify-between gap-md rounded-lg border border-hairline p-md"
                    >
                      <div className="flex min-w-0 items-center gap-md">
                        <Avatar name={contact.name} size="sm" />
                        <div className="min-w-0">
                          <p className="truncate text-body-sm font-medium text-on-surface">
                            {contact.name}
                          </p>
                          <p className="truncate text-[13px] text-secondary">{contact.email}</p>
                        </div>
                      </div>
                      <Badge tone={contact.role === 'Primary' ? 'primary' : 'muted'}>
                        {contact.role}
                      </Badge>
                    </div>
                  ))}
                </CardBody>
              </Card>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

const billingContacts = [
  { name: 'Balaji Krishnan', email: 'balaji.krishnan@gwcdata.ai', role: 'Primary' },
  { name: 'Accounts Payable', email: 'ap@teqcertify.io', role: 'Copy' },
];
