import { useParams, Navigate } from "react-router-dom";
import { articles } from "../data/articles";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { BaguioBlogPost } from "../components/BaguioBlogPost";

export function Post() {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Header />
      <main className="flex-1">
        <BaguioBlogPost article={article} />
      </main>
      <Footer />
    </div>
  );
}
