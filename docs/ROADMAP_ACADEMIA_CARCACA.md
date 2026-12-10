# Roadmap da Academia da Carcaça

Atualização: 2026-12-10. Publicação confirmada pelo Actions, não inferida do commit.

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

## v0.9 — Archivum refinado
Prioridade expressa do autor: aparência e funcionalidade. Corrigir bloqueio de publicação v0.8 (Escape não fechou diálogo no teste Chromium, run 48344245223). Gerenciamento explícito de fechamento, foco e exclusividade de diálogos; navegação compacta opcional persistente, dicas de ícones, feedback de favoritos, retorno ao topo e refinamento responsivo de cartões e leitura. Preservar currículo e dados locais. Smoke test continua obrigatório, com verificações adicionais; publicação somente após sucesso. Sem alegação de teste humano.

## v0.10 — A Mesa de Estudos
P0: confirmar publicação e testar visualmente desktop e celular, contraste, teclado e temas; corrigir problemas antes de ampliar.
P1: sessão persistente com seleção congelada e respostas parciais; retomada, integração com backup e histórico.
P1: catálogo com comparação de variantes lado a lado, fichas completas DW/D&D, filtros e navegação entre fontes.
P1: alinhar Starlight e Atlas ao design system sem expor conteúdo reservado.
P2: revisar 235 questões pendentes e incorporar ciclos novos após validação de fontes. Critérios: testes de navegação, preservação de IDs, retomada de sessão, links, regressão Chromium e deploy verificável.
