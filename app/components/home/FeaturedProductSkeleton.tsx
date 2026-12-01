import * as React from "react";

export interface FeaturedProductsSkeletonGridProps {
  count?: number;
  activeTabButtonId?: string;
}

export const FeaturedProductCardSkeleton: React.FC<{ index: number }> = ({
  index,
}) => {
  return (
    <article
      aria-hidden="true"
      data-testid={`featured-product-skeleton-card-${index}`}
      className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 shadow-xs"
    >
      <div>
        {/* 1:1 Studio Product Media Skeleton */}
        <div className="relative w-full aspect-square rounded-lg bg-gradient-to-br from-[#FAF8F5] via-neutral-200/70 to-[#F1ECE2] animate-pulse border border-neutral-100 mb-4 overflow-hidden">
          {/* Top-left badge placeholder */}
          <div className="absolute top-2.5 left-2.5 h-4 w-20 rounded-sm bg-neutral-300/70" />
          {/* Top-right wishlist circle placeholder */}
          <div className="absolute top-2 right-2 h-11 w-11 rounded-full bg-white/80 border border-neutral-200/60" />
        </div>

        {/* Category & Rating Metadata Skeleton */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="h-3 w-20 rounded bg-neutral-200 animate-pulse" />
          <div className="h-3 w-14 rounded bg-neutral-200 animate-pulse" />
        </div>

        {/* Product Title Skeleton */}
        <div className="h-5 w-4/5 rounded bg-neutral-200 animate-pulse mt-1" />

        {/* Subtitle Skeleton */}
        <div className="h-3.5 w-3/5 rounded bg-neutral-200/80 animate-pulse mt-2" />

        {/* Unboxed Spec Line Skeleton */}
        <div className="h-3 w-2/3 rounded bg-neutral-200/75 animate-pulse mt-3" />
      </div>

      {/* Price & Action Buttons Skeleton */}
      <div className="mt-4 pt-3 border-t border-neutral-100">
        {/* Price & MRP Skeleton */}
        <div className="flex items-baseline gap-2">
          <div className="h-6 w-28 rounded bg-neutral-200 animate-pulse" />
          <div className="h-3.5 w-16 rounded bg-neutral-200/80 animate-pulse" />
        </div>

        {/* Primary & Secondary Action Rows Skeleton */}
        <div className="mt-3 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="flex-1 min-h-[44px] rounded-sm bg-neutral-200 animate-pulse" />
            <div className="w-20 min-h-[44px] rounded-sm bg-neutral-200/80 animate-pulse" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="min-h-[44px] rounded-sm bg-neutral-200/70 animate-pulse" />
            <div className="min-h-[44px] rounded-sm bg-neutral-200/70 animate-pulse" />
          </div>
        </div>
      </div>
    </article>
  );
};

export const FeaturedProductsSkeletonGrid: React.FC<
  FeaturedProductsSkeletonGridProps
> = ({ count = 4, activeTabButtonId }) => {
  return (
    <div
      role="tabpanel"
      id="tabpanel-products"
      aria-labelledby={activeTabButtonId}
      aria-busy="true"
      aria-live="polite"
      aria-label="Loading featured jewellery products"
      data-testid="featured-products-skeleton-grid"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
    >
      <span className="sr-only">
        Loading featured jewellery creations, please wait...
      </span>
      {Array.from({ length: count }).map((_, index) => (
        <FeaturedProductCardSkeleton key={index} index={index} />
      ))}
    </div>
  );
};

export default FeaturedProductsSkeletonGrid;
