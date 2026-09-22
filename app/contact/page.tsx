'use client';

import Link from 'next/link';
import { useState } from 'react';
import MarketingNavbar from '@/components/MarketingNavbar';
import MarketingFooter from '@/components/MarketingFooter';

const capsStyles = {
  badge: 'text-xs font-semibold uppercase tracking-[0.26em]',
  meta: 'text-xs font-semibold uppercase tracking-[0.22em]',
} as const;

const SURFACE = 'bg-white ring-1 ring-slate-200/60 shadow-[0_25px_80px_rgba(15,23,42,0.12)] dark:bg-slate-950 dark:ring-white/10 dark:shadow-[0_30px_110px_rgba(0,0,0,0.65)]';
const CARD = `rounded-[34px] ${SURFACE}`;

const contactInfo = {
  phone: '01-5919190',
  mobile: '015925290',
  email: 'info@inspireintl.com.np',
  address: 'Battisputali, Kathmandu, Nepal',
  hours: 'Sunday - Friday: 10:00 AM - 5:00 PM',
  whatsapp: '+977 9700684245',
};

const departments = [
  {
    name: 'Recruitment',
    email: 'info@inspireintl.com.np',
    phone: '01-5919190',
  },
  {
    name: 'Documentation',
    email: 'documentation@inspireintl.com.np',
    phone: '01-5919190',
  },
  {
    name: 'IT Support',
    email: 'itsupport@inspireintl.com.np',
    phone: '01-5919190',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    type: 'job-seeker',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed to send message');

      setStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        type: 'job-seeker',
      });
      alert('Thank you! Your message has been sent successfully.');
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
      alert('Sorry, something went wrong. Please try again later.');
    } finally {
      setStatus('idle');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <MarketingNavbar />

      {/* Background Effects */}
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-br from-emerald-50/30 via-slate-50 via-50% to-amber-50/40 dark:from-emerald-950/20 dark:via-slate-950 dark:to-amber-950/20" />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pb-12 pt-24 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute -left-24 top-24 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,_rgba(16,185,129,0.20),_rgba(5,150,105,0.12),_transparent_65%)] blur-[120px]" />

        <div className="relative mx-auto max-w-6xl">
          <div className="text-center space-y-6">
            <span className={`inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 ${capsStyles.badge} text-emerald-600 ring-1 ring-emerald-200/60 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-500/30`}>
              <span className="h-2 w-2 rounded-full bg-[#066f57]" />
              Get in Touch
            </span>

            <h1 className="text-5xl font-[family:'Poppins',_Inter,_sans-serif] font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-6xl">
              We're Here to <span className="bg-gradient-to-r from-[#00BFA6] to-[#00D4C6] bg-clip-text text-transparent">Help You</span>
            </h1>

            <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-300">
              Whether you're seeking opportunities abroad or looking for trusted talent, our team is ready to assist you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="relative px-4 pb-12 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className={`${CARD} p-6 text-center`}>
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500">
                <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="mb-2 font-bold text-slate-900 dark:text-white">Phone</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{contactInfo.phone}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">{contactInfo.mobile}</p>
            </div>

            <div className={`${CARD} p-6 text-center`}>
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500">
                <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="mb-2 font-bold text-slate-900 dark:text-white">Email</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{contactInfo.email}</p>
            </div>

            <div className={`${CARD} p-6 text-center`}>
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500">
                <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="mb-2 font-bold text-slate-900 dark:text-white">Location</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{contactInfo.address}</p>
            </div>

            <div className={`${CARD} p-6 text-center`}>
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500">
                <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mb-2 font-bold text-slate-900 dark:text-white">Office Hours</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{contactInfo.hours}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="relative px-4 pb-24 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Contact Form - Spans 7 columns */}
            <div className={`${CARD} p-8 lg:col-span-7`}>
              <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      placeholder="+977 98XXXXXXXX"
                    />
                  </div>

                  <div>
                    <label htmlFor="type" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                      I am a
                    </label>
                    <select
                      id="type"
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    >
                      <option value="job-seeker">Job Seeker</option>
                      <option value="employer">Employer</option>
                      <option value="partner">Partner</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    placeholder="How can we help you?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full rounded-full bg-gradient-to-r from-[#00BFA6] to-[#00D4C6] px-8 py-4 text-base font-semibold text-white shadow-lg transition hover:shadow-xl hover:shadow-emerald-500/30 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>

            {/* Department Contacts & Map - Spans 5 columns */}
            <div className="space-y-6 lg:col-span-5">
              {/* Department Contacts */}
              <div className={`${CARD} p-8`}>
                <h2 className="mb-6 text-xl font-bold text-slate-900 dark:text-white">Department Contacts</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                  {departments.map((dept) => (
                    <div key={dept.name} className="rounded-xl bg-slate-50 p-4 transition hover:bg-slate-100 dark:bg-slate-900/50 dark:hover:bg-slate-900">
                      <h3 className="mb-1 font-bold text-slate-900 dark:text-white">{dept.name}</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        <span className="font-medium">Email:</span> {dept.email}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        <span className="font-medium">Phone:</span> {dept.phone}
                      </p>
                    </div>
                  ))}
                </div>

                {/* WhatsApp Interactive CTA */}
                <a
                  href={`https://wa.me/${contactInfo.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 flex items-center gap-3 rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-cyan-500/10 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white shadow-md">
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-slate-900 dark:text-white">Instant WhatsApp Consultation</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Direct response: {contactInfo.whatsapp}</p>
                  </div>
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    Live
                  </span>
                </a>
              </div>

              {/* Map */}
              <div className={`overflow-hidden rounded-[34px] border border-emerald-100/60 shadow-lg dark:border-emerald-500/20`}>
                <iframe
                  title="Inspire International Employment office location"
                  src="https://maps.google.com/maps?q=Inspire%20International%20Employment%20Pvt.%20Ltd.%20Battisputali%20Kathmandu&t=&z=17&ie=UTF8&iwloc=&output=embed"
                  className="h-[300px] w-full"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Transit & Visiting Guide */}
              <div className={`${CARD} p-6 sm:p-7 space-y-4`}>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 text-sm font-bold">
                    📍
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">Office Transit & Visitor Access</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Headquarters Landmark & Reception Guide</p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 text-xs text-slate-600 dark:text-slate-300">
                  <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
                    <p className="font-semibold text-slate-900 dark:text-white mb-1">🏢 Key Landmarks</p>
                    <p>Opposite lane to Dwarika’s Hotel, 800m east of Gaushala Ring Road intersection, 5 minutes from Tribhuvan International Airport (TIA).</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
                    <p className="font-semibold text-slate-900 dark:text-white mb-1">🚌 Public Commute</p>
                    <p>Direct microbuses & city buses from Ratnapark, Koteshwor, and Chabahil stop at Battisputali Chowk (3-minute walk to gate).</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
                    <p className="font-semibold text-slate-900 dark:text-white mb-1">🕒 Walk-in Verification Hours</p>
                    <p>Sunday – Friday: 09:30 AM – 05:30 PM. Passport submission & document intake desk closes at 04:30 PM.</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
                    <p className="font-semibold text-slate-900 dark:text-white mb-1">🅿️ Candidate Facilities</p>
                    <p>On-site dedicated parking for two-wheelers and visitors. AC waiting lounge with biometric counter assistance.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter variant="full" />
    </div>
  );
}