import { cafeterias, itens, type Cafeteria, type Item } from "@/data/cafeterias";

export const criterios = [
  { chave: "sabor", nome: "Sabor" },
  { chave: "valor", nome: "Valor" },
  { chave: "aparencia", nome: "Aparência" },
] as const;

type Criterio = (typeof criterios)[number]["chave"];

export type Posicionada = Cafeteria & {
  provados: Item[];
  medias: Record<Criterio, number>;
  total: number;
  visitas: string[];
  posicao: number;
};

const meses = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho",
  "agosto", "setembro", "outubro", "novembro", "dezembro"];

export const nota = (n: number) =>
  n.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

const media = (lista: number[]) => lista.reduce((a, b) => a + b, 0) / lista.length;

function lerData(iso: string) {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return { ano, mes: mes - 1, dia };
}

const juntar = (partes: (string | number)[]) =>
  partes.length > 1 ? partes.slice(0, -1).join(", ") + " e " + partes[partes.length - 1] : String(partes[0]);

// "4 de setembro" ou "14 e 18 de setembro"
export function formatarVisitas(datas: string[]) {
  const porMes: { mes: number; ano: number; dias: number[] }[] = [];
  for (const d of [...new Set(datas)].sort().map(lerData)) {
    const ultimo = porMes[porMes.length - 1];
    if (ultimo && ultimo.mes === d.mes && ultimo.ano === d.ano) ultimo.dias.push(d.dia);
    else porMes.push({ mes: d.mes, ano: d.ano, dias: [d.dia] });
  }
  return juntar(porMes.map((g) => `${juntar(g.dias)} de ${meses[g.mes]}`));
}

export function dataPorExtenso(iso: string) {
  const d = lerData(iso);
  return `${d.dia} de ${meses[d.mes]} de ${d.ano}`;
}

export function montarRanking(): Posicionada[] {
  const lista = cafeterias
    .map((c) => {
      const provados = itens.filter((i) => i.cafeteria === c.nome);
      const medias = Object.fromEntries(
        criterios.map(({ chave }) => [chave, media(provados.map((i) => i[chave]))]),
      ) as Record<Criterio, number>;
      const total = criterios.reduce((soma, { chave }) => soma + medias[chave], 0);
      return { ...c, provados, medias, total, visitas: provados.map((i) => i.data), posicao: 0 };
    })
    .filter((c) => c.provados.length > 0);

  // Empate no total: quem foi visitada primeiro aparece antes.
  const primeiraVisita = (c: Posicionada) => [...c.visitas].sort()[0];
  lista.sort((a, b) => b.total - a.total || primeiraVisita(a).localeCompare(primeiraVisita(b)));

  // Empates dividem a posição: 1, 2, 3, 4, 5, 5, 7...
  const chave = (c: Posicionada) => Math.round(c.total * 1000);
  lista.forEach((c, i) => {
    c.posicao = i > 0 && chave(c) === chave(lista[i - 1]) ? lista[i - 1].posicao : i + 1;
  });
  return lista;
}

export { itens };
