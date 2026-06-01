import { useState } from 'react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  instagram: string;
  businessType: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    instagram: '',
    businessType: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const businessTypes = [
    'D2C Beauty & Skincare',
    'D2C Fashion & Apparel',
    'D2C Wellness & Fitness',
    'Real Estate',
    'Tech & Electronics',
    'Food & Beverage',
    'Home & Lifestyle',
    'Sports & Recreation',
    'Personal Care',
    'Other Services',
  ];

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10,}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.businessType) {
      newErrors.businessType = 'Please select a business type';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Simulate form submission (in production, this would send to a backend)
      console.log('Form submitted:', formData);
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        instagram: '',
        businessType: '',
        message: '',
      });

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-4xl lg:text-5xl font-bold">
            Let's Scale Your
            <span className="block gradient-text">D2C Brand Together</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-xl mx-auto">
            Fill out the form below and we'll get back to you within 24 hours with a personalized growth strategy.
          </p>
        </div>

        {/* Form Container */}
        <div className="card-glass rounded-2xl p-8 lg:p-12 space-y-6">
          {submitted && (
            <div className="mb-6 p-4 bg-emerald-500/20 border border-emerald-400/50 rounded-lg animate-pulse-soft">
              <div className="flex items-center gap-3">
                <div className="text-2xl">✓</div>
                <div>
                  <h3 className="font-semibold text-emerald-300">Message Received!</h3>
                  <p className="text-sm text-emerald-200">We'll get back to you within 24 hours.</p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-semibold text-slate-200">
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className={`w-full px-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all ${
                  errors.name ? 'border-red-500/50' : 'border-slate-700/50'
                }`}
              />
              {errors.name && (
                <p className="text-sm text-red-400">{errors.name}</p>
              )}
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-semibold text-slate-200">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@yourbrand.com"
                className={`w-full px-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all ${
                  errors.email ? 'border-red-500/50' : 'border-slate-700/50'
                }`}
              />
              {errors.email && (
                <p className="text-sm text-red-400">{errors.email}</p>
              )}
            </div>

            {/* Phone Number Field */}
            <div className="space-y-2">
              <label htmlFor="phone" className="block text-sm font-semibold text-slate-200">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className={`w-full px-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all ${
                  errors.phone ? 'border-red-500/50' : 'border-slate-700/50'
                }`}
              />
              {errors.phone && (
                <p className="text-sm text-red-400">{errors.phone}</p>
              )}
            </div>

            {/* Instagram Handle Field */}
            <div className="space-y-2">
              <label htmlFor="instagram" className="block text-sm font-semibold text-slate-200">
                Instagram Handle
                <span className="text-slate-400 font-normal text-xs ml-2">(Optional)</span>
              </label>
              <input
                type="text"
                id="instagram"
                name="instagram"
                value={formData.instagram}
                onChange={handleChange}
                placeholder="@yourbrand"
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all"
              />
            </div>

            {/* Business Type Field */}
            <div className="space-y-2">
              <label htmlFor="businessType" className="block text-sm font-semibold text-slate-200">
                Business Type *
              </label>
              <select
                id="businessType"
                name="businessType"
                value={formData.businessType}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-slate-800/50 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all appearance-none cursor-pointer ${
                  errors.businessType ? 'border-red-500/50' : 'border-slate-700/50'
                }`}
              >
                <option value="">Select your business type...</option>
                {businessTypes.map((type) => (
                  <option key={type} value={type} className="bg-slate-900 text-white">
                    {type}
                  </option>
                ))}
              </select>
              {errors.businessType && (
                <p className="text-sm text-red-400">{errors.businessType}</p>
              )}
            </div>

            {/* Message Field */}
            <div className="space-y-2">
              <label htmlFor="message" className="block text-sm font-semibold text-slate-200">
                Tell us about your growth goals *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="What's your current monthly revenue? What's your biggest growth challenge? What's your ideal outcome?"
                rows={5}
                className={`w-full px-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all resize-none ${
                  errors.message ? 'border-red-500/50' : 'border-slate-700/50'
                }`}
              />
              {errors.message && (
                <p className="text-sm text-red-400">{errors.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-4 bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-400/30 transition-all duration-300 transform hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-slate-950/20 border-t-slate-950 rounded-full animate-spin" />
                  Submitting...
                </span>
              ) : (
                'Get Your Free Growth Audit →'
              )}
            </button>

            {/* Privacy note */}
            <p className="text-center text-xs text-slate-400">
              We respect your privacy. Your information is secure and will only be used to contact you about your growth strategy.
            </p>
          </form>
        </div>

        {/* Additional Info */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {[
            {
              icon: '⚡',
              title: 'Fast Response',
              desc: 'We get back within 24 hours',
            },
            {
              icon: '🎯',
              title: 'Personalized Strategy',
              desc: 'Custom plan for your brand',
            },
            {
              icon: '🔒',
              title: 'No Commitment',
              desc: 'Free audit, no obligation',
            },
          ].map((item, i) => (
            <div key={i} className="card-glass rounded-lg p-6 text-center space-y-2 hover:border-cyan-400/30 transition-all">
              <div className="text-3xl">{item.icon}</div>
              <h3 className="font-semibold text-slate-200">{item.title}</h3>
              <p className="text-sm text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Direct Contact CTA */}
        <div className="mt-12 p-8 bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 rounded-lg border border-slate-700/50 text-center space-y-4">
          <p className="text-slate-300">Prefer to reach out directly?</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="mailto:mishmarketing.in@gmail.com"
              className="text-cyan-400 hover:text-cyan-300 transition-colors font-semibold"
            >
              mishmarketing.in@gmail.com
            </a>
            <span className="text-slate-500">•</span>
            <a
              href="tel:+918806601927"
              className="text-emerald-400 hover:text-emerald-300 transition-colors font-semibold"
            >
              +91 8806601927
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
