import { useState } from "react";
import { Send, LoaderCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import { motion } from "motion/react";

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
                    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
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
        w-full rounded-xl border border-border
        bg-white px-4 py-3 text-foreground
        placeholder:text-muted/60
        outline-none transition-all duration-200
        focus:border-primary-dark
        focus:ring-2 focus:ring-primary/20
        disabled:cursor-not-allowed disabled:opacity-60
    `;

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Name */}
            <div>
                <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-foreground"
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

            {/* Email */}
            <div>
                <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-foreground"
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

            {/* Message */}
            <div>
                <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-foreground"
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

            {/* Submit Button */}
            <motion.button
                whileHover={!isLoading ? { y: -2 } : {}}
                whileTap={!isLoading ? { scale: 0.98 } : {}}
                type="submit"
                disabled={isLoading}
                className="
                    inline-flex w-full items-center
                    justify-center gap-2 rounded-xl
                    bg-primary px-6 py-3
                    font-semibold text-foreground
                    transition-colors duration-200
                    hover:bg-primary/80
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-primary-dark
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                "
            >
                {isLoading ? (
                    <>
                        <LoaderCircle size={18} className="animate-spin" />
                        Sending...
                    </>
                ) : (
                    <>
                        <Send size={18} />
                        Send Message
                    </>
                )}
            </motion.button>

            {/* Status Messages */}
            <div aria-live="polite">
                {status === "success" && (
                    <p className="rounded-xl bg-secondary p-3 text-sm text-foreground">
                        Message sent successfully!
                    </p>
                )}

                {status === "error" && (
                    <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                        Failed to send message. Please try again.
                    </p>
                )}
            </div>
        </form>
    );
}

export default ContactForm;
