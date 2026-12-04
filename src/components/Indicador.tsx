"use client";

import { useEffect, useState } from "react";

// Pontinhos do celular: mostram em qual tela do carrossel você está e levam a qualquer uma.
// No computador o carrossel não existe (a página rola para baixo) e o CSS esconde os pontinhos.
export function Indicador({ rotulos }: { rotulos: string[] }) {
  const [ativo, setAtivo] = useState(0);

  useEffect(() => {
    const deck = document.querySelector<HTMLElement>(".deck");
    if (!deck) return;
    const telas = [...deck.querySelectorAll<HTMLElement>(".slide")];
    const horizontal = () => deck.scrollWidth > deck.clientWidth + 1;

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) setAtivo(telas.indexOf(e.target as HTMLElement));
        }
      },
      { root: deck, threshold: 0.6 },
    );
    telas.forEach((t) => observador.observe(t));

    // No celular, o link da capa passa para a primeira cafeteria em vez de rolar para baixo.
    const descer = document.querySelector<HTMLAnchorElement>(".descer");
    const irParaLista = (ev: MouseEvent) => {
      if (!horizontal()) return;
      ev.preventDefault();
      telas[1]?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    };
    descer?.addEventListener("click", irParaLista);

    return () => {
      observador.disconnect();
      descer?.removeEventListener("click", irParaLista);
    };
  }, []);

  const ir = (i: number) => {
    const telas = document.querySelectorAll<HTMLElement>(".deck .slide");
    telas[i]?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  return (
    <nav className={`indicador${ativo === 0 ? " na-capa" : ""}`} aria-label="Telas do ranking">
      {rotulos.map((r, i) => (
        <button
          key={r}
          type="button"
          aria-label={r}
          aria-current={i === ativo ? "true" : undefined}
          onClick={() => ir(i)}
        />
      ))}
    </nav>
  );
}
