# Ciclo CVI — O que o povo conta

**v0.6.0 experimental, não homologada.** [Laboratório](../exemplos/laboratorio-narrativo-cvi.html) · [Motor](../src/carcaca-narrative-chronicle.mjs) · [Testes](../tests/carcaca-narrative-chronicle.test.mjs) · [Manifesto](../data/propostas/o-que-o-povo-conta-ciclo106.json).

## Uso

Abra o HTML local, crie sessão historiográfica como mesa declarada ou exercício, indique data ficcional e até oito trilhas temáticas opcionalmente. Registre observações declaradas, testemunhos atribuídos, rumores, interpretações e hipóteses com fonte e conteúdo obrigatórios. Relacione registros por apoio, contradição ou contextualização, sempre com justificativa. O mestre pode revisar cada registro uma vez: candidata, reservada ou rejeitada. Não revisar mantém pendente. Aceite preserva a classe original e não certifica verdade.

## Arquivo e crônica

Arquivo independente reconstruído por eventos ordenados de sessão, registro, relação e revisão. Limites: 32 sessões, 128 registros, 160 relações, 448 eventos, um milhão de caracteres para importação. Relações podem cruzar sessões e não criam confirmação factual. Observação declarada é anotação do registrador, não verificação pelo software. Data ficcional é texto livre, sem ordem cronológica inferida.

Exportação integral JSON preserva registros e decisões; pode ser importada ou salva localmente. Exportação de crônica candidata JSON/Markdown inclui apenas registros aceitos e suas sessões; relações só entram se ambas as pontas estiverem incluídas, outras relações incidentes são contadas. Notas livres podem mencionar registros excluídos: revise antes de compartilhar. Crônica candidata não é arquivo de restauração. Não há autosave, sincronização, edição retroativa ou autenticação de fonte. Use outro arquivo para explorar revisão alternativa. IDs são locais ao arquivo. As trilhas são referências temáticas, não prova de ativação da demanda; nenhuma sessão CIII é ligada automaticamente. Nenhum NPC, evento ficcional, cânone, ledger, bestiário, economia ou campanha foi alterado.

## Validação

71 verificações aprovadas em V8, incluindo cobertura de 32 trilhas, tipos, naturezas, revisão, relações, recortes, limites, replay, exportação, sintaxe e IDs estáticos. Node.js, navegador real e playtest não executados nesta sessão. Para executar:

```sh
node --test tests/carcaca-narrative*.test.mjs
```

## Próximo recorte proposto

Ciclo CVII — O que o povo disputa: comparação historiográfica de versões, agrupamento manual de registros por questão, divergências e lacunas de investigação; exportação de caderno crítico sem arbitrar verdade automaticamente ou canonizar.
