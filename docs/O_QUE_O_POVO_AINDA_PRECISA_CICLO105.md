# Ciclo CV — O que o povo ainda precisa

**v0.5.0 experimental, não homologada.** [Laboratório](../exemplos/laboratorio-narrativo-cv.html) · [Motor](../src/carcaca-narrative-preparation.mjs) · [Testes](../tests/carcaca-narrative-preparation.test.mjs) · [Manifesto](../data/propostas/o-que-o-povo-ainda-precisa-ciclo105.json).

## Uso

Abra o HTML local. Importe ou registre quadros CIII se desejar trabalhar com snapshots. No painel CV, filtre comunidades e estados CIV, selecione uma trilha e escolha explicitamente uma sessão registrada ou hipótese independente. Adicione até oito trilhas, em ordem livre, com título e nota. Gere dossiê e exporte JSON ou Markdown. O JSON é um relatório, não um arquivo de restauração. O quadro CIII e a memória CII continuam separados.

## Conteúdo e garantias

Cada dossiê conserva abertura, ambiente, obstáculo, critério, contenda, interesses, hipóteses concorrentes, pistas, desfechos candidatos, alternativas, cadeia de trabalho e logística do catálogo. Perguntas abertas são modelos editoriais adaptados à etapa ou ao resultado do snapshot selecionado; não constituem eventos nem fatos. A escolha pode ser uma sessão antiga, mesmo se houver snapshot mais recente, ou hipótese sem sessão. Vínculos candidatos são distinguidos de propostas registradas; apenas propostas aceitas de entrada são elegíveis para citação explícita em nova sessão. Não criam obrigação de retomar, executar ou confirmar contato.

A pauta não é priorização automática, não contém notas de urgência e não altera o quadro ou o cenário. Mudança do quadro limpa a pauta em memória (IDs de sessões podem coincidir entre quadros); título e nota permanecem. Exportar antes de alterar o quadro se desejar conservar a seleção. Sem salvamento automático da pauta, importação de dossiê ou sincronização. Nenhum NPC, evento, campanha real ou regra foi acrescentado.

## Validação

82 verificações aprovadas em V8, incluindo 32 dossiês, 24 vínculos, perguntas por desfecho, seleção explícita, isolamento, exportação e sintaxe da interface. Node.js, navegador real e playtest não executados nesta sessão. Para executar a suíte:

```sh
node --test tests/carcaca-narrative*.test.mjs
```

## Próximo recorte proposto

Ciclo CVI — O que o povo conta: registro pós-sessão separado do experimento, notas de testemunho, distinção entre observação, rumor e hipótese, revisão pelo mestre e exportação de crônica candidata; sem canonização ou aplicação ao ledger.
