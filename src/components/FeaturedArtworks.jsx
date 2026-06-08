import React, { useEffect, useState } from "react";
import { getFeaturedProducts } from "../api";
import ProductCard from "./ProductCard";
import { Loader2, AlertCircle } from "lucide-react";

export default function FeaturedArtworks() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        setLoading(true);
        const data = await getFeaturedProducts();
        if (data.success) {
          setProducts(data.products || []);
        } else {
          setError("Failed to load featured products.");
        }
      } catch (err) {
        console.error("Error fetching featured products:", err);
        setError("Unable to connect to the server. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-10 lg:py-36">
      {/* Section Header */}
      <div className="mb-9 flex justify-center sm:mb-12 lg:mb-16">
        <div className="relative">
          <div
            className="h-[60px] w-[min(90vw,320px)] rounded-full bg-[#D7B6D5] sm:h-[75px] sm:w-[500px] lg:h-[85px] lg:w-[700px]"
            style={{
              clipPath:
                "polygon(2% 35%, 6% 20%, 30% 18%, 65% 20%, 90% 18%, 98% 30%, 96% 42%, 100% 60%, 96% 82%, 8% 78%, 0% 60%, 4% 45%)",
            }}
          />
          <h2 className="absolute inset-0 flex items-center justify-center px-4 text-center text-[clamp(1.25rem,4.5vw,2.5rem)] font-medium tracking-[-0.04em] text-white">
            Featured Artworks
          </h2>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-12">
          <Loader2 className="h-10 w-10 animate-spin text-green" />
          <p className="mt-4 text-sm text-[#6f6f7f]">Curating masterpieces...</p>
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div className="flex flex-col items-center justify-center py-10 bg-red-50/50 border border-red-100 rounded-2xl max-w-lg mx-auto p-6 text-center">
          <AlertCircle className="h-10 w-10 text-red-500" />
          <p className="mt-3 text-sm font-medium text-red-700">{error}</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && products.length === 0 && (
        <div className="text-center py-12">
          <p className="text-[#6f6f7f] text-sm">No featured artworks listed yet.</p>
        </div>
      )}

      {/* Products Grid */}
      {!loading && !error && products.length > 0 && (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-6">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
