import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { CheckCircle2, ShieldAlert, Zap, Layers } from "lucide-react";

export default function PlasteringPage() {
  const plasteringServices = [
    "GIB® Stopping & Jointing",
    "Skim Coating (Level 5 Finish)",
    "Plasterboard Installation Support",
    "Texture Removal & Flattening",
    "Crack & Hole Repairs",
    "Coving & Cornice Repairs",
    "Fibrous Plaster Restoration",
    "Water Damage Renovations",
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
              backgroundImage: "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-[#032C55]/85" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
            <div className="max-w-4xl text-white">
              <span className="inline-block px-4 py-1.5 bg-amber-500 text-sm font-extrabold uppercase tracking-widest text-[#032C55] rounded mb-6">
                Specialist Services
              </span>
              <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
                Plastering & GIB® Stopping.
              </h1>
              <p className="text-xl sm:text-2xl text-gray-200 leading-relaxed max-w-3xl">
                Registered plastering professionals providing Level 4 & Level 5 paint-ready finishes for new builds and renovations.
              </p>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-24 space-y-32">
          {/* GIB Stopping */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-4xl font-extrabold text-[#032C55] tracking-tight">
                  Professional GIB® Stopping.
                </h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Achieving a flawless paint job requires the perfect foundation. Our team specializes in drywall tape jointing, plastering, and micro-sanding. We work to New Zealand standards to ensure lines are straight and joints are imperceptible under lighting.
                </p>
                <div className="p-6 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl">
                  <p className="text-sm font-semibold text-[#032C55]">
                    Note: Correct GIB® stopping is vital to prevent paint flashing and structural joint cracking.
                  </p>
                </div>
              </div>
              <div className="relative h-[350px] sm:h-[450px] rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
                  alt="Plastering detail application"
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Level 5 Skimming */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="lg:order-2 space-y-8">
                <h2 className="text-4xl font-extrabold text-[#032C55] tracking-tight">
                  Level 5 Skim Coating.
                </h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  For high-end properties or areas with critical light (such as large windows or skylights), we recommend a Level 5 finish. This involves skim coating a thin layer of plaster compounds over the entire wall surface, removing texture variations entirely and creating a mirror-smooth background.
                </p>
              </div>
              <div className="lg:order-1 relative h-[350px] sm:h-[450px] rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                <img
                  src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=800&q=80"
                  alt="Seamless flat skim-coated room"
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Services Checklist */}
        <section className="bg-gray-50 py-24 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:flex lg:items-center lg:justify-between gap-16">
              <div className="max-w-xl mb-12 lg:mb-0">
                <h2 className="text-4xl font-extrabold text-[#032C55] tracking-tight">
                  Our Plastering Capabilities.
                </h2>
                <p className="text-gray-600 mt-6 leading-relaxed text-lg">
                  Our skilled tradespeople utilize dustless sanding machinery and premium compounds to ensure a swift, clean, and top-tier finishing solution.
                </p>
              </div>

              {/* Grid of Checklist Items */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 flex-grow max-w-2xl">
                {plasteringServices.map((item, index) => (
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
            <h2 className="text-4xl font-extrabold text-amber-400">Ready to book a professional plastering assessment?</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Connect with us today to arrange a free appraisal of your plasterboard or renovation work.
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
