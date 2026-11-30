import * as React from "react";
import type { Route } from "./+types/design-system";
import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import { Badge } from "~/components/ui/badge";
import { Input } from "~/components/ui/input";
import { Modal } from "~/components/ui/modal";
import { Drawer } from "~/components/ui/drawer";
import { ToastViewport, type ToastItem } from "~/components/ui/toast";
import { Container } from "~/components/layout/container";
import { Section } from "~/components/layout/section";
import { HeaderFoundation } from "~/components/layout/header-foundation";
import { FooterFoundation } from "~/components/layout/footer-foundation";

export function meta() {
  return [
    { title: "Design System Showcase — Jawed Jewellers" },
    {
      name: "description",
      content:
        "Luxury jewellery design system, typography scales, accessible tokens, and core UI components for Jawed Jewellers.",
    },
  ];
}

export default function DesignSystemShowcase(_props: Route.ComponentProps) {
  // Modal state
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [modalCustomerName, setModalCustomerName] = React.useState("");

  // Drawer state
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);

  // Toast state
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);

  // Demo interactive input states
  const [demoInputVal, setDemoInputVal] = React.useState("JJ-RNG-042");
  const [demoErrorVal, setDemoErrorVal] = React.useState("");

  const addToast = (
    title: string,
    variant: "success" | "error" | "warning" | "info",
    description?: string
  ) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, variant, description }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 text-[#0f172a]">
      {/* Header Foundation */}
      <HeaderFoundation badgeText="Internal Design System Showcase">
        <Link
          to="/"
          className="text-xs font-semibold text-[#064e3b] hover:text-[#043628] flex items-center gap-1 py-2 px-3 min-h-[44px] min-w-[44px] rounded-lg border border-emerald-200 bg-emerald-50/60"
        >
          &larr; Storefront POC
        </Link>
      </HeaderFoundation>

      {/* Main Content Showcase */}
      <main className="flex-1 py-10">
        <Container size="lg">
          {/* Header Banner */}
          <div className="border-b border-neutral-200 pb-8 mb-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#fffbeb] text-[#92400e] ring-1 ring-amber-600/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#b45309]"></span>
                  Phase 5 Specification & Verification
                </span>
                <h1
                  data-testid="showcase-title"
                  className="mt-3 text-3xl md:text-4xl font-serif font-bold text-[#0f172a]"
                >
                  Jawed Jewellers Luxury Design System
                </h1>
                <p className="mt-2 text-sm text-neutral-600 max-w-3xl leading-relaxed">
                  Accessible, premium design tokens, typography scales, responsive layout foundations, and core UI components engineered for high-end omnichannel jewellery commerce.
                </p>
              </div>

              {/* Status pill */}
              <div className="self-start md:self-center">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                  WCAG 2.2 AA Validated
                </span>
              </div>
            </div>
          </div>

          {/* SECTION 1: COLOR PALETTE */}
          <section className="mb-14 scroll-mt-20" id="colors">
            <div className="mb-4">
              <h2 className="text-xl font-serif font-bold text-[#0f172a]">
                1. Luxury Colour Palette & Contrast Analysis
              </h2>
              <p className="text-xs text-neutral-500 mt-1">
                Calibrated for high elegance and strict WCAG 2.2 AA contrast compliance (&ge; 4.5:1 normal text, &ge; 3.0:1 UI components).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Deep Emerald */}
              <div className="rounded-xl border border-neutral-200 bg-white p-4 shadow-xs">
                <div className="h-20 w-full rounded-lg bg-[#064e3b] shadow-inner mb-3 flex items-end p-2 text-white text-xs font-mono">
                  #064E3B
                </div>
                <h3 className="font-bold text-sm text-[#0f172a]">Deep Emerald</h3>
                <p className="text-xs text-neutral-500">Primary Brand Token</p>
                <div className="mt-2 pt-2 border-t border-neutral-100 text-[11px] space-y-0.5 text-neutral-600">
                  <p>Text on White: <strong className="text-emerald-800">9.72:1 (AAA)</strong></p>
                  <p>White on Emerald: <strong className="text-emerald-800">9.72:1 (AAA)</strong></p>
                </div>
              </div>

              {/* Heritage Gold */}
              <div className="rounded-xl border border-neutral-200 bg-white p-4 shadow-xs">
                <div className="h-20 w-full rounded-lg bg-[#b45309] shadow-inner mb-3 flex items-end p-2 text-white text-xs font-mono">
                  #B45309
                </div>
                <h3 className="font-bold text-sm text-[#0f172a]">Heritage Gold</h3>
                <p className="text-xs text-neutral-500">Accent & Focus Ring</p>
                <div className="mt-2 pt-2 border-t border-neutral-100 text-[11px] space-y-0.5 text-neutral-600">
                  <p>Text on White: <strong className="text-emerald-800">5.02:1 (AA)</strong></p>
                  <p>On Champagne: <strong className="text-emerald-800">4.51:1 (AA)</strong></p>
                </div>
              </div>

              {/* Soft Champagne */}
              <div className="rounded-xl border border-neutral-200 bg-white p-4 shadow-xs">
                <div className="h-20 w-full rounded-lg bg-[#fef3c7] border border-amber-200 shadow-inner mb-3 flex items-end p-2 text-amber-950 text-xs font-mono font-semibold">
                  #FEF3C7
                </div>
                <h3 className="font-bold text-sm text-[#0f172a]">Soft Champagne</h3>
                <p className="text-xs text-neutral-500">Subtle Background Tint</p>
                <div className="mt-2 pt-2 border-t border-neutral-100 text-[11px] space-y-0.5 text-neutral-600">
                  <p>Emerald on Tint: <strong className="text-emerald-800">8.73:1 (AAA)</strong></p>
                  <p>Dark Slate on Tint: <strong className="text-emerald-800">16.03:1 (AAA)</strong></p>
                </div>
              </div>

              {/* Velvet Dark Slate */}
              <div className="rounded-xl border border-neutral-200 bg-white p-4 shadow-xs">
                <div className="h-20 w-full rounded-lg bg-[#0f172a] shadow-inner mb-3 flex items-end p-2 text-white text-xs font-mono">
                  #0F172A
                </div>
                <h3 className="font-bold text-sm text-[#0f172a]">Velvet Dark Slate</h3>
                <p className="text-xs text-neutral-500">Primary Heading & Body</p>
                <div className="mt-2 pt-2 border-t border-neutral-100 text-[11px] space-y-0.5 text-neutral-600">
                  <p>Text on White: <strong className="text-emerald-800">17.85:1 (AAA)</strong></p>
                  <p>Maximum readability</p>
                </div>
              </div>

              {/* Pure Surface White */}
              <div className="rounded-xl border border-neutral-200 bg-white p-4 shadow-xs">
                <div className="h-20 w-full rounded-lg bg-white border border-neutral-300 shadow-inner mb-3 flex items-end p-2 text-neutral-700 text-xs font-mono">
                  #FFFFFF
                </div>
                <h3 className="font-bold text-sm text-[#0f172a]">Pure Surface</h3>
                <p className="text-xs text-neutral-500">Card & Modal Surface</p>
                <div className="mt-2 pt-2 border-t border-neutral-100 text-[11px] space-y-0.5 text-neutral-600">
                  <p>Neutral 50 Canvas: <strong className="text-emerald-800">Clean contrast</strong></p>
                  <p>Zero eye fatigue</p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: TYPOGRAPHY */}
          <section className="mb-14 scroll-mt-20" id="typography">
            <div className="mb-4">
              <h2 className="text-xl font-serif font-bold text-[#0f172a]">
                2. Dual-Font Luxury Typography Scale
              </h2>
              <p className="text-xs text-neutral-500 mt-1">
                Editorial grandeur with <strong>Cormorant Garamond</strong> paired with technical precision in <strong>Inter</strong>.
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs space-y-6">
              <div className="border-b border-neutral-100 pb-4">
                <span className="text-[11px] font-mono text-neutral-400">Display Hero (40px/48px serif)</span>
                <p className="font-serif text-3xl md:text-4xl font-bold text-[#0f172a] mt-1">
                  The Royal Noor Solitaire Collection
                </p>
              </div>

              <div className="border-b border-neutral-100 pb-4">
                <span className="text-[11px] font-mono text-neutral-400">Heading 1 (30px/36px serif)</span>
                <h1 className="font-serif text-2xl md:text-3xl font-bold text-[#064e3b] mt-1">
                  Handcrafted Eternity Bands & Fine Jewellery Concepts
                </h1>
              </div>

              <div className="border-b border-neutral-100 pb-4">
                <span className="text-[11px] font-mono text-neutral-400">Heading 2 (24px/32px serif)</span>
                <h2 className="font-serif text-xl md:text-2xl font-bold text-[#0f172a] mt-1">
                  Diamond Clarity, Cut & Karat Specifications
                </h2>
              </div>

              <div className="border-b border-neutral-100 pb-4">
                <span className="text-[11px] font-mono text-neutral-400">Body Large (16px/24px sans)</span>
                <p className="font-sans text-base text-neutral-700 mt-1 max-w-3xl">
                  Explore our curated jewellery design concepts, showcasing traditional and contemporary motifs crafted for every demonstration occasion.
                </p>
              </div>

              <div className="border-b border-neutral-100 pb-4">
                <span className="text-[11px] font-mono text-neutral-400">Technical Specs & Price Display (font-mono numerals)</span>
                <p className="font-sans text-sm text-[#0f172a] mt-1 flex items-baseline gap-3">
                  <span className="font-mono text-xl font-bold text-[#064e3b]">₹73,619</span>
                  <span className="text-neutral-500 font-mono text-xs">(Gross: 4.32g &bull; Net: 4.25g 18KT &bull; 0.35 ct VVS-VS)</span>
                </p>
              </div>

              <div>
                <span className="text-[11px] font-mono text-neutral-400">Overline / Badge Label (11px uppercase tracking-widest)</span>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#b45309] mt-0.5">
                  CRAFTED FOR EVERY OCCASION &bull; PERSONAL SHOWROOM ASSISTANCE
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 3: BUTTONS */}
          <section className="mb-14 scroll-mt-20" id="buttons">
            <div className="mb-4">
              <h2 className="text-xl font-serif font-bold text-[#0f172a]">
                3. Buttons & Interaction States
              </h2>
              <p className="text-xs text-neutral-500 mt-1">
                Tested with keyboard navigation, visible focus rings, loading states, and minimum 44px touch targets.
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs space-y-6">
              {/* Variants */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-3">
                  A. Style Variants (Medium - 44px Touch Target)
                </h4>
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary" data-testid="btn-primary">
                    Book Showroom Appointment
                  </Button>
                  <Button variant="secondary" data-testid="btn-secondary">
                    View Jewellery Catalogue
                  </Button>
                  <Button variant="outline" data-testid="btn-outline">
                    Customise Design
                  </Button>
                  <Button variant="ghost" data-testid="btn-ghost">
                    Check Pincode
                  </Button>
                  <Button variant="destructive" data-testid="btn-destructive">
                    Remove Item
                  </Button>
                </div>
              </div>

              {/* Sizes */}
              <div className="border-t border-neutral-100 pt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-3">
                  B. Sizing Scale
                </h4>
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm" variant="primary">Small Action (44px target)</Button>
                  <Button size="md" variant="primary">Standard Medium (44px)</Button>
                  <Button size="lg" variant="primary">Featured Large (48px)</Button>
                </div>
              </div>

              {/* States */}
              <div className="border-t border-neutral-100 pt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-3">
                  C. Interaction States (Loading & Disabled)
                </h4>
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary" isLoading loadingText="Securing Slot..." data-testid="btn-loading">
                    Loading Button
                  </Button>
                  <Button variant="primary" disabled data-testid="btn-disabled">
                    Disabled Primary
                  </Button>
                  <Button variant="secondary" disabled>
                    Disabled Secondary
                  </Button>
                  <Button variant="outline" disabled>
                    Disabled Outline
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: BADGES */}
          <section className="mb-14 scroll-mt-20" id="badges">
            <div className="mb-4">
              <h2 className="text-xl font-serif font-bold text-[#0f172a]">
                4. Luxury Badges & Status Indicators
              </h2>
              <p className="text-xs text-neutral-500 mt-1">
                Semantic badges for inventory statuses, gold purities, and showroom appointment stages.
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs flex flex-wrap gap-3 items-center">
              <Badge variant="default" withDot data-testid="badge-default">
                18KT Yellow Gold
              </Badge>
              <Badge variant="success" withDot data-testid="badge-success">
                In Stock &bull; Ships in 24 Hrs
              </Badge>
              <Badge variant="warning" withDot data-testid="badge-warning">
                Only 2 Left in Mumbai
              </Badge>
              <Badge variant="error" withDot data-testid="badge-error">
                Made to Order (14 Days)
              </Badge>
              <Badge variant="info" withDot data-testid="badge-info">
                Showroom Assistance
              </Badge>
            </div>
          </section>

          {/* SECTION 5: INPUTS & FORM CONTROLS */}
          <section className="mb-14 scroll-mt-20" id="inputs">
            <div className="mb-4">
              <h2 className="text-xl font-serif font-bold text-[#0f172a]">
                5. Form Inputs & Accessible Validation States
              </h2>
              <p className="text-xs text-neutral-500 mt-1">
                Inputs with explicit label pairing, aria-describedby helper association, and aria-invalid error announcements.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs">
              <Input
                label="Jewellery Item SKU"
                value={demoInputVal}
                onChange={(e) => setDemoInputVal(e.target.value)}
                helperText="Unique demonstration catalogue identifier."
                data-testid="input-standard"
              />

              <Input
                label="Customer Mobile Number"
                placeholder="e.g. 9876543210"
                required
                errorMessage={demoErrorVal ? "Please enter a valid 10-digit Indian mobile number." : undefined}
                helperText={!demoErrorVal ? "Required for showroom consultation appointment confirmation." : undefined}
                data-testid="input-validation"
              />

              <Input
                label="Disabled Field (System Locked)"
                value="Mumbai Flagship Branch (Showroom 01)"
                disabled
                helperText="Branch location assigned automatically."
                data-testid="input-disabled"
              />

              <div className="flex flex-col justify-end">
                <Button
                  variant="outline"
                  onClick={() => setDemoErrorVal(demoErrorVal ? "" : "Invalid mobile number")}
                  data-testid="btn-toggle-input-error"
                >
                  {demoErrorVal ? "Clear Input Error" : "Simulate Validation Error"}
                </Button>
              </div>
            </div>
          </section>

          {/* SECTION 6: INTERACTIVE MODAL & DRAWER */}
          <section className="mb-14 scroll-mt-20" id="overlays">
            <div className="mb-4">
              <h2 className="text-xl font-serif font-bold text-[#0f172a]">
                6. Overlays: Modal Dialog & Responsive Drawer
              </h2>
              <p className="text-xs text-neutral-500 mt-1">
                Fully keyboard accessible (Escape key to dismiss), focus trapped on open, and accessible semantics.
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs flex flex-wrap gap-4 items-center">
              <Button
                variant="primary"
                onClick={() => setIsModalOpen(true)}
                data-testid="btn-open-modal"
              >
                Open VIP Consultation Modal
              </Button>

              <Button
                variant="secondary"
                onClick={() => setIsDrawerOpen(true)}
                data-testid="btn-open-drawer"
              >
                Open Shopping Bag Drawer
              </Button>
            </div>
          </section>

          {/* SECTION 7: TOAST NOTIFICATIONS */}
          <section className="mb-14 scroll-mt-20" id="toasts">
            <div className="mb-4">
              <h2 className="text-xl font-serif font-bold text-[#0f172a]">
                7. Accessible Toast Notifications
              </h2>
              <p className="text-xs text-neutral-500 mt-1">
                Polite (`role="status"`) and assertive (`role="alert"`) live announcements with manual dismiss capability.
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs flex flex-wrap gap-3 items-center">
              <Button
                variant="outline"
                onClick={() => addToast("Added to Saved Wishlist", "success", "Item saved for your next showroom visit.")}
                data-testid="btn-toast-success"
              >
                Trigger Success Toast
              </Button>

              <Button
                variant="outline"
                onClick={() => addToast("Appointment Unavailable", "error", "Selected slot is fully booked. Please choose another time.")}
                data-testid="btn-toast-error"
              >
                Trigger Error Toast
              </Button>

              <Button
                variant="outline"
                onClick={() => addToast("Gold Rate Refreshed", "warning", "Daily bullion rate adjusted to ₹7,500/g for 18KT.")}
                data-testid="btn-toast-warning"
              >
                Trigger Warning Toast
              </Button>

              <Button
                variant="outline"
                onClick={() => addToast("Showroom Open Today", "info", "Mumbai flagship open until 8:30 PM.")}
                data-testid="btn-toast-info"
              >
                Trigger Info Toast
              </Button>
            </div>
          </section>

          {/* SECTION 8: LAYOUT FOUNDATIONS */}
          <section className="mb-14 scroll-mt-20" id="layout">
            <div className="mb-4">
              <h2 className="text-xl font-serif font-bold text-[#0f172a]">
                8. Responsive Section & Container Foundations
              </h2>
              <p className="text-xs text-neutral-500 mt-1">
                Demonstrating background variants (`default`, `white`, `champagne`, `dark`) with modular container widths.
              </p>
            </div>

            <div className="space-y-4">
              <Section background="champagne" padding="sm" className="rounded-xl border border-amber-200">
                <Container size="md">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#92400e]">
                    Champagne Highlight Section
                  </p>
                  <p className="text-sm font-serif font-bold text-[#0f172a] mt-1">
                    "Every diamond in our Noor collection is individually selected for exceptional brilliance."
                  </p>
                </Container>
              </Section>

              <Section background="dark" padding="sm" className="rounded-xl">
                <Container size="md">
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                    Dark Slate Luxury Section
                  </p>
                  <p className="text-sm font-serif font-bold text-white mt-1">
                    Jawed Jewellers Flagship Showroom &bull; Bandra West, Mumbai
                  </p>
                </Container>
              </Section>
            </div>
          </section>
        </Container>
      </main>

      {/* Modal Demonstration */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Book VIP Showroom Consultation"
        description="Select your preferred date and time to view the Noor Diamond Band with a private consultant."
        maxWidth="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setIsModalOpen(false);
                addToast("Consultation Requested", "success", `Appointment request logged for ${modalCustomerName || "Guest"}.`);
              }}
              data-testid="btn-modal-submit"
            >
              Confirm Appointment Request
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Your Full Name"
            placeholder="e.g. Priya Sharma"
            value={modalCustomerName}
            onChange={(e) => setModalCustomerName(e.target.value)}
            required
            data-testid="input-modal-name"
          />
          <Input
            label="Contact Mobile"
            placeholder="e.g. 9876543210"
            required
            helperText="We will send a confirmation SMS and calendar invite."
          />
          <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
            <strong>Demonstration Boundary:</strong> No live SMS or calendar invitations will be dispatched. This simulates the appointment booking customer journey.
          </div>
        </div>
      </Modal>

      {/* Drawer Demonstration */}
      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title="Your Shopping Bag (1 Item)"
        description="Review selected jewellery items before proceeding to appointment booking or simulated checkout."
        footer={
          <div className="w-full flex flex-col gap-2">
            <div className="flex justify-between text-sm font-bold text-[#0f172a]">
              <span>Estimated Total:</span>
              <span className="font-mono text-[#064e3b]">₹73,619</span>
            </div>
            <Button
              variant="primary"
              className="w-full"
              onClick={() => {
                setIsDrawerOpen(false);
                addToast("Order Simulated", "success", "Demo order logged in Business Hub.");
              }}
              data-testid="btn-drawer-checkout"
            >
              Proceed to Simulated Checkout
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-3 rounded-xl border border-neutral-200 bg-neutral-50/60">
            <img
              src="/jawedjeweller/assets/products/prod-r01.webp"
              alt="Noor Diamond Band"
              className="w-14 h-14 rounded-lg object-cover border border-amber-200 shrink-0"
            />
            <div className="flex-1 text-xs">
              <h4 className="font-serif font-bold text-sm text-[#0f172a]">Noor Diamond Band</h4>
              <p className="text-neutral-500 font-mono">18KT Yellow Gold &bull; 4.25g</p>
              <p className="mt-1 font-mono font-bold text-[#064e3b]">₹73,619</p>
            </div>
          </div>
          <p className="text-xs text-neutral-500 leading-relaxed">
            All demonstration orders simulate stock reservation and update Business Hub pipeline metrics.
          </p>
        </div>
      </Drawer>

      {/* Toast Viewport Container */}
      <ToastViewport toasts={toasts} onDismiss={removeToast} />

      {/* Footer Foundation */}
      <FooterFoundation />
    </div>
  );
}
