import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { Concept } from "./Concept";
import { QuizCTA } from "./QuizCTA";
import { Footer } from "./Footer";

export function Landing() {
  return (
    <div>
      <Nav />
      <Hero variantKey="becoming" />
      <Concept />
      <QuizCTA />
      <Footer />
    </div>
  );
}
