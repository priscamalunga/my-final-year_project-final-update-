// src/pages/Announcements.tsx
import React, { useState, useEffect, useCallback } from 'react';
import announcementService, { Announcement, SendAnnouncementRequest } from '@/services/announcementService';
import employeeService, { Employee } from '@/services/employeeService';
import { useToast } from '@/hooks/use-toast';

// ── Types ─────────────────────────────────────────────────────────────────────

type ActiveTab = 'all' | 'important' | 'jobs' | 'meetings';
type ModalType = 'general' | 'meeting' | 'job' | null;

const TABS: { id: ActiveTab; label: string }[] = [
  { id: 'all',       label: 'All announcements' },
  { id: 'important', label: 'Important' },
  { id: 'jobs',      label: 'Job postings' },
  { id: 'meetings',  label: 'Meetings' },
];

const PRIORITY_COLORS: Record<string, string> = {
  HIGH:   'bg-red-100 text-red-800',
  URGENT: 'bg-red-100 text-red-800',
  MEDIUM: 'bg-yellow-100 text-yellow-800',
  LOW:    'bg-green-100 text-green-800',
  NORMAL: 'bg-green-100 text-green-800',
};

const TYPE_COLORS: Record<string, string> = {
  MEETING:    'bg-amber-100 text-amber-800',
  JOB_POSTING:'bg-emerald-100 text-emerald-800',
  LOAN_REQUEST:'bg-purple-100 text-purple-800',
};

// ── Empty forms ───────────────────────────────────────────────────────────────

const emptyGeneral = {
  title: '', message: '', priority: 'NORMAL', announcementType: 'GENERAL',
  targetType: 'ALL' as 'ALL' | 'SPECIFIC' | 'BRANCH',
  selectedBranch: '',
};

const emptyMeeting = {
  title: '', message: '', meetingDate: '', meetingDuration: '60',
  meetingLocation: '', meetingLink: '', meetingType: 'GENERAL',
  targetType: 'ALL' as 'ALL' | 'SPECIFIC',
};

const emptyJob = {
  title: '', message: '', jobPosition: '', jobDepartment: '',
  jobLocation: '', jobType: 'Full-time', salaryRange: '',
  applicationDeadline: '', positionsAvailable: '1',
  qualifications: '', responsibilities: '',
};

// ── Helpers ───────────────────────────────────────────────────────────────────

const isImportant = (a: Announcement) => !!(a.isImportant ?? a.important ?? false);

const fmt = (d?: string | null) => {
  if (!d) return 'N/A';
  try {
    return new Date(d).toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  } catch { return d; }
};

const typeLabel = (t?: string | null) =>
  t ? t.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, c => c.toUpperCase()) : null;

const priorityColor = (p?: string | null) =>
  PRIORITY_COLORS[(p ?? '').toUpperCase()] ?? 'bg-gray-100 text-gray-700';

const typeColor = (t?: string | null) =>
  TYPE_COLORS[(t ?? '').toUpperCase()] ?? 'bg-blue-50 text-blue-700';

// ── Main Component ────────────────────────────────────────────────────────────

const Announcements: React.FC = () => {
  const { toast } = useToast();

  // List state
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading,       setLoading]       = useState(true);
  const [error,         setError]         = useState<string | null>(null);
  const [activeTab,     setActiveTab]     = useState<ActiveTab>('all');

  // Detail modal
  const [selected,  setSelected]  = useState<Announcement | null>(null);
  const [detailOpen,setDetailOpen]= useState(false);

  // Stats
  const [stats, setStats] = useState({ total: 0, jobs: 0, meetings: 0, pendingLoans: 0 });

  // Compose modals
  const [modal,       setModal]       = useState<ModalType>(null);
  const [submitting,  setSubmitting]  = useState(false);

  // Employee picker (used by general + meeting modals)
  const [allEmployees,    setAllEmployees]    = useState<Employee[]>([]);
  const [empSearch,       setEmpSearch]       = useState('');
  const [selectedEmps,    setSelectedEmps]    = useState<Employee[]>([]);

  // Forms
  const [generalForm, setGeneralForm] = useState({ ...emptyGeneral });
  const [meetingForm, setMeetingForm] = useState({ ...emptyMeeting });
  const [jobForm,     setJobForm]     = useState({ ...emptyJob });

  // ── Fetch ───────────────────────────────────────────────────────────────────

  const fetchList = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      let data: Announcement[] = [];
      switch (activeTab) {
        case 'important': data = await announcementService.getImportantAnnouncements(); break;
        case 'jobs':      data = await announcementService.getActiveJobPostings();      break;
        case 'meetings':  data = await announcementService.getUpcomingMeetings();       break;
        default:          data = await announcementService.getAllAnnouncements();        break;
      }
      setAnnouncements(Array.isArray(data) ? data.filter(Boolean) : []);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg.includes('boolean') || msg.includes('isActive')
        ? 'Some announcements have data issues. Contact your administrator.'
        : 'Failed to load announcements. Please try again.');
    } finally { setLoading(false); }
  }, [activeTab]);

  const fetchStats = useCallback(async () => {
    try {
      const s = await announcementService.getStatistics() as Record<string, number>;
      setStats({
        total:        s.total        ?? 0,
        jobs:         s.jobPostings  ?? 0,
        meetings:     s.meetings     ?? 0,
        pendingLoans: s.pendingLoans ?? 0,
      });
    } catch { /* silent */ }
  }, []);

  const fetchEmployees = useCallback(async () => {
    try { setAllEmployees(await employeeService.getAllEmployees()); } catch { /* silent */ }
  }, []);

  useEffect(() => { fetchList(); },     [fetchList]);
  useEffect(() => { fetchStats(); },    [fetchStats]);
  useEffect(() => { fetchEmployees(); }, [fetchEmployees]);

  // Keyboard close
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setDetailOpen(false); setModal(null); }
    };
    document.addEventListener('keydown', fn);
    return () => document.removeEventListener('keydown', fn);
  }, []);

  // ── Employee picker helpers ─────────────────────────────────────────────────

  const filteredEmps = allEmployees.filter(e => {
    const q = empSearch.toLowerCase();
    return !selectedEmps.find(s => s.employeeId === e.employeeId) &&
      (`${e.firstName} ${e.lastName}`.toLowerCase().includes(q) ||
       e.email?.toLowerCase().includes(q));
  }).slice(0, 6);

  const addEmp    = (emp: Employee) => setSelectedEmps(prev => [...prev, emp]);
  const removeEmp = (id: number)    => setSelectedEmps(prev => prev.filter(e => e.employeeId !== id));

  // ── Build targets from form ─────────────────────────────────────────────────

  const buildTargets = (targetType: string, selectedBranch = ''): SendAnnouncementRequest['targets'] => {
    if (targetType === 'ALL')      return [{ targetType: 'ALL' }];
    if (targetType === 'BRANCH')   return [{ targetType: 'BRANCH', targetValue: selectedBranch }];
    if (targetType === 'SPECIFIC') return selectedEmps.map(e => ({ targetType: 'USER', targetValue: String(e.employeeId) }));
    return [{ targetType: 'ALL' }];
  };

  // ── Send general announcement ───────────────────────────────────────────────

  const sendGeneral = async () => {
    if (!generalForm.title.trim() || !generalForm.message.trim()) {
      toast({ title: 'Required', description: 'Title and message are required.', variant: 'destructive' }); return;
    }
    if (generalForm.targetType === 'SPECIFIC' && selectedEmps.length === 0) {
      toast({ title: 'Required', description: 'Select at least one recipient.', variant: 'destructive' }); return;
    }
    setSubmitting(true);
    try {
      await announcementService.createAndSend({
        title:    generalForm.title,
        message:  generalForm.message,
        priority: generalForm.priority,
        status:   'SENT',
        targets:  buildTargets(generalForm.targetType, generalForm.selectedBranch),
        channels: ['EMAIL', 'IN_APP'],
      });
      toast({ title: 'Announcement sent!', description: `Dispatched to ${generalForm.targetType === 'ALL' ? 'all employees' : `${selectedEmps.length} employee(s)`}.` });
      setModal(null);
      setGeneralForm({ ...emptyGeneral });
      setSelectedEmps([]);
      await fetchList(); await fetchStats();
    } catch (err: unknown) {
      toast({ title: 'Error', description: (err as Error).message, variant: 'destructive' });
    } finally { setSubmitting(false); }
  };

  // ── Schedule meeting ────────────────────────────────────────────────────────

  const sendMeeting = async () => {
    if (!meetingForm.title.trim() || !meetingForm.meetingDate) {
      toast({ title: 'Required', description: 'Title and meeting date are required.', variant: 'destructive' }); return;
    }
    setSubmitting(true);
    try {
      const ann = await announcementService.createMeetingAnnouncement({
        title:           meetingForm.title,
        message:         meetingForm.message,
        announcementType:'MEETING',
        meetingDate:     meetingForm.meetingDate,
        meetingDuration: meetingForm.meetingDuration ? Number(meetingForm.meetingDuration) : undefined,
        meetingLocation: meetingForm.meetingLocation || undefined,
        meetingLink:     meetingForm.meetingLink     || undefined,
        meetingType:     meetingForm.meetingType     || undefined,
        priority:        'NORMAL',
        status:          'DRAFT',
      });
      // Now send invites
      if (ann.announcementId) {
        await announcementService.sendExisting(ann.announcementId, ['EMAIL', 'IN_APP']);
      }
      toast({ title: 'Meeting scheduled!', description: 'Invites sent to recipients.' });
      setModal(null);
      setMeetingForm({ ...emptyMeeting });
      setSelectedEmps([]);
      await fetchList(); await fetchStats();
    } catch (err: unknown) {
      toast({ title: 'Error', description: (err as Error).message, variant: 'destructive' });
    } finally { setSubmitting(false); }
  };

  // ── Post job ────────────────────────────────────────────────────────────────

  const postJob = async () => {
    if (!jobForm.jobPosition.trim() || !jobForm.title.trim()) {
      toast({ title: 'Required', description: 'Title and position are required.', variant: 'destructive' }); return;
    }
    setSubmitting(true);
    try {
      await announcementService.createJobPosting({
        title:               jobForm.title,
        message:             jobForm.message,
        announcementType:    'JOB_POSTING',
        jobPosition:         jobForm.jobPosition,
        jobDepartment:       jobForm.jobDepartment    || undefined,
        jobLocation:         jobForm.jobLocation      || undefined,
        jobType:             jobForm.jobType          || undefined,
        salaryRange:         jobForm.salaryRange      || undefined,
        applicationDeadline: jobForm.applicationDeadline || undefined,
        positionsAvailable:  jobForm.positionsAvailable ? Number(jobForm.positionsAvailable) : undefined,
        qualifications:      jobForm.qualifications   || undefined,
        responsibilities:    jobForm.responsibilities || undefined,
        priority:            'NORMAL',
        status:              'DRAFT',
      });
      toast({ title: 'Job posting published!', description: 'Visible to all employees.' });
      setModal(null);
      setJobForm({ ...emptyJob });
      await fetchList(); await fetchStats();
    } catch (err: unknown) {
      toast({ title: 'Error', description: (err as Error).message, variant: 'destructive' });
    } finally { setSubmitting(false); }
  };

  // ── Loading / Error states ──────────────────────────────────────────────────

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-64 gap-3">
      <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      <p className="text-sm text-gray-500">Loading announcements…</p>
    </div>
  );

  if (error) return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 flex items-start gap-3">
        <span className="text-red-500 text-xl mt-0.5">⚠</span>
        <div>
          <p className="font-semibold text-red-800">Unable to load announcements</p>
          <p className="text-sm text-red-700 mt-1">{error}</p>
          <button onClick={fetchList} className="mt-3 px-4 py-2 bg-red-600 text-white text-sm rounded-md hover:bg-red-700">
            Try again
          </button>
        </div>
      </div>
    </div>
  );

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Announcements</h1>
          <p className="text-sm text-gray-500 mt-1">Compose and manage workforce communications</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => { setModal('meeting'); setSelectedEmps([]); }}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white hover:bg-gray-50 font-medium"
          >
            📅 Schedule meeting
          </button>
          <button
            onClick={() => { setModal('job'); }}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white hover:bg-gray-50 font-medium"
          >
            💼 Post job
          </button>
          <button
            onClick={() => { setModal('general'); setSelectedEmps([]); }}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            + New announcement
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Total sent',    value: stats.total },
          { label: 'Job postings',  value: stats.jobs },
          { label: 'Meetings',      value: stats.meetings },
          { label: 'Pending loans', value: stats.pendingLoans },
        ].map(s => (
          <div key={s.label} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
            <p className="text-xs text-gray-400 uppercase tracking-wide">{s.label}</p>
            <p className="text-2xl font-semibold mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex gap-6">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={[
                'py-2 border-b-2 text-sm font-medium transition-colors',
                activeTab === t.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700',
              ].join(' ')}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </div>

      {/* List */}
      <div className="space-y-3">
        {announcements.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-xl">
            <p className="text-gray-400 text-sm">No announcements found</p>
          </div>
        ) : announcements.map(ann => (
          <div
            key={ann.announcementId ?? `ann-${ann.title}-${ann.sentAt}`}
            role="button"
            tabIndex={0}
            onClick={() => { setSelected(ann); setDetailOpen(true); }}
            onKeyDown={e => e.key === 'Enter' && (setSelected(ann), setDetailOpen(true))}
            className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 mb-2">
                  {isImportant(ann) && (
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">Important</span>
                  )}
                  {ann.priority && (
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityColor(ann.priority)}`}>
                      {ann.priority} priority
                    </span>
                  )}
                  {ann.announcementType && (
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${typeColor(ann.announcementType)}`}>
                      {typeLabel(ann.announcementType)}
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1 truncate">{ann.title}</h3>
                <p className="text-xs text-gray-500 line-clamp-2">
                  {ann.message ?? ann.content ?? ''}
                </p>
                {ann.meetingDate && (
                  <p className="text-xs text-gray-400 mt-1">Meeting: {fmt(ann.meetingDate)}</p>
                )}
                {ann.jobPosition && (
                  <p className="text-xs text-gray-400 mt-1">
                    Position: {ann.jobPosition}{ann.jobLocation ? ` · ${ann.jobLocation}` : ''}
                  </p>
                )}
                <p className="text-xs text-gray-300 mt-2">
                  Posted {fmt(ann.sentAt ?? ann.createdAt)}{ann.sentBy ? ` · by ${ann.sentBy}` : ''}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Detail modal ──────────────────────────────────────────────────── */}
      {detailOpen && selected && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={e => e.target === e.currentTarget && setDetailOpen(false)}
          role="dialog" aria-modal="true"
        >
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-start">
              <h2 className="text-lg font-semibold pr-4">{selected.title}</h2>
              <button onClick={() => setDetailOpen(false)} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-1.5 mb-4">
                {isImportant(selected) && <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">Important</span>}
                {selected.priority && <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityColor(selected.priority)}`}>{selected.priority} priority</span>}
                {selected.announcementType && <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${typeColor(selected.announcementType)}`}>{typeLabel(selected.announcementType)}</span>}
              </div>
              <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{selected.message ?? selected.content ?? ''}</p>

              {selected.jobPosition && (
                <div className="mt-6 border-t pt-4">
                  <h3 className="font-semibold text-gray-900 mb-3 text-sm">Job details</h3>
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                    {([
                      ['Position',             selected.jobPosition],
                      ['Department',           selected.jobDepartment],
                      ['Location',             selected.jobLocation],
                      ['Job type',             selected.jobType],
                      ['Salary range',         selected.salaryRange],
                      ['Application deadline', fmt(selected.applicationDeadline)],
                      ['Positions available',  selected.positionsAvailable?.toString()],
                    ] as [string, string | undefined][]).filter(([, v]) => v).map(([l, v]) => (
                      <React.Fragment key={l}>
                        <dt className="text-gray-400">{l}:</dt>
                        <dd className="text-gray-900">{v}</dd>
                      </React.Fragment>
                    ))}
                  </dl>
                  {selected.qualifications && <div className="mt-3"><p className="text-xs text-gray-400 font-medium mb-1">Qualifications</p><p className="text-sm text-gray-700 whitespace-pre-wrap">{selected.qualifications}</p></div>}
                  {selected.responsibilities && <div className="mt-3"><p className="text-xs text-gray-400 font-medium mb-1">Responsibilities</p><p className="text-sm text-gray-700 whitespace-pre-wrap">{selected.responsibilities}</p></div>}
                </div>
              )}

              {selected.meetingDate && (
                <div className="mt-6 border-t pt-4">
                  <h3 className="font-semibold text-gray-900 mb-3 text-sm">Meeting details</h3>
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                    <dt className="text-gray-400">Date:</dt><dd>{fmt(selected.meetingDate)}</dd>
                    {selected.meetingDuration != null && <><dt className="text-gray-400">Duration:</dt><dd>{selected.meetingDuration} minutes</dd></>}
                    <dt className="text-gray-400">Location:</dt><dd>{selected.meetingLocation ?? 'Online'}</dd>
                    {selected.meetingLink && (
                      <><dt className="text-gray-400">Link:</dt><dd><a href={selected.meetingLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline" onClick={e => e.stopPropagation()}>Join meeting</a></dd></>
                    )}
                  </dl>
                </div>
              )}

              <div className="mt-6 pt-4 border-t text-xs text-gray-300">
                Posted {fmt(selected.sentAt ?? selected.createdAt)}{selected.sentBy ? ` by ${selected.sentBy}` : ''}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── General announcement modal ────────────────────────────────────── */}
      {modal === 'general' && (
        <ComposeModal title="New announcement" onClose={() => setModal(null)}>
          <Field label="Title *">
            <input value={generalForm.title} onChange={e => setGeneralForm(f => ({ ...f, title: e.target.value }))} placeholder="e.g. Important update for all staff" className={INPUT} />
          </Field>
          <Field label="Message *">
            <textarea value={generalForm.message} onChange={e => setGeneralForm(f => ({ ...f, message: e.target.value }))} rows={4} placeholder="Write your announcement…" className={INPUT} />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Priority">
              <select value={generalForm.priority} onChange={e => setGeneralForm(f => ({ ...f, priority: e.target.value }))} className={INPUT}>
                <option value="NORMAL">Normal</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="URGENT">Urgent</option>
              </select>
            </Field>
            <Field label="Send to">
              <select value={generalForm.targetType} onChange={e => setGeneralForm(f => ({ ...f, targetType: e.target.value as typeof f.targetType }))} className={INPUT}>
                <option value="ALL">All employees</option>
                <option value="BRANCH">By branch</option>
                <option value="SPECIFIC">Specific employees</option>
              </select>
            </Field>
          </div>

          {generalForm.targetType === 'BRANCH' && (
            <Field label="Branch">
              <select value={generalForm.selectedBranch} onChange={e => setGeneralForm(f => ({ ...f, selectedBranch: e.target.value }))} className={INPUT}>
                <option value="">Select branch…</option>
                {['Nyabugogo (Main Hub)', 'Musanze', 'Huye', 'Rubavu', 'Rusizi (Kamembe)'].map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </Field>
          )}

          {generalForm.targetType === 'SPECIFIC' && (
            <EmployeePicker
              allEmployees={allEmployees}
              selected={selectedEmps}
              search={empSearch}
              filtered={filteredEmps}
              onSearch={setEmpSearch}
              onAdd={addEmp}
              onRemove={removeEmp}
            />
          )}

          {generalForm.targetType === 'ALL' && (
            <InfoBox>This will send an email to every employee saved in the system ({allEmployees.length} employees).</InfoBox>
          )}

          <ModalFooter onClose={() => setModal(null)} onSubmit={sendGeneral} submitting={submitting} submitLabel="Send announcement" />
        </ComposeModal>
      )}

      {/* ── Meeting modal ─────────────────────────────────────────────────── */}
      {modal === 'meeting' && (
        <ComposeModal title="Schedule a meeting" onClose={() => setModal(null)}>
          <Field label="Meeting title *">
            <input value={meetingForm.title} onChange={e => setMeetingForm(f => ({ ...f, title: e.target.value }))} placeholder="e.g. Monthly branch managers sync" className={INPUT} />
          </Field>
          <Field label="Description / agenda">
            <textarea value={meetingForm.message} onChange={e => setMeetingForm(f => ({ ...f, message: e.target.value }))} rows={3} placeholder="Meeting agenda and details…" className={INPUT} />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date & time *">
              <input type="datetime-local" value={meetingForm.meetingDate} onChange={e => setMeetingForm(f => ({ ...f, meetingDate: e.target.value }))} className={INPUT} />
            </Field>
            <Field label="Duration (minutes)">
              <input type="number" value={meetingForm.meetingDuration} onChange={e => setMeetingForm(f => ({ ...f, meetingDuration: e.target.value }))} placeholder="60" className={INPUT} />
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Location">
              <input value={meetingForm.meetingLocation} onChange={e => setMeetingForm(f => ({ ...f, meetingLocation: e.target.value }))} placeholder="Room / address / Online" className={INPUT} />
            </Field>
            <Field label="Meeting link">
              <input value={meetingForm.meetingLink} onChange={e => setMeetingForm(f => ({ ...f, meetingLink: e.target.value }))} placeholder="https://zoom.us/…" className={INPUT} />
            </Field>
          </div>
          <Field label="Send invites to">
            <select value={meetingForm.targetType} onChange={e => setMeetingForm(f => ({ ...f, targetType: e.target.value as typeof f.targetType }))} className={INPUT}>
              <option value="ALL">All employees</option>
              <option value="SPECIFIC">Specific employees</option>
            </select>
          </Field>
          {meetingForm.targetType === 'SPECIFIC' && (
            <EmployeePicker
              allEmployees={allEmployees}
              selected={selectedEmps}
              search={empSearch}
              filtered={filteredEmps}
              onSearch={setEmpSearch}
              onAdd={addEmp}
              onRemove={removeEmp}
            />
          )}
          <InfoBox>Each recipient will receive a meeting invitation email with the date, location, and join link.</InfoBox>
          <ModalFooter onClose={() => setModal(null)} onSubmit={sendMeeting} submitting={submitting} submitLabel="Schedule & send invites" />
        </ComposeModal>
      )}

      {/* ── Job posting modal ─────────────────────────────────────────────── */}
      {modal === 'job' && (
        <ComposeModal title="Post a job opening" onClose={() => setModal(null)}>
          <Field label="Announcement title *">
            <input value={jobForm.title} onChange={e => setJobForm(f => ({ ...f, title: e.target.value }))} placeholder="e.g. We're hiring — Senior Driver" className={INPUT} />
          </Field>
          <Field label="Job position *">
            <input value={jobForm.jobPosition} onChange={e => setJobForm(f => ({ ...f, jobPosition: e.target.value }))} placeholder="e.g. Senior Driver" className={INPUT} />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Department">
              <input value={jobForm.jobDepartment} onChange={e => setJobForm(f => ({ ...f, jobDepartment: e.target.value }))} placeholder="e.g. Operations" className={INPUT} />
            </Field>
            <Field label="Branch / location">
              <select value={jobForm.jobLocation} onChange={e => setJobForm(f => ({ ...f, jobLocation: e.target.value }))} className={INPUT}>
                <option value="">Select…</option>
                {['Nyabugogo (Main Hub)', 'Musanze', 'Huye', 'Rubavu', 'Rusizi (Kamembe)'].map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </Field>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Field label="Job type">
              <select value={jobForm.jobType} onChange={e => setJobForm(f => ({ ...f, jobType: e.target.value }))} className={INPUT}>
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
                <option>Intern</option>
              </select>
            </Field>
            <Field label="Positions">
              <input type="number" value={jobForm.positionsAvailable} onChange={e => setJobForm(f => ({ ...f, positionsAvailable: e.target.value }))} className={INPUT} min="1" />
            </Field>
            <Field label="Deadline">
              <input type="date" value={jobForm.applicationDeadline} onChange={e => setJobForm(f => ({ ...f, applicationDeadline: e.target.value }))} className={INPUT} />
            </Field>
          </div>
          <Field label="Salary range">
            <input value={jobForm.salaryRange} onChange={e => setJobForm(f => ({ ...f, salaryRange: e.target.value }))} placeholder="e.g. RWF 200,000 – 350,000" className={INPUT} />
          </Field>
          <Field label="Qualifications">
            <textarea value={jobForm.qualifications} onChange={e => setJobForm(f => ({ ...f, qualifications: e.target.value }))} rows={3} placeholder="Required qualifications and experience…" className={INPUT} />
          </Field>
          <Field label="Responsibilities">
            <textarea value={jobForm.responsibilities} onChange={e => setJobForm(f => ({ ...f, responsibilities: e.target.value }))} rows={3} placeholder="Key responsibilities…" className={INPUT} />
          </Field>
          <Field label="Additional notes">
            <textarea value={jobForm.message} onChange={e => setJobForm(f => ({ ...f, message: e.target.value }))} rows={2} placeholder="Any extra information…" className={INPUT} />
          </Field>
          <InfoBox>This posting will be visible to all employees in the Job postings tab. No emails are sent automatically — use New announcement if you want to notify employees.</InfoBox>
          <ModalFooter onClose={() => setModal(null)} onSubmit={postJob} submitting={submitting} submitLabel="Publish job posting" />
        </ComposeModal>
      )}
    </div>
  );
};

// ── Shared sub-components ─────────────────────────────────────────────────────

const INPUT = 'w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white';

const Field: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="mb-3">
    <label className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
    {children}
  </div>
);

const InfoBox: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 text-xs text-blue-700 mb-3">{children}</div>
);

const ComposeModal: React.FC<{ title: string; onClose: () => void; children: React.ReactNode }> = ({ title, onClose, children }) => (
  <div
    className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
    onClick={e => e.target === e.currentTarget && onClose()}
    role="dialog" aria-modal="true"
  >
    <div className="bg-white rounded-xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
      <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center">
        <h2 className="text-base font-semibold">{title}</h2>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
      </div>
      <div className="px-6 py-5">{children}</div>
    </div>
  </div>
);

const ModalFooter: React.FC<{
  onClose: () => void;
  onSubmit: () => void;
  submitting: boolean;
  submitLabel: string;
}> = ({ onClose, onSubmit, submitting, submitLabel }) => (
  <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-gray-100">
    <button onClick={onClose} className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white hover:bg-gray-50">Cancel</button>
    <button onClick={onSubmit} disabled={submitting} className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 font-medium">
      {submitting ? 'Sending…' : submitLabel}
    </button>
  </div>
);

const EmployeePicker: React.FC<{
  allEmployees: Employee[];
  selected: Employee[];
  search: string;
  filtered: Employee[];
  onSearch: (q: string) => void;
  onAdd: (e: Employee) => void;
  onRemove: (id: number) => void;
}> = ({ selected, search, filtered, onSearch, onAdd, onRemove }) => (
  <div className="mb-3">
    <label className="block text-xs font-medium text-gray-500 mb-1">Search employees</label>
    <input
      value={search}
      onChange={e => onSearch(e.target.value)}
      placeholder="Search by name or email…"
      className={`w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white mb-2`}
    />
    {search && filtered.length > 0 && (
      <div className="border border-gray-100 rounded-lg overflow-hidden mb-2 divide-y divide-gray-50">
        {filtered.map(emp => (
          <div key={emp.employeeId} className="flex items-center justify-between px-3 py-2 hover:bg-gray-50">
            <div>
              <p className="text-sm font-medium">{emp.firstName} {emp.lastName}</p>
              <p className="text-xs text-gray-400">{emp.email}</p>
            </div>
            <button onClick={() => onAdd(emp)} className="text-xs text-blue-600 hover:text-blue-800 font-medium">+ Add</button>
          </div>
        ))}
      </div>
    )}
    {selected.length > 0 && (
      <div className="flex flex-wrap gap-1.5">
        {selected.map(emp => (
          <span key={emp.employeeId} className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
            {emp.firstName} {emp.lastName}
            <button onClick={() => onRemove(emp.employeeId)} className="text-blue-400 hover:text-blue-600 ml-0.5">&times;</button>
          </span>
        ))}
      </div>
    )}
    {selected.length === 0 && <p className="text-xs text-gray-300">No recipients selected yet.</p>}
  </div>
);

export default Announcements;