import { items } from "./data";
import Hero from "./components/Hero";
import CardGrid from "./components/CardGrid";

export default function Home() {
  return (
    <main>
      <Hero
        title="Chic Happens"
        tagline="Everything Classy."
      />
      <CardGrid items={items} />
    </main>
  );
}