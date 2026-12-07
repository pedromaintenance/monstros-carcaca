# Ciclo CX — O que o povo transmite

**v1.0.0 experimental, não homologada.** [Laboratório](../exemplos/laboratorio-narrativo-cx.html) · [Motor](../src/carcaca-narrative-transmission.mjs) · [Testes](../tests/carcaca-narrative-transmission.test.mjs) · [Manifesto](../data/propostas/o-que-o-povo-transmite-ciclo110.json).

## Uso

Crie ou importe diário CIX. Crie arquivo de revisão CX congelando seu conteúdo integral; alterações posteriores no diário não afetam o arquivo. Filtre itens por tipo e estado. Revise explicitamente achados, avaliações de hipótese, contradições e questões emergentes: candidata, reservada ou rejeitada. Justificativa obrigatória; ressalva obrigatória para candidata. Revisão definitiva neste arquivo; novo arquivo permite outra avaliação. Até 256 revisões, três milhões de caracteres. Arquivo integral importável e salvável manualmente; pacote candidato JSON/Markdown não é restaurável.

## Semântica

Pacote inclui apenas itens encaminhados, separados em contribuições, avaliações, contradições e questões. Achado mantém classe original, fonte, conteúdo, limites e tentativa; observação/testemunho/rumor têm sugestão homônima de classe CVI, documentos e vestígios exigem classificação humana. Nenhum item vira observação automaticamente. Preserva natureza do diário e contexto do roteiro, encerramento declarado (se existir), critério e lacunas. Referências a achados não encaminhados são contadas, não reproduzidas como objetos; contradições e questões não encaminhadas também são contadas por roteiro. Textos livres (incluindo justificativas e encerramento) podem mencionar material não encaminhado; pacote é interno e requer revisão antes de compartilhar. Não autentica fonte, confirma fato ou certifica suficiência. Exercícios permanecem exercícios. IDs são locais ao snapshot; não deduplica entre arquivos. O arquivo integral inclui base CVI completa. Sem autosave, sincronização, alteração de diário ou incorporação automática ao CVI, ledger ou cânone. Nenhuma nova descoberta ficcional criada.

## Validação

66 verificações aprovadas em V8: 32 trilhas, classes e naturezas, estados de revisão, proveniência, recortes, questões, limites, imutabilidade, importação, sintaxe, IDs e paridade. Node.js, navegador real e playtest não executados nesta sessão. Execute:

```sh
node --test tests/carcaca-narrative*.test.mjs
```

## Próximo recorte proposto

Ciclo CXI — A Carcaça em transformação: consolidar o laboratório CI–CX, com exemplo completo e não canônico do percurso demanda → sessão → memória → crítica → investigação → contribuição, verificar compatibilidade dos arquivos, navegação e testes de integração. Priorizar validação e usabilidade em vez de novas camadas.
