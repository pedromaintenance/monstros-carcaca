# Ciclo CXIV — A Carcaça confiável

**Estabilização técnica, sem alteração de cânone.** Base c0f89ded89b2be1f23735e0ec552981908dbdd2f. Nenhum novo motor narrativo.

## Diagnóstico

A execução anterior (GitHub Actions 47756364136, job 146420536006) reprovou 5 de 131 testes do atlas, interrompendo a publicação do snapshot. Curadoria e cliente passaram. A leitura dos logs e a reexecução em V8 de 69 mutações sobre os JSONs reais identificaram:

| Arquivo | Causa | Correção |
|---|---|---|
| atlas-chronocartography | A guarda global detecta lat antes da guarda da fase | Exigir a mensagem específica e adicionar cenário sem lat que alcança a guarda da fase |
| atlas-readiness | O texto contém a palavra não dentro de strong | Remover apenas as tags strong na comparação textual |
| atlas-settlement-density | map(clone) fornece índice como segundo argumento de structuredClone; duas expectativas tinham capitalização incorreta | Callback unário; exigir mensagem específica para ilhas |
| atlas-settlement-inventory | Mensagem usa contada, não contado | Exigir a mensagem específica sobre espécie ecológica |
| atlas-settlement-marine-tail | Mensagem inicia com Assentamento maiúsculo | Ajustar a expectativa |

Nos 69 testes de mutação inspecionados, todos os dados adulterados foram rejeitados; cinco expectativas de mensagem divergiram (uma na cronocartografia, duas na densidade, uma no inventário e uma no mar/cauda). O teste de prontidão é distinto: verifica HTML. Nenhuma alteração em validadores ou fontes do atlas. A falha do clone impedia alcançar as mutações; ela não é uma rejeição válida do dado. O teste novo de fase distingue guarda global da guarda local.

## Integração contínua

O workflow de Pages passa a reagir a mudanças em qualquer teste atlas-*.test.mjs, mantendo a suíte obrigatória. Novo workflow independente e somente leitura executa a suíte narrativa ESM com Node 22 e a sonda Chromium/Chrome para CXII/CXIII, em dois viewports cada. Não oculta falhas, não publica artefatos, não usa dados de jogadores. Sonda CXIII adicional verifica recuperação da oficina, cancelamento, importação adulterada, preservação de CIX/CX e repetição de fonte. O executor mantém CXII por padrão e aceita CARCACA_LAB_CYCLE=cxiii.

## Verificação e limites

9 inspeções estáticas/sintáticas aprovadas em V8 antes do commit. Os 69 casos de adulteração foram executados com os módulos e dados reais usando um harness V8, não a suíte Node oficial; as divergências foram corrigidas no código dos testes. A execução real dos workflows, o estado de Pages e a publicação do snapshot devem ser conferidos pelo SHA. Não declarar restabelecimento sem conclusão bem-sucedida. Playtest humano, homologação, avaliação de tempo e backup geral permanecem pendentes.

## Próximo recorte

CXV — A Carcaça validada: tratar falhas reais remanescentes da suíte narrativa e do navegador, confirmar a distribuição automatizada, executar roteiro de mesa quando houver participantes. Não ampliar motores antes de obter resultados.
