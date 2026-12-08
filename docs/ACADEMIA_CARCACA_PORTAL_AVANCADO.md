# Portal avançado — implementação integrada
O workflow existente permanece único. Node 24, dependências npm e esbuild; Astro/Starlight sob /enciclopedia/, Markdown-it no leitor e Pagefind com seletor explícito. O Atlas original e o progresso localStorage anterior não são removidos.

## Funcionalidades
- Busca global sobre páginas selecionadas; catálogo atualizado a partir de entradas de ciclo LII em diante, com sete textos integrais já publicados e demais resumos. Não é auditoria de privacidade de todo o repositório.
- Enciclopédia gerada de campos selecionados de registros documentais e candidatos, links à fonte, sem copiar os campos de instinto ou segredos de mestre. Nomes de comunidades agrupados por nome normalizado para índice, não identidade homologada.
- Cytoscape: redes e esferas históricas de XXXIII, arestas de pertinência documental, não rotas.
- Leaflet e OpenSeadragon: prancha de classes da carta XXXVIII, não cartografia georreferenciada. Não foram criados pinos canônicos.
- Tabulator: sete criaturas autorais de curadoria e índice de entidades, CSV; não é o bestiário importado completo.
- Vis Timeline: eixo EC por datas sintéticas; só os rótulos EC são exibidos.
- Dexie + TS-FSRS v5: 24 cartões das questões existentes, registro de avaliações, Chart.js, exportação JSON. Nenhuma migração destrutiva de v1.
- Mermaid renderiza diagramas no leitor autorizado com securityLevel strict. Lucide e Game-icons com créditos. Ajv verifica estrutura de catálogo e entidades.
- H5P Standalone: leitor para pacotes locais aprovados, manifesto vazio; exercício nativo de associação já disponível. Para ativar H5P, publicar pacote completo extraído em site/h5p/<id>/ com bibliotecas e licença e adicionar atividade ao manifesto. Não há editor H5P nem pacote próprio nesta edição.
- PWA inicial: manifesto e service worker para páginas visitadas, rede primeiro, cache limitado ao portal; não garante todo o acervo offline.

## Limitações
O build depende do registro npm e ainda não possui lockfile versionado; versões diretas estão fixadas salvo o conjunto de ícones. A validação no Actions verifica integração estática, não teste humano. A busca global não indexa a área do Atlas anterior; a enciclopédia tem busca global externa e navegação própria. Não há autenticação ou sincronização de estudos. Não foi homologado material novo de lore. Não são publicados documentos reservados adicionais pelo novo build.
