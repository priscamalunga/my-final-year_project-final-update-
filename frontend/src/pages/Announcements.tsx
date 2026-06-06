// import { useEffect, useMemo, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import announcementService, { Announcement } from "@/services/announcementService";
// import { useAuth } from "@/contexts/AuthContext";
// import { useToast } from "@/hooks/use-toast";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import {
//   Megaphone, RefreshCw, Plus, Search, Video, AlertCircle,
//   Briefcase, Mail, ExternalLink, Calendar, Clock, MapPin, Users,
// } from "lucide-react";
// import {
//   buildInboxSubject,
//   buildInboxSnippet,
//   formatInboxDate,
//   formatDetailDate,
//   getAnnouncementIcon,
//   isUrgent,
// } from "@/lib/announcementFormat";

// const IconBadge = ({ kind }: { kind: ReturnType<typeof getAnnouncementIcon> }) => {
//   const base = "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold";
//   switch (kind) {
//     case "meeting":
//       return (
//         <div className={`${base} bg-primary/15 text-primary`}>
//           <Video className="w-5 h-5" />
//         </div>
//       );
//     case "urgent":
//       return (
//         <div className={`${base} bg-red-100 text-red-600`}>
//           <AlertCircle className="w-5 h-5" />
//         </div>
//       );
//     case "job":
//       return (
//         <div className={`${base} bg-purple-100 text-purple-700`}>
//           <Briefcase className="w-5 h-5" />
//         </div>
//       );
//     default:
//       return (
//         <div className={`${base} bg-muted text-muted-foreground`}>
//           <Megaphone className="w-5 h-5" />
//         </div>
//       );
//   }
// };

// const Announcements = () => {
//   const { user } = useAuth();
//   const navigate = useNavigate();
//   const { toast } = useToast();
//   const canCreate = user?.role === "admin" || user?.roles?.includes("HR");

//   const [announcements, setAnnouncements] = useState<Announcement[]>([]);
//   const [selected, setSelected] = useState<Announcement | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [searchQ, setSearchQ] = useState("");
//   const [typeFilter, setTypeFilter] = useState("all");

//   const fetchAnnouncements = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const data = await announcementService.getAllAnnouncements();
//       setAnnouncements(Array.isArray(data) ? data : []);
//     } catch (err: unknown) {
//       setError("Unable to load announcements. Please try again.");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchAnnouncements();
//   }, []);

//   const visibleAnnouncements = useMemo(() => {
//     let list = [...announcements].sort((a, b) => {
//       const aDate = a.sentAt ? new Date(a.sentAt).getTime() : 0;
//       const bDate = b.sentAt ? new Date(b.sentAt).getTime() : 0;
//       return bDate - aDate;
//     });

//     if (typeFilter !== "all") {
//       list = list.filter(a => (a.announcementType || "GENERAL").toUpperCase() === typeFilter);
//     }

//     if (searchQ.trim()) {
//       const q = searchQ.toLowerCase();
//       list = list.filter(
//         a =>
//           a.title?.toLowerCase().includes(q) ||
//           a.message?.toLowerCase().includes(q) ||
//           buildInboxSubject(a).toLowerCase().includes(q),
//       );
//     }

//     return list;
//   }, [announcements, searchQ, typeFilter]);

//   useEffect(() => {
//     if (visibleAnnouncements.length > 0 && !selected) {
//       setSelected(visibleAnnouncements[0]);
//     }
//   }, [visibleAnnouncements, selected]);

//   const copyMeetLink = (link: string) => {
//     navigator.clipboard.writeText(link).then(() =>
//       toast({ title: "Meeting link copied", description: "Share it with your team." }),
//     );
//   };

//   return (
//     <div className="p-6 lg:p-8 space-y-4 bg-background min-h-screen">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
//         <div>
//           <h1 className="text-2xl font-black text-foreground">Announcements</h1>
//           <p className="text-sm text-muted-foreground mt-0.5">
//             Inbox-style view — same format as RITCO HRMS email notifications
//           </p>
//         </div>
//         <div className="flex items-center gap-2">
//           <Button variant="outline" size="sm" onClick={fetchAnnouncements} className="gap-1.5">
//             <RefreshCw className="w-4 h-4" /> Refresh
//           </Button>
//           {canCreate && (
//             <Button size="sm" className="gap-1.5" onClick={() => navigate("/announcements/create")}>
//               <Plus className="w-4 h-4" /> New announcement
//             </Button>
//           )}
//         </div>
//       </div>

//       {/* Toolbar */}
//       <div className="flex flex-col sm:flex-row gap-3">
//         <div className="relative flex-1 max-w-md">
//           <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//           <Input
//             placeholder="Search announcements…"
//             value={searchQ}
//             onChange={e => setSearchQ(e.target.value)}
//             className="pl-9 h-10 bg-card"
//           />
//         </div>
//         <div className="flex flex-wrap gap-2">
//           {[
//             { id: "all", label: "All" },
//             { id: "GENERAL", label: "General" },
//             { id: "MEETING", label: "Meetings" },
//             { id: "JOB_POSTING", label: "Jobs" },
//           ].map(f => (
//             <button
//               key={f.id}
//               type="button"
//               onClick={() => setTypeFilter(f.id)}
//               className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
//                 typeFilter === f.id
//                   ? "bg-primary text-primary-foreground"
//                   : "bg-card border border-border text-muted-foreground hover:bg-muted"
//               }`}
//             >
//               {f.label}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Inbox + reading pane */}
//       <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 min-h-[560px]">
//         {/* List — Gmail style */}
//         <div className="lg:col-span-2 bg-card rounded-2xl border border-border overflow-hidden flex flex-col">
//           <div className="px-4 py-3 border-b border-border flex items-center justify-between bg-muted/30">
//             <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
//               Inbox
//             </span>
//             <Badge variant="secondary" className="text-xs">
//               {visibleAnnouncements.length}
//             </Badge>
//           </div>

//           <div className="flex-1 overflow-y-auto">
//             {loading ? (
//               <p className="p-8 text-center text-sm text-muted-foreground">Loading…</p>
//             ) : error ? (
//               <p className="p-8 text-center text-sm text-red-600">{error}</p>
//             ) : visibleAnnouncements.length === 0 ? (
//               <p className="p-8 text-center text-sm text-muted-foreground">No announcements found.</p>
//             ) : (
//               visibleAnnouncements.map(announcement => {
//                 const isActive = selected?.announcementId === announcement.announcementId;
//                 const urgent = isUrgent(announcement.priority);
//                 const iconKind = getAnnouncementIcon(announcement);

//                 return (
//                   <button
//                     key={announcement.announcementId ?? announcement.title}
//                     type="button"
//                     onClick={() => setSelected(announcement)}
//                     className={`w-full text-left border-b border-border/60 px-4 py-3 transition-colors hover:bg-muted/40 ${
//                       isActive ? "bg-primary/5 border-l-4 border-l-primary" : "border-l-4 border-l-transparent"
//                     }`}
//                   >
//                     <div className="flex gap-3">
//                       <IconBadge kind={iconKind} />
//                       <div className="min-w-0 flex-1">
//                         <div className="flex items-baseline justify-between gap-2">
//                           <p
//                             className={`text-sm truncate ${urgent || !announcement.isRead ? "font-bold text-foreground" : "font-semibold text-foreground/90"}`}
//                           >
//                             {announcement.sentBy || "RITCO HRMS"}
//                           </p>
//                           <span className="text-[11px] text-muted-foreground flex-shrink-0">
//                             {formatInboxDate(announcement.sentAt || announcement.createdAt)}
//                           </span>
//                         </div>
//                         <p
//                           className={`text-sm mt-0.5 line-clamp-1 ${urgent ? "font-bold text-foreground" : "font-medium text-foreground/80"}`}
//                         >
//                           {buildInboxSubject(announcement)}
//                         </p>
//                         <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
//                           {buildInboxSnippet(announcement)}
//                         </p>
//                       </div>
//                     </div>
//                   </button>
//                 );
//               })
//             )}
//           </div>
//         </div>

//         {/* Reading pane */}
//         <div className="lg:col-span-3 bg-card rounded-2xl border border-border flex flex-col overflow-hidden">
//           {!selected ? (
//             <div className="flex-1 flex items-center justify-center text-muted-foreground text-sm p-8">
//               Select an announcement to read
//             </div>
//           ) : (
//             <>
//               <div className="px-6 py-5 border-b border-border">
//                 <div className="flex items-start gap-3">
//                   <IconBadge kind={getAnnouncementIcon(selected)} />
//                   <div className="min-w-0 flex-1">
//                     <h2 className="text-lg font-bold text-foreground leading-snug">
//                       {buildInboxSubject(selected)}
//                     </h2>
//                     <div className="flex flex-wrap items-center gap-2 mt-2 text-xs text-muted-foreground">
//                       <span className="flex items-center gap-1">
//                         <Mail className="w-3.5 h-3.5" />
//                         {selected.sentBy || "RITCO HRMS"}
//                       </span>
//                       <span>·</span>
//                       <span>{formatDetailDate(selected.sentAt || selected.createdAt)}</span>
//                     </div>
//                     <div className="flex flex-wrap gap-2 mt-3">
//                       {isUrgent(selected.priority) && (
//                         <Badge variant="destructive" className="text-xs">URGENT</Badge>
//                       )}
//                       <Badge variant="outline" className="text-xs">
//                         Priority: {(selected.priority || "NORMAL").toUpperCase()}
//                       </Badge>
//                       <Badge variant="outline" className="text-xs">
//                         Type: {(selected.announcementType || "GENERAL").replace(/_/g, " ")}
//                       </Badge>
//                       {(selected.announcementType === "MEETING" || selected.meetingLink) && (
//                         <Badge className="text-xs bg-primary/15 text-primary border-0">Meeting</Badge>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
//                 {/* Metadata block — like email body header */}
//                 <div className="rounded-xl bg-muted/40 border border-border p-4 text-sm space-y-2 font-mono text-muted-foreground">
//                   <p>
//                     <span className="text-foreground font-semibold">ANNOUNCEMENT</span>{" "}
//                     {selected.title}
//                   </p>
//                   <p>Priority : {(selected.priority || "NORMAL").toUpperCase()}</p>
//                   <p>Type : {(selected.announcementType || "GENERAL").replace(/_/g, " ")}</p>
//                   <p>
//                     Date :{" "}
//                     {selected.sentAt
//                       ? new Date(selected.sentAt).toISOString().split("T")[0]
//                       : "—"}
//                   </p>
//                 </div>

//                 <div className="prose prose-sm max-w-none">
//                   <p className="text-foreground whitespace-pre-wrap leading-relaxed">
//                     {selected.message || selected.content || "No message content."}
//                   </p>
//                 </div>

//                 {/* Meeting section + Schedule / Join buttons */}
//                 {(selected.announcementType === "MEETING" ||
//                   selected.meetingLink ||
//                   selected.meetingDate) && (
//                   <div className="rounded-2xl border-2 border-primary/20 bg-primary/5 p-5 space-y-4">
//                     <div className="flex items-center gap-2">
//                       <Video className="w-5 h-5 text-primary" />
//                       <h3 className="font-bold text-foreground">Google Meet</h3>
//                     </div>

//                     {selected.meetingDate && (
//                       <div className="flex items-center gap-2 text-sm text-muted-foreground">
//                         <Calendar className="w-4 h-4" />
//                         <span>{formatDetailDate(selected.meetingDate)}</span>
//                         {selected.meetingDuration && (
//                           <>
//                             <Clock className="w-4 h-4 ml-2" />
//                             <span>{selected.meetingDuration} min</span>
//                           </>
//                         )}
//                       </div>
//                     )}

//                     {selected.meetingLocation && (
//                       <div className="flex items-center gap-2 text-sm text-muted-foreground">
//                         <MapPin className="w-4 h-4" />
//                         <span>{selected.meetingLocation}</span>
//                       </div>
//                     )}

//                     {selected.maxParticipants && (
//                       <div className="flex items-center gap-2 text-sm text-muted-foreground">
//                         <Users className="w-4 h-4" />
//                         <span>Max {selected.maxParticipants} participants</span>
//                       </div>
//                     )}

//                     <div className="flex flex-wrap gap-2 pt-1">
//                       {selected.meetingLink ? (
//                         <>
//                           <Button asChild className="gap-2">
//                             <a
//                               href={selected.meetingLink}
//                               target="_blank"
//                               rel="noopener noreferrer"
//                             >
//                               <Video className="w-4 h-4" />
//                               Join Google Meet
//                               <ExternalLink className="w-3.5 h-3.5 opacity-70" />
//                             </a>
//                           </Button>
//                           <Button
//                             variant="outline"
//                             size="sm"
//                             onClick={() => copyMeetLink(selected.meetingLink!)}
//                           >
//                             Copy link
//                           </Button>
//                         </>
//                       ) : (
//                         <p className="text-sm text-muted-foreground">
//                           No meeting link attached. Contact HR for the join URL.
//                         </p>
//                       )}
//                       {canCreate && (
//                         <Button
//                           variant="outline"
//                           size="sm"
//                           className="gap-2"
//                           onClick={() => navigate("/announcements/create?type=MEETING")}
//                         >
//                           <Plus className="w-4 h-4" />
//                           Schedule another meet
//                         </Button>
//                       )}
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Announcements;


import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import announcementService, { Announcement } from "@/services/announcementService";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Megaphone, RefreshCw, Plus, Search, Video, AlertCircle,
  Briefcase, Mail, ExternalLink, Calendar, Clock, MapPin, Users,
  Bell, ChevronRight, Inbox, Sparkles, Copy, Check,
} from "lucide-react";
import {
  buildInboxSubject,
  buildInboxSnippet,
  formatInboxDate,
  formatDetailDate,
  getAnnouncementIcon,
  isUrgent,
} from "@/lib/announcementFormat";

// ── Design tokens ──────────────────────────────────────────────────────────────
const DARK_BLUE  = "#0f2d5e";
const MID_BLUE   = "#1a56a0";
const LIGHT_BLUE = "#dbeafe";
const PALE_BLUE  = "#f0f6ff";

// ── Type pill config ───────────────────────────────────────────────────────────
const TYPE_FILTERS = [
  { id: "all",         label: "All",      icon: "🔔" },
  { id: "GENERAL",     label: "General",  icon: "📢" },
  { id: "MEETING",     label: "Meetings", icon: "🎥" },
  { id: "JOB_POSTING", label: "Jobs",     icon: "💼" },
];

// ── Icon badge ─────────────────────────────────────────────────────────────────
type IconKind = "meeting" | "urgent" | "job" | "general";

const getKind = (ann: Announcement): IconKind => {
  const kind = (ann as any).getAnnouncementIcon ? (ann as any).getAnnouncementIcon() : null;
  if (kind) return kind;
  if (ann.announcementType === "MEETING" || ann.meetingLink) return "meeting";
  if ((ann.priority || "").toUpperCase() === "URGENT" || (ann.priority || "").toUpperCase() === "HIGH") return "urgent";
  if (ann.announcementType === "JOB_POSTING") return "job";
  return "general";
};

const KIND_CONFIG: Record<IconKind, { bg: string; color: string; icon: React.ReactNode; label: string }> = {
  meeting: { bg: "#eff6ff", color: MID_BLUE,    icon: <Video className="w-4 h-4" />,        label: "Meeting"  },
  urgent:  { bg: "#fef2f2", color: "#dc2626",    icon: <AlertCircle className="w-4 h-4" />,  label: "Urgent"   },
  job:     { bg: "#f5f3ff", color: "#7c3aed",    icon: <Briefcase className="w-4 h-4" />,    label: "Job"      },
  general: { bg: "#f0fdf4", color: "#059669",    icon: <Megaphone className="w-4 h-4" />,    label: "General"  },
};

const IconBadge = ({ kind, size = "sm" }: { kind: IconKind; size?: "sm" | "lg" }) => {
  const cfg = KIND_CONFIG[kind];
  const dim = size === "lg" ? "w-12 h-12" : "w-9 h-9";
  return (
    <div className={`${dim} rounded-xl flex items-center justify-center shrink-0`}
      style={{ background: cfg.bg, color: cfg.color }}>
      {kind === "meeting" && size === "lg" ? <Video className="w-5 h-5" /> :
       kind === "urgent"  && size === "lg" ? <AlertCircle className="w-5 h-5" /> :
       kind === "job"     && size === "lg" ? <Briefcase className="w-5 h-5" /> :
       kind === "general" && size === "lg" ? <Megaphone className="w-5 h-5" /> :
       cfg.icon}
    </div>
  );
};

// ── Priority badge ─────────────────────────────────────────────────────────────
const PriorityBadge = ({ priority }: { priority?: string }) => {
  const p = (priority || "NORMAL").toUpperCase();
  const styles: Record<string, { bg: string; color: string }> = {
    URGENT: { bg: "#fef2f2", color: "#dc2626" },
    HIGH:   { bg: "#fff7ed", color: "#c2410c" },
    NORMAL: { bg: "#f0f9ff", color: MID_BLUE  },
    LOW:    { bg: "#f0fdf4", color: "#059669"  },
  };
  const s = styles[p] || styles.NORMAL;
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold"
      style={{ background: s.bg, color: s.color }}>
      {p === "URGENT" && <AlertCircle className="w-3 h-3" />}
      {p}
    </span>
  );
};

// ── Relative date ──────────────────────────────────────────────────────────────
const RelDate = ({ value }: { value?: string }) => {
  if (!value) return <span className="text-gray-400">—</span>;
  const d = new Date(value);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffDays = Math.floor(diffMs / 86400000);
  let label = "";
  if (diffDays === 0) label = "Today";
  else if (diffDays === 1) label = "Yesterday";
  else if (diffDays < 7) label = `${diffDays}d ago`;
  else label = d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  return <span>{label}</span>;
};

// ── Main component ─────────────────────────────────────────────────────────────
const Announcements = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const canCreate = user?.role === "admin" || user?.roles?.includes("HR");

  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [selected, setSelected]           = useState<Announcement | null>(null);
  const [loading, setLoading]             = useState(true);
  const [error, setError]                 = useState<string | null>(null);
  const [searchQ, setSearchQ]             = useState("");
  const [typeFilter, setTypeFilter]       = useState("all");
  const [copied, setCopied]               = useState(false);

  const fetchAnnouncements = async () => {
    setLoading(true); setError(null);
    try {
      const data = await announcementService.getAllAnnouncements();
      setAnnouncements(Array.isArray(data) ? data : []);
    } catch (err) {
      setError("Unable to load announcements. Please try again.");
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchAnnouncements(); }, []);

  const visible = useMemo(() => {
    let list = [...announcements].sort((a, b) =>
      new Date(b.sentAt || b.createdAt || 0).getTime() - new Date(a.sentAt || a.createdAt || 0).getTime()
    );
    if (typeFilter !== "all")
      list = list.filter(a => (a.announcementType || "GENERAL").toUpperCase() === typeFilter);
    if (searchQ.trim()) {
      const q = searchQ.toLowerCase();
      list = list.filter(a =>
        a.title?.toLowerCase().includes(q) ||
        a.message?.toLowerCase().includes(q) ||
        buildInboxSubject(a).toLowerCase().includes(q)
      );
    }
    return list;
  }, [announcements, searchQ, typeFilter]);

  useEffect(() => {
    if (visible.length > 0 && !selected) setSelected(visible[0]);
  }, [visible, selected]);

  const copyLink = (link: string) => {
    navigator.clipboard.writeText(link).then(() => {
      setCopied(true);
      toast({ title: "Meeting link copied" });
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const urgentCount = announcements.filter(a => isUrgent(a.priority)).length;

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 lg:p-6 space-y-5">

      {/* ── Page header ─────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-sm text-white shrink-0"
            style={{ background: `linear-gradient(135deg, ${DARK_BLUE}, ${MID_BLUE})` }}>
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-black text-gray-900">Announcements</h1>
            <p className="text-xs text-gray-500 mt-0.5">
              {announcements.length} messages · {urgentCount > 0 && <span className="text-red-500 font-semibold">{urgentCount} urgent</span>}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={fetchAnnouncements}
            className="gap-1.5 rounded-xl text-xs h-8 border-gray-200">
            <RefreshCw className="w-3.5 h-3.5" />Refresh
          </Button>
          {canCreate && (
            <button onClick={() => navigate("/announcements/create")}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold shadow-sm transition-opacity hover:opacity-90"
              style={{ background: `linear-gradient(135deg, ${DARK_BLUE}, ${MID_BLUE})` }}>
              <Plus className="w-4 h-4" />New announcement
            </button>
          )}
        </div>
      </div>

      {/* ── Type filters ────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search announcements…"
            value={searchQ}
            onChange={e => setSearchQ(e.target.value)}
            className="pl-9 h-9 rounded-xl bg-white border-gray-200 text-sm"
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {TYPE_FILTERS.map(f => (
            <button key={f.id} type="button" onClick={() => setTypeFilter(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                typeFilter === f.id
                  ? "text-white border-transparent shadow-sm"
                  : "bg-white border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-700"
              }`}
              style={typeFilter === f.id ? { background: `linear-gradient(135deg, ${DARK_BLUE}, ${MID_BLUE})` } : {}}>
              {f.icon} {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Inbox + reading pane ────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4" style={{ minHeight: 580 }}>

        {/* ── Left: message list ─────────────────────────────────────────────── */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 overflow-hidden flex flex-col shadow-sm">

          {/* List header */}
          <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between"
            style={{ background: PALE_BLUE }}>
            <div className="flex items-center gap-2">
              <Inbox className="w-3.5 h-3.5" style={{ color: MID_BLUE }} />
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: DARK_BLUE }}>Inbox</span>
            </div>
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full text-white text-[10px] font-bold"
              style={{ background: MID_BLUE }}>
              {visible.length}
            </span>
          </div>

          {/* List items */}
          <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-16 gap-3">
                <div className="w-6 h-6 border-2 border-t-transparent rounded-full animate-spin"
                  style={{ borderColor: `${MID_BLUE} transparent transparent transparent` }} />
                <p className="text-xs text-gray-400">Loading…</p>
              </div>
            ) : error ? (
              <div className="p-8 text-center">
                <AlertCircle className="w-8 h-8 mx-auto mb-2 text-red-400" />
                <p className="text-sm text-red-500">{error}</p>
              </div>
            ) : visible.length === 0 ? (
              <div className="p-8 text-center">
                <Megaphone className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <p className="text-sm text-gray-400">No announcements found</p>
              </div>
            ) : visible.map(ann => {
              const isActive = selected?.announcementId === ann.announcementId;
              const urgent   = isUrgent(ann.priority);
              const kind     = getKind(ann);
              const cfg      = KIND_CONFIG[kind];
              return (
                <button key={ann.announcementId ?? ann.title} type="button"
                  onClick={() => setSelected(ann)}
                  className={`w-full text-left px-4 py-3.5 transition-all group relative ${
                    isActive ? "bg-blue-50" : "hover:bg-gray-50/80"
                  }`}>
                  {/* Active indicator */}
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-0.5 rounded-r"
                      style={{ background: MID_BLUE }} />
                  )}

                  <div className="flex gap-3">
                    <IconBadge kind={kind} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <p className={`text-sm truncate ${urgent || !ann.isRead ? "font-bold text-gray-900" : "font-semibold text-gray-700"}`}>
                          {ann.sentBy || "RITCO HRMS"}
                        </p>
                        <span className="text-[11px] text-gray-400 shrink-0">
                          <RelDate value={ann.sentAt || ann.createdAt} />
                        </span>
                      </div>
                      <p className={`text-xs truncate mb-1 ${urgent ? "font-bold text-gray-800" : "font-medium text-gray-600"}`}>
                        {buildInboxSubject(ann)}
                      </p>
                      <p className="text-[11px] text-gray-400 line-clamp-1 leading-relaxed">
                        {buildInboxSnippet(ann)}
                      </p>
                      {/* Kind pill */}
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md"
                          style={{ background: cfg.bg, color: cfg.color }}>
                          {cfg.label}
                        </span>
                        {urgent && (
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-red-50 text-red-600">
                            Urgent
                          </span>
                        )}
                      </div>
                    </div>
                    <ChevronRight className={`w-3.5 h-3.5 shrink-0 self-center text-gray-300 transition-transform ${isActive ? "translate-x-0.5 text-blue-400" : "group-hover:translate-x-0.5"}`} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Right: reading pane ─────────────────────────────────────────────── */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col overflow-hidden">
          {!selected ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-3 text-gray-400 p-8">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{ background: PALE_BLUE }}>
                <Mail className="w-6 h-6" style={{ color: MID_BLUE }} />
              </div>
              <p className="text-sm font-medium">Select an announcement to read</p>
              <p className="text-xs text-gray-400">Choose from the inbox on the left</p>
            </div>
          ) : (() => {
            const kind = getKind(selected);
            const cfg  = KIND_CONFIG[kind];
            return (
              <>
                {/* Reading pane header */}
                <div className="px-6 py-5 border-b border-gray-100">
                  <div className="flex items-start gap-4">
                    <IconBadge kind={kind} size="lg" />
                    <div className="flex-1 min-w-0">
                      <h2 className="text-lg font-black text-gray-900 leading-snug">
                        {buildInboxSubject(selected)}
                      </h2>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {selected.sentBy || "RITCO HRMS"}
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {formatDetailDate(selected.sentAt || selected.createdAt)}
                        </span>
                      </div>

                      {/* Badges row */}
                      <div className="flex flex-wrap gap-2 mt-3">
                        <PriorityBadge priority={selected.priority} />
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
                          {(selected.announcementType || "GENERAL").replace(/_/g, " ")}
                        </span>
                        {kind === "meeting" && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold"
                            style={{ background: LIGHT_BLUE, color: MID_BLUE }}>
                            <Video className="w-3 h-3" />Meeting
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">

                  {/* Meta block — styled like an email header strip */}
                  <div className="rounded-xl border border-gray-100 overflow-hidden">
                    <div className="px-4 py-2 flex items-center gap-2 border-b border-gray-100"
                      style={{ background: PALE_BLUE }}>
                      <Sparkles className="w-3.5 h-3.5" style={{ color: MID_BLUE }} />
                      <span className="text-xs font-bold uppercase tracking-wider" style={{ color: DARK_BLUE }}>
                        Announcement details
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-0 text-xs divide-x divide-gray-50">
                      {[
                        ["Subject",  selected.title || buildInboxSubject(selected)],
                        ["Priority", (selected.priority || "NORMAL").toUpperCase()],
                        ["Type",     (selected.announcementType || "GENERAL").replace(/_/g, " ")],
                        ["Date",     selected.sentAt ? new Date(selected.sentAt).toLocaleDateString("en-GB", { day:"numeric", month:"short", year:"numeric" }) : "—"],
                      ].map(([label, val]) => (
                        <div key={label} className="px-4 py-2.5 border-b border-gray-50 last:border-0">
                          <p className="text-gray-400 text-[10px] uppercase tracking-wide font-semibold mb-0.5">{label}</p>
                          <p className="font-semibold text-gray-800 truncate">{val}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Message body */}
                  <div className="rounded-xl border border-gray-100 px-5 py-4">
                    <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                      {selected.message || selected.content || "No message content."}
                    </p>
                  </div>

                  {/* Meeting section */}
                  {(selected.announcementType === "MEETING" || selected.meetingLink || selected.meetingDate) && (
                    <div className="rounded-xl overflow-hidden border"
                      style={{ borderColor: `${MID_BLUE}30` }}>

                      {/* Meeting header */}
                      <div className="px-5 py-3 flex items-center gap-2 border-b"
                        style={{ background: PALE_BLUE, borderColor: `${MID_BLUE}20` }}>
                        <Video className="w-4 h-4" style={{ color: MID_BLUE }} />
                        <span className="font-bold text-sm" style={{ color: DARK_BLUE }}>Google Meet</span>
                      </div>

                      <div className="px-5 py-4 space-y-3 bg-white">
                        {/* Meeting meta */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                          {selected.meetingDate && (
                            <div className="flex items-center gap-2 text-gray-600">
                              <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                                style={{ background: PALE_BLUE }}>
                                <Calendar className="w-3.5 h-3.5" style={{ color: MID_BLUE }} />
                              </div>
                              <span>{formatDetailDate(selected.meetingDate)}</span>
                            </div>
                          )}
                          {selected.meetingDuration && (
                            <div className="flex items-center gap-2 text-gray-600">
                              <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                                style={{ background: PALE_BLUE }}>
                                <Clock className="w-3.5 h-3.5" style={{ color: MID_BLUE }} />
                              </div>
                              <span>{selected.meetingDuration} minutes</span>
                            </div>
                          )}
                          {selected.meetingLocation && (
                            <div className="flex items-center gap-2 text-gray-600">
                              <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                                style={{ background: PALE_BLUE }}>
                                <MapPin className="w-3.5 h-3.5" style={{ color: MID_BLUE }} />
                              </div>
                              <span>{selected.meetingLocation}</span>
                            </div>
                          )}
                          {selected.maxParticipants && (
                            <div className="flex items-center gap-2 text-gray-600">
                              <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                                style={{ background: PALE_BLUE }}>
                                <Users className="w-3.5 h-3.5" style={{ color: MID_BLUE }} />
                              </div>
                              <span>Max {selected.maxParticipants} participants</span>
                            </div>
                          )}
                        </div>

                        {/* Action buttons */}
                        <div className="flex flex-wrap gap-2 pt-1">
                          {selected.meetingLink ? (
                            <>
                              <a href={selected.meetingLink} target="_blank" rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
                                style={{ background: `linear-gradient(135deg, ${DARK_BLUE}, ${MID_BLUE})` }}>
                                <Video className="w-4 h-4" />
                                Join Google Meet
                                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                              </a>
                              <button onClick={() => copyLink(selected.meetingLink!)}
                                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 transition-colors">
                                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                                {copied ? "Copied!" : "Copy link"}
                              </button>
                            </>
                          ) : (
                            <p className="text-sm text-gray-400 italic">No meeting link attached. Contact HR for the join URL.</p>
                          )}
                          {canCreate && (
                            <button onClick={() => navigate("/announcements/create?type=MEETING")}
                              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium border text-gray-600 hover:bg-gray-50 transition-colors"
                              style={{ borderColor: `${MID_BLUE}40`, color: MID_BLUE, background: PALE_BLUE }}>
                              <Plus className="w-3.5 h-3.5" />Schedule another
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </>
            );
          })()}
        </div>
      </div>
    </div>
  );
};

export default Announcements;