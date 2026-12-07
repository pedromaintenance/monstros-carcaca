# Ciclo CVII — O que o povo disputa

**v0.7.0 experimental, não homologada.** [Laboratório](../exemplos/laboratorio-narrativo-cvii.html) · [Motor](../src/carcaca-narrative-critical.mjs) · [Testes](../tests/carcaca-narrative-critical.test.mjs) · [Manifesto](../data/propostas/o-que-o-povo-disputa-ciclo107.json).

## Uso

Abra o HTML local, restaure/importe o arquivo CVI ou registre relatos. No painel CVII, escreva uma questão, selecione de 1 a 12 registros, anote posição social, interesses, dependência de fontes e limites como hipóteses do mestre. Indique lacunas, adicione a questão e repita até 16 questões. Pode editar ou remover questões. Gere caderno e exporte JSON/Markdown. Seleção é explícita, inclusive de registros pendentes, reservados ou rejeitados: caderno é interno e não substitui crônica candidata. Revise notas antes de compartilhar.

## Semântica

O motor valida o arquivo CVI por replay e preserva classe, fonte, estado editorial, natureza e sessão de cada registro. Relações de apoio, contradição e contextualização são recuperadas, nunca inferidas do texto. Compara todos os pares selecionados (até 66 por questão), distingue falta de relação registrada de acordo, e identifica igualdade textual de atribuição sem concluir identidade ou independência. Relações externas são contadas, não reproduzidas. Perguntas de investigação são regras editoriais condicionais, não descobertas; lacunas e posições sociais são anotações explícitas. Nenhuma nota de credibilidade, verdade, prioridade ou veredito automático. Exercícios e mesa declarada permanecem distintos. Questões podem compartilhar registros.

## Limites

Questões são mantidas em memória da página, com exportação de relatório, sem importação ou autosave. Atualizações CVI invalidam a prévia para refletir revisões; substituição integral limpa as questões e rascunho, pois IDs são locais ao arquivo. Exporte antes de substituir ou fechar. Nenhum evento CVI ou CIII é modificado, nenhum NPC, cânone, ledger, mapa, economia ou campanha é alterado. Sem análise semântica automática ou autenticação de fontes.

## Validação

62 verificações aprovadas em V8: cobertura das 32 trilhas, classes e estados, pares, recortes, limites, imutabilidade, exportação, sintaxe e IDs estáticos. Node.js, navegador real e playtest não executados nesta sessão. Execute:

```sh
node --test tests/carcaca-narrative*.test.mjs
```

## Próximo recorte proposto

Ciclo CVIII — O que o povo investiga: converter lacunas selecionadas em roteiros de investigação jogáveis, com perguntas, fontes possíveis, riscos, alternativas e critérios de encerramento; sem inventar evidências ou resultados.
