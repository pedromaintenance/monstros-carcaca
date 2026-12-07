# Ciclo CII — O que o povo lembra

**Versão 0.2.0 — experimental, não homologada.** [HTML autônomo](../exemplos/laboratorio-narrativo-cii.html) · [Motor de memória](../src/carcaca-narrative-memory.mjs) · [Testes](../tests/carcaca-narrative-memory.test.mjs) · [Manifesto](../data/propostas/o-que-o-povo-lembra-ciclo102.json).

## Uso

Baixe e abra o HTML no navegador. O laboratório mantém as 32 trilhas de CI. Guarde a simulação ativa com nome e nota opcional; selecione um ramo e retome após N escolhas (0 a total). A retomada não modifica o snapshot. Compare o ramo guardado à simulação ativa da mesma trilha: prefixo comum, primeira divergência e diferenças de estados derivados. Trocar a trilha reinicia apenas o cenário ativo.

Importe JSON de CI ou CII; a importação reconstrói o histórico por replay e rejeita resultados, descrições, ordem ou IDs incompatíveis. Exportar memória guarda cenário ativo e até 32 ramos. A exportação individual CI permanece disponível. Salvamento local exige clique e confirmação; restaurar e apagar são operações explícitas. Se localStorage falhar, exporte JSON. Não há recuperação automática nem sincronização. Não inclua segredos ou dados pessoais nas notas.

## API e formato

O módulo importa replay/exportScenario do motor CI sem modificá-lo. Funções: importSimulation, parseMemory, createMemory, validateMemory, setActive, captureBranch, removeBranch, forkBranch, summarizeConsequences, compareSimulations. O envelope CII usa formato carcaca-memoria-cii, versão 0.2.0, canon=false, campanha_real=false, ativo (envelope CI), ramos (id, nome, nota, simulacao CI). Máximo de 32 ramos, 80 caracteres no nome, 500 na nota e 1 milhão de caracteres para JSON importado. O código aceita ordem de propriedades diferente, mas rejeita campos extras e versões desconhecidas. A reexecução verifica coerência, não prova origem autêntica do arquivo.

Consequências são derivadas das escolhas: autorização, proteção, evidência, acordo, execução, transferência, recebimento e atendimento. Uma nota não altera estados. Nenhum efeito se propaga a outra trilha.

## Testes reproduzíveis

```sh
node --test tests/carcaca-narrative.test.mjs tests/carcaca-narrative-memory.test.mjs
```

82 verificações CII aprovadas em V8 no ambiente de autoria, incluindo 32 importações CI, 16 regressões C, validação de adulterações, limites, replay, comparação, paridade HTML e sintaxe de interface. Não executei Node ou navegador nesta sessão. A suíte de testes publicada permite reprodução independente. Nenhum workflow existente foi alterado.

## Limites

- Testes do código-fonte executados em JavaScript V8; suíte Node e interface real em navegador não executadas nesta sessão.
- Ramos são snapshots independentes, não árvore persistente com genealogia global; comparação apenas da mesma trilha.
- Salvamento manual localStorage pode ser bloqueado pelo navegador em file://; JSON é alternativa. Sem autosave, sincronização ou proteção criptográfica.
- Validação por replay garante coerência com regras, não autenticidade, veracidade ou integridade criptográfica; dados não são canonizados.
- Notas livres não alteram o motor nem produzem consequências entre trilhas. Nenhuma integração ao ledger de campanha, DW/D&D ou economia quantitativa.

## Próximo ciclo

Ciclo CIII — O que o povo conecta: quadro de sessões e consequências propostas entre trilhas, vínculos explícitos entre demandas, notas de continuidade e revisão pelo mestre; sem propagar efeitos ao cânone ou ao ledger automaticamente.
