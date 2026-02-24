export function InfoBar() {
  const items = [
    "U.S. Registered Business",
    "MAP Compliant",
    "Amazon Marketplace Specialists",
  ];

  return (
    <div className="bg-white py-6 md:py-8 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-center">
          {items.map((item, index) => (
            <div key={index} className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-dark-slate font-bold text-base md:text-[17px] tracking-tight">
              {/* Text */}
              <span>{item}</span>

              {/* Separator */}
              {index !== items.length - 1 && (
                <div className="hidden md:block w-px h-6 bg-gray-300"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}