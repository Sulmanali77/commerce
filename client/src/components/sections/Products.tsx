import { useState } from "react";
import { products } from "@/data/mockData";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/button";

export function Products() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Health", "Electronics", "Pet Supplies"];

  const filteredProducts = activeFilter === "All"
    ? products
    : products.filter(p => p.category === activeFilter);

  return (
    <section className="pt-24 bg-white relative">
      <div className="absolute left-0 right-0 bottom-0 top-[60%] sm:top-[65%] lg:top-[70%] bg-primary rounded-t-[3rem] z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-12">
        <SectionTitle
          title="Explore Our Products"
          subtitle="Featured Catalog"
        />

        {/* Added lorem text below heading */}
        <p className="text-center text-gray-500 text-base md:text-lg leading-relaxed max-w-3xl mx-auto mb-12">
          Discover our premium selection of products across multiple categories, carefully curated to meet the highest standards of quality and performance.
        </p>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-200 ${activeFilter === filter
                ? "bg-dark-slate text-white shadow-md"
                : "bg-white text-muted-foreground border border-gray-200 hover:border-dark-slate hover:text-dark-slate"
                }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover-elevate shadow-sm h-full flex flex-col"
            >
              <div className="h-64 overflow-hidden relative group shrink-0">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-md text-xs font-bold text-dark-slate">
                  {product.category}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-dark-slate mb-2 line-clamp-1">{product.title}</h3>
                <p className="text-muted-foreground text-sm mb-6 line-clamp-2">{product.description}</p>

                <div className="flex items-center justify-between mt-auto">
                  <span className="text-2xl font-display font-extrabold text-dark-slate">{product.price}</span>
                  <Button className="bg-dark-slate text-white hover:bg-[#BDE369] hover:text-dark-slate transition-colors font-bold rounded-xl px-6">
                    View
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}