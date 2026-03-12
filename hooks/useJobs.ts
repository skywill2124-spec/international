import { useState, useEffect } from 'react';
import { JobListing } from '../types';
import { MOCK_JOBS } from '../constants';

const STORAGE_KEY = 'skywill_jobs';

export const useJobs = () => {
  const [jobs, setJobs] = useState<JobListing[]>([]);

  useEffect(() => {
    const storedJobs = localStorage.getItem(STORAGE_KEY);
    if (storedJobs) {
      try {
        setJobs(JSON.parse(storedJobs));
      } catch (e) {
        console.error('Failed to parse stored jobs', e);
        setJobs(MOCK_JOBS);
      }
    } else {
      setJobs(MOCK_JOBS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_JOBS));
    }
  }, []);

  const saveJobs = (newJobs: JobListing[]) => {
    setJobs(newJobs);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newJobs));
  };

  const addJob = (job: JobListing) => {
    const updatedJobs = [job, ...jobs];
    saveJobs(updatedJobs);
  };

  const updateJob = (updatedJob: JobListing) => {
    const updatedJobs = jobs.map(j => j.id === updatedJob.id ? updatedJob : j);
    saveJobs(updatedJobs);
  };

  const deleteJob = (id: string) => {
    const updatedJobs = jobs.filter(j => j.id !== id);
    saveJobs(updatedJobs);
  };

  return { jobs, addJob, updateJob, deleteJob, saveJobs };
};
