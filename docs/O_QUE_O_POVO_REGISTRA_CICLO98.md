# Ciclo XCVIII — O que o povo registra

**Estado:** proposta editorial não homologada. [Dados estruturados](../data/propostas/o-que-o-povo-registra-ciclo98.json). Fontes: [logística XCVII](O_QUE_O_POVO_TRANSPORTA_CICLO97.md), [recuperação XCVI](O_QUE_O_POVO_REAPROVEITA_CICLO96.md), [demandas XCIV](O_QUE_O_POVO_PRECISA_CICLO94.md).

## Arquitetura documental

32 modelos, 32 formulários e 64 exemplos de versões. Os identificadores SIM-XCVIII são sintéticos, não registros reais da Carcaça. O formulário vazio não afirma existência do exemplar. O campo de versão representa revisão editorial; a cronologia de eventos permanece indefinida.

| Categoria | Total | Descrição |
|---|---:|---|
| inventario | 6 | Relação de objetos ou unidades, sem estoque confirmado. |
| recibo | 5 | Evidência delimitada de recebimento, não transferência de propriedade. |
| condicao | 6 | Registro de avaliação e finalidade, não liberação automática. |
| proveniencia | 4 | Distinção entre alegação, evidência e lacuna. |
| custodia | 4 | Guarda e responsabilidades temporárias, não titularidade. |
| versao | 5 | Controle de versões, validade e autorização. |
| ordem_trabalho | 1 | Planejamento de trabalho sem execução presumida. |
| memoria_trabalho | 1 | Descrição de trabalho e autoria autorizada, sem remuneração presumida. |

### Campos comuns

| Campo | Tipo | Significado |
|---|---|---|
| identificador_do_exemplar | referencia_opcional | Identificador somente após existência e identificação efetivas. |
| versao | inteiro_positivo | Versão editorial do registro, não cronologia do mundo. |
| estado | enum | Distinguir proposta, registro pendente, conferência, divergência e substituição. |
| responsavel_autorizado | referencia_opcional | Pessoa ou papel autorizado; não publicar identidade protegida. |
| evidencia | referencia_opcional | Evidência acessível no escopo permitido. |
| limite_de_acesso | enum | Acesso restrito por padrão até autorização. |
| anterior | referencia_opcional | Referência à versão anterior quando houver. |
| recebimento | enum | Não informado, pendente ou confirmado em cena. |
| atendimento_da_demanda | enum | Não avaliado, parcial, atendido ou em aberto. |

### Catálogo regional

## A Aldeia das Corujas de Bronze — Garganta

**Registrador candidato:** Nara Asa-de-Tinta — Gnoma das rochas, registradora de oficina (proposta). Maneirismo: Desenha penas ao lado de lacunas. Objetivo: Distinguir sobras úteis de encomendas prontas. Contradição: Coleciona versões de etiquetas.

**Retomados:** Deni Asa-de-Carga (`pessoa:xcvii:corujas:1`); Nix Asa-de-Retalho (`pessoa:xcvi:corujas:1`).

### Cartão das Aparas de Duas Asas

**ID:** `modelo_registro:xcviii:corujas:1` · **Categoria:** inventario · **Trilha:** material.

**Fluxo:** As caixas das asas partidas (`fluxo:xcvii:corujas:1`). **Demanda:** Uma bancada para mãos pequenas (`demanda:xciv:corujas:1`).

**Suporte visual candidato:** Placa com duas asas assimétricas e campos separados.

**Campos específicos:** `origem_da_apara`, `finalidade_avaliada`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-CORUJAS-1

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Uma apara pendente aparece na relação de componentes aptos. |
| 2 | pendente_de_conferencia | Corrigir classificação com evidência; conservar pendência se a peça não for identificável. |

**Evidência a buscar:** Comparar avaliação autorizada e identificação do componente, sem confiar só na cor da marca.

**Alternativas de investigação:**

- Corrigir classificação com evidência; conservar pendência se a peça não for identificável.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Usuário e artífice aceitam solução efetivamente avaliada.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

### Recibo do Puxador Trocado

**ID:** `modelo_registro:xcviii:corujas:2` · **Categoria:** recibo · **Trilha:** material.

**Fluxo:** O puxador que volta sozinho (`fluxo:xcvii:corujas:2`). **Demanda:** O gaveteiro que não fecha (`demanda:xciv:corujas:2`).

**Suporte visual candidato:** Ficha com dois contornos de puxador.

**Campos específicos:** `identificador_do_componente`, `limite_de_abertura_autorizado`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-CORUJAS-2

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Dois puxadores iguais recebem a mesma marca. |
| 2 | pendente_de_conferencia | Emitir correção vinculada ao registro anterior; não liberar por semelhança. |

**Evidência a buscar:** Comparar identificação individual e decisão de condição sem abrir a gaveta privada.

**Alternativas de investigação:**

- Emitir correção vinculada ao registro anterior; não liberar por semelhança.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Responsável confirma reparo ou alternativa que conserva função.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

## As Toldas da Última Colheita — Rio Ancestral

**Registrador candidato:** Nela Trama-de-Marca — Goblin guardiã de registros de partilha (proposta). Maneirismo: Dobra a margem em vez de rasurar nomes. Objetivo: Organizar partilha sem expor famílias. Contradição: Às vezes anonimiza informações necessárias.

**Retomados:** Luma Trama-de-Fardo (`pessoa:xcvii:toldas:1`); Tana Trama-de-Retorno (`pessoa:xcvi:toldas:1`).

### Relação das Fibras de Escolha

**ID:** `modelo_registro:xcviii:toldas:1` · **Categoria:** inventario · **Trilha:** material.

**Fluxo:** Cestos de fibras separadas (`fluxo:xcvii:toldas:1`). **Demanda:** Um cesto para cada escolha (`demanda:xciv:toldas:1`).

**Suporte visual candidato:** Faixas gráficas descontínuas que distinguem finalidades.

**Campos específicos:** `origem_da_fibra`, `uso_coletivo_autorizado`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-TOLDAS-1

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | A marca de doação é apresentada como prova de propriedade. |
| 2 | pendente_de_conferencia | Separar contribuição e guarda sem decidir titularidade por etiqueta. |

**Evidência a buscar:** Consultar acordo de uso e evidências de origem em escopo autorizado.

**Alternativas de investigação:**

- Separar contribuição e guarda sem decidir titularidade por etiqueta.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Usuários aceitam separação e recursos verificados.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

### Ficha do Remendo Anônimo

**ID:** `modelo_registro:xcviii:toldas:2` · **Categoria:** condicao · **Trilha:** material.

**Fluxo:** O fardo sem genealogia (`fluxo:xcvii:toldas:2`). **Demanda:** O remendo que ninguém reconhece (`demanda:xciv:toldas:2`).

**Suporte visual candidato:** Cartão com motivo de costura no avesso.

**Campos específicos:** `motivo_autorizado`, `compatibilidade_do_tecido`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-TOLDAS-2

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Um comprador pede o nome de quem usava a veste. |
| 2 | pendente_de_conferencia | Manter registro técnico mínimo; restringir identificação pessoal. |

**Evidência a buscar:** Consultar avaliação de tecido e preferência autorizada, sem genealogia.

**Alternativas de investigação:**

- Manter registro técnico mínimo; restringir identificação pessoal.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Reparo avaliado e aceito, sem identidade divulgada.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

## Cooperativa do Nó Desfeito — Foz

**Registrador candidato:** Tessa Nó-de-Ficha — Humana registradora cooperativa (proposta). Maneirismo: Deixa campo de recusa nas listas. Objetivo: Evitar que inventário se transforme em cadastro de dívida. Contradição: Quer documentar até conversas informais.

**Retomados:** Davi Nó-de-Caixa (`pessoa:xcvii:no:1`); Jari Ponta-de-Retorno (`pessoa:xcvi:no:1`).

### Relação dos Módulos sem Penhor

**ID:** `modelo_registro:xcviii:no:1` · **Categoria:** inventario · **Trilha:** material.

**Fluxo:** Módulos sem dono de passagem (`fluxo:xcvii:no:1`). **Demanda:** Espaço para as mãos anônimas (`demanda:xciv:no:1`).

**Suporte visual candidato:** Painel modular de lacunas e tranças abertas.

**Campos específicos:** `modulo_de_exposicao`, `permissao_de_uso`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-NO-1

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Credor apresenta inventário de módulos como garantia de pagamento. |
| 2 | pendente_de_conferencia | Registrar divergência; não transferir módulo nem declarar dívida. |

**Evidência a buscar:** Conferir autorização de guarda e uso, sem inferir contrato.

**Alternativas de investigação:**

- Registrar divergência; não transferir módulo nem declarar dívida.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Autores controlam exposição e suporte é avaliado.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

### Ordem Revisável de Bancada

**ID:** `modelo_registro:xcviii:no:2` · **Categoria:** ordem_trabalho · **Trilha:** informacao.

**Fluxo:** A ordem que acompanha a bancada (`fluxo:xcvii:no:2`). **Demanda:** A oficina sem fila infinita (`demanda:xciv:no:2`).

**Suporte visual candidato:** Quadro de faixas substituíveis.

**Campos específicos:** `versao_do_plano`, `prioridade_acordada`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-NO-2

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Dois planos de uso parecem vigentes ao mesmo tempo. |
| 2 | pendente_de_conferencia | Marcar conflito de versões e emitir revisão apenas por acordo. |

**Evidência a buscar:** Consultar responsáveis e versões autorizadas, verificando aceite.

**Alternativas de investigação:**

- Marcar conflito de versões e emitir revisão apenas por acordo.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Acordo aceito; conflitos remanescentes explícitos.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

## Cidadela das Gemas Silenciosas — Thargrid

**Registrador candidato:** Ossa Faceta-de-Ficha — Svirfneblin registradora de amostras (proposta). Maneirismo: Desenha polígonos em vez de gemas. Objetivo: Evitar classificação por aparência. Contradição: Gosta de categorias numerosas.

**Retomados:** Oru Faceta-de-Volume (`pessoa:xcvii:gemas:1`); Vira Faceta-de-Resto (`pessoa:xcvi:gemas:1`).

### Catálogo dos Fragmentos Foscos

**ID:** `modelo_registro:xcviii:gemas:1` · **Categoria:** proveniencia · **Trilha:** material.

**Fluxo:** As facetas em compartimentos (`fluxo:xcvii:gemas:1`). **Demanda:** A mesa que cabe no desenho (`demanda:xciv:gemas:1`).

**Suporte visual candidato:** Placa angular de superfícies sem brilho.

**Campos específicos:** `origem_alegada`, `natureza_material_avaliada`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-GEMAS-1

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Fragmento ornamental é registrado como gema preciosa. |
| 2 | pendente_de_conferencia | Separar natureza desconhecida de procedência alegada; não atribuir valor. |

**Evidência a buscar:** Confrontar alegação com avaliação autorizada da matéria.

**Alternativas de investigação:**

- Separar natureza desconhecida de procedência alegada; não atribuir valor.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Usuário e responsável aprovam solução avaliada.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

### Ficha da Lanterna sem Luz

**ID:** `modelo_registro:xcviii:gemas:2` · **Categoria:** condicao · **Trilha:** material.

**Fluxo:** A escultura sem promessa de luz (`fluxo:xcvii:gemas:2`). **Demanda:** O brilho que não se compra (`demanda:xciv:gemas:2`).

**Suporte visual candidato:** Contorno de faceta com centro claro e margem opaca.

**Campos específicos:** `funcao_pretendida`, `evidencia_de_funcionamento`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-GEMAS-2

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Uma peça ornamental consta como fonte de luz funcional. |
| 2 | pendente_de_conferencia | Manter função luminosa indefinida e registrar apenas acabamento demonstrado. |

**Evidência a buscar:** Verificar se existe avaliação de emissão luminosa para o uso pretendido.

**Alternativas de investigação:**

- Manter função luminosa indefinida e registrar apenas acabamento demonstrado.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Autores e público apreciam obra em meio verificado, sem brilho inventado.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

## Oratório das Raízes Sem Nome — Ironwood

**Registrador candidato:** Lira Folha-de-Ficha — Elfa guardiã de procedências (proposta). Maneirismo: Começa registros pela origem do material. Objetivo: Evitar extração de habitantes vegetais. Contradição: Considera origem duvidosa como rejeição antes de avaliar.

**Retomados:** Fara Folha-de-Feixe (`pessoa:xcvii:raizes:1`); Neri Folha-de-Reparo (`pessoa:xcvi:raizes:1`).

### Marca da Madeira Não Viva

**ID:** `modelo_registro:xcviii:raizes:1` · **Categoria:** proveniencia · **Trilha:** material.

**Fluxo:** O feixe que não corta raízes (`fluxo:xcvii:raizes:1`). **Demanda:** A raiz que não precisa morrer (`demanda:xciv:raizes:1`).

**Suporte visual candidato:** Motivo de raiz aberto, separado da identificação.

**Campos específicos:** `origem_verificavel`, `material_nao_vivo_avaliado`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-RAIZES-1

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Um ramo sem origem esclarecida recebe marca de material permitido. |
| 2 | pendente_de_conferencia | Suspender classificação até esclarecimento ou escolher alternativa inerte. |

**Evidência a buscar:** Consultar evidências de origem e adequação, sem coletar organismo.

**Alternativas de investigação:**

- Suspender classificação até esclarecimento ou escolher alternativa inerte.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Solução compatível e origem verificadas, nenhum organismo incorporado.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

### Registro do Apoio Escolhido

**ID:** `modelo_registro:xcviii:raizes:2` · **Categoria:** condicao · **Trilha:** material.

**Fluxo:** O apoio que viaja por escolha (`fluxo:xcvii:raizes:2`). **Demanda:** Descanso em outra forma (`demanda:xciv:raizes:2`).

**Suporte visual candidato:** Contorno semicircular com área de preferência reservada.

**Campos específicos:** `preferencia_autorizada`, `adequacao_individual_avaliada`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-RAIZES-2

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Anfitrião marca apoio como aceito sem consultar usuário. |
| 2 | pendente_de_conferencia | Corrigir estado de aceite; não generalizar adequação nem divulgar necessidades privadas. |

**Evidência a buscar:** Confirmar escolha diretamente e avaliação individual no escopo permitido.

**Alternativas de investigação:**

- Corrigir estado de aceite; não generalizar adequação nem divulgar necessidades privadas.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Pessoa aceita opção adequada após verificação.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

## O Velório dos que Aprenderam a Falar — Eldroth

**Registrador candidato:** Elo Fivela-de-Ficha — Morto-vivo consciente, arquivista de mostras (proposta). Maneirismo: Deixa espaços para títulos futuros. Objetivo: Preservar novas obras sem impor biografias. Contradição: Retém fichas de exposições canceladas.

**Retomados:** Tera Fivela-de-Caixa (`pessoa:xcvii:velorio:1`); Ivo Fivela-de-Retorno (`pessoa:xcvi:velorio:1`).

### Recibo da Moldura sem Retrato

**ID:** `modelo_registro:xcviii:velorio:1` · **Categoria:** recibo · **Trilha:** material.

**Fluxo:** As molduras dos dias seguintes (`fluxo:xcvii:velorio:1`). **Demanda:** Uma moldura para depois (`demanda:xciv:velorio:1`).

**Suporte visual candidato:** Moldura desenhada com centro deliberadamente vazio.

**Campos específicos:** `suporte_recebido`, `imagem_incluida_autorizada`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-VELORIO-1

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Uma moldura vazia é descrita como obra perdida. |
| 2 | pendente_de_conferencia | Separar suporte de imagem; nenhuma perda é atribuída sem evidência. |

**Evidência a buscar:** Conferir escopo de entrega e autorização do autor.

**Alternativas de investigação:**

- Separar suporte de imagem; nenhuma perda é atribuída sem evidência.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Reno escolhe meio compatível e mantém controle da obra.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

### Lista das Obras que Podem Sair

**ID:** `modelo_registro:xcviii:velorio:2` · **Categoria:** versao · **Trilha:** informacao.

**Fluxo:** A mostra que muda de lista (`fluxo:xcvii:velorio:2`). **Demanda:** A mostra de quem mudou de ideia (`demanda:xciv:velorio:2`).

**Suporte visual candidato:** Faixas destacáveis em suporte conceitual.

**Campos específicos:** `versao_da_selecao`, `autorizacao_por_obra`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-VELORIO-2

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Uma obra retirada reaparece em lista antiga. |
| 2 | pendente_de_conferencia | Restringir versão obsoleta e atualizar seleção sem divulgar obra revogada. |

**Evidência a buscar:** Consultar autorização vigente e histórico permitido.

**Alternativas de investigação:**

- Restringir versão obsoleta e atualizar seleção sem divulgar obra revogada.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Autores aprovam seleção e meio; retiradas respeitadas.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

## A Casa dos Dois Sobrenomes — Costa Sul

**Registrador candidato:** Lora Dois-Registros — Orc registradora doméstica (proposta). Maneirismo: Usa duas margens de cores diferentes. Objetivo: Preservar escolhas de núcleos familiares. Contradição: Confunde equivalência de registro com igualdade material.

**Retomados:** Dora Dois-Fardos (`pessoa:xcvii:sobrenomes:1`); Bara Dois-Remendos (`pessoa:xcvi:sobrenomes:1`).

### Guarda das Duas Bordas

**ID:** `modelo_registro:xcviii:sobrenomes:1` · **Categoria:** custodia · **Trilha:** material.

**Fluxo:** Duas bordas em volumes distintos (`fluxo:xcvii:sobrenomes:1`). **Demanda:** Duas bordas, uma mesa (`demanda:xciv:sobrenomes:1`).

**Suporte visual candidato:** Ficha de bordas alternadas sem brasão.

**Campos específicos:** `contribuicao_declarada`, `responsavel_pela_guarda`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-SOBRENOMES-1

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Uma contribuição registrada é tratada como propriedade da mesa. |
| 2 | pendente_de_conferencia | Distinguir origem da contribuição de titularidade não estabelecida. |

**Evidência a buscar:** Consultar acordo de uso e guarda sem inferir herança.

**Alternativas de investigação:**

- Distinguir origem da contribuição de titularidade não estabelecida.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Usuários aceitam uso e solução avaliada sem definir titularidade.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

### Recibo da Amostra sem Baú

**ID:** `modelo_registro:xcviii:sobrenomes:2` · **Categoria:** recibo · **Trilha:** material.

**Fluxo:** O estojo que não leva o baú (`fluxo:xcvii:sobrenomes:2`). **Demanda:** O brasão que não entrou (`demanda:xciv:sobrenomes:2`).

**Suporte visual candidato:** Estojo desenhado com conteúdo abstrato.

**Campos específicos:** `amostra_externa_autorizada`, `escopo_da_intervencao`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-SOBRENOMES-2

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Parente inclui no recibo pertences que não foram entregues. |
| 2 | pendente_de_conferencia | Corrigir o escopo; manter baú e conteúdo fora do documento. |

**Evidência a buscar:** Confirmar amostras efetivamente autorizadas no cenário.

**Alternativas de investigação:**

- Corrigir o escopo; manter baú e conteúdo fora do documento.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Titular aprova intervenção ou alternativa; conteúdo privado.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

## Catedral do Limo Paciente — Mar de Sangue

**Registrador candidato:** Varr Voluta-de-Ficha — Abissal marinho, registrador de representações (proposta). Maneirismo: Interrompe espirais no fim da margem. Objetivo: Separar registro de compromisso religioso. Contradição: Discute o significado dos sinais por muito tempo.

**Retomados:** Vrel Voluta-de-Guarda (`pessoa:xcvii:limo:1`); Vorr Voluta-de-Retorno (`pessoa:xcvi:limo:1`).

### Guarda da Voluta em Outro Meio

**ID:** `modelo_registro:xcviii:limo:1` · **Categoria:** custodia · **Trilha:** material.

**Fluxo:** A voluta em suporte independente (`fluxo:xcvii:limo:1`). **Demanda:** Uma espiral para a assembleia (`demanda:xciv:limo:1`).

**Suporte visual candidato:** Espiral aberta em suporte inerte a definir.

**Campos específicos:** `meio_avaliado`, `limite_de_guarda`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-LIMO-1

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Um devoto descreve guarda de ornamento como profissão de fé. |
| 2 | pendente_de_conferencia | Registrar guarda temporária ou recusa, não adesão religiosa. |

**Evidência a buscar:** Conferir finalidade e autorização sem inferir rito.

**Alternativas de investigação:**

- Registrar guarda temporária ou recusa, não adesão religiosa.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Participantes aceitam apresentação sem adesão compulsória.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

### As Duas Faces Autorizadas

**ID:** `modelo_registro:xcviii:limo:2` · **Categoria:** versao · **Trilha:** informacao.

**Fluxo:** A segunda face em outra voz (`fluxo:xcvii:limo:2`). **Demanda:** A segunda face que falta (`demanda:xciv:limo:2`).

**Suporte visual candidato:** Duas áreas expressivas independentes em meio a definir.

**Campos específicos:** `versao_da_interpretacao`, `permissao_de_atribuicao`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-LIMO-2

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Uma face ausente é preenchida como se fosse texto do autor. |
| 2 | pendente_de_conferencia | Marcar lacuna; não reconstruir interpretação ausente como fato. |

**Evidência a buscar:** Consultar versão consentida, respeitando ausência e autoria.

**Alternativas de investigação:**

- Marcar lacuna; não reconstruir interpretação ausente como fato.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Versões autorizadas apresentadas sem validar verdade sobrenatural.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

## Conselho dos Corais Livres — Águas Azuis

**Registrador candidato:** Nara Ramo-de-Ficha — Tritã registradora de obras inertes (proposta). Maneirismo: Desenha ramos com centro aberto. Objetivo: Distinguir representação e extração. Contradição: Desconfia até de materiais inertes.

**Retomados:** Sira Ramo-de-Volume (`pessoa:xcvii:corais:1`); Neri Ramo-de-Retorno (`pessoa:xcvi:corais:1`).

### Relação dos Ramos sem Colheita

**ID:** `modelo_registro:xcviii:corais:1` · **Categoria:** proveniencia · **Trilha:** material.

**Fluxo:** Os ramos que não se quebram por decreto (`fluxo:xcvii:corais:1`). **Demanda:** O ramo que basta em desenho (`demanda:xciv:corais:1`).

**Suporte visual candidato:** Roseta aberta em representação inerte.

**Campos específicos:** `origem_nao_viva`, `compatibilidade_do_meio`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-CORAIS-1

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Etiqueta de maquete é usada para justificar retirada de coral vivo. |
| 2 | pendente_de_conferencia | Manter peça pendente ou optar por representação inerte. |

**Evidência a buscar:** Conferir origem e material avaliados, sem extração.

**Alternativas de investigação:**

- Manter peça pendente ou optar por representação inerte.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Artistas aceitam meio e origem verificados, sem coral vivo.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

### Termo de Guarda do Contorno

**ID:** `modelo_registro:xcviii:corais:2` · **Categoria:** custodia · **Trilha:** material.

**Fluxo:** O contorno de volta ao autor (`fluxo:xcvii:corais:2`). **Demanda:** A moldura sem dono de mentira (`demanda:xciv:corais:2`).

**Suporte visual candidato:** Contorno de moldura com duas margens.

**Campos específicos:** `autorizacao_de_exposicao`, `condicao_de_devolucao`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-CORAIS-2

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Intermediário registra consignação recusada como aquisição. |
| 2 | pendente_de_conferencia | Corrigir estado da consignação; devolver conforme autorização, sem declarar transferência. |

**Evidência a buscar:** Consultar autorização de guarda e aceite efetivo da proposta.

**Alternativas de investigação:**

- Corrigir estado da consignação; devolver conforme autorização, sem declarar transferência.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Autor aceita condições explícitas; eventual entrega só vale se ocorrer.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

## O Ateliê das Máscaras Legíveis — Shadar

**Registrador candidato:** Sela Avesso-de-Ficha — Humana subjugada, registradora de encomendas (proposta). Maneirismo: Mostra a face interna dos rascunhos. Objetivo: Reconhecer trabalho sem expor autoria protegida. Contradição: Subestima o poder de censura.

**Retomados:** Mera Avesso-de-Fardo (`pessoa:xcvii:mascaras:1`); Ema Avesso-de-Retorno (`pessoa:xcvi:mascaras:1`).

### Memória das Mãos no Fardo

**ID:** `modelo_registro:xcviii:mascaras:1` · **Categoria:** memoria_trabalho · **Trilha:** material.

**Fluxo:** O fardo que não apaga as mãos (`fluxo:xcvii:mascaras:1`). **Demanda:** Um assento que paga as mãos (`demanda:xciv:mascaras:1`).

**Suporte visual candidato:** Faixas de costura com autoria opcional reservada.

**Campos específicos:** `trabalho_declarado`, `credito_autorizado`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-MASCARAS-1

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Patrono apaga preparação têxtil da relação de serviços. |
| 2 | pendente_de_conferencia | Registrar trabalho demonstrado e divergência de remuneração; proteger identidades. |

**Evidência a buscar:** Comparar relatos e condições de trabalho autorizados.

**Alternativas de investigação:**

- Registrar trabalho demonstrado e divergência de remuneração; proteger identidades.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Condições aceitas livremente pelas trabalhadoras; execução verificada se iniciada.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

### Ficha do Bastidor Pendente

**ID:** `modelo_registro:xcviii:mascaras:2` · **Categoria:** condicao · **Trilha:** material.

**Fluxo:** O bastidor de retorno pendente (`fluxo:xcvii:mascaras:2`). **Demanda:** O bastidor antes do baile (`demanda:xciv:mascaras:2`).

**Suporte visual candidato:** Cartão de emendas aparentes e marca de pendência.

**Campos específicos:** `decisao_de_condicao`, `escopo_de_reparo`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-MASCARAS-2

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Peça entregue sem decisão de condição é marcada como liberada. |
| 2 | pendente_de_conferencia | Manter pendente até decisão verificável; recibo não libera. |

**Evidência a buscar:** Consultar avaliação competente e identificação do componente.

**Alternativas de investigação:**

- Manter pendente até decisão verificável; recibo não libera.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Responsáveis confirmam reparo avaliado ou alternativa compatível.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

## As Forjas de Cinza Fria — Thargrid

**Registrador candidato:** Runa Cinza-de-Ficha — Anã registradora de condições (proposta). Maneirismo: Anota lacunas antes de resultados. Objetivo: Evitar que uma lista autorize uso por si. Contradição: Revisa registros até atrasar decisões.

**Retomados:** Dorn Cinza-de-Guarda (`pessoa:xcvii:forjas:1`); Borin Cinza-de-Triagem (`pessoa:xcvi:forjas:1`).

### Registro do Suporte Ainda Não Liberado

**ID:** `modelo_registro:xcviii:forjas:1` · **Categoria:** condicao · **Trilha:** material.

**Fluxo:** O suporte em espera de avaliação (`fluxo:xcvii:forjas:1`). **Demanda:** O suporte que espera (`demanda:xciv:forjas:1`).

**Suporte visual candidato:** Quadro de estados com margem para evidência.

**Campos específicos:** `parecer_de_condicao`, `finalidade_avaliada`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-FORJAS-1

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Suporte pendente aparece como pronto após movimentação. |
| 2 | pendente_de_conferencia | Manter restrição; corrigir classificação somente com avaliação documentada. |

**Evidência a buscar:** Conferir parecer específico e responsável competente.

**Alternativas de investigação:**

- Manter restrição; corrigir classificação somente com avaliação documentada.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Responsável competente registra decisão verificável.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

### Memória das Aprovações Não Herdadas

**ID:** `modelo_registro:xcviii:forjas:2` · **Categoria:** versao · **Trilha:** informacao.

**Fluxo:** O quadro que chega sem aprovação falsa (`fluxo:xcvii:forjas:2`). **Demanda:** O quadro que diz ainda não (`demanda:xciv:forjas:2`).

**Suporte visual candidato:** Campos paralelos de estado e evidência.

**Campos específicos:** `versao_do_quadro`, `referencia_da_decisao`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-FORJAS-2

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Uma revisão gráfica muda pendência para aprovação. |
| 2 | pendente_de_conferencia | Restaurar distinção entre quadro e parecer; registrar correção. |

**Evidência a buscar:** Comparar versão autorizada com decisão técnica de origem.

**Alternativas de investigação:**

- Restaurar distinção entre quadro e parecer; registrar correção.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Equipe distingue estado de evidência; quadro não aprova componentes.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

## Pouso da Panela Retornada — Grama-Cortada

**Registrador candidato:** Pira Tacho-de-Ficha — Hobbit registradora de utensílios (proposta). Maneirismo: Desenha pequenas colheres nas margens. Objetivo: Evitar que hospitalidade dependa de documentos excessivos. Contradição: Transforma cada recibo em um causo.

**Retomados:** Polo Tacho-de-Volume (`pessoa:xcvii:panela:1`); Bela Tacho-de-Reparo (`pessoa:xcvi:panela:1`).

### Relação do Banco de Duas Histórias

**ID:** `modelo_registro:xcviii:panela:1` · **Categoria:** inventario · **Trilha:** material.

**Fluxo:** O banco que chega por partes (`fluxo:xcvii:panela:1`). **Demanda:** O banco para uma visita diferente (`demanda:xciv:panela:1`).

**Suporte visual candidato:** Contornos arredondados de peças de banco.

**Campos específicos:** `modelo_de_componente`, `compatibilidade_avaliada`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-PANELA-1

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Componentes de modelos diferentes aparecem sob uma única identificação. |
| 2 | pendente_de_conferencia | Separar grupos incompatíveis; não confirmar montagem ou carga. |

**Evidência a buscar:** Conferir desenho autorizado e condição de cada componente.

**Alternativas de investigação:**

- Separar grupos incompatíveis; não confirmar montagem ou carga.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Visitantes e anfitriões aceitam solução compatível verificada.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

### Ficha da Tigela Fora da Sopa

**ID:** `modelo_registro:xcviii:panela:2` · **Categoria:** condicao · **Trilha:** material.

**Fluxo:** A tigela que não volta à sopa (`fluxo:xcvii:panela:2`). **Demanda:** A tigela que voltou rachada (`demanda:xciv:panela:2`).

**Suporte visual candidato:** Desenho de tigela com campo de finalidade.

**Campos específicos:** `rejeicao_para_uso`, `uso_alternativo_avaliado`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-PANELA-2

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Recipiente rejeitado é listado como utensílio alimentar novo. |
| 2 | pendente_de_conferencia | Segregar item para uso não avaliado; não declarar higiene ou reaproveitamento. |

**Evidência a buscar:** Consultar decisão de condição e finalidade da avaliação.

**Alternativas de investigação:**

- Segregar item para uso não avaliado; não declarar higiene ou reaproveitamento.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Objeto compatível disponibilizado por acordo e avaliação.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

## Porto da Trégua Quebrada — Ilhas da Costa Sul

**Registrador candidato:** Taru Casco-de-Ficha — Tortle registrador de procedências e instrumentos (proposta). Maneirismo: Desenha horizontes sem direção. Objetivo: Distinguir relato, recibo e prova. Contradição: Confia demais em marcas bonitas.

**Retomados:** Mira Casco-de-Volume (`pessoa:xcvii:porto:1`); Talo Casco-de-Retorno (`pessoa:xcvi:porto:1`).

### Recibo da Balança sem Selo

**ID:** `modelo_registro:xcviii:porto:1` · **Categoria:** recibo · **Trilha:** material.

**Fluxo:** A balança sem certificado de viagem (`fluxo:xcvii:porto:1`). **Demanda:** A balança de duas versões (`demanda:xciv:porto:1`).

**Suporte visual candidato:** Dois pratos desenhados com campos de recepção.

**Campos específicos:** `referencia_de_avaliacao`, `limite_do_recebimento`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-PORTO-1

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Recebimento é apresentado como certificado de calibração. |
| 2 | pendente_de_conferencia | Registrar guarda e condição observada, não validar medição. |

**Evidência a buscar:** Conferir parecer e escopo do recebimento separadamente.

**Alternativas de investigação:**

- Registrar guarda e condição observada, não validar medição.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Método e medida verificados ou negociação independe deles.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

### Caderno do Naufrágio Não Provado

**ID:** `modelo_registro:xcviii:porto:2` · **Categoria:** proveniencia · **Trilha:** informacao.

**Fluxo:** O relato que não vira mapa (`fluxo:xcvii:porto:2`). **Demanda:** A vela de origem incerta (`demanda:xciv:porto:2`).

**Suporte visual candidato:** Motivo de vela sem mapa ou coordenadas.

**Campos específicos:** `alegacao_de_origem`, `evidencia_autorizada`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-PORTO-2

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Uma narrativa de naufrágio aparece como procedência comprovada. |
| 2 | pendente_de_conferencia | Reclassificar relato como não verificado; preservar informação privada. |

**Evidência a buscar:** Comparar evidência autorizada com alegação e lacunas.

**Alternativas de investigação:**

- Reclassificar relato como não verificado; preservar informação privada.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Declaração distingue alegação, evidência e lacuna, sem revelar rota.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

## O Tribunal das Pupilas Viradas — Mar de Sangue

**Registrador candidato:** Grell Olho-de-Ficha — Kuo-Toa registrador de imagens (proposta). Maneirismo: Desenha pupilas em direções divergentes. Objetivo: Separar ordem de volumes de hierarquia religiosa. Contradição: Debate cada símbolo de identificação.

**Retomados:** Grak Olho-de-Volume (`pessoa:xcvii:pupilas:1`); Kirr Olho-de-Retorno (`pessoa:xcvi:pupilas:1`).

### Relação das Pupilas sem Trono

**ID:** `modelo_registro:xcviii:pupilas:1` · **Categoria:** inventario · **Trilha:** material.

**Fluxo:** A mesa que chega sem lado sagrado (`fluxo:xcvii:pupilas:1`). **Demanda:** Uma mesa sem lado certo (`demanda:xciv:pupilas:1`).

**Suporte visual candidato:** Olhos estilizados com eixos diferentes.

**Campos específicos:** `motivo_do_componente`, `disposicao_consentida`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-PUPILAS-1

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Ordem da lista é interpretada como classificação de fiéis. |
| 2 | pendente_de_conferencia | Corrigir interpretação e preservar liberdade de participação. |

**Evidência a buscar:** Consultar disposição acordada e identificação física, sem inferir crença.

**Alternativas de investigação:**

- Corrigir interpretação e preservar liberdade de participação.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Participantes aceitam meio avaliado, posição não implica fé.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

### Recibo do Chapéu sem Profecia

**ID:** `modelo_registro:xcviii:pupilas:2` · **Categoria:** recibo · **Trilha:** material.

**Fluxo:** O chapéu de muitas caixas (`fluxo:xcvii:pupilas:2`). **Demanda:** O chapéu que não responde (`demanda:xciv:pupilas:2`).

**Suporte visual candidato:** Contorno cômico de chapéu com margem vazia.

**Campos específicos:** `natureza_ornamental`, `finalidade_da_apresentacao`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-PUPILAS-2

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Ornamento recebido é descrito como relíquia profética. |
| 2 | pendente_de_conferencia | Registrar representação ornamental, sem efeito mágico comprovado. |

**Evidência a buscar:** Verificar escopo da apresentação e natureza da peça.

**Alternativas de investigação:**

- Registrar representação ornamental, sem efeito mágico comprovado.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Autor aceita representação cômica sem efeito sobrenatural confirmado.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

## O Conclave das Letras Rasuradas — Garganta

**Registrador candidato:** Vira Margem-de-Ficha — Gnoma arquivista de versões (proposta). Maneirismo: Circula lacunas sem completá-las. Objetivo: Conservar divergência verificável. Contradição: Acumula variantes de pouco interesse.

**Retomados:** Vena Margem-de-Volume (`pessoa:xcvii:rasuras:1`); Dori Margem-de-Retorno (`pessoa:xcvi:rasuras:1`).

### Índice das Rasuras Autorizadas

**ID:** `modelo_registro:xcviii:rasuras:1` · **Categoria:** versao · **Trilha:** informacao.

**Fluxo:** A rasura que chega inteira (`fluxo:xcvii:rasuras:1`). **Demanda:** A palavra entre duas margens (`demanda:xciv:rasuras:1`).

**Suporte visual candidato:** Margens interrompidas e referências paralelas.

**Campos específicos:** `versao_comparada`, `escopo_de_consulta`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-RASURAS-1

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Uma lacuna é preenchida durante a cópia sem evidência. |
| 2 | pendente_de_conferencia | Criar revisão atribuída, manter lacuna se não resolvida. |

**Evidência a buscar:** Comparar versões autorizadas e distinguir hipótese de fonte.

**Alternativas de investigação:**

- Criar revisão atribuída, manter lacuna se não resolvida.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Comparação distingue versões, hipóteses e lacunas sem divulgar fonte privada.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

### Guarda do Atril sem Manuscrito

**ID:** `modelo_registro:xcviii:rasuras:2` · **Categoria:** custodia · **Trilha:** material.

**Fluxo:** Atril sem página escondida (`fluxo:xcvii:rasuras:2`). **Demanda:** Um atril para outra leitura (`demanda:xciv:rasuras:2`).

**Suporte visual candidato:** Contorno de apoio inclinado e área sem texto.

**Campos específicos:** `componente_autorizado`, `conteudo_textual_excluido`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-RASURAS-2

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | O apoio recebido é tratado como autorização para copiar manuscrito. |
| 2 | pendente_de_conferencia | Restringir conteúdo e corrigir escopo da guarda. |

**Evidência a buscar:** Conferir autorização de suporte e de conteúdo separadamente.

**Alternativas de investigação:**

- Restringir conteúdo e corrigir escopo da guarda.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Leitor confirma meio compatível avaliado.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

## As Salas do Favor Não Pago — Shadar

**Registrador candidato:** Eryn Broche-de-Ficha — Shadow fey registradora de propostas (proposta). Maneirismo: Deixa em branco o campo de aceitação. Objetivo: Distinguir consulta de obrigação. Contradição: Ainda valoriza documentos ornamentados.

**Retomados:** Neral Broche-de-Volume (`pessoa:xcvii:favor:1`); Vael Broche-de-Retorno (`pessoa:xcvi:favor:1`).

### Relação dos Assentos sem Título

**ID:** `modelo_registro:xcviii:favor:1` · **Categoria:** inventario · **Trilha:** material.

**Fluxo:** Os assentos sem cortejo (`fluxo:xcvii:favor:1`). **Demanda:** Dois bancos para uma conversa (`demanda:xciv:favor:1`).

**Suporte visual candidato:** Dois contornos equivalentes sem brasão.

**Campos específicos:** `finalidade_do_assento`, `condicao_avaliada`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-FAVOR-1

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Uma etiqueta atribui prioridade a aliados do patrono. |
| 2 | pendente_de_conferencia | Corrigir classificação; não transformar acabamento em direito de acesso. |

**Evidência a buscar:** Consultar necessidades e acordo de uso sem presumir cargo.

**Alternativas de investigação:**

- Corrigir classificação; não transformar acabamento em direito de acesso.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Condições aceitas e adequação verificada sem cargo inferido.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

### Registro da Proposta Recusada

**ID:** `modelo_registro:xcviii:favor:2` · **Categoria:** versao · **Trilha:** informacao.

**Fluxo:** A proposta que não viaja como dívida (`fluxo:xcvii:favor:2`). **Demanda:** A proposta que pode ser recusada (`demanda:xciv:favor:2`).

**Suporte visual candidato:** Campos separados para consulta e escolha.

**Campos específicos:** `estado_da_proposta`, `aceite_explicito`.

**Exemplo sintético — não ocorrido:** SIM-XCVIII-FAVOR-2

| Versão | Estado | Observação |
|---|---|---|
| 1 | divergente | Cópia de uma proposta recusada é usada para cobrar dívida. |
| 2 | pendente_de_conferencia | Corrigir versão e manter recusa; nenhum débito por mera consulta. |

**Evidência a buscar:** Conferir estado vigente e evidência de aceitação livre.

**Alternativas de investigação:**

- Corrigir versão e manter recusa; nenhum débito por mera consulta.
- Manter o registro em divergência e solicitar conferência autorizada.
- Recusar acesso indevido e registrar apenas a pendência no escopo permitido.

**Critério original da demanda:** Requerente compreende alternativas e escolhe livremente.

Sem estoque, recebimento, contrato, autoria ou condição efetivamente confirmados.

## Validação experimental

A lógica distingue autorização, identificação, versão, divergência, evidência, avaliação específica, recebimento e atendimento. Revisões exigem mesmo modelo e exemplar, novo ID, referência anterior e incremento unitário de versão.

- Sem autorização: restringir_acesso — passou.
- Exemplar sem identificação: identidade_pendente — passou.
- Cópia obsoleta: versao_pendente — passou.
- Divergência não resolvida: conferir_divergencia — passou.
- Alegação sem evidência: evidencia_pendente — passou.
- Condição sem avaliação específica: condicao_pendente — passou.
- Condição avaliada, sem recebimento: registro_conferido_sem_recebimento — passou.
- Registro não prova entrega: registro_conferido_sem_recebimento — passou.
- Entrega não atende demanda: recebimento_sem_atendimento — passou.
- Critério satisfeito: criterio_satisfeito_no_cenario_sintetico — passou.
- Continuidade válida: revisão aceita — passou.
- Versão saltada: revisão recusada — passou.
- Exemplar trocado: revisão recusada — passou.
- Anterior desconhecido: revisão recusada — passou.
- Modelo trocado: revisão recusada — passou.
- Identificador repetido: revisão recusada — passou.

172 identificadores locais únicos; 32 fluxos conferidos; 16 testes sintéticos aprovados. Não constituem playtest, auditoria de documentos históricos ou implementação de jogo.

## Princípios

- Modelo documental não é documento existente; exemplo sintético não é acontecimento.
- Identificar modelo, exemplar, unidade de manuseio, registro e versão separadamente.
- Registro de inventário não comprova saldo, disponibilidade ou propriedade.
- Recebimento não equivale a transferência, quitação, aprovação técnica ou atendimento.
- Origem alegada, evidência e conclusão são campos distintos.
- Condição exige avaliação específica à finalidade; etiqueta não valida segurança.
- Conservar revisão anterior no histórico autorizado, não substituir silenciosamente evidência.
- Revogação de acesso exige restringir cópias e não implica apagar todo histórico legítimo.
- Acesso privado não se amplia por recibo, guarda ou transporte.
- Suportes e marcas são direções artísticas, não alfabetos, escrita universal ou materiais confirmados.
- Não revelar refúgios, identidades protegidas ou segredos de mestre; abissais marinhos não são demônios.
- Sem homologar instituições, contratos, punições, falsificações ocorridas ou mecânicas de RPG.

## Limites

- Nenhuma ficha, estoque, exemplar, entrega, registro histórico, escrita regional ou instituição confirmada.
- Exemplos SIM-XCVIII são dados sintéticos para validação, isolados do cânone e de qualquer inventário real.
- Não presumir data, quantidade, custo, validade jurídica, autoria ou segurança; nenhum evento ocorreu.
- As salvaguardas de XCIV, XCVI e XCVII continuam aplicáveis. Não há implementação em motor de jogo.

## Próximo recorte

Ciclo XCIX sugerido: O que o povo contesta — divergências de guarda, autoria, condição, prioridade e procedência; mediação, testemunhos, evidências conflitantes, reparação e consequências condicionais. Conectar registros de XCVIII às demandas sem homologar leis, tribunais, acusações, culpas, punições ou acontecimentos.
