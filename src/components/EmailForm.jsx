import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion as Motion } from "motion/react";

const INQUIRY_TOPICS = [
  { id: "fulltime", label: "Full-Time Role", icon: "ri-briefcase-line" },
  { id: "freelance", label: "Freelance Project", icon: "ri-code-box-line" },
  { id: "ai", label: "AI & Full-Stack", icon: "ri-sparkling-line" },
  { id: "chat", label: "Quick Chat", icon: "ri-chat-smile-2-line" },
];

const EmailForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("fulltime");
  const [status, setStatus] = useState("idle"); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState("");
  const formRef = useRef(null);

  const handleTopicClick = (topicId, topicLabel) => {
    setSelectedTopic(topicId);
    if (!message || message.startsWith("[Inquiry:")) {
      setMessage(`[Inquiry: ${topicLabel}]\n`);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAIL_SERVICE_ID,
        import.meta.env.VITE_EMAIL_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAIL_PUBLIC_KEY
      );
      setStatus("success");
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
      setErrorMessage("Service is temporarily unreachable. Please use the direct mail link below.");
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setSelectedTopic("fulltime");
    setStatus("idle");
    setErrorMessage("");
  };

  return (
    <div className="w-full rounded-3xl bg-white border border-[#111318]/[0.09] shadow-[0_12px_40px_rgba(17,19,24,0.05)] overflow-hidden">
      {/* Clean Header Bar */}
      <div className="px-6 py-4 bg-[#FAF9F6] border-b border-[#111318]/[0.07] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="font-mono text-[11px] font-medium text-[#4B5162] tracking-wider uppercase">
            Direct Message
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#767D8E]">
          Usually replies &lt; 24h
        </span>
      </div>

      <div className="p-6 sm:p-8">
        {status === "success" ? (
          <Motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-10 text-center flex flex-col items-center justify-center gap-4"
          >
            <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 text-xl">
              <i className="ri-check-line" />
            </div>

            <div>
              <h3 className="font-headline font-bold text-xl text-[#111318]">
                Message sent!
              </h3>
              <p className="text-sm text-[#4B5162] mt-1.5 max-w-sm mx-auto leading-relaxed">
                Thanks for reaching out, <span className="font-medium text-[#111318]">{name || "friend"}</span>. I&apos;ve received your note and will get back to you soon.
              </p>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="mt-2 px-5 py-2.5 rounded-full font-medium text-xs text-[#111318] bg-[#FAF9F6] hover:bg-[#F2F0EB] border border-[#111318]/[0.1] transition-colors cursor-pointer"
            >
              Send another message
            </button>
          </Motion.div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
            {/* Topic Selector */}
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#767D8E] mb-2.5">
                Topic
              </span>
              <div className="flex flex-wrap gap-2">
                {INQUIRY_TOPICS.map((topic) => {
                  const isSelected = selectedTopic === topic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => handleTopicClick(topic.id, topic.label)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 border transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? "bg-[#111318] border-[#111318] text-white shadow-xs"
                          : "bg-[#FAF9F6] border-[#111318]/[0.08] text-[#4B5162] hover:text-[#111318] hover:border-[#111318]/[0.2]"
                      }`}
                    >
                      <i className={`${topic.icon} text-xs ${isSelected ? "text-[#A5B4FC]" : "text-[#4F46E5]"}`} />
                      <span>{topic.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Name */}
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#767D8E] mb-1.5"
              >
                Your Name <span className="text-[#EA580C]">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Alex Mercer"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#111318]/[0.09] focus:bg-white focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/10 outline-none text-sm text-[#111318] placeholder:text-[#9CA3AF] transition-all"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#767D8E] mb-1.5"
              >
                Email Address <span className="text-[#EA580C]">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="alex@company.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#111318]/[0.09] focus:bg-white focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/10 outline-none text-sm text-[#111318] placeholder:text-[#9CA3AF] transition-all"
              />
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#767D8E] mb-1.5"
              >
                Message <span className="text-[#EA580C]">*</span>
              </label>
              <textarea
                id="contact-message"
                rows="4"
                required
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project, or idea you'd like to discuss..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#111318]/[0.09] focus:bg-white focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/10 outline-none text-sm text-[#111318] placeholder:text-[#9CA3AF] resize-none transition-all"
              />
            </div>

            {status === "error" && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span>{errorMessage}</span>
                <a
                  href={`mailto:chaturvediratnesh16@gmail.com?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(name || "Visitor")}&body=${encodeURIComponent(message)}`}
                  className="font-semibold underline text-rose-900 shrink-0"
                >
                  Open Mail App ↗
                </a>
              </div>
            )}

            {/* Submit */}
            <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <Motion.button
                type="submit"
                disabled={status === "submitting"}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#111318] hover:bg-[#4F46E5] disabled:opacity-60 text-white text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer shadow-sm"
              >
                {status === "submitting" ? (
                  <>
                    <i className="ri-loader-4-line animate-spin text-sm" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <i className="ri-send-plane-fill text-xs" />
                  </>
                )}
              </Motion.button>

              <span className="font-mono text-[11px] text-[#767D8E] text-center sm:text-right">
                Direct to inbox
              </span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default EmailForm;
