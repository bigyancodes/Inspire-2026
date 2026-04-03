'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AddJobPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        company: '',
        location: '',
        salary: '',
        category: 'other',
        type: 'Full Time',
        experience: '',
        urgent: false,
        image: '/images/logo.png' // Default image
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, urgent: e.target.checked }));
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files?.[0]) return;

        setUploading(true);
        const file = e.target.files[0];
        const data = new FormData();
        data.append('file', file);

        try {
            const res = await fetch('/api/upload', {
                method: 'POST',
                body: data
            });
            const json = await res.json();
            if (json.success) {
                setFormData(prev => ({ ...prev, image: json.url }));
            } else {
                alert('Upload failed: ' + json.error);
            }
        } catch (err) {
            alert('Upload error');
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/jobs', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                router.push('/khuljasimsim/dashboard');
            } else {
                alert('Failed to add job');
            }
        } catch (error) {
            alert('Error submitting form');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 p-6 dark:bg-slate-950">
            <div className="mx-auto max-w-2xl bg-white p-8 rounded-2xl shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
                <div className="mb-8">
                    <Link href="/khuljasimsim/dashboard" className="text-sm text-slate-500 hover:text-emerald-600 mb-4 inline-block">&larr; Back to Dashboard</Link>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Add New Job</h1>
                    <p className="text-slate-500">Post a new opportunity to the job board.</p>
                </div>

                <div className="mb-6 rounded-lg border-2 border-dashed border-slate-300 p-6 text-center dark:border-slate-700">
                    <label className="cursor-pointer block">
                        <span className="mb-2 block text-sm font-semibold text-slate-900 dark:text-white">Job Image</span>
                        {formData.image !== '/images/logo.png' ? (
                            <div className="relative mx-auto h-40 w-full max-w-sm overflow-hidden rounded-lg">
                                <img src={formData.image} alt="Preview" className="h-full w-full object-cover" />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity hover:opacity-100">
                                    <span className="text-white font-medium">Click to change</span>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-4 text-slate-500">
                                <svg className="mb-2 h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                <span>Click to upload image</span>
                            </div>
                        )}
                        <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                    </label>
                    {uploading && <p className="mt-2 text-sm text-emerald-600 animate-pulse">Uploading...</p>}
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Job Title</label>
                            <input required name="title" value={formData.title} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-800 dark:border-slate-700 py-2 px-3" placeholder="e.g. Senior Nurse" />
                        </div>

                        <div className="col-span-1">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Company Name</label>
                            <input required name="company" value={formData.company} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-800 dark:border-slate-700 py-2 px-3" placeholder="e.g. Elite Health" />
                        </div>

                        <div className="col-span-1">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Location</label>
                            <input required name="location" value={formData.location} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-800 dark:border-slate-700 py-2 px-3" placeholder="e.g. Dubai, UAE" />
                        </div>

                        <div className="col-span-1">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Salary</label>
                            <input name="salary" value={formData.salary} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-800 dark:border-slate-700 py-2 px-3" placeholder="e.g. 5000 AED" />
                        </div>

                        <div className="col-span-1">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Category</label>
                            <select name="category" value={formData.category} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-800 dark:border-slate-700 py-2 px-3">
                                <option value="healthcare">Healthcare</option>
                                <option value="security">Security</option>
                                <option value="technical">Technical</option>
                                <option value="construction">Construction</option>
                                <option value="driver">Driver</option>
                                <option value="other">Other</option>
                            </select>
                        </div>

                        <div className="col-span-1">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Type</label>
                            <input name="type" value={formData.type} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-800 dark:border-slate-700 py-2 px-3" />
                        </div>

                        <div className="col-span-1">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Experience</label>
                            <input name="experience" value={formData.experience} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-800 dark:border-slate-700 py-2 px-3" placeholder="e.g. 2 years" />
                        </div>
                    </div>

                    <div className="relative flex items-start">
                        <div className="flex h-6 items-center">
                            <input
                                id="urgent"
                                name="urgent"
                                type="checkbox"
                                checked={formData.urgent}
                                onChange={handleCheckbox}
                                className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                            />
                        </div>
                        <div className="ml-3 text-sm leading-6">
                            <label htmlFor="urgent" className="font-medium text-slate-900 dark:text-white">Urgent Hiring?</label>
                            <p className="text-slate-500">Highlights this job with an urgent badge.</p>
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:opacity-70"
                        >
                            {loading ? 'Creating...' : 'Create Job Listing'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
