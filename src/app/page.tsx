"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Sparkles, Award, Building2 } from "lucide-react";

export default function Home() {
  const beforeAfterItems = [
    { id: "ba1", src: "/work/beforeAfter1.jpeg", title: "Residential Makeover", desc: "Complete exterior stripping, GIB® stopping repair, and high-durability paint finish." },
    { id: "ba2", src: "/work/beforeAfter2.jpeg", title: "Full Exterior Restoration", desc: "Detailed weatherboard preparation, sealing, and protective coating." },
  ];

  const galleryItems = [
    { id: 1, src: "/work/testimonial1.jpeg", title: "Modern Interior Coating", category: "Residential Painting" },
    { id: 2, src: "/work/testimonial2.jpeg", title: "Level 5 Skim Stopping", category: "Drywall Plastering" },
    { id: 3, src: "/work/testimonial3.jpeg", title: "Architectural Wall Finish", category: "Interior Design" },
    { id: "pn1", src: "/work/painting_new1.jpeg", title: "High-End Residential Wall Finish", category: "Interior Painting" },
    { id: "pn2", src: "/work/painting_new2.jpeg", title: "Modern Commercial Office Fit-out", category: "Commercial Project" },
    { id: "pn3", src: "/work/painting_new3.jpeg", title: "Precision Drywall Stopping", category: "Plastering Work" },
    { id: "pn4", src: "/work/painting_new4.jpeg", title: "Exterior Weatherboard Coat", category: "Exterior Painting" },
  ];

  return (
    <>
      <Header />

      <main className="flex-grow bg-white">
        {/* Hero Section */}
        <section className="relative min-h-[80vh] py-20 sm:py-32 flex items-center bg-gray-900 overflow-hidden">
          {/* Background image overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ 
              backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80')" 
            }}
          />
          {/* Dark Overlay for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#032C55]/95 via-[#032C55]/75 to-transparent" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
            <div className="max-w-4xl text-white">
              <span className="inline-block px-4 py-1.5 bg-amber-500 text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#032C55] rounded mb-6">
                Premium Finishing Services
              </span>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 sm:mb-8 leading-tight">
                Quality. Enduring. Reliable.
              </h1>
              <p className="text-lg sm:text-xl lg:text-2xl text-gray-200 mb-8 sm:mb-10 max-w-2xl leading-relaxed font-medium">
                Premium painting, plastering, and decorative finishes designed to stand the test of time. Serving Auckland.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
                <Link
                  href="/painting"
                  className="inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 bg-[#0662B9] hover:bg-[#032C55] text-sm sm:text-base font-extrabold rounded-md shadow-lg transition-all uppercase tracking-wider"
                >
                  Our Painting Services
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-sm text-sm sm:text-base font-extrabold rounded-md transition-all uppercase tracking-wider"
                >
                  Get a Free Estimate
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Intro Section */}
        <section id="about" className="py-16 sm:py-24 bg-white">
          <div className="max-w-5xl mx-auto text-center px-4 sm:px-6">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#032C55] mb-6 sm:mb-8 tracking-tight">
              Painting, plastering and decorating specialists.
            </h2>
            <div className="w-20 sm:w-24 h-1.5 bg-[#0662B9] mx-auto mb-8 sm:mb-10" />
            <p className="text-base sm:text-xl lg:text-2xl text-gray-600 leading-relaxed font-light">
              <strong>Jampropainting&amp;plastering</strong> is known for quality workmanship that stands the test of time and reliability in delivering a clean finish to residential and commercial buildings throughout Auckland. We take pride in our attention to detail, professional service, and exceptional customer satisfaction.
            </p>
          </div>
        </section>

        {/* Pillars Section */}
        <section className="bg-gray-50 py-16 sm:py-20 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
              {/* Card 1 */}
              <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                <div className="w-14 sm:w-16 h-14 sm:h-16 bg-[#032C55]/5 text-[#032C55] flex items-center justify-center rounded-xl mb-6 sm:mb-8">
                  <Building2 className="w-7 sm:w-8 h-7 sm:h-8" />
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#032C55] mb-4">Commercial and residential.</h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  Whether undertaking a commercial or high-end residential building project or a luxury home remodel, we approach every job with the same level of care and attention.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                <div className="w-14 sm:w-16 h-14 sm:h-16 bg-[#0662B9]/5 text-[#0662B9] flex items-center justify-center rounded-xl mb-6 sm:mb-8">
                  <Sparkles className="w-7 sm:w-8 h-7 sm:h-8" />
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#032C55] mb-4">Latest technology.</h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  Every project is unique and deserves personalized attention. We are always embracing the latest industry technology to provide our clients a better solution and finish.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                <div className="w-14 sm:w-16 h-14 sm:h-16 bg-amber-500/5 text-amber-600 flex items-center justify-center rounded-xl mb-6 sm:mb-8">
                  <Award className="w-7 sm:w-8 h-7 sm:h-8" />
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#032C55] mb-4">Quality craftsmanship.</h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  Our reputation for delivering quality solutions is something we are proud of. You can be assured that our quality craftsmanship will lead to a satisfying outcome.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Rows */}
        <section className="py-16 sm:py-24 space-y-20 sm:space-y-32">
          {/* Painting Section */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
              <div className="space-y-6 sm:space-y-8">
                <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-extrabold text-[#0662B9] uppercase tracking-wider">
                  <span className="w-6 sm:w-8 h-[2.5px] bg-[#0662B9]" />
                  Internal & External
                </div>
                <h3 className="text-3xl sm:text-5xl font-extrabold text-[#032C55] tracking-tight">
                  Painting.
                </h3>
                <p className="text-gray-600 leading-relaxed text-base sm:text-lg">
                  We are commercial and residential painting professionals. Our focus is always quality; not just in the workmanship, but also in the customer care, and long-lasting design and materials.
                </p>
                <div className="pt-2">
                  <Link
                    href="/painting"
                    className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-3.5 border-2 border-[#032C55] hover:bg-[#032C55] hover:text-white text-sm sm:text-base font-extrabold text-[#032C55] rounded-md transition-all active:scale-95 uppercase tracking-wider"
                  >
                    Learn more
                  </Link>
                </div>
              </div>
              <div className="relative h-[280px] sm:h-[450px] rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                <img
                  src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=800&q=80"
                  alt="Beautifully painted interior space"
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Plastering Section */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
              <div className="lg:order-2 space-y-6 sm:space-y-8">
                <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-extrabold text-[#0662B9] uppercase tracking-wider">
                  <span className="w-6 sm:w-8 h-[2.5px] bg-[#0662B9]" />
                  Smooth Drywall Finishes
                </div>
                <h3 className="text-3xl sm:text-5xl font-extrabold text-[#032C55] tracking-tight">
                  Plastering.
                </h3>
                <p className="text-gray-600 leading-relaxed text-base sm:text-lg">
                  Proper stopping of GIB® plasterboard will make achieving a clean finish difficult. Jampro&apos;s registered GIB® stoppers provide a solution for you when a good finish is important.
                </p>
                <div className="pt-2">
                  <Link
                    href="/plastering"
                    className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-3.5 border-2 border-[#032C55] hover:bg-[#032C55] hover:text-white text-sm sm:text-base font-extrabold text-[#032C55] rounded-md transition-all active:scale-95 uppercase tracking-wider"
                  >
                    Learn more
                  </Link>
                </div>
              </div>
              <div className="lg:order-1 relative h-[280px] sm:h-[450px] rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
                  alt="Plastering and renovation details"
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </section>

        {/* "Our Work" Gallery Section */}
        <section className="py-20 bg-gray-50 border-t border-gray-150">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#032C55] tracking-tight">Our Work</h2>
              <div className="w-16 h-1 bg-[#0662B9] mx-auto mt-4 mb-6" />
              <p className="text-gray-500 text-base sm:text-lg">Take a look at some of our recent painting & plastering projects around Auckland.</p>
            </div>

            {/* Highlighted Before & After Row */}
            <div className="mb-16">
              <h3 className="text-2xl font-extrabold text-[#032C55] mb-6 tracking-tight border-l-4 border-[#0662B9] pl-3 uppercase">
                Featured Before &amp; After Transformations
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {beforeAfterItems.map((item) => (
                  <div 
                    key={item.id}
                    className="group bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex flex-col transition-all duration-350 hover:shadow-2xl"
                  >
                    <div className="relative h-[320px] sm:h-[400px] overflow-hidden bg-gray-150">
                      <img 
                        src={item.src}
                        alt={item.title}
                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-103"
                      />
                      <div className="absolute top-4 left-4 bg-amber-500 text-[#032C55] text-xs font-extrabold px-3 py-1.5 rounded uppercase tracking-widest">
                        Transformation
                      </div>
                    </div>
                    <div className="p-6 space-y-2">
                      <h4 className="text-xl font-extrabold text-[#032C55]">{item.title}</h4>
                      <p className="text-gray-500 text-sm sm:text-base leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* General Project Gallery */}
            <div>
              <h3 className="text-2xl font-extrabold text-[#032C55] mb-6 tracking-tight border-l-4 border-[#0662B9] pl-3 uppercase">
                Project Gallery
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {galleryItems.map((item) => (
                  <div 
                    key={item.id} 
                    className="group relative overflow-hidden rounded-2xl bg-white shadow-md border border-gray-100 flex flex-col h-[340px] transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                  >
                    <div className="relative w-full h-full overflow-hidden bg-gray-50">
                      <img
                        src={item.src}
                        alt={item.title}
                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#032C55]/90 via-[#032C55]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />
                    </div>
                    <div className="p-5 flex flex-col justify-between bg-white relative z-10">
                      <div>
                        <span className="text-xs font-bold text-[#0662B9] uppercase tracking-wider">{item.category}</span>
                        <h4 className="text-lg font-bold text-[#032C55] mt-1 line-clamp-1">{item.title}</h4>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Lead/Contact CTA Block */}
        <section className="bg-[#032C55] text-white py-20 text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-amber-400 leading-tight">Ready to request a free estimate?</h2>
            <p className="text-base sm:text-xl text-gray-300 max-w-xl mx-auto">
              Get in touch with Jampropainting&amp;plastering today for a detailed, no-obligation estimate.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-5">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-amber-500 hover:bg-amber-600 text-[#032C55] font-extrabold rounded-lg transition-all shadow-md uppercase tracking-wider text-base"
              >
                Request Free Estimate
              </Link>
              <a
                href="tel:02108779900"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-[#0662B9] hover:bg-[#0662B9]/90 text-white font-extrabold rounded-lg transition-all shadow-md uppercase tracking-wider text-base"
              >
                Call 021 0877 9900
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
