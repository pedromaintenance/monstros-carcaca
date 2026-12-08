# Roadmap da Academia da Carcaça

Atualização: 2026-12-08. Publicação confirmada pelo Actions, não inferida do commit.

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
- Publicação v0.6 confirmada; v0.7 depende do workflow final. Teste humano mobile, restauração no navegador e avaliação pedagógica ainda pendentes. Nenhuma canonização.

## v0.8 — A Biblioteca Viva (próximo ciclo)
P0: confirmar deploy v0.7 e regressão de navegação, sessões, correção, backup e flashcards. Corrigir falhas antes de ampliar.
P1: revisar individualmente as 235 questões antigas pendentes, em lotes por disciplina; começar Bestiário (65 anteriores), História e Política. Preservar ID e gabarito, registrar mudanças e comentários por alternativa e usar fontes originais.
P1: comparação lado a lado das retomadas, fichas completas DW/D&D e referências cruzadas para perfis; preservar versões e estados; não fundir nomes. Incorporar CXXXIX e ciclos posteriores após verificar status.
P2: salvar sessão guiada antes de iniciar, retomar sessão interrompida, revisar após intervalo com histórico e feedback por tema. Separar progresso FSRS e acertos.
P2: ampliar leituras regionais, exercícios de mesa e glossário por seleção explícita de fontes. Aceite: testes de IDs, retomada de sessão, links, backup e deploy verificável. Sem autenticação, novos motores de RPG ou homologação automática.
