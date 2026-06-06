

// src/services/announcementService.ts
import api from './api';

export interface Announcement {
  announcementId?: number;
  title: string;
  message: string;
  content?: string;
  priority: string;
  status: string;
  announcementType: string;
  audience?: string;
  targetAudience?: string;
  important?: boolean;
  isImportant?: boolean;
  active?: boolean;
  isActive?: boolean;
  isRead?: boolean;
  read?: boolean;
  sentAt?: string;
  createdAt?: string;
  updatedAt?: string;
  scheduledAt?: string;
  expiryDate?: string;
  sentBy?: string;

  // Job posting fields
  jobPosition?: string;
  jobDepartment?: string;
  jobLocation?: string;
  jobType?: string;
  experienceRequired?: string;
  qualifications?: string;
  responsibilities?: string;
  salaryRange?: string;
  applicationDeadline?: string;
  positionsAvailable?: number;

  // Meeting fields
  meetingDate?: string;
  meetingDuration?: number;
  meetingLink?: string;
  meetingLocation?: string;
  meetingType?: string;
  requiresRegistration?: boolean;
  maxParticipants?: number;

  // Loan fields
  loanAmount?: number;
  loanDuration?: number;
  loanInterestRate?: number;
  loanStatus?: string;
  loanReason?: string;
  loanApprovalNotes?: string;
  approvedBy?: number;
  approvedAt?: string;
}

export interface SendAnnouncementRequest {
  title: string;
  message: string;
  priority?: string;
  scheduledAt?: string | null;
  status?: string;
  targets: TargetDto[];
  channels?: string[];
}

export interface TargetDto {
  targetType: 'ALL' | 'ROLE' | 'BRANCH' | 'USER';
  targetValue?: string | null;
}

export interface SendResult {
  totalRecipients: number;
  emailSent: number;
  inAppSent: number;
  smsSent: number;
  success: boolean;
  message?: string;
}

const announcementService = {
  async getAllAnnouncements(): Promise<Announcement[]> {
    const response = await api.get('/announcements');
    return response.data;
  },

  async getAnnouncementById(id: number): Promise<Announcement> {
    const response = await api.get(`/announcements/${id}`);
    return response.data;
  },

  async createAnnouncement(announcement: Partial<Announcement>): Promise<Announcement> {
    const response = await api.post('/announcements', announcement);
    return response.data;
  },

  async updateAnnouncement(id: number, announcement: Partial<Announcement>): Promise<Announcement> {
    const response = await api.put(`/announcements/${id}`, announcement);
    return response.data;
  },

  async deleteAnnouncement(id: number): Promise<void> {
    await api.delete(`/announcements/${id}`);
  },

  async createAndSend(request: SendAnnouncementRequest): Promise<SendResult> {
    const response = await api.post('/announcements/send', request);
    return response.data;
  },

  async sendExisting(announcementId: number, channels?: string[]): Promise<SendResult> {
    const response = await api.post(`/announcements/${announcementId}/send`, { channels });
    return response.data;
  },

  async getLatestAnnouncements(): Promise<Announcement[]> {
    const response = await api.get('/announcements/latest');
    return response.data;
  },

  async getImportantAnnouncements(): Promise<Announcement[]> {
    const response = await api.get('/announcements/important');
    return response.data;
  },

  async getAnnouncementsByType(type: string): Promise<Announcement[]> {
    const response = await api.get(`/announcements/type/${type}`);
    return response.data;
  },

  async searchAnnouncements(keyword: string): Promise<Announcement[]> {
    const response = await api.get(`/announcements/search?keyword=${keyword}`);
    return response.data;
  },

  async getActiveJobPostings(): Promise<Announcement[]> {
    const response = await api.get('/announcements/jobs/active');
    return response.data;
  },

  async createJobPosting(jobPosting: Partial<Announcement>): Promise<Announcement> {
    const response = await api.post('/announcements/jobs', jobPosting);
    return response.data;
  },

  async deactivateJobPosting(id: number): Promise<Announcement> {
    const response = await api.patch(`/announcements/jobs/${id}/deactivate`);
    return response.data;
  },

  async getUpcomingMeetings(): Promise<Announcement[]> {
    const response = await api.get('/announcements/meetings/upcoming');
    return response.data;
  },

  async createMeetingAnnouncement(meeting: Partial<Announcement>): Promise<Announcement> {
    const response = await api.post('/announcements/meetings', meeting);
    return response.data;
  },

  async getMessagesForUser(userId: number): Promise<Announcement[]> {
    const response = await api.get(`/announcements/messages/user/${userId}`);
    return response.data;
  },

  async getUnreadMessageCount(userId: number): Promise<{ count: number }> {
    const response = await api.get(`/announcements/messages/unread/${userId}`);
    return response.data;
  },

  async sendMessage(message: Partial<Announcement>): Promise<Announcement> {
    const response = await api.post('/announcements/messages', message);
    return response.data;
  },

  async markMessagesAsRead(userId: number): Promise<void> {
    await api.put(`/announcements/messages/read/${userId}`);
  },

  async getAllLoanRequests(): Promise<Announcement[]> {
    const response = await api.get('/announcements/loans');
    return response.data;
  },

  async getLoanRequestsByEmployee(employeeId: number): Promise<Announcement[]> {
    const response = await api.get(`/announcements/loans/employee/${employeeId}`);
    return response.data;
  },

  async createLoanRequest(loanRequest: Partial<Announcement>): Promise<Announcement> {
    const response = await api.post('/announcements/loans', loanRequest);
    return response.data;
  },

  async approveLoanRequest(id: number, notes: string, approvedBy: number): Promise<Announcement> {
    const response = await api.patch(`/announcements/loans/${id}/approve`, null, {
      params: { notes, approvedBy }
    });
    return response.data;
  },

  async rejectLoanRequest(id: number, notes: string, rejectedBy: number): Promise<Announcement> {
    const response = await api.patch(`/announcements/loans/${id}/reject`, null, {
      params: { notes, rejectedBy }
    });
    return response.data;
  },

  async getStatistics(): Promise<Record<string, number>> {
    const response = await api.get('/announcements/statistics');
    return response.data;
  },

  async getAvailableRoles(): Promise<string[]> {
    const response = await api.get('/announcements/targets/roles');
    return response.data;
  },

  async getAvailableBranches(): Promise<string[]> {
    const response = await api.get('/announcements/targets/branches');
    return response.data;
  },

  async searchEmployees(query: string): Promise<unknown[]> {
    const response = await api.get(`/announcements/targets/employees/search?query=${query}`);
    return response.data;
  },

  async getTargets(announcementId: number): Promise<unknown[]> {
    const response = await api.get(`/announcements/${announcementId}/targets`);
    return response.data;
  }
};

export default announcementService;