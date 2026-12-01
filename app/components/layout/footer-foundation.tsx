import * as React from "react";
import { Footer } from "./Footer";

/**
 * Shared storefront footer alias so catalogue, PDP, wishlist, bag, and design-system
 * pages all render the unified responsive Footer with newsletter signup, social links,
 * and copyright notice.
 */
export const FooterFoundation: React.FC = () => <Footer />;

export default FooterFoundation;
