# Ciclo CXII — A Carcaça à mesa

**Laboratório v1.2.0 experimental, não homologado. Playtest humano NÃO EXECUTADO.** [Laboratório](../exemplos/laboratorio-narrativo-cxii.html) · [Ficha em branco](../exemplos/cxii-ficha-playtest.json) · [Caso CXI](../exemplos/cxi-ficha-das-aparas.md).

## Objetivo e preparação

Testar se a ferramenta ajuda a narrar e registrar sem converter a mesa em preenchimento de formulários. Use cópias de arquivos fictícios, nunca registros reais de campanha ou nomes pessoais. Mestre, 1–4 jogadores (proposta), um observador opcional; use as regras de RPG habituais. Duração sugerida: 60–90 min de jogo, mais preparação e debriefing; não é estimativa de execução já realizada. Registre tempo com cronômetro externo; não imponha ritmo ao grupo.

## Sessão guiada — A ficha das aparas

**Antes (meta 15 min):** selecione Aldeia das Corujas de Bronze / Uma bancada para mãos pequenas. Leia abertura (Teli necessita de superfície), disputa por material e critério. Não é preciso preparar o circuito inteiro. Use o gaveteiro apenas como continuidade possível. Mantenha separados os relatos fictícios do CXI e os eventos efetivamente escolhidos nesta mesa.

**Cena 1 — Oficina:** apresente a necessidade e a apara pendente na relação de aptos. Pergunte aos personagens como intervêm. Possibilidades: superfície compartilhada autorizada, maquete, consulta a artífices ou adiamento. Não imponha sucesso, compra, transferência, vilão ou culpado. Registre uma decisão significativa, se útil, em CI/CIII após a cena.

**Cena 2 — Versões:** se surgir interesse, apresente dois relatos incompatíveis (aprendiz e encarregado) sobre a finalidade da apara. Pergunte o que os personagens querem verificar. Se não quiserem investigar, encerre essa linha. CVI registra testemunhos; CVII agrupa questão, não decide verdade.

**Cena 3 — Investigação:** se escolhida, prepare até um roteiro CVIII. Uma ficha anterior pode existir; no caso demonstrativo há uma cópia com marca de maquete e original indisponível. Isso é opção de cena, não resultado obrigatório. A recusa de uma fonte é possibilidade, não prova de intenção. Use CIX para tentativas/achados e limites. Permita resultado parcial, inconclusivo ou suspensão.

**Depois (meta 10 min de registro mínimo):** registre o indispensável. Se houver interesse editorial, use CX para encaminhar um achado e ressalva, preservar questão em aberto. Compare com a experiência sem o laboratório: o que foi mais fácil, o que interrompeu a narração, o que seria dispensável? O exemplo CXI não substitui a sessão real.

## Critérios de aceitação propostos

| ID | Etapa | Critério | Evidência | Prioridade |
|---|---|---|---|---|
| A01 | Preparação | Em até 15 min, localizar uma trilha, entender demanda e obstáculo e definir abertura sem preencher todos os módulos. | Tempo real e anotações do mestre | P1 |
| A02 | Agência | Jogadores podem propor alternativa, recusar ou adiar; mestre não força o resultado demonstrativo. | Observação da cena e uma decisão concreta | P0 |
| A03 | Ritmo | Tempo administrativo durante a sessão até 10% do tempo de jogo, sem interromper cena por preenchimento obrigatório. | Cronômetro: minutos de jogo e de administração | P1 |
| A04 | Registro mínimo | Em até 10 min após a sessão, registrar o necessário (relato/achado/limites); não é obrigatório usar CX. | Tempo e exemplo de registro | P1 |
| A05 | Proveniência | Relato, rumor, documento e hipótese conservam distinções; não há promoção automática nem canonização. | Exportação revisada e observação | P0 |
| A06 | Proteção de dados | Cancelar alteração destrutiva preserva rascunho e roteiro; confirmar afeta somente escopo anunciado. | Reprodução com roteiro em edição | P0 |
| A07 | Restauração | CI via CII e os cinco integrais são restaurados sem corrupção, relatório é recusado como integral. | Arquivos fictícios, comparação após restauração | P0 |
| A08 | Usabilidade | Mestre encontra etapa desejada sem ajuda em até 60 s, em desktop e celular quando disponíveis. | Tempo e dispositivo observados | P1 |
| A09 | Clareza | Mestre distingue exemplo fictício de campanha e arquivo integral de relatório; nenhuma dúvida sobre efeito canônico. | Resposta livre em debriefing | P0 |
| A10 | Valor narrativo | Mestre e jogadores descrevem ao menos uma escolha ou questão relevante; registrar também opiniões negativas. | Debriefing sem induzir resposta | P1 |

Preencher cada item como aprovado, reprovado, bloqueado ou não testado com evidência. Percentual administrativo = 100 × minutos de administração durante jogo / minutos totais da sessão de jogo (incluindo administração); não calcular se tempo total ausente/zero. A meta de 10% e os demais limites são hipóteses de usabilidade, não resultados medidos. P0 bloqueia homologação; P1 impede recomendação de uso regular até avaliação/correção. P2 melhoria. Não aprovar por média: todos P0 aprovados, nenhum P0 não testado/bloqueado e P1 avaliados antes de recomendação. A ficha é manual, não coleta telemetria.

## Defeitos e riscos

| ID | Tipo | Prioridade | Estado | Evidência / ação |
|---|---|---|---|---|
| D01 | Perda de trabalho CVIII ao alterar CVI/CVII | P0 | Correção implementada, validação DOM pendente | Fluxo anterior chamava refreshInvestigation e limpava planos/rascunho sem confirmar; v1.2 pede confirmação antes de mutação, edição/remoção ou inclusão de questão. Testar cancelar e aceitar. |
| D02 | Ausência de restauração isolada CVII/CVIII | P1 | Limitação conhecida | Relatórios não são arquivos de restauração; CIX congela a receita. Medir impacto antes de modificar formatos. |
| D03 | Arquivos independentes e base duplicada | P1 | Risco de usabilidade, não defeito confirmado | Comparar esforço de restaurar registros; não remover proveniência. |
| D04 | Carga administrativa em cena | P1 | Hipótese não testada | Cronometrar, identificar etapas dispensáveis. |
| D05 | Compatibilidade móvel e armazenamento em arquivo local | P1 | Não verificado | Executar sonda em viewport móvel e testar manualmente celular/arquivo local. |

Para cada defeito novo: ID, ambiente, etapa, passos, esperado, observado, evidência sem dados privados, frequência, prioridade P0/P1/P2, estado e reteste. Não registrar suspeita como defeito confirmado. No debriefing: o que ajudou? o que atrapalhou? o que retiraria? que escolha ficou mais clara? Não atribuir respostas aos participantes sem ouvi-los.

## Validação técnica

63 verificações aprovadas em V8, incluindo 38 casos integrados CXI, sintaxe dos scripts, preservação dos motores, inspeção de proteções e estrutura da ficha. As proteções são verificações estáticas, não teste de cliques. O ambiente local possui Node/Chromium, mas não consegue resolver github.com nem montar a cópia exata do repositório; não foi executada a suíte Node real nem a sonda de navegador sobre a página publicada. Não houve playtest humano.

Sonda preparada para execução em checkout local, Node 22+ e Chromium/Chrome:

```sh
node --test tests/carcaca-narrative*.test.mjs
node tests/run-carcaca-narrative-browser.mjs
```

Se necessário, defina CHROME_BIN com caminho do executável. A sonda usa servidor loopback, perfil descartável, viewports 1280 e 390 px, cliques/formulários, arquivos sintéticos, localStorage e captura de blobs sem efetuar downloads reais. Confirmações são simuladas, não interação humana. Testar downloads reais, navegação por teclado, file://, dispositivos e acessibilidade manualmente. A sonda não foi executada nesta sessão e pode requerer ajustes. Não é integração contínua automática.

## Próximo recorte proposto

CXIII — A Carcaça sem burocracia: executar e analisar os resultados reais do roteiro/sonda quando disponíveis; reduzir preenchimento e preservar rascunhos, corrigir P0 e P1 comprovados. Sem novo motor de simulação.
