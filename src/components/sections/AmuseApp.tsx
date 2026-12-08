import { content } from "@/resources/content";
import { dictionary } from "@/i18n";
import { SectionHeading } from "@/components/layout/SectionHeading";

export function AmuseApp() {
  const products = content.amuseApp.products;

  return (
    <section id="amuse-app" className="h-sec h-ink">
      <div className="h-wrap">
        <SectionHeading text={dictionary.amuseApp.heading} />
        <p className="h-intro">{content.amuseApp.intro}</p>

        <ol className="rows">
          {products.map((product, i) => (
            <li key={product.name} className="row">
              <span className="row-idx">
                {String(i + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}
              </span>
              <div className="row-head">
                <h3>{product.name}</h3>
                <p className="row-tag">{product.tagline}</p>
              </div>
              <p className="row-desc">{product.description}</p>
              <p className="row-stack">{product.stack.join(" · ")}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
