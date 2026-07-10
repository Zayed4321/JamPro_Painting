import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { CheckCircle2, Paintbrush, ArrowRight } from "lucide-react";

export default function PaintingPage() {
  const serviceChecklist = [
    "New builds / Projects",
    "Interior / Exterior",
    "Heritage renovations",
    "Ceilings, walls and floors",
    "Spray paint applications",
    "Soffits, guttering, cladding",
    "Two pack paint finishes",
    "Pre-painting prep work",
  ];

  return (
    <>
      <Header />

      <main className="flex-grow bg-white">
        {/* Page Hero */}
        <section className="relative h-[55vh] min-h-[450px] flex items-center bg-gray-900 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1600&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-[#032C55]/85" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
            <div className="max-w-4xl text-white">
              <span className="inline-block px-4 py-1.5 bg-amber-500 text-sm font-extrabold uppercase tracking-widest text-[#032C55] rounded mb-6">
                Our Services
              </span>
              <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
                Painting specialists Christchurch.
              </h1>
              <p className="text-xl sm:text-2xl text-gray-200 leading-relaxed max-w-3xl">
                We are commercial and residential painting professionals. Our focus is always quality; not just in the workmanship, but also in the customer care, and long lasting design and materials.
              </p>
            </div>
          </div>
        </section>

        {/* Alternating Service Descriptions */}
        <section className="py-24 space-y-32">
          
          {/* Residential Painting */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-4xl font-extrabold text-[#032C55] tracking-tight">
                  Residential painting.
                </h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Whether undertaking a new paint for any design architectural new build projects, or doing standard painting to the highest level of detail. We work closely with you or your contractor to ensure your home finishes look exact and feel premium.
                </p>
                <p className="text-gray-600 leading-relaxed text-lg font-light">
                  Our professional residential painting teams treat your home with absolute respect, leaving a clean workspace and a flawless coat that brightens your living spaces.
                </p>
                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-3 text-base font-extrabold text-[#0662B9] hover:text-[#032C55] transition-colors uppercase tracking-wider"
                  >
                    <span>Get a residential estimate</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
              <div className="relative h-[350px] sm:h-[450px] rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                <img
                  src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80"
                  alt="Modern painted residential kitchen dining space"
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Interior and Exterior House Painting */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="lg:order-2 space-y-8">
                <h2 className="text-4xl font-extrabold text-[#032C55] tracking-tight">
                  Interior and exterior house painting.
                </h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Protecting your home from weathering is essential. Our exterior finishes are selected to withstand harsh New Zealand UV rays and winds, using top brand paints like Resene and Dulux.
                </p>
                <p className="text-gray-600 leading-relaxed text-lg">
                  For interiors, we focus on smooth surfaces, precision cutting, and coats that are safe for your family (low VOC options available).
                </p>
              </div>
              <div className="lg:order-1 relative h-[350px] sm:h-[450px] rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                <img
                  src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"
                  alt="Modern painted house exterior facade"
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Commercial Painting */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-4xl font-extrabold text-[#032C55] tracking-tight">
                  Commercial painting.
                </h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  We understand commercial projects have strict timelines and safety requirements. Our experienced team works efficiently to get your workplace up and running without unnecessary downtime.
                </p>
                <p className="text-gray-600 leading-relaxed text-lg">
                  From offices, retail units, and hospitality establishments to schools and larger commercial buildings, we deliver results that project professionalism.
                </p>
                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-3 text-base font-extrabold text-[#0662B9] hover:text-[#032C55] transition-colors uppercase tracking-wider"
                  >
                    <span>Request a commercial consultation</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
              <div className="relative h-[350px] sm:h-[450px] rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
                  alt="Commercial painted modern office lounge space"
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Heritage Building Painting */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="lg:order-2 space-y-8">
                <h2 className="text-4xl font-extrabold text-[#032C55] tracking-tight">
                  Heritage building painting.
                </h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Heritage homes and classic villa renovations require specific experience. We take great pride in restoring the beauty of vintage timber, respecting historical architectural details, and applying correct paint systems.
                </p>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Our team carefully handles surface preparation (often including lead paint management) to preserve and protect legacy buildings for the next generation.
                </p>
              </div>
              <div className="lg:order-1 relative h-[350px] sm:h-[450px] rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                <img
                  src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80"
                  alt="Heritage property painted dining room layout"
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Checklist Section - Leave it to us */}
        <section className="bg-gray-50 py-24 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:flex lg:items-center lg:justify-between gap-16">
              <div className="max-w-xl mb-12 lg:mb-0">
                <h2 className="text-4xl font-extrabold text-[#032C55] tracking-tight">
                  Leave it to us.
                </h2>
                <p className="text-gray-600 mt-6 leading-relaxed text-lg">
                  Our professional crew handles every aspect of the project from preparation to final touch-ups, ensuring a stress-free experience for our clients.
                </p>
                
                <div className="mt-10 p-8 bg-white rounded-2xl border border-gray-100 shadow-md flex items-start gap-5">
                  <div className="p-3.5 bg-[#0662B9]/5 rounded-xl text-[#0662B9]">
                    <Paintbrush className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-[#032C55] text-base">Need a Custom Color Match?</h4>
                    <p className="text-sm text-gray-500 mt-2">We offer comprehensive consultations to match Resene & Dulux color codes perfectly.</p>
                  </div>
                </div>
              </div>

              {/* Grid of Checklist Items */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 flex-grow max-w-2xl">
                {serviceChecklist.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-5 bg-white rounded-xl border border-gray-100 shadow-md transition-all hover:border-[#0662B9]/30"
                  >
                    <CheckCircle2 className="w-6 h-6 text-amber-500 flex-shrink-0" />
                    <span className="text-base font-extrabold text-[#032C55]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Call To Action Block */}
        <section className="bg-[#032C55] text-white py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-8">
            <h2 className="text-4xl font-extrabold text-amber-400">Ready to start your painting project?</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Get in touch with Jampropainting&amp;plastering today for a detailed, no-obligation estimate.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-5">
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
