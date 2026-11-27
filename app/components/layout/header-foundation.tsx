import * as React from "react";
import { Link } from "react-router";
import { Container } from "./container";

export interface HeaderFoundationProps {
  badgeText?: string;
  children?: React.ReactNode;
}

export const HeaderFoundation: React.FC<HeaderFoundationProps> = ({
  badgeText = "Demonstration Platform",
  children,
}) => {
  return (
    <header className="border-b border-neutral-200 bg-white sticky top-0 z-40 shadow-xs">
      {/* Top micro bar */}
      <div className="bg-[#064e3b] text-white text-[11px] py-1.5 px-4 text-center tracking-wider font-medium">
        <span>Complimentary Insured Pan-India Express Delivery &bull; BIS Hallmarked 100% Certified Natural Jewellery</span>
      </div>

      <Container size="lg">
        <div className="flex items-center justify-between py-4">
          {/* Brand Identity */}
          <div className="flex flex-col">
            <span className="text-[10px] font-bold tracking-widest text-[#b45309] uppercase">
              {badgeText}
            </span>
            <Link
              to="/"
              className="text-2xl font-serif font-bold tracking-tight text-[#0f172a] hover:text-[#064e3b] transition-colors"
            >
              JAWED JEWELLERS
            </Link>
          </div>

          {/* Navigation / Utility slot */}
          {children && <div className="flex items-center gap-4">{children}</div>}
        </div>
      </Container>
    </header>
  );
};
