import Link from "next/link";
import { Phone, Mail, Clock, ShieldCheck, MapPin } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-[#032C55] text-white border-t border-amber-500/25">
      {/* Upper Footer / CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Text block */}
          <div className="lg:col-span-5">
            <h3 className="text-2xl md:text-3xl font-extrabold text-amber-400">Get a free estimate today.</h3>
            <p className="text-gray-300 text-base mt-3 max-w-md">
              Professional painting & plastering services across Canterbury & New Zealand.
            </p>
          </div>
          
          {/* Buttons block - prevented from wrapping */}
          <div className="lg:col-span-4 flex flex-col sm:flex-row gap-4 sm:justify-start lg:justify-center">
            <a
              href="tel:02108779900"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#0662B9] hover:bg-white hover:text-[#032C55] border border-white/20 text-base font-extrabold rounded-md text-white transition-all shadow-md hover:shadow-xl uppercase tracking-wider whitespace-nowrap"
            >
              <Phone className="w-5 h-5 text-amber-400 flex-shrink-0" />
              021 0877 9900
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-white hover:bg-amber-400 hover:text-white border border-transparent text-base font-extrabold rounded-md text-[#032C55] transition-all shadow-md hover:shadow-xl uppercase tracking-wider whitespace-nowrap"
            >
              <Mail className="w-5 h-5 text-[#0662B9] flex-shrink-0" />
              Contact Us
            </a>
          </div>

          {/* Guarantee block */}
          <div className="lg:col-span-3 flex items-center gap-4 lg:justify-end">
            <ShieldCheck className="w-12 h-12 text-amber-400 flex-shrink-0" />
            <div className="text-left">
              <p className="text-xs text-amber-400 uppercase tracking-widest font-extrabold">Fully Guaranteed</p>
              <p className="text-base font-extrabold text-white whitespace-nowrap">Registered Professionals</p>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center">
              <Logo className="scale-95 transform origin-left" showTagline={true} lightBackground={false} />
            </div>
            <p className="text-base text-gray-300 max-w-md leading-relaxed">
              We deliver premium interior and exterior painting, drywall plastering, and decorative finishes for both residential homes and commercial builds.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-amber-400 text-base font-extrabold uppercase tracking-wider">Services</h4>
            <ul className="space-y-3 text-base text-gray-300">
              <li>
                <Link href="/painting" className="hover:text-amber-400 transition-colors">Residential Painting</Link>
              </li>
              <li>
                <Link href="/painting" className="hover:text-amber-400 transition-colors">Commercial Painting</Link>
              </li>
              <li>
                <Link href="/plastering" className="hover:text-amber-400 transition-colors">Drywall Plastering</Link>
              </li>
              <li>
                <Link href="/plastering" className="hover:text-amber-400 transition-colors">GIB® Stopping</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-amber-400 text-base font-extrabold uppercase tracking-wider">Office Details</h4>
            <ul className="space-y-4 text-base text-gray-300">
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-amber-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-bold">Monday - Friday</p>
                  <p className="text-sm text-gray-400 font-semibold">8:00am - 5:00pm</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 mt-1 flex-shrink-0" />
                <span className="font-semibold">Christchurch, Canterbury, New Zealand</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-[#021f3d] py-8 text-sm text-gray-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p>© {new Date().getFullYear()} Jampropainting&plastering. All Rights Reserved.</p>
          <div className="flex gap-8">
            <Link href="/" className="hover:text-amber-400 transition-colors">Privacy Policy</Link>
            <Link href="/" className="hover:text-amber-400 transition-colors">Terms of Service</Link>
            <span>
              Web Design by{" "}
              <a
                href="https://www.akhirahlab.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-400 underline font-bold transition-colors"
              >
                Akhirah Lab
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
