# Ciclo CI — O que o povo decide

**Protótipo 0.1.0, não homologado.** [Laboratório HTML](../exemplos/laboratorio-narrativo-ci.html) · [Módulo](../src/carcaca-narrative.mjs) · [Testes](../tests/carcaca-narrative.test.mjs) · [Manifesto](../data/propostas/o-que-o-povo-decide-ciclo101.json).

## Usar localmente

Baixe o HTML e abra no navegador. É autônomo: os dados projetados e o motor estão embutidos. Escolha uma comunidade e uma trilha; o mestre confirma as condições, e o jogador propõe caminhos. O dossiê exibe abertura, objetivo, oferta, hipóteses, pistas, cadeia e logística. Desfaça escolhas ou reinicie. Exporte o JSON da simulação antes de trocar de trilha; não existe importação nem persistência automática nesta versão.

## Máquina de estados

Ativação → proteção/liberdade → autorização → escolha de caminho → evidência → viabilidade da oferta (só comercial) → solução avaliada → acordo → necessidade de transferência → execução → recebimento (se necessário) → critério original. Adiamento, recusa, impasse, pendência e proteção encerram a tentativa; desfazer permite explorar alternativas. Uma escolha comercial não implica transporte; uma alternativa local pode exigir transferência. A fase de evidência vem após a escolha para delimitar a evidência relevante. Nenhum botão confirma uma realidade externa.

## API

`buildCatalog(index, demandas, contendas, producao, logistica)` projeta as 32 trilhas a partir das fontes, conferindo as referências.
`startScenario(trail)`, `choices(state,trail)`, `applyChoice(state,trail,id)`, `replay(trail,actionIds)`, `undo(state,trail)`, `exportScenario(state,trail)` formam uma API pura; transições inválidas são recusadas. O estado é separado do ledger de campanha existente. `classifyFixture` e `fixtureActions` preservam os testes do ciclo C.

## Reprodução

```sh
node --test tests/carcaca-narrative.test.mjs
```

92 verificações passaram no ambiente JavaScript de autoria: 16 regressões C, dois caminhos completos por cada uma das 32 trilhas, cobertura, transições inválidas, imutabilidade, replay, exportação e paridade entre motor e HTML. A suíte Node reproduz os testes e lê os arquivos reais. Não foi executada em Node nem em navegador nesta sessão; não há playtest ou integração ao atlas/ledger. O HTML é um snapshot autônomo; quando os dados ou motor mudarem, atualizar sua projeção e código embutido e rodar o teste de paridade.

## Fontes e limites

- [data/propostas/a-carcaca-em-movimento-ciclo100.json](../data/propostas/a-carcaca-em-movimento-ciclo100.json)
- [data/propostas/o-que-o-povo-precisa-ciclo94.json](../data/propostas/o-que-o-povo-precisa-ciclo94.json)
- [data/propostas/o-que-o-povo-contesta-ciclo99.json](../data/propostas/o-que-o-povo-contesta-ciclo99.json)
- [data/propostas/o-que-o-povo-transforma-ciclo95.json](../data/propostas/o-que-o-povo-transforma-ciclo95.json)
- [data/propostas/o-que-o-povo-transporta-ciclo97.json](../data/propostas/o-que-o-povo-transporta-ciclo97.json)

- Testes JavaScript executados no ambiente de autoria, não em Node ou navegador; suíte Node publicada para reprodução.
- Sem playtest, sem motor de economia numérica, sem integração com ledger de campanha, sem lançamento em GitHub Pages.
- Escolhas são confirmações do mestre em simulação, não validações físicas ou fatos. O caminho local pode exigir transferência; decisão separada.
- Dossiês e índice são somente leitura; não altera fontes, DW/D&D ou cânone.

## Próximo ciclo

Ciclo CII — O que o povo lembra: importação validada e replay de históricos simulados, salvamento local opt-in, comparação de ramificações e registro de consequências narrativas sem integração automática ao ledger de campanha.
