import { brands } from "@/data/mockData";

const brandColors = [
  "#10b981", // emerald
  "#3b82f6", // blue
  "#f59e0b", // amber
  "#ef4444", // red
  "#8b5cf6", // violet
  "#ec4899", // pink
  "#14b8a6", // teal
  "#f97316", // orange
];

export function Brands() {
  return (
    <section className="py-16 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Bold heading */}
        <h4 className="text-xl md:text-2xl font-bold text-gray-900 tracking-wider mb-12">
          {"brands we work".replace(/(^\w)/, c => c.toUpperCase())}
        </h4>

        {/* Brand logos with different colors */}
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
          {brands.map((brand, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-3 group cursor-default transition-all duration-300 hover:scale-105"
            >
              {/* Colored icon background */}
              <div
                className="w-16 h-16 md:w-20 md:h-20 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all"
                style={{
                  backgroundColor: brandColors[i % brandColors.length],
                }}
              >
                <span className="text-2xl md:text-3xl font-bold text-white">
                  {brand.logo || brand.name.charAt(0).toUpperCase()}
                </span>
              </div>

              {/* Brand name */}
              <span className="text-base md:text-lg font-semibold text-gray-800 group-hover:text-gray-900 transition-colors">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}