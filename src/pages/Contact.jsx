import React, { useState } from 'react';
import { motion } from 'motion/react';
import SpotlightCard from '../components/ui/SpotlightCard';
import DecryptedText from '../components/ui/DecryptedText';
import { Mail, Phone, FolderGit2, Globe, Send, CheckCircle2 } from 'lucide-react';

import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });

  const contactInfo = [
    {
      icon: <Mail className="text-[#c5ff41]" />,
      label: "Email",
      value: personalInfo.email,
      link: `mailto:${personalInfo.email}`
    },
    {
      icon: <Phone className="text-[#c5ff41]" />,
      label: "Phone",
      value: personalInfo.phone,
      link: `tel:${personalInfo.phone.replace(/\s+/g, '')}`
    },
    {
      icon: <FolderGit2 className="text-[#c5ff41]" />,
      label: "GitHub",
      value: personalInfo.githubLabel,
      link: personalInfo.github
    },
    {
      icon: <Globe className="text-[#c5ff41]" />,
      label: "Website",
      value: personalInfo.websiteLabel,
      link: personalInfo.website
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: 'success',
      text: 'Opening your default email app with your message pre-filled.'
    });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="flex-1 bg-[#151312] text-white py-12 md:py-16 px-6 font-geist">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <DecryptedText
            text="GET IN TOUCH"
            animateOn="view"
            className="text-5xl md:text-7xl font-black tracking-tighter text-white"
            encryptedClassName="text-[#c5ff41]/50"
            speed={80}
          />
          <p className="text-[#998f8f] mt-4 text-xl mx-auto max-w-2xl">
            Have a project in mind or just want to say hi? Feel free to reach out through any of the channels below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-8 md:p-10 rounded-[32px] bg-white/5 border border-white/10"
          >
            <h3 className="text-3xl font-bold mb-6">Send a Message</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-widest text-[#998f8f] mb-2">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#c5ff41] transition-colors"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-widest text-[#998f8f] mb-2">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#c5ff41] transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-widest text-[#998f8f] mb-2">Message</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#c5ff41] transition-colors resize-none"
                  placeholder="What's on your mind?"
                />
              </div>
              {status.text && (
                <div
                  role="status"
                  className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm ${
                    status.type === 'error'
                      ? 'bg-red-500/10 border border-red-500/30 text-red-300'
                      : 'bg-[#c5ff41]/10 border border-[#c5ff41]/30 text-[#c5ff41]'
                  }`}
                >
                  {status.type === 'success' && <CheckCircle2 size={16} className="shrink-0" />}
                  <span>{status.text}</span>
                </div>
              )}
              <button
                type="submit"
                className="w-full py-4 bg-[#c5ff41] text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-[#b0f030] transition-colors cursor-pointer"
              >
                <Send size={20} /> SEND MESSAGE
              </button>
            </form>
          </motion.div>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 gap-4">
            {contactInfo.map((info, i) => {
              const isExternal = info.link.startsWith('http');
              return (
                <a
                  key={i}
                  href={info.link}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                  className="group block"
                >
                  <SpotlightCard className="p-6 sm:p-8 rounded-[24px] border border-white/5 bg-[#1a1817] hover:border-[#c5ff41]/30 transition-all">
                    <div className="flex items-center gap-4 sm:gap-6">
                      <div className="p-4 rounded-2xl bg-[#c5ff41]/10 shrink-0">
                        {info.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold uppercase tracking-widest text-[#998f8f] mb-1">{info.label}</p>
                        <p className="text-base sm:text-xl font-bold text-white group-hover:text-[#c5ff41] transition-colors break-all">
                          {info.value}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
