import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

// Jobs
export const getJobs = (params) => api.get('/jobs', { params });
export const getJobById = (id) => api.get(`/jobs/${id}`);
export const createJob = (data) => api.post('/jobs', data);
export const deleteJob = (id) => api.delete(`/jobs/${id}`);
export const getCategories = () => api.get('/jobs/categories');

// Applications
export const submitApplication = (data) => api.post('/applications', data);
export const getApplications = (jobId) =>
  api.get('/applications', { params: jobId ? { jobId } : {} });

export default api;
