# Ciclo CIX — O que o povo descobre

**v0.9.0 experimental, não homologada.** [Laboratório](../exemplos/laboratorio-narrativo-cix.html) · [Motor](../src/carcaca-narrative-diary.mjs) · [Testes](../tests/carcaca-narrative-diary.test.mjs) · [Manifesto](../data/propostas/o-que-o-povo-descobre-ciclo109.json).

## Uso

Monte roteiros CVIII. No CIX, escolha título e natureza (mesa declarada ou exercício) e crie diário. A receita CVI/CVII/CVIII é congelada e validada por reconstrução; mudanças na base em edição não alteram o diário. Selecione roteiro e registre tentativas, achados, avaliações de hipóteses, contradições, novas questões ou encerramento. Ordem dos registros, não cronologia ficcional. Até oito roteiros e 256 eventos; arquivo até dois milhões de caracteres.

## Regras

- Tentativa exige abordagem planejada, fonte/alvo, ação, situação e limites. Achado exige tentativa anterior consultada ou parcial do mesmo roteiro; sem acesso, recusa, suspensão e ausência de achado não produzem achados por si. Fonte, conteúdo e limites obrigatórios. Classes: observação, testemunho, documento, vestígio e rumor. Sem verificação automática.
- Fortalecer ou enfraquecer hipótese exige achado citado e justificativa. Indeterminada pode não citar achado. Contradições e questões são textos explícitos, sem inferência automática; referências opcionais.
- Encerramento exige critério empregado e justificativa. Resposta sustentada ou parcial exige achados citados; parcial, inconclusiva e suspensa exigem lacunas. Referências a achados anteriores do mesmo roteiro não certificam suficiência. Encerramento definitivo por roteiro neste arquivo; outros continuam disponíveis.
- Arquivo integral JSON permite importação e salvamento local manual. Inclui todo o CVI congelado, mesmo registros não selecionados; uso interno. Relatório JSON/Markdown é recorte de roteiros e eventos, não restaurável. Revise texto livre antes de compartilhar. Sem autosave, sincronização, edição retroativa, autenticação de fonte, aplicação ao ledger ou promoção à crônica CVI. Nenhum evento ficcional criado automaticamente.

## Validação

75 verificações aprovadas em V8: 32 contextos, abordagens, estados de tentativa, classes de achado, avaliações, encerramentos, referências, limites, replay, imutabilidade, exportação, sintaxe, IDs estáticos, presença de campo dinâmico e paridade. Node.js, navegador real e playtest não executados nesta sessão. Execute:

```sh
node --test tests/carcaca-narrative*.test.mjs
```

## Próximo recorte proposto

Ciclo CX — O que o povo transmite: revisão explícita de achados do diário para preparar contribuições historiográficas candidatas, preservando proveniência, natureza, incertezas e lacunas; nenhuma publicação automática no CVI ou no cânone.
