import React, { useState } from 'react';
import { Mail, Phone, MessageSquare, Send, CheckCircle2, Copy, Check, AlertCircle } from 'lucide-react';
import { personalInfo } from '../data';

const encode = (data: { [key: string]: string }) => {
  return Object.keys(data)
    .map(key => encodeURIComponent(key) + "=" + encodeURIComponent(data[key]))
    .join("&");
};

export default function Contact() {
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);

    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": "contact", ...formState })
      });
      
      setSubmitSuccess(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      console.error('Netlify Form submission error:', error);
      setSubmitError('提交留言时遇到网络错误，请稍后重试。');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="mb-16 pb-8 border-b border-gray-100 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-xs text-gray-400 tracking-widest uppercase block mb-2">
              03 / GET IN TOUCH
            </span>
            <h2 className="font-sans text-3xl font-light tracking-tight text-gray-900">
              与我联系 <span className="font-serif italic font-normal text-gray-400">Contact Me</span>
            </h2>
          </div>
          <p className="font-mono text-[10px] text-gray-400 tracking-widest uppercase">
            DESIGN INQUIRIES & COLLABORATION
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Panel: Contact Coordinates & Cards */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="font-sans text-lg font-bold text-gray-900">
                留下足迹
              </h3>
              <p className="font-sans text-xs text-gray-500 leading-relaxed">
                欢迎留下你的想法，建议，或者只是打个招呼
              </p>
            </div>

            {/* Quick Copy Coordinates Cards */}
            <div className="space-y-4">
              
              {/* Phone card */}
              <div className="bg-gray-50 border border-gray-100 p-4 rounded-xs flex items-center justify-between group hover:border-gray-300 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center shadow-2xs">
                    <Phone className="w-4 h-4 text-gray-700" />
                  </div>
                  <div>
                    <p className="font-mono text-[9px] text-gray-400 tracking-wider uppercase">PHONE / 电话号码</p>
                    <p className="font-mono text-xs font-semibold text-gray-900 mt-0.5">{personalInfo.phone}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(personalInfo.phone, 'phone')}
                  className="p-2 text-gray-400 hover:text-black rounded-full hover:bg-white transition-all cursor-pointer"
                  title="Copy Phone"
                  id="copy-phone-btn"
                >
                  {copiedText === 'phone' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Email card */}
              <div className="bg-gray-50 border border-gray-100 p-4 rounded-xs flex items-center justify-between group hover:border-gray-300 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center shadow-2xs">
                    <Mail className="w-4 h-4 text-gray-700" />
                  </div>
                  <div>
                    <p className="font-mono text-[9px] text-gray-400 tracking-wider uppercase">EMAIL / 电子邮箱</p>
                    <p className="font-mono text-xs font-semibold text-gray-900 mt-0.5">{personalInfo.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(personalInfo.email, 'email')}
                  className="p-2 text-gray-400 hover:text-black rounded-full hover:bg-white transition-all cursor-pointer"
                  title="Copy Email"
                  id="copy-email-btn"
                >
                  {copiedText === 'email' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* WeChat card */}
              <div className="bg-gray-50 border border-gray-100 p-4 rounded-xs flex items-center justify-between group hover:border-gray-300 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center shadow-2xs">
                    <MessageSquare className="w-4 h-4 text-gray-700" />
                  </div>
                  <div>
                    <p className="font-mono text-[9px] text-gray-400 tracking-wider uppercase">WECHAT / 微信联系</p>
                    <p className="font-mono text-xs font-semibold text-gray-900 mt-0.5">{personalInfo.wechat}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(personalInfo.wechat, 'wechat')}
                  className="p-2 text-gray-400 hover:text-black rounded-full hover:bg-white transition-all cursor-pointer"
                  title="Copy WeChat"
                  id="copy-wechat-btn"
                >
                  {copiedText === 'wechat' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

            </div>
          </div>

          {/* Right Panel: Interactive Message Form */}
          <div className="lg:col-span-7 bg-[#fafafa] border border-gray-155 p-6 md:p-8 rounded-xs">
            <div className="border-b border-gray-150 pb-3 mb-6">
              <h3 className="font-sans text-base font-semibold text-gray-900">
                在线留言 / LEAVE A MESSAGE
              </h3>
            </div>

            {/* Submit Error alert */}
            {submitError && (
              <div className="bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-xs mb-6 flex items-start gap-2.5 text-xs font-sans">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-medium">{submitError}</p>
                </div>
              </div>
            )}

            <form 
              name="contact" 
              method="POST" 
              data-netlify="true" 
              data-netlify-honeypot="bot-field"
              onSubmit={handleSubmit} 
              className="space-y-6"
            >
              {/* Hidden input for Netlify forms detection */}
              <input type="hidden" name="form-name" value="contact" />
              
              {/* Honeypot field for spam bots */}
              <p className="hidden">
                <label>Don't fill this out if you're human: <input name="bot-field" /></label>
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="font-sans text-xs text-gray-500 font-medium block">
                    您的姓名 / Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleInputChange}
                    placeholder="例如：李先生 / 张女士"
                    className="w-full bg-white border border-gray-200 px-4 py-2.5 text-xs font-sans rounded-xs focus:outline-none focus:border-gray-900"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="font-sans text-xs text-gray-500 font-medium block">
                    您的邮箱 / Your Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleInputChange}
                    placeholder="example@domain.com"
                    className="w-full bg-white border border-gray-200 px-4 py-2.5 text-xs font-mono rounded-xs focus:outline-none focus:border-gray-900"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="font-sans text-xs text-gray-500 font-medium block">
                  合作留言 / Message Detail *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={handleInputChange}
                  placeholder="请输入您的项目概况、意向服务、时间需求或建议..."
                  className="w-full bg-white border border-gray-200 p-4 text-xs font-sans rounded-xs focus:outline-none focus:border-gray-900 resize-none"
                />
              </div>

              {/* Submit Button & Notification Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting || submitSuccess}
                    className="group inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 text-white font-sans text-xs font-bold uppercase tracking-wider hover:bg-gray-800 disabled:bg-gray-400 transition-all rounded-xs shadow-2xs cursor-pointer shrink-0"
                    id="submit-contact-form"
                  >
                    {isSubmitting ? '发送中...' : '提交留言'}
                    <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>

                {submitSuccess && (
                  <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 border border-emerald-100 px-4 py-2 rounded-xs animate-pulse">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="font-sans text-xs font-medium">留言发送成功！Netlify 邮件已开始投递。</span>
                  </div>
                )}
              </div>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
