import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { ProductRow } from "@/components/site/ProductRow";
import { FeatureBanner } from "@/components/site/FeatureBanner";
import { Categories } from "@/components/site/Categories";
import { Sustainability } from "@/components/site/Sustainability";
import { Testimonials } from "@/components/site/Testimonials";
import { Newsletter } from "@/components/site/Newsletter";
import { Footer } from "@/components/site/Footer";
import { products } from "@/lib/products";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <main className="bg-bone text-foreground">
      <Navbar />
      <Hero />
      <ProductRow
        id="unicas"
        eyebrow="Drop atual"
        title="Peças"
        italic="únicas."
        description="Uma de cada. Garimpadas, restauradas e fotografadas com cuidado editorial. Quando sai, não volta."
        products={products.slice(0, 4)}
      />
      <FeatureBanner />
      <ProductRow
        id="garimpos"
        eyebrow="Toda quinta"
        title="Garimpos"
        italic="da semana."
        description="Novidades frescas do baú. Vintage premium e streetwear que ainda não chegou ao feed."
        products={[...products.slice(2), ...products.slice(0, 2)].slice(0, 4)}
        cta="Ver drop completo"
      />
      <Categories />
      <ProductRow
        eyebrow="Bestsellers"
        title="Mais"
        italic="vendidos."
        description="Os garimpos que viram febre. Esgotam rápido — favorite antes que voem."
        products={[products[2], products[0], products[5], products[3]]}
      />
      <Sustainability />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  );
}
