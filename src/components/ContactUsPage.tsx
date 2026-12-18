import { useState, type FormEvent } from 'react';
import type { PageRoute } from '../lib/routes';
import { trackTrafficEvent } from '../lib/trafficAnalytics';

interface ContactUsPageProps {
  whatsappUrl: string;
  onNavigate: (route: PageRoute) => void;
}

export function ContactUsPage({ whatsappUrl, onNavigate }: ContactUsPageProps) {
  const [selectedCampus, setSelectedCampus] = useState<'jos' | 'lagos'>('jos');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Course & Tuition Inquiry');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const mapSrc =
    selectedCampus === 'jos'
      ? 'https://maps.google.com/maps?q=Jos,Plateau%20State,Nigeria&t=&z=13&ie=UTF8&iwloc=&output=embed'
      : 'https://maps.google.com/maps?q=Ikeja,Lagos,Nigeria&t=&z=13&ie=UTF8&iwloc=&output=embed';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please enter your name, email address, and message.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          campus: selectedCampus === 'jos' ? 'Jos Center' : 'Lagos Center',
          course: subject,
          message: message.trim(),
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        referenceId?: string;
        error?: string;
      };
      if (!response.ok) {
        setErrorMsg(data.error || 'Could not send your message right now.');
        return;
      }
      setSubmittedRef(data.referenceId || `MSG-${Date.now().toString().slice(-6)}`);
      void trackTrafficEvent({
        eventType: 'inquiry_submit',
        path: '/contact-us',
      });
      setFullName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch {
      setErrorMsg('Network error sending message. Please try again.');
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
              <i className="fa-solid fa-headset text-[var(--accent-color)]" aria-hidden="true" />
              <span>Jos &amp; Lagos Support Desk</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold font-heading text-[var(--dark-text-color)]">
              Contact Intech Digital Academy
            </h1>
            <p className="text-base sm:text-lg text-gray-700 dark:text-slate-300 leading-relaxed">
              Have questions about class schedules, corporate team training, or online courses? Reach
              our Jos or Lagos team directly.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#FAFDFA] dark:bg-[#050C07] transition-colors">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 space-y-10 sm:space-y-12">
          {/* Campus Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="rounded-2xl border border-[var(--light-border-color)] bg-[var(--light-background-color)] p-6 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-white dark:bg-[#0B110F] text-[var(--accent-color)] flex items-center justify-center text-xl shadow-sm">
                <i className="fa-solid fa-location-dot" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold font-heading text-[var(--dark-text-color)]">
                Jos Training Center
              </h2>
              <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed">
                Rayfield / Old Airport Junction Corridor, Jos, Plateau State, Nigeria. Open
                Mon–Sat, 8:30am – 5:00pm.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCampus('jos')}
                className="text-sm font-bold text-[var(--primary-color)] hover:underline"
              >
                Show Jos on Map
              </button>
            </article>

            <article className="rounded-2xl border border-[var(--light-border-color)] bg-[var(--light-background-color)] p-6 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-white dark:bg-[#0B110F] text-[var(--primary-color)] flex items-center justify-center text-xl shadow-sm">
                <i className="fa-solid fa-building" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold font-heading text-[var(--dark-text-color)]">
                Lagos Training Center
              </h2>
              <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed">
                Ikeja Mainland Hub, Lagos State, Nigeria. Weekday &amp; Saturday intensive classes +
                corporate workshops.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCampus('lagos')}
                className="text-sm font-bold text-[var(--primary-color)] hover:underline"
              >
                Show Lagos on Map
              </button>
            </article>

            <article className="rounded-2xl border border-[var(--light-border-color)] bg-[var(--light-background-color)] p-6 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-white dark:bg-[#0B110F] text-[var(--accent2-color)] flex items-center justify-center text-xl shadow-sm">
                <i className="fa-solid fa-phone-volume" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold font-heading text-[var(--dark-text-color)]">
                Direct Lines
              </h2>
              <div className="space-y-2 text-sm text-gray-700 dark:text-slate-300">
                <p>
                  <a
                    href="tel:+2348035550192"
                    className="font-semibold hover:text-[var(--primary-color)]"
                  >
                    +234 803 555 0192
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:admissions@intechdigitalacademy.ng"
                    className="font-semibold hover:text-[var(--primary-color)] break-all"
                  >
                    admissions@intechdigitalacademy.ng
                  </a>
                </p>
                <p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[var(--primary-color)] inline-flex items-center gap-1.5 hover:underline"
                  >
                    <i className="fa-brands fa-whatsapp" aria-hidden="true" />
                    <span>Message Study Community</span>
                  </a>
                </p>
              </div>
            </article>
          </div>

          {/* Map & Form Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCampus('jos')}
                  className={`px-4 py-2 rounded-[var(--button-rounded-radius)] text-sm font-bold ${
                    selectedCampus === 'jos'
                      ? 'bg-[var(--primary-color)] text-[var(--primary-button-text-color)]'
                      : 'bg-[var(--secondary-button-bg-color)] text-[var(--primary-color)]'
                  }`}
                >
                  Jos, Plateau State
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCampus('lagos')}
                  className={`px-4 py-2 rounded-[var(--button-rounded-radius)] text-sm font-bold ${
                    selectedCampus === 'lagos'
                      ? 'bg-[var(--primary-color)] text-[var(--primary-button-text-color)]'
                      : 'bg-[var(--secondary-button-bg-color)] text-[var(--primary-color)]'
                  }`}
                >
                  Ikeja, Lagos
                </button>
              </div>

              <div className="flex-1 min-h-[340px] rounded-2xl overflow-hidden border border-[var(--light-border-color)] shadow-sm">
                <iframe
                  title={
                    selectedCampus === 'jos'
                      ? 'Intech Digital Academy Jos Campus Map'
                      : 'Intech Digital Academy Lagos Campus Map'
                  }
                  src={mapSrc}
                  className="w-full h-full min-h-[340px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-[var(--light-border-color)] bg-white dark:bg-[#0B110F] p-6 sm:p-10 shadow-lg">
              {submittedRef ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full tint-primary-15 text-[var(--primary-color)] mx-auto flex items-center justify-center text-2xl">
                    <i className="fa-solid fa-envelope-circle-check" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold font-heading text-[var(--dark-text-color)]">
                    Message Sent Successfully
                  </h2>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 max-w-md mx-auto">
                    Reference <strong className="font-mono text-[var(--primary-color)]">{submittedRef}</strong>{' '}
                    has been logged for our team. We&apos;ll reply to your email shortly.
                  </p>
                  <div className="flex justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="btn-secondary-cta px-5 py-2.5 text-sm font-semibold"
                    >
                      Send Another Message
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/')}
                      className="btn-primary-cta px-5 py-2.5 text-sm font-semibold"
                    >
                      Back to Home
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
                      Send Us a Message
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-slate-400">
                      Ask about group discounts, corporate staff training, or campus tours.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="rounded-[var(--button-rounded-radius)] tint-accent-12 border border-[var(--accent-color)] px-4 py-3 text-sm font-semibold">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="cnt-name" className="block text-sm font-semibold">
                        Your Name *
                      </label>
                      <input
                        id="cnt-name"
                        name="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Full name"
                        className="w-full px-4 py-3 rounded-[var(--button-rounded-radius)] border border-[var(--light-border-color)] bg-white dark:bg-[#080D0B] text-[var(--dark-text-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="cnt-email" className="block text-sm font-semibold">
                        Email Address *
                      </label>
                      <input
                        id="cnt-email"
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
                      <label htmlFor="cnt-phone" className="block text-sm font-semibold">
                        Phone Number
                      </label>
                      <input
                        id="cnt-phone"
                        name="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+234 ..."
                        className="w-full px-4 py-3 rounded-[var(--button-rounded-radius)] border border-[var(--light-border-color)] bg-white dark:bg-[#080D0B] text-[var(--dark-text-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="cnt-subject" className="block text-sm font-semibold">
                        Topic
                      </label>
                      <select
                        id="cnt-subject"
                        name="subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-4 py-3 rounded-[var(--button-rounded-radius)] border border-[var(--light-border-color)] bg-white dark:bg-[#080D0B] text-[var(--dark-text-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] text-sm"
                      >
                        <option value="Course & Tuition Inquiry">Course &amp; Tuition Inquiry</option>
                        <option value="Corporate / Office Staff Training">
                          Corporate / Office Staff Training
                        </option>
                        <option value="Student Portal & Exam Support">
                          Student Portal &amp; Exam Support
                        </option>
                        <option value="Campus Visit (Jos or Lagos)">
                          Campus Visit (Jos or Lagos)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="cnt-message" className="block text-sm font-semibold">
                      Message *
                    </label>
                    <textarea
                      id="cnt-message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we help you?"
                      className="w-full px-4 py-3 rounded-[var(--button-rounded-radius)] border border-[var(--light-border-color)] bg-white dark:bg-[#080D0B] text-[var(--dark-text-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full btn-primary-cta px-8 py-4 text-base font-bold shadow-lg hover:shadow-xl disabled:opacity-60"
                  >
                    {submitting ? 'Sending Message...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
