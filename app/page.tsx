import Hero from "@/components/layout/hero";
import DoorTeaser from "@/components/layout/door-teaser";
import Product from "@/components/layout/product";

export default function Home() {
  return (
    <main className="divide-y divide-wirz-line">
      {/* <Hero /> */}
      <DoorTeaser />
      <Product />
    </main>
  );
}
