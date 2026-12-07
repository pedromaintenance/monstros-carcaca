# Ciclo CXIII — A Carcaça sem burocracia

**v1.3.0 experimental, não homologada.** [Laboratório](../exemplos/laboratorio-narrativo-cxiii.html) · [Validador de oficina](../src/carcaca-narrative-editorial.mjs) · [Testes](../tests/carcaca-narrative-editorial.test.mjs).

## Entrega

Oficina editorial CXIII: um arquivo integral reúne CVI, questões CVII, roteiros CVIII adicionados e rascunhos críticos/investigativos (inclusive campos incompletos e seleção de caminhos). Exportação JSON, importação validada e salvamento local manual. Validação reconstrói CVI, CVII e CVIII; verifica referências dos rascunhos, campos e limites. Até 2 milhões de caracteres. Cancelamento preserva dados atuais; confirmação substitui apenas CVI–CVIII e campos relacionados. CIX e CX congelados não são alterados. Relatórios anteriores não são restauráveis. Não inclui CI–CV, CIX/CX ou formulários CVI ainda não registrados. Não é backup geral; não há autosave. Arquivo integral interno, inclui conteúdo rejeitado/reservado.

Atalhos de mesa para CI, relato CVI, diário CIX e recuperação editorial. Na crônica, repetição de classe e fonte explicitamente opt-in na mesma sessão; texto e contexto sempre limpos após registro bem-sucedido. Mudança de sessão ou substituição limpa a opção. Não preencher automaticamente classe ou atribuição. Não há mudança de regras, novos acontecimentos, motor de simulação ou canonização.

## Diagnóstico do ciclo anterior

GitHub Actions: execução 47755215531, job 146416895963, commit 5ac9df4d7485d1ee2b255d7aa4b7c6422d1f89d8. Curadoria e cliente passaram; atlas: 126/131, cinco falhas; publicação automatizada pulada. Arquivos: atlas-chronocartography, atlas-readiness, atlas-settlement-density, atlas-settlement-inventory, atlas-settlement-marine-tail. Não há evidência de que as falhas sejam causadas pela interface narrativa; não foram alterados os testes do atlas. A sonda Chromium CXII não foi executada pelo workflow consultado. Nenhum resultado humano foi fornecido. D02 (recuperação editorial) abordado com novo formato independente; D01 proteções preservadas; D03 backup geral permanece aberto; D04/D05 pendentes de medição. Não homologar com P0 pendentes.

## Validação

37 verificações aprovadas em V8 (15 casos do arquivo editorial, sintaxe, IDs e inspeção de integração). Não equivalem à execução de Node, DOM de navegador ou playtest. Teste ESM/HTML preparado: `node --test tests/carcaca-narrative-editorial.test.mjs`. Repetir protocolo CXII: importar, criar questão e roteiro, preencher ambos os rascunhos, exportar, alterar dados, cancelar restauração e conferir preservação, confirmar e comparar arquivo exportado. Verificar CIX/CX intactos; repetir em desktop e celular. Testar repetição opt-in e troca de sessão. Não medir economia de tempo sem observações reais.

## Próximo recorte proposto

CXIV — A Carcaça confiável: priorizar diagnóstico e correção das cinco falhas do atlas sem relaxar validação, executar suíte narrativa em Node e sonda de navegador quando possível; não criar novas camadas narrativas antes de validar.
