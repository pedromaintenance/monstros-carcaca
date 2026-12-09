# Roadmap da Academia da Carcaça

Atualização: 2026-12-09. Publicação confirmada pelo Actions, não inferida do commit.

| Versão | Entrega | Estado |
|---|---|---|
| v0.1 | Portal, seis trilhas e 24 questões | Implementada |
| v0.2 | Astro/Starlight, Pagefind, FSRS, Dexie e gráficos | Implementada |
| v0.3 | Sete disciplinas, 23 aulas, 112 questões | Deploy confirmado |
| v0.4 | Doze disciplinas, 42 aulas, 224 questões | Falhou em teste de parágrafos; corrigido na v0.5 |
| v0.5 | 51 aulas, 254 questões, painel e seis seminários | Deploy confirmado no commit CXXXVII (run 47964564142) |
| v0.6 | Oráculo: revisão adaptativa, backup por mesclagem, filtros FSRS, 14 referências cruzadas, 53 aulas, 272 questões | Deploy confirmado no CXXXVIII (run 47965930606) |

## v0.6 — critérios de aceite
- Preservar 254 IDs e textos de questões anteriores.
- Priorizar erros, depois inéditas, depois reforço; filtros por disciplina e exigência cognitiva; modo somente erros; alternativas embaralhadas preservando gabarito.
- Importar backup schema 1 com prévia e confirmação explícita, validar campos e IDs, mesclar sem apagar; preservar resultado legado local e cartão com revisão mais recente. Sem sincronização entre abas; transação IndexedDB e rollback localStorage em caso de falha, sem atomicidade conjunta garantida.
- Filtrar cartões por disciplina e oferecer links de aula; 14 verbetes com links de ida e volta na compilação e glossário filtrável.
- CXXXVI–CXXXVII: 12 perfis novos no currículo, incluindo uma retomada de manta; 42 registros, não 42 espécies únicas. 18 perguntas novas.
- Workflow testa currículo, seleção, backup (incluindo cartão real FSRS) e links; marcador /versao.json. Sem validação humana ou homologação de lore.

## v0.7 — Oficina de Conhecimento
- 12 disciplinas, 54 aulas, 281 questões, 88 ciclos, 48 perfis estudados e 54 no catálogo. CXXXVIII acrescenta seis registros e nove questões; CXXXIX indexado, ainda sem aula específica.
- Auditoria estrutural das 272 questões anteriores; revisão editorial individual de 37 (Fundamentos e Geografia), 148 comentários por alternativa e quatro perguntas com distratores alterados. Nove questões novas têm comentários próprios. Preservados os enunciados, IDs e gabaritos anteriores. Restam 235 questões antigas para revisão editorial.
- Sessões guiadas de 10/20 questões, foco cognitivo, busca por termos dentro das aulas e correção por alternativa quando disponível. Prévia é amostra, não lista congelada; erros têm prioridade mesmo fora do foco.
- 72 termos selecionados, onze fichas regionais comparáveis e catálogo de perfis por ciclo, com repetição nominal e fichas DW/D&D distintas. Não inferir identidade biológica ou topologia.
- Publicação v0.7 confirmada (run 47980791294). Teste humano mobile, restauração no navegador e avaliação pedagógica ainda pendentes. Nenhuma canonização.

## v0.8 — Archivum: interface e experiência de uso
Repriorização a pedido do autor: foco em aparência e funcionalidade, sem ampliar currículo. Manter 12 disciplinas, 54 aulas, 281 questões, 89 ciclos, 72 verbetes e 54 perfis de criaturas. Nenhum ID, enunciado, gabarito, fonte ou chave de progresso acadêmico alterado.
- Design system escuro de grimório digital, navegação lateral com grupos, cabeçalho compacto e menu móvel, atalhos de páginas/disciplinas, favoritos e histórico recente locais.
- Nova home orientada ao uso: próxima leitura, progresso, favoritos, ferramentas de estudo e exploração.
- Academia com cartões de disciplina, busca, filtro por progresso, sumário de aula com estado de conclusão, modo leitura, três tamanhos de texto e duas atmosferas escuras.
- Shell gerado em build somente nas páginas nativas permitidas e leitores autorizados; Atlas original e Starlight mantêm estrutura própria (Starlight recebe ajuste visual). Pagefind continua busca de conteúdo; Ctrl+K abre atalhos locais.
- Preservar dados locais existentes e manter preferências/favoritos em chaves independentes. Sem sincronização.
- Aceite: testes de rotas e armazenamento, preservação de âncoras/scripts, artefatos, smoke test Chromium (desktop e mobile) e deploy GitHub Pages; teste humano visual ainda necessário. CXL indexado na biblioteca, sem aula ou perfil adicional no catálogo específico. Backlog anterior (235 questões, fichas completas, comparação de variantes, sessão persistente) adiado explicitamente, não descartado.

## v0.9 — A Mesa de Estudos (próximo ciclo)
P0: validar v0.8 no desktop e celular, especialmente contraste, navegação por teclado, busca, foco de diálogos, aulas longas e widgets de visualização. Corrigir regressões antes de ampliar.
P1: persistir sessão de 10/20 questões com IDs estáveis, respostas parciais e retomada; tornar a prévia exatamente a seleção efetiva, sem novo sorteio; confirmar compatibilidade com histórico e backups.
P1: comparação lado a lado das variantes e leitura de fichas DW/D&D completas, filtros por região/natureza/ciclo, links para estudos e dossiês.
P1: alinhar visual e navegação da Enciclopédia Starlight e do Atlas original sem ampliar a publicação de informações reservadas; oferecer acesso rápido à biblioteca e retornar ao local de leitura.
P2: retomar revisão pedagógica em lotes (235 antigas pendentes, Bestiário primeiro), incorporar CXXXIX e CXL ao currículo e demais ciclos apenas após verificar fontes e status.
Critérios: testes de preservação de IDs, retomada com recarregamento, filtros, links, navegação móvel e deploy verificável; sem autenticação, telemetria ou novos motores de RPG.
