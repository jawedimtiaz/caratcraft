import * as React from "react";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  background?: "default" | "white" | "champagne" | "dark";
  padding?: "none" | "sm" | "md" | "lg";
}

export const Section: React.FC<SectionProps> = ({
  background = "default",
  padding = "md",
  className = "",
  children,
  ...props
}) => {
  const backgroundStyles = {
    default: "bg-neutral-50 text-[#0f172a]",
    white: "bg-white text-[#0f172a]",
    champagne: "bg-[#fffbeb] text-[#0f172a]",
    dark: "bg-[#0f172a] text-white",
  };

  const paddingStyles = {
    none: "py-0",
    sm: "py-6 md:py-8",
    md: "py-12 md:py-16",
    lg: "py-16 md:py-24",
  };

  return (
    <section
      className={`w-full ${backgroundStyles[background]} ${paddingStyles[padding]} ${className}`}
      {...props}
    >
      {children}
    </section>
  );
};
