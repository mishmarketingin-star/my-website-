import { useEffect, useState } from 'react';
import Float3DShape from './components/Float3DShape';
import ContactForm from './components/ContactForm';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'contact'>('home');

  useEffect(() => {
    // Smooth scroll behavior
    window.addEventListener('scroll', () => {
      // Scroll effects can be added here
    });
  }, []);

  if (currentPage === 'contact') {
    return (
      <div className="bg-slate-950 text-white overflow-hidden">
        {/* Navigation for Contact Page */}
        <nav className="fixed top-0 w-full z-50 border-b border-slate-800/50 backdrop-blur-xl bg-slate-950/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <button
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-400 to-emerald-400" />
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Mish Marketing
              </span>
            </button>
            <button
              onClick={() => setCurrentPage('home')}
              className="text-sm text-slate-400 hover:text-cyan-400 transition-colors"
            >
              ← Back to Home
            </button>
          </div>
        </nav>
        <ContactForm />
      </div>
    );
  }

  return (
    <div className="bg-slate-950 text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-slate-800/50 backdrop-blur-xl bg-slate-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-400 to-emerald-400" />
            <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Mish Marketing
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm text-slate-400 hover:text-cyan-400 transition-colors">
              Services
            </a>
            <a href="#wins" className="text-sm text-slate-400 hover:text-cyan-400 transition-colors">
              Client Wins
            </a>
            <a href="#contact" className="text-sm text-slate-400 hover:text-cyan-400 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 relative overflow-hidden">
        {/* Background gradient orbs */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl opacity-50 animate-float" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl opacity-50 animate-float-slow" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
          {/* 3D Interactive Element */}
          <Float3DShape />

          {/* Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-tight">
              Scale Your
              <span className="block gradient-text">D2C Empire</span>
              With AI & Social Mastery
            </h1>
            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
              We are the 1% mindset partners for elite D2C brands. Organic growth mastery. High-ROAS paid ads. AI-driven system automation. Disciplined. Data-backed. Premium.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button
              onClick={() => setCurrentPage('contact')}
              className="px-8 py-4 bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-400/30 transition-all duration-300 transform hover:scale-105"
            >
              Audit Your Growth →
            </button>
            <button
              onClick={() => {
                const servicesSection = document.getElementById('services');
                servicesSection?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 border border-slate-700 hover:border-cyan-400/50 text-slate-100 font-semibold rounded-lg hover:bg-slate-900/50 transition-all duration-300"
            >
              Explore Services
            </button>
          </div>

          {/* Trust indicators */}
          <div className="pt-8 border-t border-slate-800/50 space-y-4">
            <p className="text-sm text-slate-400">Trusted by D2C brands in</p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="text-sm text-slate-500 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-cyan-400/50"></span>
                Fashion & Apparel
              </span>
              <span className="text-sm text-slate-500 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400/50"></span>
                Beauty & Wellness
              </span>
              <span className="text-sm text-slate-500 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-cyan-400/50"></span>
                Tech & Electronics
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold">
              Our Elite Service Stack
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Three pillars of growth. One unified system. Maximum impact.
            </p>
          </div>

          {/* Service cards grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1: Organic Growth */}
            <div className="card-glass rounded-2xl p-8 space-y-6 group hover:border-cyan-400/30 transition-all duration-300">
              <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-cyan-400/20 to-cyan-600/20 border border-cyan-400/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">Organic Growth Mastery</h3>
                <p className="text-slate-400">Kinetic content. Viral reels. Authentic community building.</p>
              </div>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">→</span>
                  <span>TikTok, Instagram, YouTube Shorts optimization</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">→</span>
                  <span>Content velocity systems & trend hijacking</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">→</span>
                  <span>Community engagement architecture</span>
                </li>
              </ul>
              <button className="w-full mt-4 py-2 border border-slate-700 hover:border-cyan-400/50 rounded-lg text-cyan-400 text-sm font-semibold transition-colors">
                Learn More
              </button>
            </div>

            {/* Card 2: Paid Ads */}
            <div className="card-glass rounded-2xl p-8 space-y-6 group hover:border-emerald-400/30 transition-all duration-300">
              <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-emerald-400/20 to-emerald-600/20 border border-emerald-400/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">High-ROAS Paid Ads</h3>
                <p className="text-slate-400">Precision targeting. Relentless optimization. 3x+ ROI.</p>
              </div>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 mt-1">→</span>
                  <span>Meta, TikTok, Google Ads mastery</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 mt-1">→</span>
                  <span>Creative testing & winner scaling</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 mt-1">→</span>
                  <span>Real-time campaign optimization & LTV tracking</span>
                </li>
              </ul>
              <button className="w-full mt-4 py-2 border border-slate-700 hover:border-emerald-400/50 rounded-lg text-emerald-400 text-sm font-semibold transition-colors">
                Learn More
              </button>
            </div>

            {/* Card 3: AI Automation */}
            <div className="card-glass rounded-2xl p-8 space-y-6 group hover:border-cyan-400/30 transition-all duration-300">
              <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-cyan-400/20 to-cyan-600/20 border border-cyan-400/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">AI Workflow Integration</h3>
                <p className="text-slate-400">Automation meets intelligence. Systems that think.</p>
              </div>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">→</span>
                  <span>Customer journey automation & CRM optimization</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">→</span>
                  <span>AI-powered email sequences & retention systems</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">→</span>
                  <span>Predictive analytics & growth forecasting</span>
                </li>
              </ul>
              <button className="w-full mt-4 py-2 border border-slate-700 hover:border-cyan-400/50 rounded-lg text-cyan-400 text-sm font-semibold transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Client Wins Section */}
      <section id="wins" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold">
              Client Wins
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Real results from elite D2C brands we've scaled
            </p>
          </div>

          {/* Wins grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { metric: '340%', desc: 'Avg Revenue Growth', icon: '📈' },
              { metric: '2.8x', desc: 'ROAS Improvement', icon: '🎯' },
              { metric: '450K+', desc: 'Followers Added', icon: '👥' },
              { metric: '89%', desc: 'Retention Rate', icon: '🔄' },
            ].map((win, i) => (
              <div key={i} className="card-glass rounded-xl p-6 text-center space-y-3 hover:border-cyan-400/30 transition-all">
                <div className="text-4xl">{win.icon}</div>
                <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                  {win.metric}
                </div>
                <p className="text-sm text-slate-400">{win.desc}</p>
              </div>
            ))}
          </div>

          {/* Featured clients */}
          <div className="mt-20">
            <h3 className="text-center text-xl font-semibold mb-12 text-slate-300">
              Scaling brands across
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {['Fashion & Apparel', 'Beauty & Skincare', 'Tech Hardware', 'Wellness & Fitness', 'Home & Lifestyle', 'Food & Beverage', 'Sports & Recreation', 'Personal Care'].map((category, i) => (
                <div key={i} className="card-glass rounded-lg p-4 text-center text-slate-300 hover:border-cyan-400/30 transition-all cursor-pointer group">
                  <span className="group-hover:text-cyan-400 transition-colors">{category}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact Form Section */}
      <section id="quick-contact" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Heading */}
            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-bold">
                Ready to Scale Like the 1%?
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed">
                Get a free audit of your growth strategy. Discover exactly what's holding you back and your path to 10x growth.
              </p>
              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-4">
                  <div className="text-cyan-400 text-2xl">⚡</div>
                  <div>
                    <h4 className="font-semibold text-slate-200">Fast Response</h4>
                    <p className="text-sm text-slate-400">We get back within 24 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-emerald-400 text-2xl">🎯</div>
                  <div>
                    <h4 className="font-semibold text-slate-200">Personalized Strategy</h4>
                    <p className="text-sm text-slate-400">Custom plan for your brand</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-cyan-400 text-2xl">🔒</div>
                  <div>
                    <h4 className="font-semibold text-slate-200">No Commitment</h4>
                    <p className="text-sm text-slate-400">Free audit, no obligation</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side - Compact Form */}
            <div className="card-glass rounded-2xl p-8 space-y-4">
              <h3 className="text-2xl font-bold mb-6">Get Your Free Audit</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setCurrentPage('contact');
                }}
                className="space-y-4"
              >
                {/* Name */}
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all text-sm"
                  />
                </div>

                {/* Email */}
                <div>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all text-sm"
                  />
                </div>

                {/* Phone */}
                <div>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all text-sm"
                  />
                </div>

                {/* Business Type */}
                <div>
                  <select
                    className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all text-sm appearance-none cursor-pointer"
                  >
                    <option value="">Select Business Type</option>
                    <option value="D2C Beauty & Skincare">D2C Beauty & Skincare</option>
                    <option value="D2C Fashion & Apparel">D2C Fashion & Apparel</option>
                    <option value="D2C Wellness & Fitness">D2C Wellness & Fitness</option>
                    <option value="Real Estate">Real Estate</option>
                    <option value="Tech & Electronics">Tech & Electronics</option>
                    <option value="Food & Beverage">Food & Beverage</option>
                    <option value="Home & Lifestyle">Home & Lifestyle</option>
                    <option value="Sports & Recreation">Sports & Recreation</option>
                    <option value="Personal Care">Personal Care</option>
                    <option value="Other Services">Other Services</option>
                  </select>
                </div>

                {/* Instagram (Optional) */}
                <div>
                  <input
                    type="text"
                    placeholder="@yourbrand (optional)"
                    className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all text-sm"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full px-4 py-3 bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-400/30 transition-all duration-300 transform hover:scale-105 text-sm mt-2"
                >
                  Continue to Full Form →
                </button>

                <p className="text-xs text-slate-400 text-center">
                  No credit card required. Takes 5 minutes.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-slate-800/50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-400 to-emerald-400" />
              <span className="text-lg font-bold">Mish Marketing</span>
            </div>
            <p className="text-slate-400 text-sm">
              Scaling D2C brands through organic mastery, paid ads excellence, and AI automation.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">Services</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Organic Growth</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Paid Ads</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">AI Automation</a></li>
              <li>
                <button
                  onClick={() => setCurrentPage('contact')}
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold">Get in Touch</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <span className="text-cyan-400 mt-1">→</span>
                <a href="mailto:mishmarketing.in@gmail.com" className="text-slate-400 hover:text-cyan-400 transition-colors break-all">
                  mishmarketing.in@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-cyan-400 mt-1">→</span>
                <a href="tel:+918806601927" className="text-slate-400 hover:text-cyan-400 transition-colors">
                  +91 8806601927
                </a>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-cyan-400 mt-1">→</span>
                <a href="https://mishmarketing.in" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
                  mishmarketing.in
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="border-t border-slate-800/50 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-slate-400">
          <p>&copy; 2024 Mish Marketing. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0 items-center">
            <a href="#" className="hover:text-cyan-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Terms</a>
            
            {/* Social Media Links */}
            <div className="flex gap-4 ml-4 pl-4 border-l border-slate-700">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-cyan-400 transition-colors"
                title="Follow us on Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.011 4.85.07 1.366.062 2.633.355 3.608 1.33.975.975 1.268 2.242 1.33 3.608.059 1.266.07 1.646.07 4.85s-.011 3.584-.07 4.85c-.062 1.366-.355 2.633-1.33 3.608-.975.975-2.242 1.268-3.608 1.33-1.266.059-1.646.07-4.85.07s-3.584-.011-4.85-.07c-1.366-.062-2.633-.355-3.608-1.33-.975-.975-1.268-2.242-1.33-3.608-.059-1.266-.07-1.646-.07-4.85s.011-3.584.07-4.85c.062-1.366.355-2.633 1.33-3.608.975-.975 2.242-1.268 3.608-1.33 1.266-.059 1.646-.07 4.85-.07zm0-2.163C8.741 0 8.332.011 7.052.07 5.772.128 4.623.419 3.658 1.384c-.965.965-1.256 2.114-1.314 3.394C2.011 8.332 2 8.741 2 12s.011 3.668.07 4.948c.058 1.28.349 2.429 1.314 3.394.965.965 2.114 1.256 3.394 1.314C8.332 21.989 8.741 22 12 22s3.668-.011 4.948-.07c1.28-.058 2.429-.349 3.394-1.314.965-.965 1.256-2.114 1.314-3.394.059-1.28.07-1.689.07-4.948s-.011-3.668-.07-4.948c-.058-1.28-.349-2.429-1.314-3.394-.965-.965-2.114-1.256-3.394-1.314C15.668.011 15.259 0 12 0z"/>
                </svg>
              </a>

              {/* Twitter/X */}
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-cyan-400 transition-colors"
                title="Follow us on Twitter"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a14.005 14.005 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-cyan-400 transition-colors"
                title="Follow us on LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.474-2.237-1.668-2.237-.909 0-1.451.613-1.688 1.207-.087.216-.11.517-.11.819v5.78h-3.554s.048-9.379 0-10.348h3.554v1.465c.457-.704 1.275-1.707 3.101-1.707 2.265 0 3.965 1.48 3.965 4.659v5.931zM5.337 9.342c-1.146 0-1.89-.758-1.89-1.704 0-.948.744-1.704 1.932-1.704 1.188 0 1.888.756 1.906 1.704 0 .946-.718 1.704-1.906 1.704zm1.541 11.11H3.696v-10.348h3.182v10.348zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/>
                </svg>
              </a>

              {/* TikTok */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-cyan-400 transition-colors"
                title="Follow us on TikTok"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.86 2.86 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.07A6.1 6.1 0 0 0 5 20.1a6.1 6.1 0 0 0 10.86-3.47V8.54a8.32 8.32 0 0 0 5.14 1.69v-3.4a4.85 4.85 0 0 1-.6-.05z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
