import { useState, type ChangeEvent, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { toast } from 'sonner';
import { ArrowUpRight, Loader2, Send } from 'lucide-react';
import { Page, PageHeader } from '@/components/Section';
import { StatusDot } from '@/components/StatusDot';
import { profile, socials } from '@/data/profile';
import { useLocalTime } from '@/hooks/use-local-time';

const EMAILJS = {
  serviceId: 'service_35zwhux',
  templateId: 'template_mqs77b6',
  publicKey: 'FYmFyP1hySlCFQ4DK',
};

const initialForm = { name: '', email: '', subject: '', message: '' };

const fieldClass =
  'mt-2 block w-full rounded-md border border-input bg-background/60 px-3 py-2.5 text-base text-foreground sm:text-sm placeholder:text-muted-foreground/60 transition-colors focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/20';

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const time = useLocalTime();

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        EMAILJS.publicKey,
      );
      toast.success('Message sent', { description: 'Thanks, I’ll get back to you shortly.' });
      setForm(initialForm);
    } catch (err) {
      console.error('EmailJS error:', err);
      toast.error('Message not sent', {
        description: `Please try again, or email me directly at ${profile.email}.`,
      });
    } finally {
      setLoading(false);
    }
  };

  const channels = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { label: 'Phone', value: profile.phone, href: profile.phoneHref },
    ...socials
      .filter((s) => s.label !== 'Email')
      .map((s) => ({ label: s.label, value: s.handle, href: s.href })),
  ];

  return (
    <Page>
      <PageHeader
        index="05"
        label="Contact"
        title="Let’s talk about what you’re building."
        description="Open to full-time frontend roles and selected contract work across web and mobile. I usually reply within one working day."
      />

      <div className="grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
        <form onSubmit={handleSubmit} className="surface space-y-5 p-6 md:p-8" noValidate={false}>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm text-foreground">
              Name
              <input
                name="name"
                type="text"
                autoComplete="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                className={fieldClass}
              />
            </label>
            <label className="block text-sm text-foreground">
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="jane@company.com"
                className={fieldClass}
              />
            </label>
          </div>

          <label className="block text-sm text-foreground">
            Subject
            <input
              name="subject"
              type="text"
              required
              value={form.subject}
              onChange={handleChange}
              placeholder="Job offer, new website, mobile app project…"
              className={fieldClass}
            />
          </label>

          <label className="block text-sm text-foreground">
            Message
            <textarea
              name="message"
              required
              rows={6}
              value={form.message}
              onChange={handleChange}
              placeholder="A little about the product, the team and the timeline…"
              className={`${fieldClass} resize-y`}
            />
          </label>

          <div className="flex flex-col-reverse gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">All fields are required.</p>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Sending…
                </>
              ) : (
                <>
                  <Send size={16} />
                  Send message
                </>
              )}
            </button>
          </div>
        </form>

        <aside className="space-y-8">
          <div>
            <p className="eyebrow mb-4">Direct</p>
            <ul className="divide-y divide-border border-y border-border">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-3"
                  >
                    <span className="text-sm text-muted-foreground">{c.label}</span>
                    <span className="flex min-w-0 items-center gap-1.5 text-sm text-foreground group-hover:text-primary">
                      <span className="truncate">{c.value}</span>
                      <ArrowUpRight size={13} className="shrink-0 opacity-50" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface space-y-3 p-5 text-sm">
            <div className="flex items-center gap-2">
              <StatusDot />
              <span className="text-foreground">Available for new work</span>
            </div>
            <p className="font-mono text-xs text-muted-foreground">
              {profile.location} · {time} WAT
            </p>
          </div>
        </aside>
      </div>
    </Page>
  );
}
