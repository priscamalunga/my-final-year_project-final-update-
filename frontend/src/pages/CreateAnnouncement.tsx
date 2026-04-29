
// src/pages/CreateAnnouncement.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import announcementService from '@/services/announcementService';

interface Target {
  targetType: string;
  targetValue: string;
}

const CreateAnnouncement: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading]   = useState(false);
  // FIX #8: Added error state so the user sees failures on screen instead of
  //         silently swallowed console.error calls.
  const [error, setError]       = useState<string | null>(null);
  const [success, setSuccess]   = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title:        '',
    message:      '',
    // FIX #9: Changed default values to UPPER_CASE so they match what the
    //         backend expects ("NORMAL" / "URGENT") without needing .toUpperCase()
    //         every time.
    priority:     'NORMAL',
    sendEmail:    true,
    sendInApp:    true,
    sendSms:      false,
    scheduleType: 'now',
    scheduledAt:  '',
  });

  const [targets, setTargets] = useState<Target[]>([
    { targetType: 'ALL', targetValue: '' }, // FIX #10: ALL target value must be '' / null, not 'ALL'
  ]);

  const addTarget = () => {
    setTargets([...targets, { targetType: 'ROLE', targetValue: '' }]);
  };

  const removeTarget = (index: number) => {
    setTargets(targets.filter((_, i) => i !== index));
  };

  const updateTarget = (index: number, field: keyof Target, value: string) => {
    const updated = [...targets];
    // When switching to ALL, clear any leftover targetValue
    if (field === 'targetType' && value === 'ALL') {
      updated[index] = { targetType: 'ALL', targetValue: '' };
    } else {
      updated[index][field] = value;
    }
    setTargets(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // Basic client-side validation
    if (!formData.title.trim()) {
      setError('Title is required.');
      return;
    }
    if (!formData.message.trim()) {
      setError('Message is required.');
      return;
    }

    // FIX #11: At least one delivery channel must be selected
    if (!formData.sendEmail && !formData.sendInApp && !formData.sendSms) {
      setError('Please select at least one delivery channel.');
      return;
    }

    setLoading(true);

    try {
      // Build channels array
      const channels: string[] = [];
      if (formData.sendEmail) channels.push('EMAIL');
      if (formData.sendInApp) channels.push('IN_APP');
      if (formData.sendSms)   channels.push('SMS');

      // FIX #12: Was calling announcementService.createAnnouncement(data, targets)
      //          which is the wrong shape. Now calls the /send endpoint via
      //          announcementService.createAndSend() with the proper payload
      //          matching SendAnnouncementRequest on the backend.
      const payload = {
        title:    formData.title.trim(),
        message:  formData.message.trim(),
        priority: formData.priority,   // already UPPER from form
        status:   formData.scheduleType === 'schedule' ? 'SCHEDULED' : 'SENT',
        scheduledAt:
          formData.scheduleType === 'schedule' && formData.scheduledAt
            ? formData.scheduledAt  // ISO string from datetime-local input
            : null,
        targets: targets.map((t) => ({
          targetType:  t.targetType,
          // FIX #10 cont.: pass null for ALL so the backend resolver sees null correctly
          targetValue: t.targetType === 'ALL' ? null : t.targetValue || null,
        })),
        channels,
      };

      await announcementService.createAndSend(payload);
      setSuccess('Announcement created and sent successfully!');
      setTimeout(() => navigate('/announcements'), 1500);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to create announcement. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Create Announcement</h1>

      {/* FIX #8: Visible error and success banners */}
      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md text-red-800 text-sm">
          ⚠ {error}
        </div>
      )}
      {success && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-md text-green-800 text-sm">
          ✓ {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Title *
          </label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Message *
          </label>
          <textarea
            required
            rows={6}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Priority — FIX #9: values are UPPER_CASE */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Priority
          </label>
          <select
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="NORMAL">Normal</option>
            <option value="URGENT">Urgent</option>
          </select>
        </div>

        {/* Targets */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Target Audience *
          </label>
          {targets.map((target, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <select
                value={target.targetType}
                onChange={(e) => updateTarget(index, 'targetType', e.target.value)}
                className="w-1/3 px-3 py-2 border border-gray-300 rounded-md"
              >
                <option value="ALL">All Employees</option>
                <option value="ROLE">By Role</option>
                <option value="BRANCH">By Branch</option>
                <option value="USER">Specific User</option>
              </select>

              <input
                type="text"
                placeholder={
                  target.targetType === 'ROLE'   ? 'e.g., Driver, HR' :
                  target.targetType === 'BRANCH' ? 'Branch name' :
                  target.targetType === 'USER'   ? 'Employee ID' : ''
                }
                value={target.targetValue}
                onChange={(e) => updateTarget(index, 'targetValue', e.target.value)}
                disabled={target.targetType === 'ALL'}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md disabled:bg-gray-50 disabled:text-gray-400"
              />

              {targets.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeTarget(index)}
                  className="px-3 py-2 text-red-600 hover:text-red-800"
                >
                  Remove
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={addTarget}
            className="text-blue-600 hover:text-blue-800 text-sm"
          >
            + Add Target Group
          </button>
        </div>

        {/* Channels */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Delivery Channels *
          </label>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={formData.sendEmail}
                onChange={(e) => setFormData({ ...formData, sendEmail: e.target.checked })}
                className="mr-2"
              />
              <span>Email</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={formData.sendInApp}
                onChange={(e) => setFormData({ ...formData, sendInApp: e.target.checked })}
                className="mr-2"
              />
              <span>In-App Notification</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={formData.sendSms}
                onChange={(e) => setFormData({ ...formData, sendSms: e.target.checked })}
                className="mr-2"
              />
              <span>SMS (Optional)</span>
            </label>
          </div>
        </div>

        {/* Scheduling */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Schedule
          </label>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                value="now"
                checked={formData.scheduleType === 'now'}
                onChange={(e) => setFormData({ ...formData, scheduleType: e.target.value })}
                className="mr-2"
              />
              <span>Send Now</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                value="schedule"
                checked={formData.scheduleType === 'schedule'}
                onChange={(e) => setFormData({ ...formData, scheduleType: e.target.value })}
                className="mr-2"
              />
              <span>Schedule for Later</span>
            </label>

            {formData.scheduleType === 'schedule' && (
              <input
                type="datetime-local"
                value={formData.scheduledAt}
                onChange={(e) => setFormData({ ...formData, scheduledAt: e.target.value })}
                min={new Date().toISOString().slice(0, 16)} // prevent scheduling in the past
                className="ml-6 px-3 py-2 border border-gray-300 rounded-md"
              />
            )}
          </div>
        </div>

        {/* Submit */}
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Sending…' : 'Create & Send Announcement'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/announcements')}
            disabled={loading}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 disabled:opacity-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateAnnouncement;