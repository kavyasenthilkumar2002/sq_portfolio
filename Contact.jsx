import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { CheckCircle2, Loader2, Mail, MapPin, Send, User } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../ui/SocialIcons";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import { personal } from "../../data/portfolio";

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim()) next.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email";
    if (!form.message.trim()) next.message = "Message is required";
    else if (form.message.trim().length < 10) next.message = "Message must be at least 10 characters";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 6000);
      return;
    }

    setStatus("loading");

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.name,
          from_email: form.email,
          name: form.name,
          email: form.email,
          message: form.message,
          reply_to: form.email,
          to_email: personal.email,
        },
        { publicKey }
      );

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 6000);
    }
  };

  const contactItems = [
    { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
    { icon: MapPin, label: "Location", value: personal.location },
  ];

  return (
    <section id="contact" className="section-pad">
      <div className="section-container">
        <SectionHeading
          label="Contact"
          title="Let's Connect"
          subtitle="Interested in QA opportunities? Reach out — I'd love to hear from you."
        />

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-6 sm:p-8"
          >
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">Contact Information</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
              Actively seeking Lead Software Quality roles. Connect via email, LinkedIn, or GitHub.
            </p>

            <ul className="mt-8 space-y-5">
              {contactItems.map((item) => (
                <li key={item.label} className="flex items-start gap-3">
                  <div className="rounded-lg bg-[#8B5CF6]/15 p-2.5">
                    <item.icon className="h-4 w-4 text-[#A855F7]" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-[#64748B]">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="break-all text-sm text-slate-900 transition-colors hover:text-violet-600 dark:text-[#F8FAFC] dark:hover:text-[#C4B5FD] sm:break-normal"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm text-slate-900 dark:text-[#F8FAFC]">{item.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                href={personal.linkedin}
                external
                variant="secondary"
                icon={LinkedInIcon}
                className="w-full sm:w-auto"
              >
                LinkedIn
              </Button>
              <Button
                href={personal.github}
                external
                variant="secondary"
                icon={GitHubIcon}
                className="w-full sm:w-auto"
              >
                GitHub
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-6 sm:p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700 dark:text-[#CBD5E1]">
                  Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    disabled={status === "loading"}
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`input-field pl-11 pr-4 ${errors.name ? "border-red-400/60" : ""}`}
                  />
                </div>
                {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700 dark:text-[#CBD5E1]">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    disabled={status === "loading"}
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@email.com"
                    className={`input-field pl-11 pr-4 ${errors.email ? "border-red-400/60" : ""}`}
                  />
                </div>
                {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-700 dark:text-[#CBD5E1]">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  disabled={status === "loading"}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Your message..."
                  className={`input-field resize-none px-4 ${errors.message ? "border-red-400/60" : ""}`}
                />
                {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
              </div>

              <Button
                type="submit"
                icon={status === "loading" ? Loader2 : Send}
                className={`w-full sm:w-auto ${status === "loading" ? "[&_svg]:animate-spin" : ""}`}
                disabled={status === "loading"}
              >
                {status === "loading" ? "Sending..." : "Send Message"}
              </Button>

              <AnimatePresence>
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-400"
                  >
                    <CheckCircle2 className="h-5 w-5" />
                    Message sent successfully!
                  </motion.div>
                )}

                {status === "error" && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-sm text-red-400"
                  >
                    Failed to send message. Please email me at{" "}
                    <a href={`mailto:${personal.email}`} className="underline hover:text-red-300">
                      {personal.email}
                    </a>
                    .
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
