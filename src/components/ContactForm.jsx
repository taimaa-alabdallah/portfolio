import { useState } from "react";
import { Send } from "lucide-react";

function ContactForm({ email }) {
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const subject = `Portfolio inquiry from ${form.name}`;

        const body = [
            `Name: ${form.name}`,
            `Email: ${form.email}`,
            "",
            "Message:",
            form.message,
        ].join("\n");

        const mailto = `mailto:${email}?subject=${encodeURIComponent(
            subject,
        )}&body=${encodeURIComponent(body)}`;

        window.location.href = mailto;
    };

    const inputClass = `
    w-full rounded-xl border border-slate-700
    bg-slate-950 px-4 py-3 text-white
    placeholder:text-slate-500
    outline-none transition-colors
    focus:border-teal-400 focus:ring-1
    focus:ring-teal-400
  `;

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
                <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-slate-300"
                >
                    Your Name
                </label>

                <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className={inputClass}
                />
            </div>

            <div>
                <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-slate-300"
                >
                    Your Email
                </label>

                <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className={inputClass}
                />
            </div>

            <div>
                <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-slate-300"
                >
                    Your Message
                </label>

                <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project or opportunity..."
                    value={form.message}
                    onChange={handleChange}
                    required
                    className={`${inputClass} resize-y`}
                />
            </div>

            <button
                type="submit"
                className="
          inline-flex items-center justify-center gap-2
          rounded-xl bg-teal-400 px-6 py-3
          font-semibold text-slate-950
          transition-colors hover:bg-teal-300
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-teal-400
        "
            >
                <Send size={18} />
                Open Email App
            </button>

            <p className="text-xs text-slate-400">
                Opens your email app with the message ready to send.
            </p>
        </form>
    );
}

export default ContactForm;
