# Cafeterias

Meu ranking pessoal de cafeterias em São Paulo: https://brunootavio06.github.io/cafeterias/

Cada item provado leva nota de 0 a 10 em sabor, valor e aparência. A nota da cafeteria é a média dos itens em cada critério, e o total soma os três, até 30.

## Atualizar

As notas ficam em `src/data/cafeterias.ts`. Para adicionar uma cafeteria, inclua ela em `cafeterias` e os itens em `itens`. O site calcula as médias e a posição sozinho, e o ícone de cada item sai do nome (café, croissant, coxinha...). Para usar outro ícone, preencha o campo `icone`.

Para mostrar a foto de uma cafeteria, salve a imagem em `public/fotos/` e preencha `foto` com o nome do arquivo. Sem foto, o quadro mostra os ícones do que foi provado.

Cada push na `main` publica o site pelo GitHub Actions.

## Rodar no computador

```bash
npm install
npm run dev
```

O site abre em http://localhost:3000/cafeterias.

Para comparar cores, use `?tema=pistache`, `?tema=rosa`, `?tema=amarelo` ou `?tema=cobalto` no fim do endereço.
