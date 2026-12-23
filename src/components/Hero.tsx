import type { Perfil } from "../data/perfil";

interface HeroProps {
  perfil: Perfil;
}

export function Hero({ perfil }: HeroProps) {
  return (
    <header className="hero">
      <div className="topo">
        <span>{perfil.cargo}</span>
        <span>Portfólio criativo</span>
      </div>

      <h1 className="titulo" aria-label="Portfolio">
        <svg viewBox="0 0 1000 340" aria-hidden="true">
          <text x="0" y="320" textLength="1000" lengthAdjust="spacingAndGlyphs">
            PORTFOLIO
          </text>
        </svg>
      </h1>

      <img className="foto" src={perfil.foto} alt={`Retrato de ${perfil.nome}`} />

      <div className="apresentacao">
        <p>{perfil.chamada}</p>
        <a className="botao" href="#contato">Disponível para projetos ✦</a>
        <span className="assinatura">{perfil.nome}</span>
      </div>
    </header>
  );
}