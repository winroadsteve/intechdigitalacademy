import { useState, type FormEvent } from 'react';
import { COURSES_CATALOG } from '../data/coursesCatalog';
import {
  buildDefaultCoursePricingMap,
  formatNairaAmount,
} from '../data/coursePricing';
import type { PageRoute } from '../lib/routes';
import { trackTrafficEvent } from '../lib/trafficAnalytics';
import type { CourseId, CoursePricingRuntimeItem } from '../types/academy';

interface AdmissionPageProps {
  coursePricingMap?: Record<CourseId, CoursePricingRuntimeItem>;
  onNavigate: (route: PageRoute) => void;
  onOpenCheckout?: (courseId: CourseId) => void;
}

export function AdmissionPage({
  coursePricingMap,
  onNavigate,
  onOpenCheckout,
}: AdmissionPageProps) {
  const pricingMap = coursePricingMap ?? buildDefaultCoursePricingMap();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [campus, setCampus] = useState('Jos Center (Plateau State)');
  const [course, setCourse] = useState('Microsoft Excel & Data Analytics');
  const [schedule, setSchedule] = useState('Weekday Morning (9am – 12pm)');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setErrorMsg('Please fill in your full name, email address, and phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'admission',
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          campus,
          course,
          schedule,
          message: notes.trim(),
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        referenceId?: string;
        error?: string;
      };
      if (!response.ok) {
        setErrorMsg(data.error || 'Could not submit your application right now.');
        return;
      }
      setSubmittedRef(data.referenceId || `IDA-${Date.now().toString().slice(-6)}`);
      const matchedCourseId =
        COURSES_CATALOG.find(
          (c) =>
            c.shortTitle === course ||
            c.title === course ||
            course.toLowerCase().includes(c.interestCategory)
        )?.id ?? '';
      void trackTrafficEvent({
        eventType: 'inquiry_submit',
        path: '/admission',
        courseId: matchedCourseId,
      });
      setFullName('');
      setEmail('');
      setPhone('');
      setNotes('');
    } catch {
      setErrorMsg('Network error submitting your application. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="hero-gradient-bg border-b border-[var(--light-border-color)] py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full tint-sky-15 text-[var(--primary-color)] text-sm font-bold">
              <i className="fa-solid fa-calendar-check text-[var(--accent-color)]" aria-hidden="true" />
              <span>Rolling Cohort Admissions &bull; Jos, Lagos &amp; Online</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold font-heading text-[var(--dark-text-color)]">
              Claim Your Spot for Our Next Training Cohort
            </h1>
            <p className="text-base sm:text-lg text-gray-700 dark:text-slate-300 leading-relaxed">
              Reserve a workstation seat at our Jos or Lagos center—or enroll in our live online
              tracks—with clear fees and flexible schedules built around work and school.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#FAFDFA] dark:bg-[#050C07] transition-colors">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Admission Details & Schedules */}
          <div className="lg:col-span-5 space-y-8">
            <div className="rounded-2xl border border-[var(--light-border-color)] bg-[var(--light-background-color)] p-6 sm:p-7 space-y-4">
              <h2 className="text-xl font-bold font-heading text-[var(--dark-text-color)]">
                3 Simple Steps to Enroll
              </h2>
              <ol className="space-y-4 text-sm text-gray-700 dark:text-slate-300">
                {[
                  {
                    step: '1',
                    title: 'Submit Your Spot Request',
                    desc: 'Pick your preferred campus (Jos, Lagos, or Online), course, and class time.',
                  },
                  {
                    step: '2',
                    title: 'Confirm Schedule & Fee Plan',
                    desc: 'Our admissions coordinator calls or messages you within 24 hours with transparent tuition and installment options.',
                  },
                  {
                    step: '3',
                    title: 'Start Classes & Access Your Portal',
                    desc: 'Receive your official student receipt, workstation seat, and instant portal login.',
                  },
                ].map((s) => (
                  <li key={s.step} className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-full bg-[var(--primary-color)] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {s.step}
                    </span>
                    <div>
                      <p className="font-bold text-[var(--dark-text-color)]">{s.title}</p>
                      <p className="text-gray-600 dark:text-slate-300">{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {onOpenCheckout && (
              <div className="rounded-2xl border border-[#81C784] dark:border-emerald-700/60 bg-[#E8F5E9] dark:bg-emerald-950/35 p-6 sm:p-7 space-y-3 shadow-sm">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#2E7D32] dark:text-emerald-400">
                  Instant Online Tuition Checkout
                </p>
                <h2 className="text-xl font-bold font-heading text-[var(--dark-text-color)]">
                  Ready to Enroll Now via Paystack?
                </h2>
                <p className="text-sm text-gray-700 dark:text-slate-300 leading-relaxed">
                  Pay your full course fee or 50% starter deposit online via Card, Bank Transfer, or USSD and receive an instant verified receipt in your Student Portal.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const matched =
                      COURSES_CATALOG.find(
                        (c) =>
                          c.shortTitle === course ||
                          c.title === course ||
                          course.toLowerCase().includes(c.interestCategory)
                      )?.id ?? 'course06';
                    onOpenCheckout(matched);
                  }}
                  className="w-full px-5 py-3 rounded-[var(--button-rounded-radius)] bg-[#2E7D32] hover:bg-[#1B5E20] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <i className="fa-solid fa-credit-card" aria-hidden="true" />
                  <span>
                    {(() => {
                      const paidCourses = Object.values(pricingMap).filter((c) => !c.isFree);
                      if (paidCourses.length === 0) {
                        return 'Start Free Courses Today';
                      }
                      const lowestPaid = Math.min(...paidCourses.map((c) => c.fullTuitionNaira));
                      return `Enroll & Pay via Paystack (From ${formatNairaAmount(lowestPaid)})`;
                    })()}
                  </span>
                </button>
              </div>
            )}

            <div className="rounded-2xl border border-[var(--light-border-color)] bg-white dark:bg-[#0B110F] p-6 sm:p-7 space-y-4 shadow-sm">
              <h2 className="text-xl font-bold font-heading text-[var(--dark-text-color)]">
                Entry Requirements &amp; Schedules
              </h2>
              <ul className="space-y-2.5 text-sm text-gray-700 dark:text-slate-300">
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-check text-[var(--primary-color)] mt-1" aria-hidden="true" />
                  <span>No prior coding or tech background needed for beginner tracks.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-check text-[var(--primary-color)] mt-1" aria-hidden="true" />
                  <span>Workstations provided in Jos &amp; Lagos (you can also bring your laptop).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-check text-[var(--primary-color)] mt-1" aria-hidden="true" />
                  <span>Flexible installment plans (split payments across training weeks).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-check text-[var(--primary-color)] mt-1" aria-hidden="true" />
                  <span>Weekday Morning, Afternoon, Saturday Executive &amp; Live Online sessions.</span>
                </li>
              </ul>

              <button
                type="button"
                onClick={() => onNavigate('/faqs')}
                className="text-sm font-bold text-[var(--primary-color)] hover:underline inline-flex items-center gap-1.5"
              >
                <span>Read Tuition &amp; Schedule FAQs</span>
                <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right: Working Admission Form */}
          <div className="lg:col-span-7 rounded-2xl border border-[var(--light-border-color)] bg-white dark:bg-[#0B110F] p-6 sm:p-10 shadow-lg">
            {submittedRef ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full tint-primary-15 text-[var(--primary-color)] mx-auto flex items-center justify-center text-2xl">
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold font-heading text-[var(--dark-text-color)]">
                  Spot Reservation Received!
                </h2>
                <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 max-w-md mx-auto">
                  Reference ID: <strong className="font-mono text-[var(--primary-color)]">{submittedRef}</strong>. Our admissions team in Jos/Lagos will reach out shortly with your cohort start date and fee schedule.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="btn-secondary-cta px-5 py-2.5 text-sm font-semibold"
                  >
                    Submit Another Application
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/courses')}
                    className="btn-primary-cta px-5 py-2.5 text-sm font-semibold"
                  >
                    Start Free Practice Now
                  </button>
                </div>
              </div>
            ) : (
              <form
                data-landingsite-contact-form="true"
                onSubmit={(e) => void handleSubmit(e)}
                className="space-y-5"
              >
                <div className="space-y-1">
                  <h2 className="text-2xl font-bold font-heading text-[var(--dark-text-color)]">
                    Reserve Your Seat
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-slate-400">
                    Complete this quick form and our team will contact you within 1 business day.
                  </p>
                </div>

                {errorMsg && (
                  <div className="rounded-[var(--button-rounded-radius)] tint-accent-12 border border-[var(--accent-color)] px-4 py-3 text-sm text-[var(--dark-text-color)] font-semibold">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="adm-name"
                      className="block text-sm font-semibold text-[var(--dark-text-color)]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="adm-name"
                      name="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Chinedu Okafor"
                      className="w-full px-4 py-3 rounded-[var(--button-rounded-radius)] border border-[var(--light-border-color)] bg-white dark:bg-[#080D0B] text-[var(--dark-text-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="adm-email"
                      className="block text-sm font-semibold text-[var(--dark-text-color)]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="adm-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-[var(--button-rounded-radius)] border border-[var(--light-border-color)] bg-white dark:bg-[#080D0B] text-[var(--dark-text-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="adm-phone"
                      className="block text-sm font-semibold text-[var(--dark-text-color)]"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="adm-phone"
                      name="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234 800 000 0000"
                      className="w-full px-4 py-3 rounded-[var(--button-rounded-radius)] border border-[var(--light-border-color)] bg-white dark:bg-[#080D0B] text-[var(--dark-text-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="adm-campus"
                      className="block text-sm font-semibold text-[var(--dark-text-color)]"
                    >
                      Preferred Training Location
                    </label>
                    <select
                      id="adm-campus"
                      name="campus"
                      value={campus}
                      onChange={(e) => setCampus(e.target.value)}
                      className="w-full px-4 py-3 rounded-[var(--button-rounded-radius)] border border-[var(--light-border-color)] bg-white dark:bg-[#080D0B] text-[var(--dark-text-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] text-sm"
                    >
                      <option value="Jos Center (Plateau State)">Jos Center (Plateau State)</option>
                      <option value="Lagos Center (Ikeja)">Lagos Center (Ikeja)</option>
                      <option value="Live Online Cohort">Live Online Cohort</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="adm-course"
                      className="block text-sm font-semibold text-[var(--dark-text-color)]"
                    >
                      Primary Course of Interest
                    </label>
                    <select
                      id="adm-course"
                      name="course"
                      value={course}
                      onChange={(e) => setCourse(e.target.value)}
                      className="w-full px-4 py-3 rounded-[var(--button-rounded-radius)] border border-[var(--light-border-color)] bg-white dark:bg-[#080D0B] text-[var(--dark-text-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] text-sm"
                    >
                      <option value="Microsoft Excel & Data Analytics">
                        Microsoft Excel &amp; Data Analytics
                      </option>
                      <option value="Microsoft Word & Office Productivity">
                        Microsoft Word &amp; Office Productivity
                      </option>
                      <option value="PowerPoint & Business Presentations">
                        PowerPoint &amp; Business Presentations
                      </option>
                      <option value="AI Training, Websites & Video">
                        AI Training, Websites &amp; Video
                      </option>
                      {COURSES_CATALOG.map((c) => (
                        <option key={c.id} value={c.shortTitle}>
                          {c.code}: {c.shortTitle}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="adm-schedule"
                      className="block text-sm font-semibold text-[var(--dark-text-color)]"
                    >
                      Preferred Schedule
                    </label>
                    <select
                      id="adm-schedule"
                      name="schedule"
                      value={schedule}
                      onChange={(e) => setSchedule(e.target.value)}
                      className="w-full px-4 py-3 rounded-[var(--button-rounded-radius)] border border-[var(--light-border-color)] bg-white dark:bg-[#080D0B] text-[var(--dark-text-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] text-sm"
                    >
                      <option value="Weekday Morning (9am – 12pm)">
                        Weekday Morning (9am – 12pm)
                      </option>
                      <option value="Weekday Afternoon (1pm – 4pm)">
                        Weekday Afternoon (1pm – 4pm)
                      </option>
                      <option value="Weekend Intensive (Saturdays)">
                        Weekend Intensive (Saturdays)
                      </option>
                      <option value="Self-Paced Online + Mentor Check-in">
                        Self-Paced Online + Mentor Check-in
                      </option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="adm-notes"
                    className="block text-sm font-semibold text-[var(--dark-text-color)]"
                  >
                    Learning Goals or Questions (Optional)
                  </label>
                  <textarea
                    id="adm-notes"
                    name="message"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell us your current skill level or what role you are preparing for..."
                    className="w-full px-4 py-3 rounded-[var(--button-rounded-radius)] border border-[var(--light-border-color)] bg-white dark:bg-[#080D0B] text-[var(--dark-text-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full btn-primary-cta px-8 py-4 text-base font-bold shadow-lg hover:shadow-xl disabled:opacity-60"
                >
                  {submitting ? 'Submitting Application...' : 'Claim Your Spot'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
