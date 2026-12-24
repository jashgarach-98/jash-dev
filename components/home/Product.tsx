import { SectionHeading } from "@/components/ui/SectionHeading";
import { product } from "@/lib/site";

export function Product() {
  return (
    <section id="product" aria-labelledby="product-title" className="section">
      <div className="page">
        <SectionHeading id="product-title" index="02" label="Product management" title={product.title}>
          {product.lead}
        </SectionHeading>

        <div className="mt-12 grid gap-x-8 md:mt-16 md:grid-cols-12">
          <ol className="grid gap-x-8 sm:grid-cols-2 md:col-span-9 md:col-start-4 lg:grid-cols-3">
            {product.stages.map((stage, i) => (
              <li key={stage.title} className="reveal border-t border-border py-6">
                <p className="label" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-[1.375rem] leading-tight tracking-tight">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-muted">{stage.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
