import { faqs } from "@/data/mockData";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export function FAQ() {
  return (
    <section className="pt-12 pb-24 bg-primary rounded-b-[40px] mb-12" id="faq">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

          {/* Left: Accordion */}
          <div className="lg:col-span-7">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="bg-white border border-gray-100 rounded-xl px-6 data-[state=open]:bg-white data-[state=open]:border-primary/30 data-[state=open]:shadow-md transition-all"
                >
                  <AccordionTrigger className="text-left font-bold text-dark-slate hover:text-black hover:no-underline py-5 text-lg">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-base pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Right: Info */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 text-dark-slate">
            <div className="bg-transparent p-0 lg:p-6 lg:pl-10">
              <h2 className="text-4xl font-display font-extrabold mb-6 leading-tight">Brand<br />Partnership<br />FAQs</h2>
              <p className="text-dark-slate/80 text-lg leading-relaxed mb-8 font-medium">
                We believe in complete transparency. Review our most common inquiries to understand how we operate and protect your brand on the marketplace.
              </p>

              <Button size="lg" className="bg-white hover:bg-gray-100 text-dark-slate font-bold shadow-sm h-14 rounded-xl px-8 text-lg transition-all">
                Got questions?
              </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
