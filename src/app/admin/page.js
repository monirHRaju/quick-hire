'use client';
import { useState, useEffect, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import { getJobs, createJob, deleteJob, getApplications } from '@/lib/api';
import { Plus, Trash2, X, CheckCircle, AlertCircle, Briefcase, Users, Eye, ChevronDown } from 'lucide-react';
import Link from 'next/link';

const CATEGORIES = ['Design','Sales','Marketing','Finance','Technology','Engineering','Business','Human Resource','Other'];
const JOB_TYPES = ['Full-time','Part-time','Remote','Contract','Internship'];

const EMPTY_FORM = {
  title: '', company: '', location: '', category: 'Design',
  type: 'Full-time', description: '', requirements: '', salary: '', tags: '', featured: false,
};

export default function AdminPage() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [activeTab, setActiveTab] = useState('jobs');

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [jobsRes, appsRes] = await Promise.all([getJobs({ limit: 100 }), getApplications()]);
      setJobs(jobsRes.data.data || []);
      setApplications(appsRes.data.data || []);
    } catch {
      showToast('Failed to load data. Is the backend running?', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Required';
    if (!form.company.trim()) errs.company = 'Required';
    if (!form.location.trim()) errs.location = 'Required';
    if (!form.description.trim()) errs.description = 'Required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
      };
      await createJob(payload);
      showToast('Job created successfully!');
      setForm(EMPTY_FORM);
      setShowForm(false);
      setErrors({});
      loadData();
    } catch (err) {
      showToast(err?.response?.data?.message || 'Failed to create job', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteJob(id);
      setDeleteConfirm(null);
      showToast('Job deleted successfully');
      loadData();
    } catch {
      showToast('Failed to delete job', 'error');
    }
  };

  const inputClass = (field) =>
    `w-full border rounded-lg px-3 py-2.5 text-sm outline-none transition-colors ${
      errors[field] ? 'border-red-400 bg-red-50' : 'border-[#D6DDEB] focus:border-[#4640DE]'
    }`;

  return (
    <div className="min-h-screen bg-[#F8F8FD]">
      <Navbar />

      {/* Toast */}
      {toast && (
        <div className={`fixed top-20 right-4 z-50 flex items-center gap-3 px-5 py-3 rounded-lg shadow-lg text-white text-sm font-medium transition-all ${toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
          {toast.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
          {toast.msg}
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full shadow-xl">
            <h3 className="font-bold text-[#25324B] mb-2">Delete Job Listing</h3>
            <p className="text-sm text-[#515B6F] mb-6">
              Are you sure you want to delete <strong>"{deleteConfirm.title}"</strong>? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 border border-[#D6DDEB] text-[#25324B] text-sm font-semibold py-2.5 rounded-lg hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={() => handleDelete(deleteConfirm._id)} className="flex-1 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors">Delete</button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-[#25324B]">Admin Panel</h1>
            <p className="text-sm text-[#7C8493] mt-1">Manage your job listings and applications</p>
          </div>
          <button
            onClick={() => { setShowForm(!showForm); setErrors({}); }}
            className="flex items-center gap-2 bg-[#4640DE] hover:bg-[#3830c2] text-white font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm"
          >
            {showForm ? <><X size={16} /> Cancel</> : <><Plus size={16} /> Post New Job</>}
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Total Jobs', value: jobs.length, icon: <Briefcase size={20} />, color: 'text-[#4640DE] bg-[#EEEBFF]' },
            { label: 'Total Applications', value: applications.length, icon: <Users size={20} />, color: 'text-green-600 bg-green-100' },
            { label: 'Featured Jobs', value: jobs.filter(j => j.featured).length, icon: <Eye size={20} />, color: 'text-orange-600 bg-orange-100' },
          ].map(({ label, value, icon, color }) => (
            <div key={label} className="bg-white rounded-xl border border-[#D6DDEB] p-5 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${color}`}>{icon}</div>
              <div>
                <p className="text-2xl font-bold text-[#25324B]">{value}</p>
                <p className="text-sm text-[#7C8493]">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Post New Job Form */}
        {showForm && (
          <div className="bg-white rounded-xl border border-[#D6DDEB] p-6 mb-8">
            <h2 className="font-bold text-[#25324B] text-lg mb-6">Post a New Job</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#25324B] mb-1.5">Job Title *</label>
                  <input type="text" value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="e.g. Senior Product Designer" className={inputClass('title')} />
                  {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#25324B] mb-1.5">Company *</label>
                  <input type="text" value={form.company} onChange={e => setForm({...form, company: e.target.value})} placeholder="e.g. Stripe" className={inputClass('company')} />
                  {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#25324B] mb-1.5">Location *</label>
                  <input type="text" value={form.location} onChange={e => setForm({...form, location: e.target.value})} placeholder="e.g. New York, USA" className={inputClass('location')} />
                  {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#25324B] mb-1.5">Salary</label>
                  <input type="text" value={form.salary} onChange={e => setForm({...form, salary: e.target.value})} placeholder="e.g. $80,000 - $100,000" className={inputClass('salary')} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#25324B] mb-1.5">Category *</label>
                  <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className={inputClass('category')}>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#25324B] mb-1.5">Job Type *</label>
                  <select value={form.type} onChange={e => setForm({...form, type: e.target.value})} className={inputClass('type')}>
                    {JOB_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-[#25324B] mb-1.5">Tags (comma-separated)</label>
                  <input type="text" value={form.tags} onChange={e => setForm({...form, tags: e.target.value})} placeholder="e.g. Design, Figma, UI" className={inputClass('tags')} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#25324B] mb-1.5">Job Description *</label>
                <textarea rows={5} value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Describe the role, responsibilities, and what the candidate will be doing..." className={`${inputClass('description')} resize-none`} />
                {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#25324B] mb-1.5">Requirements</label>
                <textarea rows={3} value={form.requirements} onChange={e => setForm({...form, requirements: e.target.value})} placeholder="List the qualifications, skills, and experience required..." className={`${inputClass('requirements')} resize-none`} />
              </div>
              <div className="flex items-center gap-3">
                <input type="checkbox" id="featured" checked={form.featured} onChange={e => setForm({...form, featured: e.target.checked})} className="w-4 h-4 accent-[#4640DE]" />
                <label htmlFor="featured" className="text-sm text-[#25324B] font-medium">Mark as featured job</label>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={submitting} className="bg-[#4640DE] hover:bg-[#3830c2] disabled:opacity-60 text-white font-semibold px-8 py-2.5 rounded-lg transition-colors text-sm flex items-center gap-2">
                  {submitting ? <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Posting...</> : 'Post Job'}
                </button>
                <button type="button" onClick={() => { setShowForm(false); setForm(EMPTY_FORM); setErrors({}); }} className="border border-[#D6DDEB] text-[#25324B] font-semibold px-6 py-2.5 rounded-lg hover:bg-gray-50 transition-colors text-sm">Cancel</button>
              </div>
            </form>
          </div>
        )}

        {/* Tabs */}
        <div className="flex border-b border-[#D6DDEB] mb-6">
          {[
            { id: 'jobs', label: `Jobs (${jobs.length})` },
            { id: 'applications', label: `Applications (${applications.length})` },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 text-sm font-semibold border-b-2 transition-colors ${activeTab === tab.id ? 'border-[#4640DE] text-[#4640DE]' : 'border-transparent text-[#515B6F] hover:text-[#25324B]'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Jobs Table */}
        {activeTab === 'jobs' && (
          <div className="bg-white rounded-xl border border-[#D6DDEB] overflow-hidden">
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <div className="w-8 h-8 border-2 border-[#4640DE] border-t-transparent rounded-full animate-spin" />
              </div>
            ) : jobs.length === 0 ? (
              <div className="text-center py-16">
                <Briefcase size={40} className="text-[#D6DDEB] mx-auto mb-3" />
                <p className="text-[#515B6F] font-medium">No jobs yet</p>
                <p className="text-sm text-[#7C8493]">Click "Post New Job" to add your first listing</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#F8F8FD] border-b border-[#D6DDEB]">
                      <th className="text-left px-4 py-3 font-semibold text-[#25324B]">Job Title</th>
                      <th className="text-left px-4 py-3 font-semibold text-[#25324B] hidden sm:table-cell">Company</th>
                      <th className="text-left px-4 py-3 font-semibold text-[#25324B] hidden md:table-cell">Category</th>
                      <th className="text-left px-4 py-3 font-semibold text-[#25324B] hidden lg:table-cell">Type</th>
                      <th className="text-left px-4 py-3 font-semibold text-[#25324B] hidden lg:table-cell">Location</th>
                      <th className="text-right px-4 py-3 font-semibold text-[#25324B]">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobs.map((job) => (
                      <tr key={job._id} className="border-b border-[#D6DDEB] last:border-0 hover:bg-[#F8F8FD] transition-colors">
                        <td className="px-4 py-3">
                          <div className="font-medium text-[#25324B]">{job.title}</div>
                          {job.featured && <span className="text-xs bg-[#EEEBFF] text-[#4640DE] px-1.5 py-0.5 rounded-full">Featured</span>}
                        </td>
                        <td className="px-4 py-3 text-[#515B6F] hidden sm:table-cell">{job.company}</td>
                        <td className="px-4 py-3 text-[#515B6F] hidden md:table-cell">{job.category}</td>
                        <td className="px-4 py-3 hidden lg:table-cell">
                          <span className="text-xs bg-[#EEEBFF] text-[#4640DE] px-2 py-0.5 rounded-full">{job.type}</span>
                        </td>
                        <td className="px-4 py-3 text-[#515B6F] hidden lg:table-cell">{job.location}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-2">
                            <Link href={`/jobs/${job._id}`} className="p-2 text-[#7C8493] hover:text-[#4640DE] transition-colors" aria-label="View">
                              <Eye size={16} />
                            </Link>
                            <button onClick={() => setDeleteConfirm(job)} className="p-2 text-[#7C8493] hover:text-red-500 transition-colors" aria-label="Delete">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Applications Table */}
        {activeTab === 'applications' && (
          <div className="bg-white rounded-xl border border-[#D6DDEB] overflow-hidden">
            {applications.length === 0 ? (
              <div className="text-center py-16">
                <Users size={40} className="text-[#D6DDEB] mx-auto mb-3" />
                <p className="text-[#515B6F] font-medium">No applications yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#F8F8FD] border-b border-[#D6DDEB]">
                      <th className="text-left px-4 py-3 font-semibold text-[#25324B]">Applicant</th>
                      <th className="text-left px-4 py-3 font-semibold text-[#25324B] hidden sm:table-cell">Email</th>
                      <th className="text-left px-4 py-3 font-semibold text-[#25324B] hidden md:table-cell">Job Applied</th>
                      <th className="text-left px-4 py-3 font-semibold text-[#25324B] hidden lg:table-cell">Resume</th>
                      <th className="text-left px-4 py-3 font-semibold text-[#25324B] hidden lg:table-cell">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applications.map((app) => (
                      <tr key={app._id} className="border-b border-[#D6DDEB] last:border-0 hover:bg-[#F8F8FD] transition-colors">
                        <td className="px-4 py-3 font-medium text-[#25324B]">{app.name}</td>
                        <td className="px-4 py-3 text-[#515B6F] hidden sm:table-cell">{app.email}</td>
                        <td className="px-4 py-3 hidden md:table-cell">
                          {app.job ? (
                            <Link href={`/jobs/${app.job._id}`} className="text-[#4640DE] hover:underline">
                              {app.job.title} @ {app.job.company}
                            </Link>
                          ) : <span className="text-[#7C8493]">Job removed</span>}
                        </td>
                        <td className="px-4 py-3 hidden lg:table-cell">
                          <a href={app.resumeLink} target="_blank" rel="noopener noreferrer" className="text-[#4640DE] hover:underline text-xs">View Resume</a>
                        </td>
                        <td className="px-4 py-3 text-[#7C8493] hidden lg:table-cell">
                          {new Date(app.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
