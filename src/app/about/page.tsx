import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Shield, Sparkles, Trophy, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <Header />

      <main className="flex-grow bg-white">
        {/* Page Hero */}
        <section className="relative h-[45vh] min-h-[350px] flex items-center bg-gray-900 overflow-hidden">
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
                Our Story
              </span>
              <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
                About Jampro.
              </h1>
              <p className="text-xl sm:text-2xl text-gray-200 leading-relaxed max-w-3xl">
                Known for quality workmanship, integrity, and reliable finishes across Christchurch and Canterbury.
              </p>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-extrabold text-[#032C55] tracking-tight">
                Who We Are.
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                At <strong>Jampropainting&amp;plastering</strong>, we believe every coat of paint and plaster should reflect precision and durability. Established with a vision to provide top-tier finishing services in New Zealand, we specialize in high-end residential builds, light commercial renovations, and heritage villa restorations.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg">
                Our approach merges classic craftsmanship with modern material technologies. By choosing brand-name paints like Resene and Dulux alongside certified GIB® plaster systems, we guarantee results that endure the test of time.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 bg-[#0662B9] hover:bg-[#032C55] text-base font-extrabold rounded-md text-white transition-all shadow-md uppercase tracking-wider"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>
            <div className="relative h-[400px] sm:h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-gray-100">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
                alt="Jampro team workspace"
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="bg-gray-50 py-24 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl font-extrabold text-[#032C55]">Our Core Pillars</h2>
              <p className="text-gray-500 mt-4 text-lg">The values that guide every project we take on.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                <div className="w-12 h-12 bg-[#0662B9]/5 text-[#0662B9] flex items-center justify-center rounded-xl mx-auto mb-6">
                  <Shield className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#032C55] mb-3">Integrity First</h3>
                <p className="text-gray-600 text-sm">We provide clear, honest estimates and maintain open communication from day one.</p>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                <div className="w-12 h-12 bg-amber-500/5 text-amber-600 flex items-center justify-center rounded-xl mx-auto mb-6">
                  <Trophy className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#032C55] mb-3">Craftsmanship</h3>
                <p className="text-gray-600 text-sm">We train our stoppers and painters to adhere to strict luxury finish standards.</p>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                <div className="w-12 h-12 bg-[#032C55]/5 text-[#032C55] flex items-center justify-center rounded-xl mx-auto mb-6">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#032C55] mb-3">Modern Methods</h3>
                <p className="text-gray-600 text-sm">We adopt the latest dust-free sanding technologies and spray techniques.</p>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                <div className="w-12 h-12 bg-green-500/5 text-green-600 flex items-center justify-center rounded-xl mx-auto mb-6">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#032C55] mb-3">Customer Focus</h3>
                <p className="text-gray-600 text-sm">We guarantee satisfaction and leave every site immaculate.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
