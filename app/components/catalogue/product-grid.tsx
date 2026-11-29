import * as React from "react";
import type { CatalogueProduct } from "~/types/catalogue";
import { ProductCard } from "./product-card";

interface ProductGridProps {
  products: CatalogueProduct[];
  onWishlistClick?: (product: CatalogueProduct) => void;
  onQuickViewClick: (product: CatalogueProduct) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  onWishlistClick,
  onQuickViewClick,
}) => {
  return (
    <section aria-label="Product Catalogue Grid" data-testid="product-grid">
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onWishlistClick={onWishlistClick}
            onQuickViewClick={onQuickViewClick}
          />
        ))}
      </div>
    </section>
  );
};
