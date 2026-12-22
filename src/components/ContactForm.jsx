import { useState } from "react";
import { Send, LoaderCircle } from "lucide-react";
import emailjs from "@emailjs/browser";

function ContactForm() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

        setStatus("");
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (isLoading) return;

        setIsLoading(true);
        setStatus("");

        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                {
                    from_name: form.name,
                    from_email: form.email,
                    message: form.message,
                },
                {
                    publicKey:
                        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
                },
            );

            setStatus("success");

            setForm({
                name: "",
                email: "",
                message: "",
            });
        } catch (error) {
            console.error("EmailJS error:", error);
            setStatus("error");
        } finally {
            setIsLoading(false);
        }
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
        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
        >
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
                    disabled={isLoading}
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
                    disabled={isLoading}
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
                    disabled={isLoading}
                    className={`${inputClass} resize-y`}
                />
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className="
                    inline-flex items-center justify-center gap-2
                    rounded-xl bg-teal-400 px-6 py-3
                    font-semibold text-slate-950
                    transition-colors hover:bg-teal-300
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-teal-400
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                "
            >
                {isLoading ? (
                    <>
                        <LoaderCircle
                            size={18}
                            className="animate-spin"
                        />
                        Sending...
                    </>
                ) : (
                    <>
                        <Send size={18} />
                        Send Message
                    </>
                )}
            </button>

            <div aria-live="polite">
                {status === "success" && (
                    <p className="text-sm text-emerald-400">
                        Message sent successfully!
                    </p>
                )}

                {status === "error" && (
                    <p className="text-sm text-red-400">
                        Failed to send message. Please try again.
                    </p>
                )}
            </div>
        </form>
    );
}

export default ContactForm;