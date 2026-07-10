"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Phone, Mail, Clock, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <Header />

      <main className="flex-grow bg-white">
        {/* Page Hero */}
        <section className="relative h-[40vh] min-h-[300px] flex items-center bg-gray-900 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-[#032C55]/85" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
            <div className="max-w-4xl text-white">
              <span className="inline-block px-4 py-1.5 bg-amber-500 text-sm font-extrabold uppercase tracking-widest text-[#032C55] rounded mb-6">
                Get In Touch
              </span>
              <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
                Contact Us.
              </h1>
              <p className="text-xl sm:text-2xl text-gray-200 leading-relaxed max-w-3xl">
                Ready to transform your spaces? Send us a message, call, or email our Christchurch team.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info & Form */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Information & Map Info */}
            <div className="space-y-10">
              <div>
                <h2 className="text-3xl font-extrabold text-[#032C55] tracking-tight">
                  Connect With Jampro.
                </h2>
                <p className="text-gray-500 text-lg mt-3">
                  Have questions or need an on-site estimate? Contact our office details below.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {/* Phone */}
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex items-start gap-4">
                  <div className="p-3 bg-[#0662B9]/5 text-[#0662B9] rounded-xl">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#032C55] text-sm uppercase tracking-wider">Phone</h4>
                    <a href="tel:02108779900" className="text-base text-gray-600 hover:text-[#0662B9] transition-colors font-extrabold mt-1 block">
                      021 0877 9900
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex items-start gap-4">
                  <div className="p-3 bg-[#0662B9]/5 text-[#0662B9] rounded-xl">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#032C55] text-sm uppercase tracking-wider">Email</h4>
                    <a href="mailto:info.jampropainting@gmail.com" className="text-sm text-gray-600 hover:text-[#0662B9] transition-colors font-extrabold mt-1 block break-all">
                      info.jampropainting@gmail.com
                    </a>
                  </div>
                </div>

                {/* Office Hours */}
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex items-start gap-4">
                  <div className="p-3 bg-[#0662B9]/5 text-[#0662B9] rounded-xl">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#032C55] text-sm uppercase tracking-wider">Hours</h4>
                    <p className="text-sm text-gray-600 font-bold mt-1">
                      Mon - Fri: 8am - 5pm
                    </p>
                  </div>
                </div>

                {/* Coverage Address */}
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex items-start gap-4">
                  <div className="p-3 bg-[#0662B9]/5 text-[#0662B9] rounded-xl">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#032C55] text-sm uppercase tracking-wider">Coverage</h4>
                    <p className="text-sm text-gray-600 font-bold mt-1">
                      Christchurch & Canterbury
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 sm:p-12 rounded-2xl shadow-xl border border-gray-100">
              <h3 className="text-2xl font-extrabold text-[#032C55] mb-6">Send A Message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-[#032C55] mb-2 uppercase tracking-wide">Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0662B9] focus:bg-white text-base transition-all font-medium"
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-[#032C55] mb-2 uppercase tracking-wide">Phone</label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0662B9] focus:bg-white text-base transition-all font-medium"
                      placeholder="Phone Number"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#032C55] mb-2 uppercase tracking-wide">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0662B9] focus:bg-white text-base transition-all font-medium"
                    placeholder="Email Address"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#032C55] mb-2 uppercase tracking-wide">Service Required</label>
                  <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0662B9] focus:bg-white text-base transition-all font-bold text-[#032C55]">
                    <option>Painting (Residential/Commercial)</option>
                    <option>Plastering / GIB® Stopping</option>
                    <option>Both Painting & Plastering</option>
                    <option>General Appraisal / Query</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#032C55] mb-2 uppercase tracking-wide">Project Details</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0662B9] focus:bg-white text-base transition-all resize-none font-medium"
                    placeholder="Describe the job (e.g. wall plastering, bedroom painting)..."
                  />
                </div>

                <button
                  type="submit"
                  onClick={(e) => e.preventDefault()}
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#0662B9] hover:bg-[#032C55] text-white font-extrabold rounded-lg shadow-md hover:shadow-lg transition-all uppercase tracking-wider text-base"
                >
                  <Send className="w-5 h-5 text-amber-400" />
                  Submit Request
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="w-full h-[450px] bg-gray-100 border-t border-gray-200">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d188046.22306716075!2d172.48208466657962!3d-43.51296614136287!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d322f4863c5ed01%3A0x500ef8684799940!2sChristchurch!5e0!3m2!1sen!2snz!4v1700000000000!5m2!1sen!2snz" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true}
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>
      </main>

      <Footer />
    </>
  );
}
