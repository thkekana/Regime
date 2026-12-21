import { FormEvent, useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  ClipboardCheck,
  Clock3,
  Database,
  FileCheck2,
  Fingerprint,
  LayoutDashboard,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  Network,
  PanelLeftClose,
  Phone,
  Play,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Unplug,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {
  HashRouter,
  Link,
  Navigate,
  NavLink,
  Route,
  Routes,
  useParams,
} from 'react-router-dom';
import {
  analyticsDepartments,
  auditEvents,
  coexistenceStages,
  employees,
  initialLeaveRequests,
  initialOnboardingTasks,
  personas,
  tenants,
  type Capability,
  type LeaveRequest,
  type OnboardingTask,
  type Persona,
  type Tenant,
} from './data';
import { capabilitiesForRole, filterEmployees, onboardingProgress } from './demo-logic';

type Notice = { id: number; message: string } | null;
type IconType = typeof LayoutDashboard;

const navigation: Array<{ id: Capability; label: string; path: string; icon: IconType }> = [
  { id: 'overview', label: 'Overview', path: '/', icon: LayoutDashboard },
  { id: 'people', label: 'People', path: '/people', icon: Users },
  { id: 'leave', label: 'Leave', path: '/leave', icon: CalendarDays },
  { id: 'onboarding', label: 'Onboarding', path: '/onboarding', icon: ClipboardCheck },
  { id: 'analytics', label: 'Analytics', path: '/analytics', icon: BarChart3 },
  { id: 'audit', label: 'Audit', path: '/audit', icon: ShieldCheck },
  { id: 'coexistence', label: 'Workday coexistence', path: '/coexistence', icon: RefreshCw },
];

const formatNumber = new Intl.NumberFormat('en-ZA');

function PlaceholderLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`placeholder-logo ${compact ? 'compact' : ''}`} aria-label="Regime local placeholder logo">
      <span className="placeholder-symbol" aria-hidden="true">R</span>
      {!compact && (
        <span className="placeholder-wordmark">
          <strong>Regime</strong>
          <small>local placeholder</small>
        </span>
      )}
    </div>
  );
}

function ContextSelection({ onStart }: { onStart: (tenant: Tenant, persona: Persona) => void }) {
  const [tenantId, setTenantId] = useState('');
  const [personaId, setPersonaId] = useState('');
  const [attempted, setAttempted] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    setAttempted(true);
    const tenant = tenants.find((item) => item.id === tenantId);
    const persona = personas.find((item) => item.id === personaId);
    if (tenant && persona) onStart(tenant, persona);
  }

  return (
    <main className="selection-page">
      <section className="selection-story" aria-labelledby="welcome-title">
        <PlaceholderLogo />
        <div className="selection-copy">
          <span className="eyebrow light">Phase 1 product experience</span>
          <h1 id="welcome-title">People clarity.<br />Better decisions.</h1>
          <p>
            Explore a polished, browser-only view of how Regime could connect people,
            workflows and workforce insight across a large organisation.
          </p>
        </div>
        <div className="selection-proof">
          <div><strong>60k</strong><span>synthetic workforce scenario</span></div>
          <div><strong>4</strong><span>simulated personas</span></div>
          <div><strong>0</strong><span>live HR connections</span></div>
        </div>
        <div className="selection-orbit orbit-one" aria-hidden="true" />
        <div className="selection-orbit orbit-two" aria-hidden="true" />
      </section>

      <section className="selection-panel" aria-label="Select demonstration context">
        <form className="context-form" onSubmit={submit}>
          <div className="form-intro">
            <span className="phase-pill">Synthetic demo</span>
            <h2>Choose your workspace</h2>
            <p>Select a synthetic organisation and persona to tailor the experience.</p>
          </div>

          <label className="field-label" htmlFor="tenant-select">Organisation</label>
          <div className="select-wrap">
            <Building2 size={18} aria-hidden="true" />
            <select
              id="tenant-select"
              value={tenantId}
              onChange={(event) => setTenantId(event.target.value)}
              aria-invalid={attempted && !tenantId}
            >
              <option value="">Select a synthetic organisation</option>
              {tenants.map((tenant) => <option key={tenant.id} value={tenant.id}>{tenant.name}</option>)}
            </select>
          </div>
          {attempted && !tenantId && <p className="field-error">Select an organisation to continue.</p>}

          <label className="field-label" htmlFor="persona-select">Demo persona</label>
          <div className="select-wrap">
            <Users size={18} aria-hidden="true" />
            <select
              id="persona-select"
              value={personaId}
              onChange={(event) => setPersonaId(event.target.value)}
              aria-invalid={attempted && !personaId}
            >
              <option value="">Select a simulated persona</option>
              {personas.map((persona) => <option key={persona.id} value={persona.id}>{persona.name} · {persona.title}</option>)}
            </select>
          </div>
          {attempted && !personaId && <p className="field-error">Select a persona to continue.</p>}

          <button className="button primary wide" type="submit">
            Enter the demo <ArrowRight size={18} aria-hidden="true" />
          </button>

          <div className="boundary-card">
            <LockKeyhole size={18} aria-hidden="true" />
            <p><strong>Demonstration only.</strong> All names and records are synthetic. Simulated access is not production authentication.</p>
          </div>
        </form>
        <p className="provisional-note">Provisional FNB-inspired colour theme. No official FNB logo or brand asset is used.</p>
      </section>
    </main>
  );
}

function DemoNotices() {
  return (
    <div className="demo-notices" role="note">
      <span><Sparkles size={14} aria-hidden="true" /> Synthetic demonstration data</span>
      <span>Demonstration only</span>
      <span>Real personal information is outside permitted scope</span>
    </div>
  );
}

function ApplicationShell({
  tenant,
  persona,
  onContextChange,
  notice,
  clearNotice,
  children,
}: {
  tenant: Tenant;
  persona: Persona;
  onContextChange: (tenant: Tenant, persona: Persona) => void;
  notice: Notice;
  clearNotice: () => void;
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const allowed = capabilitiesForRole(persona.role);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-topline">
          <Link to="/" onClick={() => setMobileOpen(false)}><PlaceholderLogo /></Link>
          <button className="icon-button sidebar-close" type="button" onClick={() => setMobileOpen(false)} aria-label="Close navigation">
            <PanelLeftClose size={20} />
          </button>
        </div>
        <div className="tenant-chip">
          <span className="tenant-monogram" style={{ background: tenant.accent }}>{tenant.shortName.slice(0, 1)}</span>
          <span><small>Active organisation</small><strong>{tenant.shortName}</strong></span>
        </div>
        <nav className="primary-nav" aria-label="Primary navigation">
          <span className="nav-label">Workspace</span>
          {navigation.filter((item) => allowed.includes(item.id)).map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.id} to={item.path} end={item.path === '/'} onClick={() => setMobileOpen(false)}>
                <Icon size={19} aria-hidden="true" /><span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
        <div className="sidebar-status">
          <span className="online-dot" aria-hidden="true" />
          <div><strong>Local demo ready</strong><small>No API or database connection</small></div>
        </div>
        <p className="sidebar-provisional">Provisional colour theme · local placeholder logo</p>
      </aside>

      <div className="app-workspace">
        <DemoNotices />
        <header className="topbar">
          <button className="icon-button menu-button" type="button" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={22} /></button>
          <div className="topbar-context">
            <div>
              <span className="topbar-label">Organisation</span>
              <select
                aria-label="Change synthetic organisation"
                value={tenant.id}
                onChange={(event) => onContextChange(tenants.find((item) => item.id === event.target.value)!, persona)}
              >
                {tenants.map((item) => <option key={item.id} value={item.id}>{item.shortName}</option>)}
              </select>
            </div>
            <span className="context-divider" aria-hidden="true" />
            <div>
              <span className="topbar-label">Simulated access</span>
              <select
                aria-label="Change simulated persona"
                value={persona.id}
                onChange={(event) => onContextChange(tenant, personas.find((item) => item.id === event.target.value)!)}
              >
                {personas.map((item) => <option key={item.id} value={item.id}>{item.name} · {item.title}</option>)}
              </select>
            </div>
          </div>
          <div className="topbar-actions">
            <span className="demo-badge"><span /> Browser demo</span>
            <button className="icon-button" type="button" aria-label="Demo notifications"><Bell size={19} /><span className="notification-dot" /></button>
            <span className="persona-avatar">{persona.initials}</span>
          </div>
        </header>

        {notice && (
          <div className="toast" role="status">
            <CheckCircle2 size={18} aria-hidden="true" /><span>{notice.message}</span>
            <button type="button" onClick={clearNotice} aria-label="Dismiss message"><X size={17} /></button>
          </div>
        )}
        <main id="main-content" className="page-canvas" tabIndex={-1}>{children}</main>
      </div>
      {mobileOpen && <button className="mobile-backdrop" type="button" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
    </div>
  );
}

function PageHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: React.ReactNode }) {
  return (
    <header className="page-heading">
      <div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>
      {action && <div className="page-heading-action">{action}</div>}
    </header>
  );
}

function StatusPill({ children, tone = 'neutral' }: { children: React.ReactNode; tone?: 'positive' | 'warning' | 'danger' | 'teal' | 'neutral' }) {
  return <span className={`status-pill ${tone}`}><span aria-hidden="true" />{children}</span>;
}

function OverviewPage({ tenant, persona }: { tenant: Tenant; persona: Persona }) {
  const [selectedMetric, setSelectedMetric] = useState('Pending leave');
  const metrics = [
    { label: 'Active headcount', value: tenant.id === 'mahlathi' ? '59,284' : '8,126', change: '+1.8%', icon: Users, tone: 'teal' },
    { label: 'New joiners', value: '184', change: 'This month', icon: UserPlus, tone: 'orange' },
    { label: 'Pending leave', value: '24', change: 'Needs attention', icon: CalendarDays, tone: 'navy' },
    { label: 'Onboarding', value: '67', change: '12 overdue', icon: ClipboardCheck, tone: 'purple' },
  ];
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Review 8 pending leave requests', detail: 'Manager action · due today', done: false },
    { id: 2, title: 'Complete Kagiso’s welcome plan', detail: 'Onboarding · 2 tasks due', done: false },
    { id: 3, title: 'Acknowledge quarterly people review', detail: 'People review · due Friday', done: true },
  ]);

  return (
    <div className="page-stack">
      <section className="welcome-banner">
        <div>
          <span className="eyebrow light">Tuesday, 17 February · Synthetic scenario</span>
          <h1>Good morning, {persona.name.split(' ')[0]}.</h1>
          <p>Here is what is happening across {tenant.shortName} today.</p>
        </div>
        <div className="welcome-art" aria-hidden="true"><span /><span /><span /></div>
      </section>

      <section aria-labelledby="snapshot-title">
        <div className="section-title-row"><div><span className="eyebrow">Workforce snapshot</span><h2 id="snapshot-title">Your organisation at a glance</h2></div><span className="updated-label"><Clock3 size={14} /> Updated just now</span></div>
        <div className="metric-grid">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <button key={metric.label} className={`metric-card ${selectedMetric === metric.label ? 'selected' : ''}`} type="button" onClick={() => setSelectedMetric(metric.label)}>
                <span className={`metric-icon ${metric.tone}`}><Icon size={21} /></span>
                <span className="metric-copy"><small>{metric.label}</small><strong>{metric.value}</strong><span>{metric.change}</span></span>
                <ArrowUpRight size={17} className="metric-arrow" aria-hidden="true" />
              </button>
            );
          })}
        </div>
        <div className="metric-drilldown" role="status"><Activity size={17} /><span><strong>{selectedMetric}</strong> selected. This local interaction would open a scoped drill-through in a connected phase.</span></div>
      </section>

      <div className="dashboard-grid">
        <section className="panel action-panel" aria-labelledby="actions-title">
          <div className="panel-heading"><div><span className="eyebrow">My work</span><h2 id="actions-title">Priority actions</h2></div><span className="count-badge">{tasks.filter((task) => !task.done).length} open</span></div>
          <div className="task-list">
            {tasks.map((task) => (
              <button key={task.id} type="button" className={`task-row ${task.done ? 'complete' : ''}`} onClick={() => setTasks((current) => current.map((item) => item.id === task.id ? { ...item, done: !item.done } : item))}>
                <span className="task-check">{task.done && <Check size={15} />}</span>
                <span><strong>{task.title}</strong><small>{task.detail}</small></span>
                <ChevronRight size={17} aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>

        <section className="panel" aria-labelledby="team-title">
          <div className="panel-heading"><div><span className="eyebrow">Team pulse</span><h2 id="team-title">Today and upcoming</h2></div><Link to="/people">View people</Link></div>
          <div className="pulse-list">
            <div className="pulse-row"><span className="avatar coral">SM</span><span><strong>Sipho is on leave</strong><small>Returns Thursday, 19 February</small></span><StatusPill tone="warning">Away</StatusPill></div>
            <div className="pulse-row"><span className="avatar teal">KK</span><span><strong>Kagiso’s first week</strong><small>2 onboarding tasks due today</small></span><StatusPill tone="teal">New joiner</StatusPill></div>
            <div className="pulse-row"><span className="avatar violet">PN</span><span><strong>Priya’s work anniversary</strong><small>6 years with the organisation</small></span><StatusPill tone="positive">Milestone</StatusPill></div>
          </div>
        </section>
      </div>

      <section className="boundary-strip">
        <LockKeyhole size={20} aria-hidden="true" />
        <p><strong>Phase 1 demonstration boundary.</strong> Controls shown here are simulated controls and not production-assured. Approval of this demo grants no production, security, compliance, migration or operational approval.</p>
      </section>
    </div>
  );
}

function PeoplePage() {
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('All departments');
  const results = useMemo(() => filterEmployees(employees, query, department), [query, department]);
  const departments = ['All departments', ...Array.from(new Set(employees.map((employee) => employee.department)))];

  return (
    <div className="page-stack">
      <PageHeading eyebrow="People directory" title="Find your people" description="Search a clearly synthetic workforce view by name, employee number, role, team or location." action={<button className="button primary" type="button"><UserPlus size={17} /> Add synthetic employee</button>} />
      <section className="panel directory-panel" aria-labelledby="directory-title">
        <div className="filter-bar">
          <div className="search-field"><Search size={18} aria-hidden="true" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search synthetic employees…" aria-label="Search synthetic employees" />{query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><X size={16} /></button>}</div>
          <select value={department} onChange={(event) => setDepartment(event.target.value)} aria-label="Filter by department">{departments.map((item) => <option key={item}>{item}</option>)}</select>
          <button className="button secondary" type="button" onClick={() => { setQuery(''); setDepartment('All departments'); }}><RefreshCw size={16} /> Reset</button>
        </div>
        <div className="table-summary"><p id="directory-title"><strong>{results.length}</strong> displayed synthetic records</p><span>Reference scenario: 60,000 records</span></div>
        <div className="responsive-table">
          <table>
            <thead><tr><th>Employee</th><th>Role & department</th><th>Location</th><th>Status</th><th><span className="sr-only">Open profile</span></th></tr></thead>
            <tbody>
              {results.map((employee) => (
                <tr key={employee.id}>
                  <td><div className="person-cell"><span className="avatar" style={{ background: employee.accent }}>{employee.initials}</span><span><strong>{employee.name}</strong><small>{employee.employeeNumber}</small></span></div></td>
                  <td><strong className="cell-primary">{employee.role}</strong><small>{employee.department}</small></td>
                  <td><span className="location"><MapPin size={14} />{employee.location}</span></td>
                  <td><StatusPill tone={employee.status === 'Active' ? 'positive' : employee.status === 'On leave' ? 'warning' : 'teal'}>{employee.status}</StatusPill></td>
                  <td><Link className="row-link" to={`/people/${employee.id}`} aria-label={`Open ${employee.name} synthetic profile`}><ChevronRight size={18} /></Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {results.length === 0 && <div className="empty-state"><Search size={26} /><h3>No synthetic records found</h3><p>Try a broader search or reset the department filter.</p></div>}
      </section>
    </div>
  );
}

function ProfilePage() {
  const { id } = useParams();
  const employee = employees.find((item) => item.id === id);
  if (!employee) return <Navigate to="/people" replace />;
  return (
    <div className="page-stack">
      <div className="breadcrumb"><Link to="/people">People</Link><ChevronRight size={14} /><span>{employee.name}</span></div>
      <section className="profile-hero">
        <span className="profile-avatar" style={{ background: employee.accent }}>{employee.initials}</span>
        <div className="profile-title"><div><span className="eyebrow">Synthetic employee profile</span><h1>{employee.name}</h1><p>{employee.role} · {employee.department}</p></div><StatusPill tone={employee.status === 'Active' ? 'positive' : 'warning'}>{employee.status}</StatusPill></div>
        <div className="profile-actions"><button className="button secondary" type="button"><Mail size={16} /> Demo message</button><button className="button primary" type="button">Edit profile</button></div>
      </section>
      <div className="profile-layout">
        <section className="panel profile-details"><div className="panel-heading"><div><span className="eyebrow">Employment</span><h2>Profile details</h2></div></div><dl className="details-grid"><div><dt>Employee number</dt><dd>{employee.employeeNumber}</dd></div><div><dt>Start date</dt><dd>{employee.startDate}</dd></div><div><dt>Tenure</dt><dd>{employee.tenure}</dd></div><div><dt>Manager</dt><dd>{employee.manager}</dd></div><div><dt>Location</dt><dd>{employee.location}</dd></div><div><dt>Employment type</dt><dd>Permanent</dd></div></dl><div className="contact-grid"><span><Mail size={16} />{employee.email}</span><span><Phone size={16} />{employee.phone}</span></div></section>
        <aside className="panel organisation-card"><span className="eyebrow">Organisation</span><h2>Reporting line</h2><div className="org-person"><span className="avatar navy">TN</span><span><small>Reports to</small><strong>{employee.manager}</strong></span></div><span className="org-line" /><div className="org-person current"><span className="avatar" style={{ background: employee.accent }}>{employee.initials}</span><span><small>Current profile</small><strong>{employee.name}</strong></span></div><button className="text-button" type="button"><Network size={16} /> Explore organisation view</button></aside>
      </div>
      <section className="panel"><div className="panel-heading"><div><span className="eyebrow">Recent activity</span><h2>People record timeline</h2></div><span className="evidence-label">Demonstration evidence</span></div><div className="timeline"><div><span /><p><strong>Profile contact details reviewed</strong><small>14 Feb 2026 · Naledi Dube</small></p></div><div><span /><p><strong>Development check-in completed</strong><small>30 Jan 2026 · {employee.manager}</small></p></div><div><span /><p><strong>Role information updated</strong><small>06 Dec 2025 · HR Operations</small></p></div></div></section>
    </div>
  );
}

function LeavePage({ persona, requests, setRequests, notify }: { persona: Persona; requests: LeaveRequest[]; setRequests: React.Dispatch<React.SetStateAction<LeaveRequest[]>>; notify: (message: string) => void }) {
  const [showForm, setShowForm] = useState(false);
  const [type, setType] = useState('Annual leave');
  const [start, setStart] = useState('2026-03-23');
  const [end, setEnd] = useState('2026-03-25');
  const canDecide = persona.role === 'manager' || persona.role === 'hr';

  function submit(event: FormEvent) {
    event.preventDefault();
    const record: LeaveRequest = { id: `LR-${24020 + requests.length}`, employee: persona.name, initials: persona.initials, type, dates: `${start} to ${end}`, days: 3, status: 'Pending' };
    setRequests((current) => [record, ...current]);
    setShowForm(false);
    notify(`${record.id} submitted as a local synthetic leave request.`);
  }

  function decide(id: string, status: 'Approved' | 'Rejected') {
    setRequests((current) => current.map((item) => item.id === id ? { ...item, status } : item));
    notify(`${id} marked ${status.toLowerCase()} in this browser session.`);
  }

  return (
    <div className="page-stack">
      <PageHeading eyebrow="Leave workspace" title="Time away, made clear" description="Submit and review synthetic leave requests with visible local workflow state." action={<button className="button primary" type="button" onClick={() => setShowForm((value) => !value)}><CalendarDays size={17} /> Request leave</button>} />
      {showForm && <form className="panel inline-form" onSubmit={submit}><div className="panel-heading"><div><span className="eyebrow">New request</span><h2>Create synthetic leave request</h2></div><button className="icon-button" type="button" onClick={() => setShowForm(false)} aria-label="Close request form"><X size={18} /></button></div><div className="form-grid"><label>Leave type<select value={type} onChange={(event) => setType(event.target.value)}><option>Annual leave</option><option>Sick leave</option><option>Family responsibility</option><option>Parental leave</option><option>Unpaid leave</option></select></label><label>Start date<input type="date" value={start} onChange={(event) => setStart(event.target.value)} required /></label><label>End date<input type="date" value={end} min={start} onChange={(event) => setEnd(event.target.value)} required /></label></div><label>Reason<textarea defaultValue="Synthetic personal leave request for demonstration." maxLength={500} /></label><div className="form-actions"><button className="button secondary" type="button" onClick={() => setShowForm(false)}>Cancel</button><button className="button primary" type="submit">Submit local request</button></div></form>}
      <div className="leave-summary-grid"><article><span className="metric-icon teal"><CalendarDays size={20} /></span><div><small>Annual balance</small><strong>18.5 days</strong><span>Synthetic entitlement</span></div></article><article><span className="metric-icon orange"><Clock3 size={20} /></span><div><small>Pending requests</small><strong>{requests.filter((item) => item.status === 'Pending').length}</strong><span>Awaiting local action</span></div></article><article><span className="metric-icon navy"><CheckCircle2 size={20} /></span><div><small>Approved this year</small><strong>7 days</strong><span>Across 2 requests</span></div></article></div>
      <section className="panel"><div className="panel-heading"><div><span className="eyebrow">Request history</span><h2>{canDecide ? 'Team leave requests' : 'My leave requests'}</h2></div><select aria-label="Filter leave status"><option>All statuses</option><option>Pending</option><option>Approved</option><option>Rejected</option></select></div><div className="request-list">{requests.map((request) => <article key={request.id} className="request-row"><span className="avatar teal">{request.initials}</span><div className="request-main"><strong>{request.employee}</strong><span>{request.type} · {request.dates}</span><small>{request.id} · {request.days} working days</small></div><StatusPill tone={request.status === 'Approved' ? 'positive' : request.status === 'Rejected' ? 'danger' : 'warning'}>{request.status}</StatusPill>{canDecide && request.status === 'Pending' && <div className="decision-actions"><button type="button" className="approve" onClick={() => decide(request.id, 'Approved')} aria-label={`Approve ${request.id}`}><Check size={16} /></button><button type="button" className="reject" onClick={() => decide(request.id, 'Rejected')} aria-label={`Reject ${request.id}`}><X size={16} /></button></div>}</article>)}</div></section>
    </div>
  );
}

function OnboardingPage({ tasks, setTasks, notify }: { tasks: OnboardingTask[]; setTasks: React.Dispatch<React.SetStateAction<OnboardingTask[]>>; notify: (message: string) => void }) {
  const completed = tasks.filter((task) => task.completed).length;
  const progress = onboardingProgress(completed, tasks.length);
  function toggle(id: string) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, completed: !task.completed } : task));
    notify('Onboarding task state updated locally.');
  }
  return (
    <div className="page-stack">
      <PageHeading eyebrow="Onboarding workspace" title="A confident start for every joiner" description="Track synthetic owners, due dates and completion evidence in one guided plan." action={<button className="button primary" type="button"><UserPlus size={17} /> Create demo plan</button>} />
      <section className="onboarding-hero"><div className="onboarding-person"><span className="profile-avatar teal-bg">KK</span><div><span className="eyebrow light">Active onboarding plan</span><h2>Kagiso Khumalo</h2><p>Data Operations Analyst · Started 03 February 2026</p></div></div><div className="progress-summary"><div><strong>{progress}%</strong><span>{completed} of {tasks.length} tasks complete</span></div><div className="progress-track"><span style={{ width: `${progress}%` }} /></div></div></section>
      <div className="onboarding-layout"><section className="panel"><div className="panel-heading"><div><span className="eyebrow">First 30 days</span><h2>Onboarding checklist</h2></div><StatusPill tone="teal">In progress</StatusPill></div><div className="checklist">{tasks.map((task) => <button type="button" key={task.id} className={`checklist-row ${task.completed ? 'complete' : ''}`} onClick={() => toggle(task.id)}><span className="large-check">{task.completed && <Check size={16} />}</span><span className="checklist-copy"><strong>{task.title}</strong><small><Users size={13} /> {task.owner}</small></span><span className={task.due === 'Today' && !task.completed ? 'due-today' : ''}>{task.completed ? 'Completed' : `Due ${task.due}`}</span></button>)}</div></section><aside className="panel plan-aside"><span className="eyebrow">Plan health</span><h2>On track</h2><div className="health-ring" style={{ '--progress': `${progress * 3.6}deg` } as React.CSSProperties}><span><strong>{progress}%</strong><small>complete</small></span></div><ul><li><CheckCircle2 size={16} /> {completed} tasks complete</li><li><Clock3 size={16} /> {tasks.length - completed} tasks remaining</li><li><CircleAlert size={16} /> 1 needs attention today</li></ul><button className="button secondary wide" type="button">View plan details</button></aside></div>
    </div>
  );
}

function AnalyticsPage({ tenant }: { tenant: Tenant }) {
  const [view, setView] = useState('Department');
  return (
    <div className="page-stack">
      <PageHeading eyebrow="Workforce analytics" title="Insight without the noise" description={`Aggregate synthetic workforce measures for ${tenant.shortName}. Small groups remain suppressed in this concept.`} action={<button className="button secondary" type="button"><FileCheck2 size={17} /> Export demo view</button>} />
      <div className="analytics-summary"><article><small>Total headcount</small><strong>{tenant.id === 'mahlathi' ? '60,000' : '8,450'}</strong><span className="trend positive">↗ 1.8% year on year</span></article><article><small>Average tenure</small><strong>5.8 years</strong><span>Stable this quarter</span></article><article><small>Internal mobility</small><strong>14.2%</strong><span className="trend positive">↗ 2.1 pts</span></article><article><small>Active locations</small><strong>9</strong><span>Across South Africa</span></article></div>
      <div className="analytics-layout"><section className="panel chart-panel"><div className="panel-heading"><div><span className="eyebrow">Composition</span><h2>Headcount by {view.toLowerCase()}</h2></div><select value={view} onChange={(event) => setView(event.target.value)} aria-label="Group analytics"><option>Department</option><option>Location</option><option>Tenure band</option></select></div><div className="bar-chart" aria-label="Synthetic headcount bar chart">{analyticsDepartments.map((group) => <div className="bar-row" key={group.label}><span>{group.label}</span><div><i style={{ width: `${group.percent}%`, background: group.color }} /></div><strong>{formatNumber.format(group.value)}</strong></div>)}</div><div className="chart-footnote"><Database size={15} /> Synthetic dataset generated 17 Feb 2026 · Africa/Johannesburg</div></section><aside className="panel insight-panel"><span className="eyebrow">People signal</span><h2>What stands out</h2><div className="insight-stat"><span className="metric-icon orange"><ArrowUpRight size={20} /></span><div><strong>Technology growth</strong><p>Headcount increased by 8.4% in the synthetic scenario over 12 months.</p></div></div><div className="insight-stat"><span className="metric-icon teal"><Users size={20} /></span><div><strong>Early-career cohort</strong><p>26% of the workforce has under three years of synthetic tenure.</p></div></div><div className="suppression-note"><LockKeyhole size={16} /><p>Groups containing 1–4 synthetic employees display “Suppressed” rather than a number.</p></div></aside></div>
    </div>
  );
}

function AuditPage() {
  const [filter, setFilter] = useState('All outcomes');
  const visible = auditEvents.filter((event) => filter === 'All outcomes' || event.outcome === filter);
  return (
    <div className="page-stack">
      <PageHeading eyebrow="Audit visibility" title="Traceability by design" description="Inspect immutable-looking demonstration events. These records are local fixtures, not production compliance evidence." action={<span className="evidence-label"><ShieldCheck size={15} /> Demonstration evidence</span>} />
      <section className="audit-summary"><div><span className="metric-icon teal"><Activity size={20} /></span><p><strong>1,284</strong><span>Events today</span></p></div><div><span className="metric-icon navy"><CheckCircle2 size={20} /></span><p><strong>1,279</strong><span>Successful outcomes</span></p></div><div><span className="metric-icon orange"><CircleAlert size={20} /></span><p><strong>5</strong><span>Denied actions</span></p></div></section>
      <section className="panel"><div className="filter-bar"><div className="search-field"><Search size={18} /><input placeholder="Search record ID or action…" aria-label="Search audit events" /></div><select value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Filter audit outcomes"><option>All outcomes</option><option>Success</option><option>Denied</option></select><input type="date" defaultValue="2026-02-17" aria-label="Audit date" /></div><div className="responsive-table audit-table"><table><thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Record</th><th>Outcome</th></tr></thead><tbody>{visible.map((event) => <tr key={`${event.time}-${event.record}`}><td><strong className="cell-primary">{event.time}</strong><small>SAST</small></td><td>{event.actor}</td><td>{event.action}</td><td><code>{event.record}</code></td><td><StatusPill tone={event.outcome === 'Success' ? 'positive' : 'danger'}>{event.outcome}</StatusPill></td></tr>)}</tbody></table></div></section>
      <section className="boundary-strip warning"><ShieldCheck size={20} /><p><strong>Evidence boundary.</strong> Displayed audit events are synthetic demonstration evidence and do not constitute production compliance, assurance or legal approval.</p></section>
    </div>
  );
}

function CoexistencePage({ notify }: { notify: (message: string) => void }) {
  const [running, setRunning] = useState(false);
  const [reconciled, setReconciled] = useState(false);
  function reconcile() {
    setRunning(true);
    window.setTimeout(() => {
      setRunning(false);
      setReconciled(true);
      notify('Local reconciliation completed with synthetic fixtures only.');
    }, 650);
  }
  return (
    <div className="page-stack">
      <section className="coexistence-hero"><div><span className="disconnect-badge"><Unplug size={15} /> Disconnected from Workday</span><h1>Coexist with confidence.<br /><em>Transition with evidence.</em></h1><p>A local simulation of staged mapping, reconciliation and governance gates. No external endpoint, credential or live employee record is used.</p><button className="button orange" type="button" onClick={reconcile} disabled={running}>{running ? <><RefreshCw className="spin" size={17} /> Running local check…</> : <><Play size={17} /> Run synthetic reconciliation</>}</button></div><div className="coexistence-visual" aria-hidden="true"><div className="system-node source"><span>WD</span><strong>Workday</strong><small>Disconnected source</small></div><div className="flow-line"><span /><span /><span /><ArrowRight size={20} /></div><div className="system-node target"><PlaceholderLogo compact /><strong>Regime</strong><small>Phase 1 target concept</small></div></div></section>
      <section aria-labelledby="stages-title"><div className="section-title-row"><div><span className="eyebrow">Staged approach</span><h2 id="stages-title">Coexistence journey</h2></div><span className="updated-label"><LockKeyhole size={14} /> Future production scope requires governance</span></div><div className="stage-grid">{coexistenceStages.map((stage) => <article key={stage.id} className={stage.state === 'Active' ? 'active' : ''}><div className="stage-top"><span>{stage.number}</span><StatusPill tone={stage.state === 'Complete' ? 'positive' : stage.state === 'Active' ? 'teal' : 'neutral'}>{stage.state}</StatusPill></div><h3>{stage.title}</h3><p>{stage.detail}</p></article>)}</div></section>
      <div className="coexistence-grid"><section className="panel"><div className="panel-heading"><div><span className="eyebrow">Synthetic reconciliation</span><h2>{reconciled ? 'Latest local result' : 'Ready to reconcile'}</h2></div>{reconciled && <span className="updated-label"><CheckCircle2 size={14} /> Completed now</span>}</div><div className="recon-total"><div><small>Total synthetic records</small><strong>{reconciled ? '60,000' : '—'}</strong></div><div className="recon-score"><span style={{ '--score': reconciled ? '356deg' : '0deg' } as React.CSSProperties}><strong>{reconciled ? '98.9%' : '0%'}</strong></span><small>Matched</small></div></div><div className="recon-grid"><div><span className="dot matched" /><small>Matched</small><strong>{reconciled ? '59,340' : '—'}</strong></div><div><span className="dot unmatched" /><small>Unmatched</small><strong>{reconciled ? '410' : '—'}</strong></div><div><span className="dot conflict" /><small>Conflicting</small><strong>{reconciled ? '192' : '—'}</strong></div><div><span className="dot rejected" /><small>Rejected</small><strong>{reconciled ? '58' : '—'}</strong></div></div></section><aside className="panel mapping-panel"><div className="panel-heading"><div><span className="eyebrow">Mapping preview</span><h2>Source to target</h2></div><StatusPill tone="teal">Simulated mapping data</StatusPill></div><div className="mapping-list"><div><code>Worker_ID</code><ArrowRight size={15} /><code>employeeNumber</code><CheckCircle2 size={16} /></div><div><code>Business_Title</code><ArrowRight size={15} /><code>positionTitle</code><CheckCircle2 size={16} /></div><div><code>Supervisory_Org</code><ArrowRight size={15} /><code>department</code><CircleAlert size={16} /></div><div><code>Location_Ref</code><ArrowRight size={15} /><code>location</code><CheckCircle2 size={16} /></div></div></aside></div>
      <section className="boundary-strip warning"><Fingerprint size={20} /><p><strong>Production migration is separately governed future scope.</strong> Live extraction, cutover, rollback execution, decommissioning and Workday APIs are unavailable in this demo and require validation, reconciliation, approval and rollback gates.</p></section>
    </div>
  );
}

function DemoApplication() {
  const [context, setContext] = useState<{ tenant: Tenant; persona: Persona } | null>(null);
  const [notice, setNotice] = useState<Notice>(null);
  const [leaveRequests, setLeaveRequests] = useState(initialLeaveRequests);
  const [onboardingTasks, setOnboardingTasks] = useState(initialOnboardingTasks);

  function notify(message: string) {
    setNotice({ id: Date.now(), message });
  }

  if (!context) return <ContextSelection onStart={(tenant, persona) => setContext({ tenant, persona })} />;

  return (
    <ApplicationShell
      tenant={context.tenant}
      persona={context.persona}
      notice={notice}
      clearNotice={() => setNotice(null)}
      onContextChange={(tenant, persona) => {
        setNotice(null);
        setContext({ tenant, persona });
        notify(`Context changed to ${tenant.shortName} as ${persona.title}.`);
      }}
    >
      <Routes>
        <Route path="/" element={<OverviewPage tenant={context.tenant} persona={context.persona} />} />
        <Route path="/people" element={<PeoplePage />} />
        <Route path="/people/:id" element={<ProfilePage />} />
        <Route path="/leave" element={<LeavePage persona={context.persona} requests={leaveRequests} setRequests={setLeaveRequests} notify={notify} />} />
        <Route path="/onboarding" element={<OnboardingPage tasks={onboardingTasks} setTasks={setOnboardingTasks} notify={notify} />} />
        <Route path="/analytics" element={<AnalyticsPage tenant={context.tenant} />} />
        <Route path="/audit" element={<AuditPage />} />
        <Route path="/coexistence" element={<CoexistencePage notify={notify} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ApplicationShell>
  );
}

export function App() {
  return <HashRouter><DemoApplication /></HashRouter>;
}
