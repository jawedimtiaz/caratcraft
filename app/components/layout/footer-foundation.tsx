import * as React from "react";
import { Container } from "./container";

export const FooterFoundation: React.FC = () => {
  return (
    <footer className="border-t border-neutral-200 bg-white text-[#0f172a] mt-auto">
      {/* Brand Ethos Strip */}
      <div className="border-b border-neutral-100 bg-[#fffbeb] py-6">
        <Container size="lg">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <span className="text-xl" aria-hidden="true">💎</span>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#064e3b] mt-1">Explore Our Collections</h4>
              <p className="text-[11px] text-neutral-600 mt-0.5">Curated demonstration catalogue</p>
            </div>
            <div>
              <span className="text-xl" aria-hidden="true">✨</span>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#064e3b] mt-1">Jewellery Design</h4>
              <p className="text-[11px] text-neutral-600 mt-0.5">Contemporary & heritage motifs</p>
            </div>
            <div>
              <span className="text-xl" aria-hidden="true">🤝</span>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#064e3b] mt-1">Personal Showroom Assistance</h4>
              <p className="text-[11px] text-neutral-600 mt-0.5">Consultation & guidance workflows</p>
            </div>
            <div>
              <span className="text-xl" aria-hidden="true">🌟</span>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#064e3b] mt-1">Crafted for Every Occasion</h4>
              <p className="text-[11px] text-neutral-600 mt-0.5">Celebration & everyday concepts</p>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Footer Info */}
      <Container size="lg" className="py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-neutral-500">
          <div>
            <p className="font-serif font-bold text-base text-[#0f172a]">Jawed Jewellers</p>
            <p className="mt-1 max-w-md">
              Demonstration luxury jewellery e-commerce platform engineered by Jawed Web Studio. Fictional demo records only.
            </p>
          </div>
          <div className="text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} Jawed Jewellers. All rights reserved.</p>
            <p className="mt-0.5 text-[11px] text-neutral-400">
              Built with React Router Framework Mode v8 & Cloudflare Workers.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
};
