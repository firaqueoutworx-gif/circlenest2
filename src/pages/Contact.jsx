import { useState } from 'react';
import { Mail, Copy, Check, Info, ArrowRight, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import { siteConfig } from '../data/siteConfig';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [prepared, setPrepared] = useState(null);
  const [copied, setCopied] = useState(false);

  const hasSupportEmail = Boolean(siteConfig.supportEmail && siteConfig.supportEmail.trim());

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (!form.message.trim() || form.message.trim().length < 20) {
      next.message = 'Please enter a message of at least 20 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setCopied(false);
    if (!validate()) {
      setPrepared(null);
      return;
    }

    const formatted = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nSubject: ${form.subject.trim()}\n\n${form.message.trim()}`;
    setPrepared(formatted);
  };

  const handleCopy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref =
    hasSupportEmail && prepared
      ? `mailto:${encodeURIComponent(siteConfig.supportEmail.trim())}?subject=${encodeURIComponent(
          form.subject.trim()
        )}&body=${encodeURIComponent(prepared)}`
      : null;

  return (
    <>
      <SEO
        title="Contact — CircleNest"
        description="Prepare a message for the CircleNest team or browse frequently asked questions."
      />

      <section className="bg-[#FAF9FD] pt-14 pb-20 sm:pt-20 sm:pb-24">
        <Container>
          <SectionHeading
            eyebrow="Contact"
            title="Get in Touch"
            description="Have a question about CircleNest? Prepare your message for the CircleNest team."
          />

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            {/* Left Info Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-[28px] border border-[#E5DCFA] bg-white p-7 sm:p-8 shadow-[0_10px_30px_-14px_rgba(66,32,128,0.1)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-[15px] bg-[#F3EEFF] text-[#7047D7]">
                  <MessageSquare className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-xl font-extrabold text-[#171522]">
                  Support Channel Status
                </h2>
                {hasSupportEmail ? (
                  <p className="mt-2 text-sm leading-relaxed text-[#6D687C]">
                    Official support email:{' '}
                    <a
                      href={`mailto:${siteConfig.supportEmail}`}
                      className="font-semibold text-[#7047D7] underline underline-offset-2"
                    >
                      {siteConfig.supportEmail}
                    </a>
                  </p>
                ) : (
                  <div className="mt-3 flex items-start gap-2.5 rounded-[16px] border border-[#E2D8FA] bg-[#F3EEFF]/70 p-4 text-sm text-[#422080]">
                    <Info className="h-4.5 w-4.5 shrink-0 mt-0.5 text-[#7047D7]" />
                    <p className="leading-relaxed">
                      An official support email address has not been configured yet. You can still
                      prepare and copy your message using this form — it will not be sent online.
                    </p>
                  </div>
                )}

                <div className="mt-6 pt-6 border-t border-[#E9E5F1]">
                  <p className="text-sm font-semibold text-[#171522]">Looking for quick answers?</p>
                  <p className="mt-1 text-sm text-[#6D687C]">
                    Check how communities, points, rooms, and activities work in our FAQ.
                  </p>
                  <Link
                    to="/faq"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[#7047D7] hover:text-[#422080]"
                  >
                    Browse FAQ
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-7">
              <div className="rounded-[28px] border border-[#E9E5F1] bg-white p-7 sm:p-9 shadow-[0_14px_38px_-16px_rgba(36,19,68,0.1)]">
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-semibold text-[#171522] mb-1.5">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        className="w-full rounded-[13px] border border-[#E2D8FA] bg-[#FAF9FD] px-4 py-3 text-sm text-[#171522] focus:border-[#7047D7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7047D7]/20"
                      />
                      {errors.name && <p className="mt-1.5 text-xs font-medium text-[#B42318]">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-semibold text-[#171522] mb-1.5">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full rounded-[13px] border border-[#E2D8FA] bg-[#FAF9FD] px-4 py-3 text-sm text-[#171522] focus:border-[#7047D7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7047D7]/20"
                      />
                      {errors.email && <p className="mt-1.5 text-xs font-medium text-[#B42318]">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-sm font-semibold text-[#171522] mb-1.5">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="What is your question about?"
                      aria-invalid={Boolean(errors.subject)}
                      className="w-full rounded-[13px] border border-[#E2D8FA] bg-[#FAF9FD] px-4 py-3 text-sm text-[#171522] focus:border-[#7047D7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7047D7]/20"
                    />
                    {errors.subject && <p className="mt-1.5 text-xs font-medium text-[#B42318]">{errors.subject}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-semibold text-[#171522] mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Write your message here (minimum 20 characters)..."
                      aria-invalid={Boolean(errors.message)}
                      className="w-full rounded-[13px] border border-[#E2D8FA] bg-[#FAF9FD] px-4 py-3 text-sm text-[#171522] focus:border-[#7047D7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7047D7]/20 resize-y"
                    />
                    {errors.message && <p className="mt-1.5 text-xs font-medium text-[#B42318]">{errors.message}</p>}
                  </div>

                  <Button type="submit" size="lg" className="w-full sm:w-auto">
                    Prepare Message
                  </Button>
                </form>

                {/* Prepared message output (never claims server submission) */}
                {prepared && (
                  <div className="mt-7 rounded-[20px] border border-[#D5C9F4] bg-[#F3EEFF]/60 p-5">
                    <p className="text-sm font-bold text-[#422080]">
                      Message ready — not sent automatically
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#6D687C]">
                      {hasSupportEmail
                        ? 'This static website does not transmit form submissions directly. Open your email client below or copy the message.'
                        : 'No official support email is configured yet. Copy your prepared message below for later use.'}
                    </p>

                    <pre className="mt-3 whitespace-pre-wrap rounded-[12px] border border-[#E5DCFA] bg-white p-3.5 text-xs text-[#171522] font-sans leading-relaxed">
                      {prepared}
                    </pre>

                    <div className="mt-4 flex flex-wrap gap-3">
                      {mailtoHref && (
                        <Button href={mailtoHref} size="sm">
                          <Mail className="h-4 w-4" />
                          Open Email App
                        </Button>
                      )}
                      <Button variant="outline" size="sm" onClick={handleCopy}>
                        {copied ? <Check className="h-4 w-4 text-[#1F7A52]" /> : <Copy className="h-4 w-4" />}
                        {copied ? 'Copied!' : 'Copy Prepared Message'}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
