import { CheckCircle2 } from "lucide-react";

export function InfoBar() {
  const items = [
    "U.S. Registered Business",
    "MAP Compliant",
    "Authorized Marketplace Partner",
  ];

  return (
    <div className="bg-white border-b border-gray-200 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-wrap items-center justify-center gap-4 text-center">

          {items.map((item, index) => (
            <div key={index} className="flex items-center gap-3 text-dark-slate font-semibold text-base md:text-lg">

              {/* Icon */}
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <CheckCircle2 size={20} className="fill-primary text-white" />
              </div>

              {/* Text */}
              <span>{item}</span>

              {/* Separator */}
              {index !== items.length - 1 && (
                <span className="mx-2 text-gray-400 font-normal">|</span>
              )}
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}