'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COUNTRIES } from '@/components/constants';

interface JobCategory {
    id: string;
    name: string;
}

interface JobApplicationModalProps {
    isOpen: boolean;
    onClose: () => void;
    jobTitle: string;
    isGeneralApplication?: boolean;
    jobCategories?: JobCategory[];
}

export default function JobApplicationModal({
    isOpen,
    onClose,
    jobTitle,
    isGeneralApplication = false,
    jobCategories = []
}: JobApplicationModalProps) {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        selectedCategory: '',
        otherPosition: '',
        interestedCountry: '',
        experience: '',
        licenseType: '',
        qualifications: '',
    });
    const [cvFile, setCvFile] = useState<File | null>(null);
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Reset form when modal opens/closes
    useEffect(() => {
        if (isOpen) {
            setFormData(prev => ({
                ...prev,
                selectedCategory: '',
                otherPosition: '',
                interestedCountry: '',
                experience: '',
                licenseType: '',
                qualifications: ''
            }));
            setStatus('idle');
            setCvFile(null);
        }
    }, [isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (file.size > 5 * 1024 * 1024) {
                alert('File size exceeds the 5MB limit. Please upload a smaller PDF or DOC file.');
                e.target.value = '';
                return;
            }
            setCvFile(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (isGeneralApplication && !formData.selectedCategory) {
            alert('Please select an interested position');
            return;
        }

        setStatus('submitting');

        const data = new FormData();
        data.append('name', formData.name);
        data.append('phone', formData.phone);
        data.append('email', formData.email);
        data.append('interestedCountry', formData.interestedCountry);
        data.append('experience', formData.experience);

        if (formData.licenseType) data.append('licenseType', formData.licenseType);
        if (formData.qualifications) data.append('qualifications', formData.qualifications);

        // For general application, use the selected category as the job title
        let finalJobTitle = jobTitle;
        if (isGeneralApplication) {
            const categoryName = jobCategories.find(c => c.id === formData.selectedCategory)?.name || formData.selectedCategory;
            finalJobTitle = `General Application - ${categoryName}`;
            if (formData.selectedCategory === 'other' && formData.otherPosition) {
                finalJobTitle += ` (${formData.otherPosition})`;
            }
        }

        data.append('jobTitle', finalJobTitle);
        if (cvFile) {
            data.append('cv', cvFile);
        }

        try {
            const response = await fetch('/api/apply', {
                method: 'POST',
                body: data,
            });

            if (!response.ok) throw new Error('Failed to submit application');

            setStatus('success');
            setTimeout(() => {
                onClose();
                setStatus('idle');
            }, 2000);
        } catch (error) {
            console.error('Error submitting application:', error);
            setStatus('error');
        }
    };

    const modalTitle = isGeneralApplication ? 'General Application' : `Apply for ${jobTitle}`;
    const isDriver = formData.selectedCategory === 'driver';
    const isNurse = formData.selectedCategory === 'healthcare' || formData.selectedCategory === 'nurse';

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center px-4 sm:px-0">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative max-h-[90vh] w-[95%] max-w-lg overflow-y-auto rounded-3xl bg-white shadow-2xl dark:bg-slate-900 sm:w-full"
                    >
                        {/* Header */}
                        <div className="sticky top-0 z-10 bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-4">
                            <div className="flex items-center justify-between text-white">
                                <h3 className="text-xl font-bold">{modalTitle}</h3>
                                <button
                                    onClick={onClose}
                                    className="rounded-full bg-white/20 p-1 hover:bg-white/30 transition-colors"
                                >
                                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Body */}
                        <div className="p-6">
                            {status === 'success' ? (
                                <div className="flex flex-col items-center justify-center py-8 text-center">
                                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
                                        <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <h4 className="text-xl font-bold text-slate-900 dark:text-white">Application Sent!</h4>
                                    <p className="mt-2 text-slate-600 dark:text-slate-400">
                                        Thank you for applying. We will review your application and get back to you soon.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    {isGeneralApplication && (
                                        <>
                                            <div>
                                                <label htmlFor="selectedCategory" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                                    Interested Position *
                                                </label>
                                                <div className="relative">
                                                    <select
                                                        id="selectedCategory"
                                                        name="selectedCategory"
                                                        required
                                                        value={formData.selectedCategory}
                                                        onChange={handleChange}
                                                        className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                                    >
                                                        <option value="" disabled>Select a position</option>
                                                        {(jobCategories || []).map((category) => (
                                                            <option key={category.id} value={category.id}>
                                                                {category.name}
                                                            </option>
                                                        ))}
                                                        <option value="other">Other</option>
                                                    </select>
                                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                        </svg>
                                                    </div>
                                                </div>
                                            </div>

                                            {formData.selectedCategory === 'other' && (
                                                <div>
                                                    <label htmlFor="otherPosition" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                                        Specify Position *
                                                    </label>
                                                    <input
                                                        type="text"
                                                        id="otherPosition"
                                                        name="otherPosition"
                                                        required
                                                        value={formData.otherPosition}
                                                        onChange={handleChange}
                                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                                        placeholder="e.g. Graphic Designer"
                                                    />
                                                </div>
                                            )}

                                            <div>
                                                <label htmlFor="interestedCountry" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                                    Interested Country *
                                                </label>
                                                <div className="relative">
                                                    <select
                                                        id="interestedCountry"
                                                        name="interestedCountry"
                                                        required
                                                        value={formData.interestedCountry}
                                                        onChange={handleChange}
                                                        className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                                    >
                                                        <option value="" disabled>Select a country</option>
                                                        {COUNTRIES.map((country) => (
                                                            <option key={country} value={country}>
                                                                {country}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                        </svg>
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    )}

                                    {/* Conditional Fields */}
                                    {isDriver && (
                                        <div>
                                            <label htmlFor="licenseType" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                                Driving License *
                                            </label>
                                            <div className="relative">
                                                <select
                                                    id="licenseType"
                                                    name="licenseType"
                                                    required
                                                    value={formData.licenseType}
                                                    onChange={handleChange}
                                                    className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                                >
                                                    <option value="" disabled>Select license type</option>
                                                    <option value="Nepal License">Nepal License</option>
                                                    <option value="GCC License">GCC License</option>
                                                    <option value="Both">Both</option>
                                                    <option value="None">None</option>
                                                </select>
                                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                                                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {isNurse && (
                                        <div>
                                            <label htmlFor="qualifications" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                                Qualifications / Courses *
                                            </label>
                                            <input
                                                type="text"
                                                id="qualifications"
                                                name="qualifications"
                                                required
                                                value={formData.qualifications}
                                                onChange={handleChange}
                                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                                placeholder="e.g. B.Sc Nursing, BN, PCL Nursing"
                                            />
                                        </div>
                                    )}

                                    <div>
                                        <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                            placeholder="John Doe"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Phone Number *
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            required
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                            placeholder="+977 98XXXXXXXX"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Email Address (Optional)
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                            placeholder="john@example.com"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="experience" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Experience (Optional)
                                        </label>
                                        <textarea
                                            id="experience"
                                            name="experience"
                                            rows={3}
                                            value={formData.experience}
                                            onChange={handleChange}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                            placeholder="Briefly describe your work experience..."
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Upload CV / Resume (Optional)
                                        </label>
                                        <div
                                            onClick={() => fileInputRef.current?.click()}
                                            className="cursor-pointer rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center transition-colors hover:border-emerald-500 hover:bg-emerald-50/50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-emerald-500/50 dark:hover:bg-emerald-900/10"
                                        >
                                            <input
                                                type="file"
                                                ref={fileInputRef}
                                                onChange={handleFileChange}
                                                accept=".pdf,.doc,.docx"
                                                className="hidden"
                                            />
                                            {cvFile ? (
                                                <div className="flex items-center justify-center gap-2 text-emerald-600 dark:text-emerald-400">
                                                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    <span className="font-medium">{cvFile.name}</span>
                                                </div>
                                            ) : (
                                                <div className="text-slate-500 dark:text-slate-400">
                                                    <svg className="mx-auto mb-2 h-8 w-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                                    </svg>
                                                    <p className="text-sm">Click to upload CV (PDF, DOC, DOCX)</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {status === 'error' && (
                                        <p className="text-center text-sm text-red-500">
                                            Something went wrong. Please try again.
                                        </p>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={status === 'submitting'}
                                        className="mt-4 w-full rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3 font-bold text-white shadow-lg transition-all hover:shadow-emerald-500/30 disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        {status === 'submitting' ? 'Sending...' : (isGeneralApplication ? 'Apply Now' : 'Submit Application')}
                                    </button>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
