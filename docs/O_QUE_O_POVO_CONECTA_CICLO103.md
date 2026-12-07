# Ciclo CIII — O que o povo conecta

**Versão 0.3.0, experimental e não homologada.** [Laboratório](../exemplos/laboratorio-narrativo-ciii.html) · [Motor de continuidade](../src/carcaca-narrative-continuity.mjs) · [Testes](../tests/carcaca-narrative-continuity.test.mjs) · [Manifesto e vínculos](../data/propostas/o-que-o-povo-conecta-ciclo103.json).

## Uso

Baixe o HTML e abra no navegador. O motor CI e a memória CII permanecem disponíveis. Registre a simulação ativa como sessão, com nota opcional. Uma sessão ativada e encerrada pode originar proposta de continuidade por vínculo candidato. O mestre mantém pendente, aceita como contexto possível ou rejeita, com justificativa. Em outra trilha, selecione explicitamente as propostas aceitas que deseja citar ao registrar sessão. A citação não altera escolhas nem garante atendimento. Retomar snapshot preserva registros anteriores. O quadro tem exportação, importação e salvamento manual próprios; para conservar ramos e quadro, salve ambos.

## Vínculos

| Origem | Destino | Escopo | Possibilidade |
|---|---|---|---|
| Uma bancada para mãos pequenas | O gaveteiro que não fecha | local | O desenho de uma bancada pode orientar avaliação do gaveteiro; não comprova disponibilidade de ferragens nem recuperação. |
| O remendo que ninguém reconhece | Um cesto para cada escolha | local | Retalhos avaliados podem sugerir alternativas de separação, sem presumir adequação à cestaria ou propriedade. |
| A oficina sem fila infinita | Espaço para as mãos anônimas | local | Um acordo de uso de bancada pode orientar a preparação de módulos, sem conferir prioridade, crédito ou direito automático. |
| A mesa que cabe no desenho | O brilho que não se compra | local | Ensaios de superfícies opacas podem informar a apresentação de ornamentos; não demonstram emissão luminosa. |
| A raiz que não precisa morrer | Descanso em outra forma | local | A avaliação de origem de suportes inertes pode orientar escolha de outro apoio; adequação individual precisa de avaliação própria. |
| Uma moldura para depois | A mostra de quem mudou de ideia | local | O consentimento sobre uma moldura pode suscitar revisão da seleção de obras; autorização de suporte não inclui imagem. |
| Duas bordas, uma mesa | O brasão que não entrou | local | O diálogo sobre acabamentos independentes pode informar negociação de baú particular, sem transferir direitos ou acesso ao conteúdo. |
| Uma espiral para a assembleia | A segunda face que falta | local | A escolha de meio para a voluta pode suscitar apresentação de versões separadas, sem implicar devoção ou permissão de atribuição. |
| O ramo que basta em desenho | A moldura sem dono de mentira | local | Uma composição inerte pode inspirar suporte de reprodução; verificar origem, meio e autorização sem extrair coral vivo. |
| O bastidor antes do baile | Um assento que paga as mãos | local | Avaliação de bastidor pode afetar planejamento de revestimentos; não implica liberação, trabalho gratuito ou prazo. |
| O suporte que espera | O quadro que diz ainda não | local | Uma decisão de condição específica pode orientar campos do quadro; o quadro não libera componentes nem substitui parecer. |
| A tigela que voltou rachada | O banco para uma visita diferente | local | A discussão sobre adequação de utensílios pode motivar consulta a visitantes sobre apoio, sem concluir aptidão de bancos. |
| A balança de duas versões | A vela de origem incerta | local | Distinguir avaliação e recebimento pode orientar separação entre relato e evidência de origem, sem certificar procedência. |
| Uma mesa sem lado certo | O chapéu que não responde | local | Um acordo de disposição sem hierarquia pode inspirar apresentação da fábula, sem obrigar crença ou comprovar profecia. |
| A palavra entre duas margens | Um atril para outra leitura | local | A comparação autorizada pode orientar escolha de suporte de leitura, sem conceder acesso a textos privados. |
| A proposta que pode ser recusada | Dois bancos para uma conversa | local | Uma proposta recusável pode orientar negociação de assentos, sem gerar dívida, favor, título ou privilégio. |
| Uma bancada para mãos pequenas | Espaço para as mãos anônimas | regional | Aparas de madeira avaliadas → Madeira candidata para componentes de mostruário |
| O remendo que ninguém reconhece | Um assento que paga as mãos | regional | Retalhos têxteis avaliados → Amostras de acabamento |
| A mesa que cabe no desenho | O ramo que basta em desenho | regional | Fragmentos minerais não vivos avaliados → Maquetes de composição radial |
| A raiz que não precisa morrer | Um atril para outra leitura | regional | Aparas de madeira de origem verificável → Maquetes de atril |
| Uma moldura para depois | A moldura sem dono de mentira | regional | Bordas de moldura avaliadas → Desenho de suporte de reprodução |
| Duas bordas, uma mesa | Dois bancos para uma conversa | regional | Componentes de acabamento avaliados → Amostras de acabamento de assento |
| O quadro que diz ainda não | A vela de origem incerta | regional | Estrutura de registro de estados → Modelo de registro de procedência |
| A segunda face que falta | A palavra entre duas margens | regional | Estrutura de comparação de versões → Método de comparação autorizado |

## Modelo

Envelope carcaca-continuidades-ciii v0.3.0. Eventos ordenados de sessão, proposta e revisão. Identificadores derivam da ordem; sessões guardam envelopes CI validados por replay. O quadro é reconstruído a cada leitura e recusa referências futuras, duplicadas, de outro destino, revisões repetidas e eventos canônicos. Limites: 32 sessões, 64 propostas, 192 eventos, 80 caracteres por nome, 500 por nota e 1 milhão de caracteres no JSON importado. Uma proposta aceita pode ser citada por várias sessões posteriores da trilha de destino, mas não é aplicada automaticamente. Notas são texto livre, não efeitos de jogo.

## Testes

```sh
node --test tests/carcaca-narrative.test.mjs tests/carcaca-narrative-memory.test.mjs tests/carcaca-narrative-continuity.test.mjs
```

70 verificações CIII aprovadas em V8: 24 percursos de vínculos, 16 regressões C, testes de coerência e limites, paridade do HTML e sintaxe. A suíte Node reproduz as verificações, mas não foi executada em Node ou navegador nesta sessão.

## Limites

- Quadro de sessões separado da memória CII; exportação e salvamento separados. Não há autosave, sincronização ou autenticação criptográfica.
- Aceite de uma proposta permite citação explícita como contexto, não altera estado de destino, não autoriza acesso, não cria dependência obrigatória nem comprova transferência.
- Revisões finais são imutáveis no quadro; nenhuma função de exclusão ou correção retroativa de eventos; exportar e iniciar outro quadro para explorar versões.
- Vínculos locais são propostas novas; os regionais derivam das comparações XCVI, não rotas nem contatos existentes.
- Testes executados em JavaScript V8, com compilação sintática da interface; não foram executados Node.js, navegador real ou playtest nesta sessão.
- Não altera arquivos CI/CII, ledger, cânone, campanhas, regras DW/D&D ou economia numérica.

## Próximo recorte

Ciclo CIV — O que o povo acompanha: painel de demandas e continuidade por comunidade, filtros de pendências, estados de sessões e propostas, exportação de resumo para o mestre e verificações de consistência; sem economia numérica ou integração automática ao cânone.
