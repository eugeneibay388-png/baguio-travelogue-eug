import { articles } from "../data/articles";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { BaguioBlogPost } from "../components/BaguioBlogPost";

export function Home() {
  const mainArticle = articles[0];

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Header />
      <main className="flex-1">
        <BaguioBlogPost article={mainArticle} />
      </main>
      <Footer />
    </div>
  );
}
