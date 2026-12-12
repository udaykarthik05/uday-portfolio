import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import SectionHeader from './SectionHeader';

const initialForm = { name: '', email: '', message: '' };

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [draftPrepared, setDraftPrepared] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message =
        'Please include a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (draftPrepared) setDraftPrepared(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${form.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\nMessage:\n${form.message.trim()}`
    );
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    setDraftPrepared(true);
    window.location.href = mailtoUrl;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#D9D7D0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title="Let's Connect and Build Something Intelligent."
          subtitle="I'm always interested in connecting with people working on AI, Machine Learning, and innovative software projects."
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Direct Typographic Channels */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-8 lg:col-span-5"
          >
            <div>
              <p className="mb-2 font-mono text-xs tracking-wider text-[#737373] uppercase">
                Email
              </p>
              <a
                href={`mailto:${personalInfo.email}`}
                className="editorial-link font-display text-xl font-medium text-[#171717] hover:text-[#6F2632] sm:text-2xl"
              >
                {personalInfo.email}
              </a>
              <div className="mt-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 border border-[#D9D7D0] px-3 py-1.5 font-mono text-xs text-[#737373] transition-colors hover:border-[#171717] hover:text-[#171717]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#6F2632]" />
                      Copied to clipboard
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy address
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="divide-y divide-[#D9D7D0] border-y border-[#D9D7D0]">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-4 text-sm font-medium text-[#171717] transition-colors hover:text-[#6F2632]"
              >
                <span>GitHub — github.com/udaykarthik05</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-4 text-sm font-medium text-[#171717] transition-colors hover:text-[#6F2632]"
              >
                <span>LinkedIn — Uday Karthik Goshika</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Clean Underlined Editorial Form */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <p className="border-l-2 border-[#D9D7D0] pl-4 text-xs leading-relaxed text-[#737373]">
                This static site has no backend form endpoint. Submitting opens
                your email client with a pre-filled draft to{' '}
                <span className="text-[#171717]">{personalInfo.email}</span>.
              </p>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs tracking-wider text-[#737373] uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className="mt-2 w-full border-b border-[#D9D7D0] bg-transparent py-2.5 text-sm text-[#171717] placeholder:text-[#737373]/70 focus:border-[#6F2632] focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="error-name"
                      className="mt-1.5 text-xs text-[#6F2632]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs tracking-wider text-[#737373] uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className="mt-2 w-full border-b border-[#D9D7D0] bg-transparent py-2.5 text-sm text-[#171717] placeholder:text-[#737373]/70 focus:border-[#6F2632] focus:outline-none"
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      className="mt-1.5 text-xs text-[#6F2632]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs tracking-wider text-[#737373] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Write your note here..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'error-message' : undefined
                  }
                  className="mt-2 w-full resize-y border-b border-[#D9D7D0] bg-transparent py-2.5 text-sm text-[#171717] placeholder:text-[#737373]/70 focus:border-[#6F2632] focus:outline-none"
                />
                {errors.message && (
                  <p
                    id="error-message"
                    className="mt-1.5 text-xs text-[#6F2632]"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {draftPrepared && (
                <div
                  role="status"
                  className="border border-[#D9D7D0] bg-[#EFECE6] p-3.5 text-xs text-[#171717]"
                >
                  Email draft prepared for <strong>{personalInfo.email}</strong>
                  . If your mail client did not launch, copy the email address
                  on the left.
                </div>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#171717] px-6 py-3 text-sm font-medium text-[#F7F6F2] transition-colors hover:bg-[#6F2632]"
              >
                Prepare Email Draft
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
