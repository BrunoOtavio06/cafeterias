import { Estrelas } from "@/components/Estrelas";
import { Icone, iconeDoItem } from "@/components/Icone";
import { Indicador } from "@/components/Indicador";
import {
  criterios,
  dataPorExtenso,
  formatarVisitas,
  itens,
  montarRanking,
  nota,
  type Posicionada,
} from "@/lib/ranking";

const BASE = "/cafeterias";

function Quadro({ c, primeira }: { c: Posicionada; primeira: boolean }) {
  if (c.foto) {
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${BASE}/fotos/${c.foto}`}
          alt={c.nome}
          loading={primeira ? "eager" : "lazy"}
          fetchPriority={primeira ? "high" : "auto"}
          decoding="async"
        />
        <span className="credito">Foto: Google Maps</span>
      </>
    );
  }
  const chaves = c.provados.map(iconeDoItem).slice(0, 4);
  return (
    <div className={`mosaico n${chaves.length}`}>
      {chaves.map((k, i) => (
        <Icone key={i} nome={k} />
      ))}
    </div>
  );
}

function Cartao({ c, ordem }: { c: Posicionada; ordem: number }) {
  return (
    <li className="cafe slide" style={{ "--ordem": ordem } as React.CSSProperties}>
      <div className="quadro">
        <Quadro c={c} primeira={ordem < 2} />
        <span className="pos" aria-label={`Posição ${c.posicao}`}>
          {c.posicao}
        </span>
      </div>

      <div className="info">
        <div className="cabeca">
          <h2 className="nome">{c.nome}</h2>
          <div className="nota-final" role="img" aria-label={`${nota(c.total / 6)} de 5 estrelas`}>
            <Estrelas valor={c.total / 6} id={`estrelas-${ordem}`} />
            <p className="total">{nota(c.total / 6)}</p>
          </div>
        </div>

        <div className="notas">
          {criterios.map(({ chave, nome }) => (
            <div className="nota" key={chave}>
              <div className="nota-topo">
                <span className="rotulo">{nome}</span>
                <span className="valor">{nota(c.medias[chave])}</span>
              </div>
              <div className="barra">
                <i style={{ "--v": c.medias[chave] / 10 } as React.CSSProperties} />
              </div>
            </div>
          ))}
        </div>

        <ul className="fichas">
          {c.provados.map((item) => (
            <li key={item.item}>
              <Icone nome={iconeDoItem(item)} />
              <span>{item.item}</span>
            </li>
          ))}
        </ul>

        <div className="fim">
        <details className="detalhe">
          <summary className="ver">
            <span className="abrir">Ver notas dos itens</span>
            <span className="fechar">Fechar notas</span>
          </summary>
          <table className="itens">
            <thead>
              <tr>
                <th>Item</th>
                {criterios.map(({ nome }) => (
                  <th className="num" key={nome}>{nome}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.provados.map((item) => (
                <tr key={item.item}>
                  <td>
                    <span className="item-nome">
                      <Icone nome={iconeDoItem(item)} />
                      {item.item}
                    </span>
                  </td>
                  {criterios.map(({ chave }) => (
                    <td className="num" key={chave}>{nota(item[chave])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </details>

        <div className="acoes">
          <a className="mapa" href={c.mapa} target="_blank" rel="noopener">
            Google Maps
          </a>
          <span className="visita">Visitei em {formatarVisitas(c.visitas)}</span>
        </div>
        </div>
      </div>
    </li>
  );
}

export default function Pagina() {
  const ranking = montarRanking();
  const tipos = [...new Set(itens.map(iconeDoItem))];
  const ultima = itens.map((i) => i.data).sort().at(-1);

  return (
    <div className="deck">
      <header className="topo slide">
        <div className="miolo topo-dentro">
          <h1>Cafeterias</h1>
          <div className="topo-base">
            <p>
              Meu ranking pessoal em São Paulo. Cada item provado leva nota de 0 a 10 em sabor, valor e
              aparência, e a nota final vai de 1 a 5 estrelas.
            </p>
            <div className="vitrine">
              {tipos.map((k) => (
                <Icone key={k} nome={k} />
              ))}
            </div>
          </div>
        </div>
        <a className="descer" href="#ranking">
          <span className="so-pc">Role para ver o ranking</span>
          <span className="so-celular">Deslize para ver o ranking</span>
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </a>
      </header>

      <main className="miolo lista" id="ranking">
        <ol className="ranking" role="list">
          {ranking.map((c, i) => (
            <Cartao key={c.nome} c={c} ordem={i} />
          ))}
        </ol>
      </main>

      {ultima && (
        <footer className="miolo rodape">
          {ranking.length} cafeterias e {itens.length} itens. Última visita em {dataPorExtenso(ultima)}.
        </footer>
      )}

      <Indicador rotulos={["Capa", ...ranking.map((c) => `${c.posicao}º ${c.nome}`)]} />
    </div>
  );
}
