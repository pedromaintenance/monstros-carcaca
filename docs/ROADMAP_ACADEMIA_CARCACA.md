# Roadmap da Academia da Carcaça

Atualização: 2026-12-07. Publicação confirmada pelo Actions, não inferida do commit.

| Versão | Entrega | Estado |
|---|---|---|
| v0.1 | Portal, seis trilhas e 24 questões | Implementada |
| v0.2 | Astro/Starlight, Pagefind, FSRS, Dexie e gráficos | Implementada |
| v0.3 | Sete disciplinas, 23 aulas, 112 questões | Deploy confirmado |
| v0.4 | Doze disciplinas, 42 aulas, 224 questões | Falhou em teste de parágrafos; corrigido na v0.5 |
| v0.5 | 51 aulas, 254 questões, painel e seis seminários | Deploy confirmado no commit CXXXVII (run 47964564142) |
| v0.6 | Oráculo: revisão adaptativa, backup por mesclagem, filtros FSRS, 14 referências cruzadas, 53 aulas, 272 questões | Implementada; deploy a verificar |

## v0.6 — critérios de aceite
- Preservar 254 IDs e textos de questões anteriores.
- Priorizar erros, depois inéditas, depois reforço; filtros por disciplina e exigência cognitiva; modo somente erros; alternativas embaralhadas preservando gabarito.
- Importar backup schema 1 com prévia e confirmação explícita, validar campos e IDs, mesclar sem apagar; preservar resultado legado local e cartão com revisão mais recente. Sem sincronização entre abas; transação IndexedDB e rollback localStorage em caso de falha, sem atomicidade conjunta garantida.
- Filtrar cartões por disciplina e oferecer links de aula; 14 verbetes com links de ida e volta na compilação e glossário filtrável.
- CXXXVI–CXXXVII: 12 perfis novos no currículo, incluindo uma retomada de manta; 42 registros, não 42 espécies únicas. 18 perguntas novas.
- Workflow testa currículo, seleção, backup (incluindo cartão real FSRS) e links; marcador /versao.json. Sem validação humana ou homologação de lore.

## v0.7 — Oficina de Conhecimento (próximo ciclo)
P0: confirmar deploy e executar roteiro humano de regressão (exame, correção, painel, filtro de cartões, exportação/restauração, navegação mobile); corrigir falhas antes de ampliar.
P1: auditoria manual de 272 questões, por disciplina, distratores plausíveis e comentário específico por opção, sem trocar ID nem gabarito silenciosamente; começar por Fundamentos, Geografia e Bestiário.
P1: ampliar links do glossário com referências verificadas, busca de termos nas aulas, fichas regionais de comparação e catálogo de perfis com versões distintas.
P2: sessões de estudo de 10/20 questões, seleção de erros com explicação, evidência de cobertura e revisão após intervalo; separar recordação de aplicação em mesa.
P2: incorporar ciclos posteriores se existentes, sempre distinguindo propostas e fichas duplas. Aceite: testes de IDs, links, importação repetida e deploy verificável. Sem autenticação, H5P próprio ou canonização até decisão específica.
