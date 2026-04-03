'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Job {
    id: number | string;
    title: string;
    company: string;
    location: string;
    category: string;
    created_at?: string;
}

export default function AdminDashboard() {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const res = await fetch('/api/jobs');
            if (res.ok) {
                const data = await res.json();
                setJobs(data);
            }
        } catch (error) {
            console.error('Failed to fetch jobs', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number | string) => {
        if (!confirm('Are you sure you want to delete this job functionality? This cannot be undone.')) return;

        try {
            // Optimistic update
            setJobs(jobs.filter(job => job.id !== id));

            const res = await fetch(`/api/jobs?id=${id}`, {
                method: 'DELETE',
            });

            if (!res.ok) {
                // Revert if failed (or just refetch)
                fetchJobs();
                alert('Failed to delete job');
            }
        } catch (error) {
            alert('Error deleting job');
        }
    };

    const handleLogout = async () => {
        try {
            await fetch('/api/auth/logout', { method: 'POST' });
            router.push('/khuljasimsim');
        } catch (error) {
            console.error('Logout failed', error);
            router.push('/');
        }
    };

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 p-6 dark:bg-slate-950">
            <div className="mx-auto max-w-5xl">
                <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Job Dashboard</h1>
                        <p className="text-slate-500 dark:text-slate-400">Manage your active listings</p>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={handleLogout}
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                            Back Home
                        </button>
                        <Link
                            href="/khuljasimsim/dashboard/add-job"
                            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 transition-colors"
                        >
                            + Add New Job
                        </Link>
                    </div>
                </header>

                <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
                    <ul role="list" className="divide-y divide-slate-100 dark:divide-slate-800">
                        {jobs.length === 0 ? (
                            <li className="p-8 text-center text-slate-500">No jobs found. Click "Add New Job" to start.</li>
                        ) : (
                            (jobs || []).map((job) => (
                                <li key={job.id} className="flex items-center justify-between gap-x-6 p-5 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                    <div className="min-w-0">
                                        <div className="flex items-start gap-x-3">
                                            <p className="text-sm font-semibold leading-6 text-slate-900 dark:text-white">{job.title}</p>
                                            <p className={`rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${job.category === 'healthcare' ? 'bg-blue-50 text-blue-700 ring-blue-600/20' :
                                                job.category === 'construction' ? 'bg-yellow-50 text-yellow-700 ring-yellow-600/20' :
                                                    'bg-gray-50 text-gray-600 ring-gray-500/10'
                                                }`}>{job.category}</p>
                                        </div>
                                        <div className="mt-1 flex items-center gap-x-2 text-xs leading-5 text-slate-500">
                                            <p className="truncate">{job.company}</p>
                                            <svg viewBox="0 0 2 2" className="h-0.5 w-0.5 fill-current"><circle cx={1} cy={1} r={1} /></svg>
                                            <p className="whitespace-nowrap">{job.location}</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-none items-center gap-x-4">
                                        <button
                                            onClick={() => handleDelete(job.id)}
                                            className="rounded-md bg-white px-2.5 py-1.5 text-sm font-semibold text-red-600 shadow-sm ring-1 ring-inset ring-red-300 hover:bg-red-50 dark:bg-transparent dark:ring-red-900/40 dark:hover:bg-red-900/20"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </li>
                            ))
                        )}
                    </ul>
                </div>
            </div>
        </div>
    );
}
