# Ciclo CVIII — O que o povo investiga

**v0.8.0 experimental, não homologada.** [Laboratório](../exemplos/laboratorio-narrativo-cviii.html) · [Motor](../src/carcaca-narrative-investigation.mjs) · [Testes](../tests/carcaca-narrative-investigation.test.mjs) · [Manifesto](../data/propostas/o-que-o-povo-investiga-ciclo108.json).

## Uso

Abra o HTML local, restaure/importe ou construa arquivo CVI, crie questões CVII e selecione lacuna declarada ou pergunta sugerida no painel CVIII. Selecione uma a quatro abordagens (documental, testemunhal, material e político-institucional). Cada uma contém modelo de ação, obstáculo, alternativa e critério de registro; o mestre pode indicar alvo, obstáculo e alternativa específicos. Acrescente gancho de cena, interesses, riscos e critério específico. Adicione até oito roteiros, remova os indesejados, gere dossiê e exporte JSON ou Markdown.

## Estrutura e limites

O motor reconstrói o caderno CVII a partir do arquivo CVI validado. Verifica questão, origem, índice e texto da lacuna; rejeita duplicação, referência deslocada e campos incompatíveis. Preserva registros, classes, natureza, revisão e relações declaradas. Pistas das trilhas tematicamente associadas às sessões vêm do catálogo, com pertinência não confirmada; nenhuma fonte nova é criada. Modelos de abordagem não afirmam existência de documento, testemunha, lugar ou ameaça. Interesses e riscos são hipóteses do mestre. Encerramentos candidatos: resposta sustentada, parcial, inconclusiva e suspensa; nenhum é selecionado automaticamente. Sem regras DW/D&D novas, dados ou adjudicação factual.

Dossiê interno: pode incluir registros reservados, pendentes ou rejeitados. Revise antes de compartilhar. Roteiros em memória; alterações das questões ou do arquivo CVI limpam a seleção e rascunho, evitando IDs reaproveitados. Exporte antes de editar ou fechar. Sem autosave, importação de roteiro ou integração automática com CIII, ledger ou cânone. Arquivos anteriores intactos.

## Validação

56 verificações aprovadas em V8, incluindo 32 contextos temáticos, quatro abordagens, rastreabilidade, limites, recusa de referências deslocadas, imutabilidade, exportação, sintaxe, IDs e paridade HTML. Node.js, navegador real e playtest não executados nesta sessão. Execute:

```sh
node --test tests/carcaca-narrative*.test.mjs
```

## Próximo recorte proposto

Ciclo CIX — O que o povo descobre: diário de investigação em mesa, registro explícito de tentativas, achados declarados, contradições remanescentes e encerramento fundamentado, separado do cânone e da crônica oficial.
