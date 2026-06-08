import React, { useEffect, useState } from "react";
import { getProducts } from "../api";
import ProductCard from "../components/ProductCard";
import { Loader2, AlertCircle } from "lucide-react";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        setLoading(true);
        const data = await getProducts();
        if (data.success) {
          setProducts(data.products || []);
        } else {
          setError("Failed to load products.");
        }
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Unable to connect to the server. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchAllProducts();
  }, []);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-10 min-h-[60vh]">
      {/* Decorative Title */}
      <div className="mb-12 flex justify-center">
        <div className="relative">
          <div
            className="h-[60px] w-[min(90vw,320px)] rounded-full bg-[#433865] sm:h-[75px] sm:w-[500px] lg:h-[85px] lg:w-[700px]"
            style={{
              clipPath:
                "polygon(2% 35%, 6% 20%, 30% 18%, 65% 20%, 90% 18%, 98% 30%, 96% 42%, 100% 60%, 96% 82%, 8% 78%, 0% 60%, 4% 45%)",
            }}
          />
          <h2 className="absolute inset-0 flex items-center justify-center text-lg font-medium uppercase tracking-[0.08em] text-white sm:text-3xl lg:text-[40px]">
            OUR COLLECTION
          </h2>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="h-12 w-12 animate-spin text-green" />
          <p className="mt-4 text-sm text-[#6f6f7f]">Assembling gallery items...</p>
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div className="flex flex-col items-center justify-center py-12 bg-red-50/50 border border-red-100 rounded-2xl max-w-lg mx-auto p-6 text-center shadow-sm">
          <AlertCircle className="h-10 w-10 text-red-500" />
          <p className="mt-3 text-sm font-medium text-red-700">{error}</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && products.length === 0 && (
        <div className="text-center py-20 bg-white/30 backdrop-blur-sm border border-[#e2e2eb] rounded-2xl p-8 max-w-md mx-auto">
          <p className="text-[#6f6f7f] text-sm">No artworks are currently listed in our collection.</p>
          <p className="text-[#8c8c99] text-xs mt-1">Check back later or contact us directly!</p>
        </div>
      )}

      {/* Products Grid */}
      {!loading && !error && products.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-7">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
