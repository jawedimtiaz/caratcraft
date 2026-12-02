import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("poc/product", "routes/poc.product.tsx"),
  route("business-hub", "routes/business-hub.tsx"),
  route("health", "routes/health.ts"),
  route("design-system", "routes/design-system.tsx"),
  route("catalogue/:category?", "routes/catalogue.tsx"),
  route("product/:slug", "routes/product.tsx"),
  route("wishlist", "routes/wishlist.tsx"),
  route("bag", "routes/bag.tsx"),
  route("orders", "routes/orders.tsx"),
  route("loyalty", "routes/loyalty.tsx"),
  route("rewards-catalog", "routes/rewards-catalog.tsx"),
  route("track-order/:orderNumber?", "routes/track-order.tsx"),
  route("contact", "routes/contact.tsx"),
] satisfies RouteConfig;
