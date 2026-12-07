# Ciclo CXI — A Carcaça em transformação

**v1.1.0 experimental, não homologada.** [Laboratório](../exemplos/laboratorio-narrativo-cxi.html) · [Exemplo reproduzível](../exemplos/cxi-ficha-das-aparas.md) · [Testes](../tests/carcaca-narrative-consolidation.test.mjs).

## Navegação

CI–CX agora aparecem na ordem de trabalho, com índice de âncoras e retorno às etapas. O guia separa o caminho de preparação de aventuras (CI–CV) do percurso historiográfico (CVI–CX). O exemplo tem exportação individual de arquivos sem substituir dados ativos. O catálogo de 16 comunidades, 32 trilhas e 24 vínculos e os dez motores anteriores foram preservados.

## Caso demonstrativo

A ficha das aparas, na Aldeia das Corujas de Bronze. Exercício escrito, não playtest. CI: bancada parcial. CII: ramo contrafactual atendido. CIII: continuidade aceita e citada para gaveteiro; divergência pendente. CIV: consulta de status. CV: pauta com dois snapshots explícitos. CVI: dois testemunhos fictícios, registrados manualmente (não derivados automaticamente do quadro). CVII: crítica e lacuna. CVIII: investigação documental e testemunhal. CIX: consulta parcial, recusa, achado atribuído, hipótese e conclusão parcial. CX: achado, contradição e questão encaminhados; hipótese reservada. Nenhum efeito canônico.

## Compatibilidade

| Arquivo | Restauração |
|---|---|
| CI | CII importa simulação legada |
| CII | CII importa memória |
| CIII | CIII importa quadro |
| CIV e CV | Somente relatórios |
| CVI | CVI importa integral; crônica candidata é relatório |
| CVII e CVIII | Somente relatórios; questões/roteiros em memória |
| CIX | Importa diário integral, com receita congelada |
| CX | Importa revisão integral, com diário congelado |

Os arquivos do exemplo podem ser exportados no painel CXI, sem alterar dados ativos, e importados individualmente onde houver suporte. Não existe carregamento integrado de projeto. A passagem CIII → CVI exige escrita manual; CX não publica automaticamente no CVI. Salvar manualmente. Arquivos integrais contêm dados internos. A consolidação não modifica formatos anteriores.

## Validação e pendências

96 verificações aprovadas em V8: 38 casos de integração executados duas vezes (motores embutidos e fontes ESM concatenadas sem imports/exports), mais sintaxe dos scripts, navegação, IDs, paridade e preservação. Inclui os 24 vínculos, round-trip dos cinco formatos integrais e importação CI em CII. Isso não equivale à execução real do Node.js, DOM de navegador ou playtest. A suíte Node foi preparada, não executada nesta sessão. Para execução local: `node --test tests/carcaca-narrative*.test.mjs`. Verificar manualmente navegação móvel, importações por seletor de arquivos, armazenamento local, fluxo completo de cliques e duração de preparação em mesa. Redundância identificada: snapshots independentes duplicam parte da base; é deliberado para preservar proveniência. Caderno e roteiros ainda não restauráveis isoladamente. Não homologado.

## Próximo recorte proposto

CXII — A Carcaça à mesa: teste de uso com uma sessão demonstrativa guiada, roteiro de playtest, critérios de aceitação, registro de defeitos e priorização de correções. Não ampliar motores antes de validar a experiência real.
