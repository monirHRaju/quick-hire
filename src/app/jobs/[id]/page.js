'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getJobById, submitApplication } from '@/lib/api';
import { MapPin, Clock, Bookmark, Share2, ArrowLeft, CheckCircle } from 'lucide-react';
import Link from 'next/link';

const TYPE_COLORS = {
  'Full-time': 'text-[#4640DE] bg-[#EEEBFF]',
  'Part-time': 'text-[#7B61FF] bg-[#F1EEFF]',
  Remote: 'text-[#56CDAD] bg-[#DEFFE3]',
  Contract: 'text-[#FFB836] bg-[#FFF5E0]',
  Internship: 'text-[#FF6550] bg-[#FFF0EE]',
};

const COMPANY_COLORS = ['bg-blue-100 text-blue-700','bg-purple-100 text-purple-700','bg-green-100 text-green-700','bg-orange-100 text-orange-700'];

function CompanyInitials({ company }) {
  const initials = company.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  const colorIdx = company.charCodeAt(0) % COMPANY_COLORS.length;
  return (
    <div className={`w-16 h-16 rounded-lg flex items-center justify-center font-bold text-xl flex-shrink-0 ${COMPANY_COLORS[colorIdx]}`}>
      {initials}
    </div>
  );
}

export default function JobDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', resumeLink: '', coverNote: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getJobById(id);
        setJob(res.data.data);
      } catch {
        router.push('/jobs');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Invalid email address';
    if (!form.resumeLink.trim()) errs.resumeLink = 'Resume link is required';
    else if (!/^https?:\/\//.test(form.resumeLink)) errs.resumeLink = 'Must be a valid URL (http/https)';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSubmitting(true);
    setFormError('');
    try {
      await submitApplication({ jobId: id, ...form });
      setSubmitted(true);
    } catch (err) {
      setFormError(err?.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#4640DE] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!job) return null;

  const typeClass = TYPE_COLORS[job.type] || 'text-[#4640DE] bg-[#EEEBFF]';

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1 bg-[#F8F8FD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back */}
          <Link href="/jobs" className="inline-flex items-center gap-2 text-sm text-[#515B6F] hover:text-[#4640DE] mb-6 transition-colors">
            <ArrowLeft size={16} /> Back to jobs
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Job Header */}
              <div className="bg-white rounded-xl border border-[#D6DDEB] p-6">
                <div className="flex items-start gap-4">
                  <CompanyInitials company={job.company} />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h1 className="text-xl sm:text-2xl font-bold text-[#25324B] mb-1">{job.title}</h1>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-[#515B6F]">
                          <span className="font-medium">{job.company}</span>
                          <span className="flex items-center gap-1"><MapPin size={14} />{job.location}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="p-2 border border-[#D6DDEB] rounded-lg hover:border-[#4640DE] transition-colors" aria-label="Save">
                          <Bookmark size={18} className="text-[#7C8493]" />
                        </button>
                        <button className="p-2 border border-[#D6DDEB] rounded-lg hover:border-[#4640DE] transition-colors" aria-label="Share">
                          <Share2 size={18} className="text-[#7C8493]" />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${typeClass}`}>{job.type}</span>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F8F8FD] text-[#515B6F] border border-[#D6DDEB]">{job.category}</span>
                      {job.tags?.map((tag) => (
                        <span key={tag} className="text-xs px-2.5 py-1 rounded-full border border-[#D6DDEB] text-[#515B6F]">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="bg-white rounded-xl border border-[#D6DDEB] p-6">
                <h2 className="font-bold text-[#25324B] text-lg mb-4">Job Description</h2>
                <div className="prose prose-sm max-w-none text-[#515B6F] leading-relaxed">
                  {job.description.split('\n').map((para, i) => (
                    <p key={i} className="mb-3">{para}</p>
                  ))}
                </div>
                {job.requirements && (
                  <>
                    <h3 className="font-bold text-[#25324B] mt-6 mb-3">Requirements</h3>
                    <div className="text-[#515B6F] text-sm leading-relaxed">
                      {job.requirements.split('.').filter(Boolean).map((req, i) => (
                        <div key={i} className="flex items-start gap-2 mb-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#4640DE] mt-2 flex-shrink-0" />
                          <span>{req.trim()}.</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Apply Form */}
              <div className="bg-white rounded-xl border border-[#D6DDEB] p-6" id="apply">
                <h2 className="font-bold text-[#25324B] text-lg mb-1">Apply Now</h2>
                <p className="text-sm text-[#7C8493] mb-6">Fill out the form below to apply for this position</p>

                {submitted ? (
                  <div className="flex flex-col items-center py-8 text-center">
                    <CheckCircle size={48} className="text-green-500 mb-4" />
                    <h3 className="font-bold text-[#25324B] text-lg mb-2">Application Submitted!</h3>
                    <p className="text-[#515B6F] text-sm">
                      Thanks, <strong>{form.name}</strong>! We've received your application for <strong>{job.title}</strong> at <strong>{job.company}</strong>. Good luck!
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {formError && (
                      <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">
                        {formError}
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-[#25324B] mb-1.5">Full Name *</label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="John Smith"
                          className={`w-full border rounded-lg px-4 py-2.5 text-sm outline-none transition-colors ${errors.name ? 'border-red-400 bg-red-50' : 'border-[#D6DDEB] focus:border-[#4640DE]'}`}
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#25324B] mb-1.5">Email Address *</label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="john@example.com"
                          className={`w-full border rounded-lg px-4 py-2.5 text-sm outline-none transition-colors ${errors.email ? 'border-red-400 bg-red-50' : 'border-[#D6DDEB] focus:border-[#4640DE]'}`}
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#25324B] mb-1.5">Resume Link (URL) *</label>
                      <input
                        type="url"
                        value={form.resumeLink}
                        onChange={(e) => setForm({ ...form, resumeLink: e.target.value })}
                        placeholder="https://drive.google.com/your-resume"
                        className={`w-full border rounded-lg px-4 py-2.5 text-sm outline-none transition-colors ${errors.resumeLink ? 'border-red-400 bg-red-50' : 'border-[#D6DDEB] focus:border-[#4640DE]'}`}
                      />
                      {errors.resumeLink && <p className="text-red-500 text-xs mt-1">{errors.resumeLink}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#25324B] mb-1.5">Cover Note</label>
                      <textarea
                        rows={4}
                        value={form.coverNote}
                        onChange={(e) => setForm({ ...form, coverNote: e.target.value })}
                        placeholder="Tell us why you're a great fit for this role..."
                        className="w-full border border-[#D6DDEB] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#4640DE] transition-colors resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full sm:w-auto bg-[#4640DE] hover:bg-[#3830c2] disabled:opacity-60 text-white font-semibold px-8 py-3 rounded-lg transition-colors text-sm flex items-center gap-2"
                    >
                      {submitting ? (
                        <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Submitting...</>
                      ) : 'Submit Application'}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              {/* Job Overview */}
              <div className="bg-white rounded-xl border border-[#D6DDEB] p-6">
                <h3 className="font-bold text-[#25324B] mb-4">Job Overview</h3>
                <div className="space-y-4">
                  {[
                    { icon: <Clock size={18} />, label: 'Job Type', value: job.type },
                    { icon: <MapPin size={18} />, label: 'Location', value: job.location },
                    { icon: <span className="text-base">💼</span>, label: 'Category', value: job.category },
                    { icon: <span className="text-base">💰</span>, label: 'Salary', value: job.salary || 'Competitive' },
                    { icon: <span className="text-base">📅</span>, label: 'Posted', value: new Date(job.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) },
                  ].map(({ icon, label, value }) => (
                    <div key={label} className="flex items-start gap-3">
                      <span className="text-[#4640DE] mt-0.5">{icon}</span>
                      <div>
                        <p className="text-xs text-[#7C8493]">{label}</p>
                        <p className="text-sm font-semibold text-[#25324B]">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <a
                  href="#apply"
                  className="mt-6 block text-center bg-[#4640DE] hover:bg-[#3830c2] text-white font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
                >
                  Apply Now
                </a>
              </div>

              {/* Company Info */}
              <div className="bg-white rounded-xl border border-[#D6DDEB] p-6">
                <h3 className="font-bold text-[#25324B] mb-4">About the Company</h3>
                <div className="flex items-center gap-3 mb-3">
                  <CompanyInitials company={job.company} />
                  <div>
                    <p className="font-semibold text-[#25324B] text-sm">{job.company}</p>
                    <p className="text-xs text-[#7C8493]">Technology Company</p>
                  </div>
                </div>
                <p className="text-sm text-[#515B6F] leading-relaxed">
                  {job.company} is a leading company in the {job.category} industry, committed to innovation and excellence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
