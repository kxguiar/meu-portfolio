import { Hero } from "./components/Hero";
import { perfil } from "./data/perfil";

export default function App() {
  return (
    <main className="pagina">
      <Hero perfil={perfil} />
    </main>
  );
}