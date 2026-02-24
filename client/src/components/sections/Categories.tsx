import { categories } from "@/data/mockData";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ArrowUpRight } from "lucide-react";

export function Categories() {
  return (
    <section className="py-24 bg-white" id="categories">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionTitle 
          title="Distribution Categories We Operate In" 
          subtitle="Our Expertise"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, i) => (
            <div 
              key={i} 
              className="group relative bg-dark-slate rounded-2xl p-8 overflow-hidden hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-primary/20 cursor-pointer"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-500 ease-out"></div>
              
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-bold text-white max-w-[80%] leading-tight">
                  {category}
                </h3>
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-dark-slate transition-colors">
                  <ArrowUpRight size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
