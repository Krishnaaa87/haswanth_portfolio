import { useState } from "react";
import { Send, CheckCircle2, User, Mail, MessageSquare } from "lucide-react";
import { profile } from "../../data/siteData";

const initialState = { name: "", email: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sent

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = "Enter a valid email address.";
    if (!form.message.trim()) nextErrors.message = "Please add a short message.";
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setStatus("sent");
    setForm(initialState);
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <Field
        label="Name"
        name="name"
        icon={User}
        value={form.name}
        onChange={handleChange}
        error={errors.name}
        placeholder="Your full name"
      />
      <Field
        label="Email"
        name="email"
        type="email"
        icon={Mail}
        value={form.email}
        onChange={handleChange}
        error={errors.email}
        placeholder="you@example.com"
      />
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-300">
          Message
        </label>
        <div className="relative">
          <MessageSquare size={16} className="absolute left-4 top-4 text-slate-500" />
          <textarea
            id="message"
            name="message"
            rows={5}
            value={form.message}
            onChange={handleChange}
            placeholder="Tell me a bit about your project or opportunity..."
            className={`w-full resize-none rounded-xl border bg-slate-950/50 px-11 py-3.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-colors duration-200 focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/20 ${
              errors.message ? "border-red-400/50" : "border-white/10"
            }`}
          />
        </div>
        {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={status === "sent"}
        className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all duration-200 hover:bg-emerald-400 hover:shadow-lg hover:shadow-emerald-500/25 disabled:opacity-80"
      >
        {status === "sent" ? (
          <>
            <CheckCircle2 size={16} /> Opening your email client...
          </>
        ) : (
          <>
            Send Message
            <Send size={15} className="transition-transform group-hover:translate-x-1" />
          </>
        )}
      </button>
    </form>
  );
}

function Field({ label, name, type = "text", icon: Icon, value, onChange, error, placeholder }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-slate-300">
        {label}
      </label>
      <div className="relative">
        <Icon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full rounded-xl border bg-slate-950/50 px-11 py-3.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-colors duration-200 focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/20 ${
            error ? "border-red-400/50" : "border-white/10"
          }`}
        />
      </div>
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}
