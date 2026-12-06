# Ciclo XCVII — O que o povo transporta

**Estado:** proposta editorial não homologada. [JSON](../data/propostas/o-que-o-povo-transporta-ciclo97.json). Fontes: [recuperação XCVI](O_QUE_O_POVO_REAPROVEITA_CICLO96.md), [produção XCV](O_QUE_O_POVO_TRANSFORMA_CICLO95.md), [demandas XCIV](O_QUE_O_POVO_PRECISA_CICLO94.md).

## Logística da Carcaça

32 fluxos, 25 materiais e 7 informacionais. 128 etapas funcionais, 25 retornos materiais e 7 revisões informacionais. Origem e destino representam papéis, não lugares confirmados. Unidades são propostas de manuseio ou informação, não exemplares ou embalagens testadas.

```mermaid
flowchart LR
 A[Preparação] --> B[Consolidação]
 B --> C[Transferência candidata]
 C --> D[Recebimento]
 D --> E{Demanda atendida?}
 E -- Não --> F[Reavaliar ou retornar]
 E -- Sim --> G[Atendimento verificado em cena]
 F --> A
```

## Catálogo

### A Aldeia das Corujas de Bronze — Garganta

**Organizador candidato:** Deni Asa-de-Carga — Gnoma das rochas, organizadora de remessas (proposta). Maneirismo: Desenha asas nas etiquetas. Objetivo: Priorizar peças de aprendizes. Contradição: Adora caixas complexas.

**Retomados:** Nix Asa-de-Retalho (`pessoa:xcvi:corujas:1`); Nero Bico-de-Gabarito (`pessoa:xcv:corujas:1`).

#### As caixas das asas partidas

**ID:** `fluxo:xcvii:corujas:1` · **Trilha:** material. **Circuito:** Asas de segunda montagem (`circuito:xcvi:corujas:1`). **Demanda:** Uma bancada para mãos pequenas (`demanda:xciv:corujas:1`).

**Unidade:** Caixa de aparas com divisórias candidatas. **Conteúdo candidato:** Aparas candidatas de bancada e ferragens retiradas.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Preparador de bancada | Separar madeira e ferragens por condição. Autorização, existência, condição e escopo verificados. |
| consolidacao | Deni Asa-de-Carga | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Deni Asa-de-Carga | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Artífice de maquetes | Conferir origem e finalidade de cada grupo. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Patrono quer misturar aparas avaliadas e pendentes.

**Alternativa local:** Preparar maquete no local autorizado.

**Retorno ou revisão:** Retornar sobras à guarda responsável por condição.

**Gancho:** Uma caixa contém desenho de bancada que ninguém encomendou.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Usuário e artífice aceitam solução efetivamente avaliada.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

#### O puxador que volta sozinho

**ID:** `fluxo:xcvii:corujas:2` · **Trilha:** material. **Circuito:** O puxador sem gaveta (`circuito:xcvi:corujas:2`). **Demanda:** O gaveteiro que não fecha (`demanda:xciv:corujas:2`).

**Unidade:** Estojo de componentes identificado. **Conteúdo candidato:** Puxadores e componentes de gaveteiro autorizado.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Responsável pelo gaveteiro | Identificar componente sem registrar conteúdo privado. Autorização, existência, condição e escopo verificados. |
| consolidacao | Deni Asa-de-Carga | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Deni Asa-de-Carga | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Reparador autorizado | Conferir identidade e manter pendência até avaliação. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Etiqueta de pronta contradiz condição registrada.

**Alternativa local:** Avaliar no local sem movimentar guarda.

**Retorno ou revisão:** Devolver componente avaliado ou segregar rejeitado.

**Gancho:** Dois puxadores iguais têm etiquetas trocadas.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Responsável confirma reparo ou alternativa que conserva função.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

### As Toldas da Última Colheita — Rio Ancestral

**Organizador candidato:** Luma Trama-de-Fardo — Goblin organizadora de volumes têxteis (proposta). Maneirismo: Dobra amostras antes de anotar. Objetivo: Fazer materiais de partilha chegarem a quem necessita. Contradição: Confunde beleza e adequação.

**Retomados:** Tana Trama-de-Retorno (`pessoa:xcvi:toldas:1`); Lena Retalho-de-Trama (`pessoa:xcv:toldas:1`).

#### Cestos de fibras separadas

**ID:** `fluxo:xcvii:toldas:1` · **Trilha:** material. **Circuito:** O cesto que ganha outra borda (`circuito:xcvi:toldas:1`). **Demanda:** Um cesto para cada escolha (`demanda:xciv:toldas:1`).

**Unidade:** Feixe de fibras ou cesto candidato. **Conteúdo candidato:** Fibras remanescentes e borda de cesto autorizado.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Trançadeira | Agrupar fibras por origem e finalidade, separar rejeitadas. Autorização, existência, condição e escopo verificados. |
| consolidacao | Luma Trama-de-Fardo | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Luma Trama-de-Fardo | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Organizador de partilha | Conferir integridade e destino não alimentar quando aplicável. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Doador reserva volume aos parentes.

**Alternativa local:** Preparar trama no local do material autorizado.

**Retorno ou revisão:** Retornar recipiente e sobras avaliadas por acordo.

**Gancho:** Etiqueta de doação disputa espaço com etiqueta de propriedade.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Usuários aceitam separação e recursos verificados.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

#### O fardo sem genealogia

**ID:** `fluxo:xcvii:toldas:2` · **Trilha:** material. **Circuito:** Retalho sem sobrenome (`circuito:xcvi:toldas:2`). **Demanda:** O remendo que ninguém reconhece (`demanda:xciv:toldas:2`).

**Unidade:** Invólucro têxtil de remendos. **Conteúdo candidato:** Retalhos de reparo autorizado.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Remendadora | Identificar por código de trabalho sem sobrenome obrigatório. Autorização, existência, condição e escopo verificados. |
| consolidacao | Luma Trama-de-Fardo | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Luma Trama-de-Fardo | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Usuária autorizada | Confirmar autorização e compatibilidade. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Comprador exige história dos tecidos.

**Alternativa local:** Levar apenas amostra autorizada ou reparar localmente.

**Retorno ou revisão:** Devolver retalhos ao titular ou segregar.

**Gancho:** Motivo do tecido identifica alguém que prefere não ser exposto.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Reparo avaliado e aceito, sem identidade divulgada.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

### Cooperativa do Nó Desfeito — Foz

**Organizador candidato:** Davi Nó-de-Caixa — Humano organizador de módulos (proposta). Maneirismo: Prefere etiquetas substituíveis. Objetivo: Consolidar remessas sem criar dívida. Contradição: Agrupa volumes incompatíveis.

**Retomados:** Jari Ponta-de-Retorno (`pessoa:xcvi:no:1`); Pera Nó-de-Medida (`pessoa:xcv:no:1`).

#### Módulos sem dono de passagem

**ID:** `fluxo:xcvii:no:1` · **Trilha:** material. **Circuito:** Mostruário que muda de forma (`circuito:xcvi:no:1`). **Demanda:** Espaço para as mãos anônimas (`demanda:xciv:no:1`).

**Unidade:** Conjunto de painéis independentes. **Conteúdo candidato:** Módulos de exposição desocupados com autorização.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Responsável pela exposição | Separar painéis por montagem, condição e autorização. Autorização, existência, condição e escopo verificados. |
| consolidacao | Davi Nó-de-Caixa | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Davi Nó-de-Caixa | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Montador autorizado | Conferir painéis e usos aceitos pelos autores. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Credor tenta reter módulo comum como garantia.

**Alternativa local:** Reconfigurar exposição no local.

**Retorno ou revisão:** Retornar módulos desocupados à guarda acordada.

**Gancho:** Credor apresenta lista de caixas como título de propriedade.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Autores controlam exposição e suporte é avaliado.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

#### A ordem que acompanha a bancada

**ID:** `fluxo:xcvii:no:2` · **Trilha:** informacao. **Circuito:** A fila que se reescreve (`circuito:xcvi:no:2`). **Demanda:** A oficina sem fila infinita (`demanda:xciv:no:2`).

**Unidade:** Registro de versão em meio indefinido. **Conteúdo candidato:** Plano autorizado de uso de bancada.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Organizador de trabalho | Transmitir versão autorizada sem cadastro de devedores. Autorização, existência, condição e escopo verificados. |
| consolidacao | Davi Nó-de-Caixa | Agrupar somente versões e permissões compatíveis. Identificação, compatibilidade e meio avaliados. |
| transferencia | Davi Nó-de-Caixa | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Trabalhadores participantes | Confirmar versão, destinatário e recebimento. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Fornecedor exige solicitações privadas integrais.

**Alternativa local:** Discutir plano diretamente em meio consentido.

**Retorno ou revisão:** Restringir versão desatualizada conforme autorização.

**Gancho:** Dois grupos recebem versões incompatíveis da ordem de uso.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Acordo aceito; conflitos remanescentes explícitos.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

### Cidadela das Gemas Silenciosas — Thargrid

**Organizador candidato:** Oru Faceta-de-Volume — Svirfneblin organizador de materiais (proposta). Maneirismo: Desenha cada face do recipiente. Objetivo: Distinguir ornamento e minério. Contradição: Insiste em embalagens poligonais.

**Retomados:** Vira Faceta-de-Resto (`pessoa:xcvi:gemas:1`); Dera Faceta-de-Gabarito (`pessoa:xcv:gemas:1`).

#### As facetas em compartimentos

**ID:** `fluxo:xcvii:gemas:1` · **Trilha:** material. **Circuito:** Faceta de uma segunda mesa (`circuito:xcvi:gemas:1`). **Demanda:** A mesa que cabe no desenho (`demanda:xciv:gemas:1`).

**Unidade:** Bandeja compartimentada candidata. **Conteúdo candidato:** Fragmentos inertes de superfícies e acabamentos candidatos.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Preparador de superfícies | Separar fragmentos inertes por condição e finalidade. Autorização, existência, condição e escopo verificados. |
| consolidacao | Oru Faceta-de-Volume | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Oru Faceta-de-Volume | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Modelador | Conferir origem e integridade, avaliar novo uso. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Negociante mistura fragmentos e supostas gemas.

**Alternativa local:** Usar desenho ou amostra local autorizada.

**Retorno ou revisão:** Retornar fragmentos não aceitos à triagem.

**Gancho:** Amostra comum recebe marca de gema preciosa.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Usuário e responsável aprovam solução avaliada.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

#### A escultura sem promessa de luz

**ID:** `fluxo:xcvii:gemas:2` · **Trilha:** material. **Circuito:** A lanterna que vira escultura (`circuito:xcvi:gemas:2`). **Demanda:** O brilho que não se compra (`demanda:xciv:gemas:2`).

**Unidade:** Invólucro rígido conceitual. **Conteúdo candidato:** Corpo ornamental da faceta pálida, caso existente.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Ornamentista | Avaliar suporte para acabamento, sem prometer proteção. Autorização, existência, condição e escopo verificados. |
| consolidacao | Oru Faceta-de-Volume | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Oru Faceta-de-Volume | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Responsável pela mostra | Confirmar condição e descrição ornamental. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Cliente exige equipamento luminoso funcional.

**Alternativa local:** Apresentar maquete ou desenho autorizado.

**Retorno ou revisão:** Devolver corpo ornamental não aceito para avaliação.

**Gancho:** Destinatário preparou exposição dependente de luz inexistente.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Autores e público apreciam obra em meio verificado, sem brilho inventado.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

### Oratório das Raízes Sem Nome — Ironwood

**Organizador candidato:** Fara Folha-de-Feixe — Elfa coordenadora de materiais inertes (proposta). Maneirismo: Pergunta a origem antes do volume. Objetivo: Evitar extração para suprir remessas. Contradição: Prefere recusar a investigar.

**Retomados:** Neri Folha-de-Reparo (`pessoa:xcvi:raizes:1`); Eri Raiz-de-Molde (`pessoa:xcv:raizes:1`).

#### O feixe que não corta raízes

**ID:** `fluxo:xcvii:raizes:1` · **Trilha:** material. **Circuito:** A madeira que já teve uma vida (`circuito:xcvi:raizes:1`). **Demanda:** A raiz que não precisa morrer (`demanda:xciv:raizes:1`).

**Unidade:** Feixe de madeira inerte avaliada. **Conteúdo candidato:** Aparas de madeira de origem verificada, se houver.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Responsável pela origem | Identificar origem e segregar material desconhecido. Autorização, existência, condição e escopo verificados. |
| consolidacao | Fara Folha-de-Feixe | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Fara Folha-de-Feixe | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Artesã de suportes | Confirmar origem verificável e adequação. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Patrono oferece matéria viva.

**Alternativa local:** Reusar suporte autorizado ou redesenhar.

**Retorno ou revisão:** Retornar aparas não usadas à guarda avaliada.

**Gancho:** Proposta inclui ramo de origem obscura.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Solução compatível e origem verificadas, nenhum organismo incorporado.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

#### O apoio que viaja por escolha

**ID:** `fluxo:xcvii:raizes:2` · **Trilha:** material. **Circuito:** A almofada de outra forma (`circuito:xcvi:raizes:2`). **Demanda:** Descanso em outra forma (`demanda:xciv:raizes:2`).

**Unidade:** Invólucro de tecido e enchimento. **Conteúdo candidato:** Tecido ou enchimento autorizado de apoio de repouso.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Responsável pelo apoio | Separar material avaliado e pendente, sem presumir higiene. Autorização, existência, condição e escopo verificados. |
| consolidacao | Fara Folha-de-Feixe | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Fara Folha-de-Feixe | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Pessoa interessada e adaptador | Confirmar preferência, condição e compatibilidade. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Anfitrião exige aceitação sem consulta.

**Alternativa local:** Avaliar apoio local ou optar por nenhum.

**Retorno ou revisão:** Retornar material recusado sem impor uso.

**Gancho:** Destinatário prefere outra forma de repouso.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Pessoa aceita opção adequada após verificação.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

### O Velório dos que Aprenderam a Falar — Eldroth

**Organizador candidato:** Tera Fivela-de-Caixa — Morta-viva consciente, organizadora de exposições (proposta). Maneirismo: Reserva espaço para título futuro. Objetivo: Circular obras sem aprisionar autores a biografias. Contradição: Protege molduras demais.

**Retomados:** Ivo Fivela-de-Retorno (`pessoa:xcvi:velorio:1`); Maro Fivela-de-Molde (`pessoa:xcv:velorio:1`).

#### As molduras dos dias seguintes

**ID:** `fluxo:xcvii:velorio:1` · **Trilha:** material. **Circuito:** Moldura de um novo amanhã (`circuito:xcvi:velorio:1`). **Demanda:** Uma moldura para depois (`demanda:xciv:velorio:1`).

**Unidade:** Suporte de bordas independentes. **Conteúdo candidato:** Bordas de molduras autorizadas.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Restaurador | Separar bordas de imagem e preservar autorização. Autorização, existência, condição e escopo verificados. |
| consolidacao | Tera Fivela-de-Caixa | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Tera Fivela-de-Caixa | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Autor ou montador autorizado | Conferir encaixe, condição e autorização de exposição. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Colecionador exige retrato privado.

**Alternativa local:** Enviar desenho autorizado ou exibir sem moldura.

**Retorno ou revisão:** Devolver moldura sem reter obra.

**Gancho:** Moldura vazia é interpretada como evidência de furto.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Reno escolhe meio compatível e mantém controle da obra.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

#### A mostra que muda de lista

**ID:** `fluxo:xcvii:velorio:2` · **Trilha:** informacao. **Circuito:** O programa que pode esquecer (`circuito:xcvi:velorio:2`). **Demanda:** A mostra de quem mudou de ideia (`demanda:xciv:velorio:2`).

**Unidade:** Lista autorizada em meio indefinido. **Conteúdo candidato:** Seleção consentida de uma mostra.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Curador | Compartilhar versão vigente, retirar obras revogadas. Autorização, existência, condição e escopo verificados. |
| consolidacao | Tera Fivela-de-Caixa | Agrupar somente versões e permissões compatíveis. Identificação, compatibilidade e meio avaliados. |
| transferencia | Tera Fivela-de-Caixa | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Responsável pela apresentação | Confirmar lista e autorização por obra. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Patrono insiste em obra retirada.

**Alternativa local:** Reconfirmar seleção diretamente com autores.

**Retorno ou revisão:** Restringir circulação de versão antiga.

**Gancho:** Obra retirada aparece em lista desatualizada.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Autores aprovam seleção e meio; retiradas respeitadas.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

### A Casa dos Dois Sobrenomes — Costa Sul

**Organizador candidato:** Dora Dois-Fardos — Orc organizadora de pertences (proposta). Maneirismo: Separa as duas bordas de cada encomenda. Objetivo: Preservar bens comuns. Contradição: Organiza por simetria demais.

**Retomados:** Bara Dois-Remendos (`pessoa:xcvi:sobrenomes:1`); Daro Dois-Gabaritos (`pessoa:xcv:sobrenomes:1`).

#### Duas bordas em volumes distintos

**ID:** `fluxo:xcvii:sobrenomes:1` · **Trilha:** material. **Circuito:** Bordas que sobrevivem à mesa (`circuito:xcvi:sobrenomes:1`). **Demanda:** Duas bordas, uma mesa (`demanda:xciv:sobrenomes:1`).

**Unidade:** Conjunto de acabamentos identificados. **Conteúdo candidato:** Acabamentos e encaixes retirados de mesa autorizada.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Artesão de mesa | Separar por função e acabamento, não genealogia. Autorização, existência, condição e escopo verificados. |
| consolidacao | Dora Dois-Fardos | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Dora Dois-Fardos | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Responsáveis pelo uso comum | Conferir autorização e compatibilidade. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Família reivindica toda remessa pela contribuição.

**Alternativa local:** Acabamento local sem transferir bens comuns.

**Retorno ou revisão:** Retornar recusados segundo acordo.

**Gancho:** Marca da borda é confundida com título sobre a mesa.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Usuários aceitam uso e solução avaliada sem definir titularidade.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

#### O estojo que não leva o baú

**ID:** `fluxo:xcvii:sobrenomes:2` · **Trilha:** material. **Circuito:** Baú com passado preservado (`circuito:xcvi:sobrenomes:2`). **Demanda:** O brasão que não entrou (`demanda:xciv:sobrenomes:2`).

**Unidade:** Estojo de amostras de acabamento. **Conteúdo candidato:** Amostras de acabamento de baú particular.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Titular autorizado | Levar apenas amostras consentidas, sem abrir baú. Autorização, existência, condição e escopo verificados. |
| consolidacao | Dora Dois-Fardos | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Dora Dois-Fardos | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Restaurador | Confirmar limites e privacidade. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Parente exige incluir pertences privados.

**Alternativa local:** Avaliar exterior no local.

**Retorno ou revisão:** Devolver amostras e restringir dados privados.

**Gancho:** Familiar tenta inserir brasão não autorizado.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Titular aprova intervenção ou alternativa; conteúdo privado.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

### Catedral do Limo Paciente — Mar de Sangue

**Organizador candidato:** Vrel Voluta-de-Guarda — Abissal marinho organizador de apresentações (proposta). Maneirismo: Desenha espirais separadas. Objetivo: Circular representações sem prometer travessia. Contradição: Subestima diferenças entre meios.

**Retomados:** Vorr Voluta-de-Retorno (`pessoa:xcvi:limo:1`); Aven Voluta-de-Gabarito (`pessoa:xcv:limo:1`).

#### A voluta em suporte independente

**ID:** `fluxo:xcvii:limo:1` · **Trilha:** material. **Circuito:** A espiral que muda de suporte (`circuito:xcvi:limo:1`). **Demanda:** Uma espiral para a assembleia (`demanda:xciv:limo:1`).

**Unidade:** Suporte de representação candidato. **Conteúdo candidato:** Placa inerte autorizada ou maquete de voluta.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Artista de voluta | Avaliar meio e manuseio sem presumir vedação ou flutuabilidade. Autorização, existência, condição e escopo verificados. |
| consolidacao | Vrel Voluta-de-Guarda | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Vrel Voluta-de-Guarda | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Organizador de assembleia | Conferir condição e compatibilidade no destino. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Mudança de meio não avaliada.

**Alternativa local:** Apresentar em meio já compatível ou dispensar peça.

**Retorno ou revisão:** Retornar suporte sem descarte no mar.

**Gancho:** Devoto exige que transporte seja rito.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Participantes aceitam apresentação sem adesão compulsória.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

#### A segunda face em outra voz

**ID:** `fluxo:xcvii:limo:2` · **Trilha:** informacao. **Circuito:** A face que pode voltar (`circuito:xcvi:limo:2`). **Demanda:** A segunda face que falta (`demanda:xciv:limo:2`).

**Unidade:** Versão em meio expressivo autorizado. **Conteúdo candidato:** Versões consentidas de interpretação.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Autor da interpretação | Transmitir versões separadas com atribuição consentida. Autorização, existência, condição e escopo verificados. |
| consolidacao | Vrel Voluta-de-Guarda | Agrupar somente versões e permissões compatíveis. Identificação, compatibilidade e meio avaliados. |
| transferencia | Vrel Voluta-de-Guarda | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Organizador de apresentação | Confirmar vigência das autorizações. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Patrono exige suprimir versão rival.

**Alternativa local:** Apresentações independentes.

**Retorno ou revisão:** Atualizar versão ou restringir cópia revogada.

**Gancho:** Pedem ao mensageiro que invente a versão ausente.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Versões autorizadas apresentadas sem validar verdade sobrenatural.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

### Conselho dos Corais Livres — Águas Azuis

**Organizador candidato:** Sira Ramo-de-Volume — Tritã organizadora de obras inertes (proposta). Maneirismo: Deixa centro vazio nas maquetes. Objetivo: Evitar extração viva. Contradição: Confunde beleza e estabilidade.

**Retomados:** Neri Ramo-de-Retorno (`pessoa:xcvi:corais:1`); Lera Ramo-de-Gabarito (`pessoa:xcv:corais:1`).

#### Os ramos que não se quebram por decreto

**ID:** `fluxo:xcvii:corais:1` · **Trilha:** material. **Circuito:** Ramos inertes de outra mostra (`circuito:xcvi:corais:1`). **Demanda:** O ramo que basta em desenho (`demanda:xciv:corais:1`).

**Unidade:** Conjunto de módulos inertes. **Conteúdo candidato:** Componentes não vivos de composição radial.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Modelador | Separar módulos, avaliar meio e suporte. Autorização, existência, condição e escopo verificados. |
| consolidacao | Sira Ramo-de-Volume | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Sira Ramo-de-Volume | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Montador de mostra | Conferir origem não viva e condição. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Patrono exige coral vivo.

**Alternativa local:** Usar desenho radial sem mover peça.

**Retorno ou revisão:** Retornar não aceitos à guarda autorizada.

**Gancho:** Oferta de remessa substitui maquete por coral verdadeiro.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Artistas aceitam meio e origem verificados, sem coral vivo.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

#### O contorno de volta ao autor

**ID:** `fluxo:xcvii:corais:2` · **Trilha:** material. **Circuito:** O contorno emprestado (`circuito:xcvi:corais:2`). **Demanda:** A moldura sem dono de mentira (`demanda:xciv:corais:2`).

**Unidade:** Invólucro de moldura independente. **Conteúdo candidato:** Moldura independente autorizada para reprodução.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Autor da reprodução | Delimitar guarda temporária e exibição. Autorização, existência, condição e escopo verificados. |
| consolidacao | Sira Ramo-de-Volume | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Sira Ramo-de-Volume | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Intermediário autorizado | Conferir condição e autorização. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Consignação recusada, intermediário retém suporte.

**Alternativa local:** Exibir diretamente ou cancelar envio.

**Retorno ou revisão:** Devolver ao responsável se permanência não autorizada.

**Gancho:** Moldura recusada aparece como propriedade do vendedor.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Autor aceita condições explícitas; eventual entrega só vale se ocorrer.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

### O Ateliê das Máscaras Legíveis — Shadar

**Organizador candidato:** Mera Avesso-de-Fardo — Humana subjugada organizadora de encomendas (proposta). Maneirismo: Marca o avesso das amostras. Objetivo: Preservar autoria e remuneração. Contradição: Subestima vigilância.

**Retomados:** Ema Avesso-de-Retorno (`pessoa:xcvi:mascaras:1`); Nara Avesso-de-Gabarito (`pessoa:xcv:mascaras:1`).

#### O fardo que não apaga as mãos

**ID:** `fluxo:xcvii:mascaras:1` · **Trilha:** material. **Circuito:** O luxo feito de retalhos (`circuito:xcvi:mascaras:1`). **Demanda:** Um assento que paga as mãos (`demanda:xciv:mascaras:1`).

**Unidade:** Invólucro de painéis têxteis. **Conteúdo candidato:** Retalhos de revestimento e acabamento autorizado.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Costureiras autorizadas | Separar painéis e amostras privadas, preservar créditos autorizados. Autorização, existência, condição e escopo verificados. |
| consolidacao | Mera Avesso-de-Fardo | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Mera Avesso-de-Fardo | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Responsável pela aplicação | Conferir condição e condições de trabalho. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Patrono reivindica sobras e preparação gratuita.

**Alternativa local:** Reduzir escopo ou adiar sem expor amostra privada.

**Retorno ou revisão:** Retornar retalhos conforme acordo.

**Gancho:** Destinatário exige retirar todas as marcas de autoria.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Condições aceitas livremente pelas trabalhadoras; execução verificada se iniciada.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

#### O bastidor de retorno pendente

**ID:** `fluxo:xcvii:mascaras:2` · **Trilha:** material. **Circuito:** O bastidor de segunda tentativa (`circuito:xcvi:mascaras:2`). **Demanda:** O bastidor antes do baile (`demanda:xciv:mascaras:2`).

**Unidade:** Estojo de componente candidato. **Conteúdo candidato:** Componente retirado de bastidor autorizado.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Responsável pelo bastidor | Identificar pendência, separar de peças liberadas. Autorização, existência, condição e escopo verificados. |
| consolidacao | Mera Avesso-de-Fardo | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Mera Avesso-de-Fardo | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Avaliador | Conferir peça e escopo; receber não libera uso. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Fornecedor condiciona devolução a favor.

**Alternativa local:** Avaliar no local ou replanejar.

**Retorno ou revisão:** Retornar com decisão registrada ou segregar rejeitado.

**Gancho:** Componente chega sem registro de condição.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Responsáveis confirmam reparo avaliado ou alternativa compatível.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

### As Forjas de Cinza Fria — Thargrid

**Organizador candidato:** Dorn Cinza-de-Guarda — Anão organizador de movimentação de oficina (proposta). Maneirismo: Escreve condição antes do destino. Objetivo: Separar aptos e pendentes. Contradição: Exige detalhes irrelevantes.

**Retomados:** Borin Cinza-de-Triagem (`pessoa:xcvi:forjas:1`); Harn Cinza-de-Gabarito (`pessoa:xcv:forjas:1`).

#### O suporte em espera de avaliação

**ID:** `fluxo:xcvii:forjas:1` · **Trilha:** material. **Circuito:** O suporte não é sucata por decreto (`circuito:xcvi:forjas:1`). **Demanda:** O suporte que espera (`demanda:xciv:forjas:1`).

**Unidade:** Unidade de manuseio a definir. **Conteúdo candidato:** Suporte autorizado de condição indefinida.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Responsável pelo suporte | Avaliar meio, condição e segregação, sem definir içamento ou carga. Autorização, existência, condição e escopo verificados. |
| consolidacao | Dorn Cinza-de-Guarda | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Dorn Cinza-de-Guarda | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Avaliador competente | Conferir identificação e decisão de condição. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Mestre quer despachar pendente direto ao trabalho.

**Alternativa local:** Avaliar no local ou usar alternativa validada.

**Retorno ou revisão:** Segregar rejeitado até destino avaliado e autorizado.

**Gancho:** Suporte pendente aparece como pronto para uso.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Responsável competente registra decisão verificável.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

#### O quadro que chega sem aprovação falsa

**ID:** `fluxo:xcvii:forjas:2` · **Trilha:** informacao. **Circuito:** O quadro de outra revisão (`circuito:xcvi:forjas:2`). **Demanda:** O quadro que diz ainda não (`demanda:xciv:forjas:2`).

**Unidade:** Registro de estado em versão autorizada. **Conteúdo candidato:** Quadro ou registro autorizado de estados.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Registrador | Transmitir estado e evidência no escopo autorizado. Autorização, existência, condição e escopo verificados. |
| consolidacao | Dorn Cinza-de-Guarda | Agrupar somente versões e permissões compatíveis. Identificação, compatibilidade e meio avaliados. |
| transferencia | Dorn Cinza-de-Guarda | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Equipe interessada | Confirmar versão e autoria, sem aprovação inventada. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Patrono exige alterar status durante transmissão.

**Alternativa local:** Consultar registro na origem.

**Retorno ou revisão:** Restringir ou arquivar versão anterior.

**Gancho:** Quadro recebido diz aprovado, parecer permanece pendente.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Equipe distingue estado de evidência; quadro não aprova componentes.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

### Pouso da Panela Retornada — Grama-Cortada

**Organizador candidato:** Polo Tacho-de-Volume — Hobbit organizador de utensílios (proposta). Maneirismo: Conta histórias sobre embrulhos. Objetivo: Acolher sem enviar peças inadequadas. Contradição: Embrulha até o desnecessário.

**Retomados:** Bela Tacho-de-Reparo (`pessoa:xcvi:panela:1`); Timo Tacho-de-Molde (`pessoa:xcv:panela:1`).

#### O banco que chega por partes

**ID:** `fluxo:xcvii:panela:1` · **Trilha:** material. **Circuito:** O banco de mais um causo (`circuito:xcvi:panela:1`). **Demanda:** O banco para uma visita diferente (`demanda:xciv:panela:1`).

**Unidade:** Conjunto de componentes de banco. **Conteúdo candidato:** Componentes de banco autorizado.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Marceneiro | Separar componentes por desenho e avaliação. Autorização, existência, condição e escopo verificados. |
| consolidacao | Polo Tacho-de-Volume | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Polo Tacho-de-Volume | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Anfitrião | Conferir compatibilidade e condição antes de uso. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Solicitação não corresponde à peça preparada.

**Alternativa local:** Usar apoio existente avaliado ou encontro sem assento.

**Retorno ou revisão:** Devolver componente não aceito à avaliação.

**Gancho:** Banco chega com peças de modelos diferentes.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Visitantes e anfitriões aceitam solução compatível verificada.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

#### A tigela que não volta à sopa

**ID:** `fluxo:xcvii:panela:2` · **Trilha:** material. **Circuito:** A tigela depois da sopa (`circuito:xcvi:panela:2`). **Demanda:** A tigela que voltou rachada (`demanda:xciv:panela:2`).

**Unidade:** Estojo segregado de cerâmica rejeitada. **Conteúdo candidato:** Recipiente rejeitado para uso pretendido.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Responsável pelo utensílio | Separar rejeitado de utensílios alimentares. Autorização, existência, condição e escopo verificados. |
| consolidacao | Polo Tacho-de-Volume | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Polo Tacho-de-Volume | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Avaliador de novo uso | Conferir condição e finalidade; sem reuso alimentar automático. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Mercador mistura rejeitados e aptos.

**Alternativa local:** Substituir por recipiente avaliado ou suspender uso.

**Retorno ou revisão:** Retornar à guarda ou destino autorizado.

**Gancho:** Tigela rachada recebe embalagem de mercadoria nova.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Objeto compatível disponibilizado por acordo e avaliação.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

### Porto da Trégua Quebrada — Ilhas da Costa Sul

**Organizador candidato:** Mira Casco-de-Volume — Tortle organizadora de remessas marítimas candidatas (proposta). Maneirismo: Desenha velas sem traçar rota. Objetivo: Distinguir deslocamento e procedência. Contradição: Confia demais em etiquetas.

**Retomados:** Talo Casco-de-Retorno (`pessoa:xcvi:porto:1`); Rami Casco-de-Gabarito (`pessoa:xcv:porto:1`).

#### A balança sem certificado de viagem

**ID:** `fluxo:xcvii:porto:1` · **Trilha:** material. **Circuito:** A balança que espera evidência (`circuito:xcvi:porto:1`). **Demanda:** A balança de duas versões (`demanda:xciv:porto:1`).

**Unidade:** Estojo de instrumento candidato. **Conteúdo candidato:** Instrumento de comparação autorizado.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Responsável pelo instrumento | Avaliar manuseio e preservar identificação sem prometer navegação ou calibração. Autorização, existência, condição e escopo verificados. |
| consolidacao | Mira Casco-de-Volume | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Mira Casco-de-Volume | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Avaliador competente | Conferir instrumento, condição e escopo. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Mercador usa recebimento como selo de calibração.

**Alternativa local:** Avaliar no local ou suspender troca.

**Retorno ou revisão:** Retornar instrumento com estado e restrições.

**Gancho:** Balança chega sem referência de avaliação.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Método e medida verificados ou negociação independe deles.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

#### O relato que não vira mapa

**ID:** `fluxo:xcvii:porto:2` · **Trilha:** informacao. **Circuito:** Uma origem que admite correção (`circuito:xcvi:porto:2`). **Demanda:** A vela de origem incerta (`demanda:xciv:porto:2`).

**Unidade:** Registro de procedência autorizado. **Conteúdo candidato:** Registro autorizado de procedência.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Responsável pela alegação | Separar afirmação, evidência e conteúdo reservado. Autorização, existência, condição e escopo verificados. |
| consolidacao | Mira Casco-de-Volume | Agrupar somente versões e permissões compatíveis. Identificação, compatibilidade e meio avaliados. |
| transferencia | Mira Casco-de-Volume | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Avaliador de origem | Confirmar versão e lacunas, sem deduzir rota. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Intermediário acrescenta origem fictícia.

**Alternativa local:** Consultar evidência na origem.

**Retorno ou revisão:** Corrigir versão com evidência e restringir anterior.

**Gancho:** Etiqueta promete naufrágio sem comprovação.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Declaração distingue alegação, evidência e lacuna, sem revelar rota.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

### O Tribunal das Pupilas Viradas — Mar de Sangue

**Organizador candidato:** Grak Olho-de-Volume — Kuo-Toa organizador de ornamentos (proposta). Maneirismo: Vira desenhos antes de classificar. Objetivo: Preservar liberdade de interpretação. Contradição: Debate posições de etiquetas.

**Retomados:** Kirr Olho-de-Retorno (`pessoa:xcvi:pupilas:1`); Krel Olho-de-Gabarito (`pessoa:xcv:pupilas:1`).

#### A mesa que chega sem lado sagrado

**ID:** `fluxo:xcvii:pupilas:1` · **Trilha:** material. **Circuito:** A mesa sem pupila central (`circuito:xcvi:pupilas:1`). **Demanda:** Uma mesa sem lado certo (`demanda:xciv:pupilas:1`).

**Unidade:** Conjunto de superfícies e motivos. **Conteúdo candidato:** Superfícies e motivos de mesa autorizada.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Modelador | Avaliar meio e suporte sem hierarquia religiosa. Autorização, existência, condição e escopo verificados. |
| consolidacao | Grak Olho-de-Volume | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Grak Olho-de-Volume | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Participantes do encontro | Conferir motivos, condição e disposição acordada. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Facção impõe hierarquia pela ordem de volumes.

**Alternativa local:** Organizar encontro sem móvel.

**Retorno ou revisão:** Retornar recusados sem atribuir impureza.

**Gancho:** Etiqueta de esquerda e direita vira suposta confissão.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Participantes aceitam meio avaliado, posição não implica fé.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

#### O chapéu de muitas caixas

**ID:** `fluxo:xcvii:pupilas:2` · **Trilha:** material. **Circuito:** O chapéu que virou outra história (`circuito:xcvi:pupilas:2`). **Demanda:** O chapéu que não responde (`demanda:xciv:pupilas:2`).

**Unidade:** Invólucro de ornamento ou maquete. **Conteúdo candidato:** Vaso ornamental ou maquete autorizada.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Artista de fábula | Escolher suporte conforme forma e meio, sem prometer vedação. Autorização, existência, condição e escopo verificados. |
| consolidacao | Grak Olho-de-Volume | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Grak Olho-de-Volume | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Responsável pela apresentação | Conferir motivo cômico e condição. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Comprador exige relíquia profética.

**Alternativa local:** Narrar fábula ou transmitir desenho.

**Retorno ou revisão:** Devolver ornamento não aceito.

**Gancho:** Destinatário espera profecia e recebe só representação.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Autor aceita representação cômica sem efeito sobrenatural confirmado.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

### O Conclave das Letras Rasuradas — Garganta

**Organizador candidato:** Vena Margem-de-Volume — Gnoma organizadora de registros (proposta). Maneirismo: Deixa margem para dúvidas. Objetivo: Transmitir versões sem apagar lacunas. Contradição: Duplica registros demais.

**Retomados:** Dori Margem-de-Retorno (`pessoa:xcvi:rasuras:1`); Iren Margem-de-Gabarito (`pessoa:xcv:rasuras:1`).

#### A rasura que chega inteira

**ID:** `fluxo:xcvii:rasuras:1` · **Trilha:** informacao. **Circuito:** A rasura que não se perde (`circuito:xcvi:rasuras:1`). **Demanda:** A palavra entre duas margens (`demanda:xciv:rasuras:1`).

**Unidade:** Conjunto de versões autorizadas. **Conteúdo candidato:** Quadro comparativo autorizado de versões.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Comparador | Identificar versão e escopo sem copiar fonte reservada. Autorização, existência, condição e escopo verificados. |
| consolidacao | Vena Margem-de-Volume | Agrupar somente versões e permissões compatíveis. Identificação, compatibilidade e meio avaliados. |
| transferencia | Vena Margem-de-Volume | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Leitor autorizado | Confirmar origem, versão e permissão. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Patrono exige preencher lacuna durante envio.

**Alternativa local:** Consultar trechos no local autorizado.

**Retorno ou revisão:** Restringir cópias revogadas e atualizar com evidência.

**Gancho:** Versão recebida perdeu a marca de incerteza.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Comparação distingue versões, hipóteses e lacunas sem divulgar fonte privada.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

#### Atril sem página escondida

**ID:** `fluxo:xcvii:rasuras:2` · **Trilha:** material. **Circuito:** Atril de segunda inclinação (`circuito:xcvi:rasuras:2`). **Demanda:** Um atril para outra leitura (`demanda:xciv:rasuras:2`).

**Unidade:** Conjunto de componentes de apoio. **Conteúdo candidato:** Componentes autorizados de atril.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Fabricante de atril | Separar apoio de conteúdo textual. Autorização, existência, condição e escopo verificados. |
| consolidacao | Vena Margem-de-Volume | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Vena Margem-de-Volume | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Leitor e responsável pelo ajuste | Conferir condição e compatibilidade. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Curioso exige manuscrito junto ao suporte.

**Alternativa local:** Apresentação independente sem mover atril.

**Retorno ou revisão:** Retornar recusado sem copiar anotações.

**Gancho:** Atril chega com espaço reservado a texto não autorizado.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Leitor confirma meio compatível avaliado.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

### As Salas do Favor Não Pago — Shadar

**Organizador candidato:** Neral Broche-de-Volume — Shadow fey organizador de encomendas (proposta). Maneirismo: Compara caixas simples e ornamentadas. Objetivo: Separar entrega de reverência. Contradição: Prefere volumes luxuosos.

**Retomados:** Vael Broche-de-Retorno (`pessoa:xcvi:favor:1`); Aryn Broche-de-Gabarito (`pessoa:xcv:favor:1`).

#### Os assentos sem cortejo

**ID:** `fluxo:xcvii:favor:1` · **Trilha:** material. **Circuito:** O assento que não precisa de brasão (`circuito:xcvi:favor:1`). **Demanda:** Dois bancos para uma conversa (`demanda:xciv:favor:1`).

**Unidade:** Conjunto de revestimentos e componentes. **Conteúdo candidato:** Acabamentos e componentes autorizados de assento.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Artífice | Separar por finalidade e condição, não cargo. Autorização, existência, condição e escopo verificados. |
| consolidacao | Neral Broche-de-Volume | Agrupar apenas unidades compatíveis e autorizadas; separar pendentes e rejeitadas. Identificação, compatibilidade e meio avaliados. |
| transferencia | Neral Broche-de-Volume | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Responsável pelo encontro | Conferir adequação e acesso acordado. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Nobre exige prioridade como favor obrigatório.

**Alternativa local:** Usar apoio avaliado ou redefinir encontro.

**Retorno ou revisão:** Devolver recusados sem criar dívida.

**Gancho:** Patrono quer identificar aliados como destinatários privilegiados.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Condições aceitas e adequação verificada sem cargo inferido.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

#### A proposta que não viaja como dívida

**ID:** `fluxo:xcvii:favor:2` · **Trilha:** informacao. **Circuito:** A promessa que nunca existiu (`circuito:xcvi:favor:2`). **Demanda:** A proposta que pode ser recusada (`demanda:xciv:favor:2`).

**Unidade:** Registro de proposta autorizado. **Conteúdo candidato:** Quadro autorizado de propostas.

| Etapa | Responsável candidato | Ação e critério |
|---|---|---|
| preparacao | Intermediário | Transmitir consulta com estado explícito. Autorização, existência, condição e escopo verificados. |
| consolidacao | Neral Broche-de-Volume | Agrupar somente versões e permissões compatíveis. Identificação, compatibilidade e meio avaliados. |
| transferencia | Neral Broche-de-Volume | Escolher meio compatível ou manter na origem; nenhuma rota definida. Meio avaliado e aceite de guarda temporária sem transferência de propriedade. |
| recebimento | Requerente autorizado | Confirmar destinatário, versão e recusa possível. Recebedor confirma recebimento e condição ou validade; não presume atendimento. |

**Impedimento:** Mensageiro anuncia recusa como compromisso.

**Alternativa local:** Conversar diretamente sem registro enviado.

**Retorno ou revisão:** Retirar versão recusada conforme autorização.

**Gancho:** Cópia antiga usada para cobrar favor nunca aceito.

- Conferir origem, identidade e condição com responsáveis.
- Propor alternativa do fluxo e manter pendência explícita.
- Recusar transferência ou devolver mediante autorização.

**Critério original de atendimento:** Requerente compreende alternativas e escolhe livremente.

Sem transporte, entrega, capacidade, rota ou propriedade estabelecidos.

## Comparações regionais

São hipóteses de compatibilidade, não rotas ou relações comerciais.

| Origem funcional | Destino funcional | Recurso | Condição |
|---|---|---|---|
| As caixas das asas partidas | Módulos sem dono de passagem | Aparas de madeira avaliadas → Madeira candidata para componentes de mostruário | Verificar dimensões, integridade, origem e consentimento; não assumir intercambialidade. |
| O fardo sem genealogia | O fardo que não apaga as mãos | Retalhos têxteis avaliados → Amostras de acabamento | Verificar compatibilidade e autoria; não revelar identidade. |
| As facetas em compartimentos | Os ramos que não se quebram por decreto | Fragmentos minerais não vivos avaliados → Maquetes de composição radial | Verificar adequação ao meio; não assumir transporte ou uso subaquático. |
| O feixe que não corta raízes | Atril sem página escondida | Aparas de madeira de origem verificável → Maquetes de atril | Conferir origem, encaixe e finalidade. |
| As molduras dos dias seguintes | O contorno de volta ao autor | Bordas de moldura avaliadas → Desenho de suporte de reprodução | Verificar autorização de titular e compatibilidade. |
| Duas bordas em volumes distintos | Os assentos sem cortejo | Componentes de acabamento avaliados → Amostras de acabamento de assento | Não presumir capacidade de carga ou propriedade. |
| O quadro que chega sem aprovação falsa | O relato que não vira mapa | Estrutura de registro de estados → Modelo de registro de procedência | Transferir somente estrutura abstrata autorizada, não registros privados. |
| A segunda face em outra voz | A rasura que chega inteira | Estrutura de comparação de versões → Método de comparação autorizado | Não transmitir conteúdo religioso ou textual sem autorização. |

## Lógica experimental

1. Sem autorização, não preparar.
2. Identidade e condição ou validade desconhecidas: manter pendente.
3. Meio não avaliado: avaliar alternativa local.
4. Sem aceite de guarda: aguardar responsável.
5. Condições avaliadas sem transferência ocorrida: apenas candidata.
6. Transferida sem recebimento: confirmar recebimento.
7. Recebimento não conforme: segregar material ou restringir informação e avaliar.
8. Recebimento conforme não satisfaz automaticamente a demanda.
9. Atendimento apenas com critério original verificado em cena.

- Sem autorização: nao_preparar — passou.
- Identidade desconhecida: manter_pendente — passou.
- Condição pendente: manter_pendente — passou.
- Meio indefinido: avaliar_alternativa_local — passou.
- Sem aceite de guarda: aguardar_aceite_de_guarda — passou.
- Preparado não é enviado: transferencia_candidata — passou.
- Enviado não é recebido: confirmar_recebimento — passou.
- Recebimento não conforme: segregar_ou_restringir_e_avaliar — passou.
- Recebido sem satisfazer demanda: recebida_demanda_aberta — passou.
- Atendimento verificado em cenário sintético: atendimento_verificado_no_cenario — passou.

308 identificadores únicos locais, 32 referências a cadeias, 32 a circuitos e 32 a demandas conferidas, 10 testes sintéticos de lógica de estados. Sem simulação de transporte, playtest ou validação física.

## Princípios

- Unidade de manuseio é conceito, não embalagem fabricada ou capacidade conhecida.
- Origem e destino são funções, não coordenadas ou rotas.
- Consolidar apenas unidades compatíveis e autorizadas; separar pendentes e aptos.
- Separar envio, guarda, recebimento, condição e satisfação da demanda.
- Guarda temporária não transfere propriedade, autoria, dívida ou licença.
- Não presumir navegação, flutuabilidade, pressão, vedação, resistência ou acesso entre meios.
- Não presumir anatomia, capacidade física, animais de carga ou veículos.
- Informação requer validade, versão, atribuição e autorização; não presumir língua comum.
- Logística reversa não implica sucata, descarte ambiental, venda ou retorno realizado.
- Preservar privacidade, refúgios, registros e segredos de mestre.
- Comparações regionais não são conexões logísticas estabelecidas.
- Não exportar capacidade, custos, estoque ou efeitos automaticamente.

## Limites

- Propostas não homologadas; nenhum recipiente, veículo, rota, ponto físico de consolidação, frota, estoque ou entrega confirmado.
- Consolidação, transferência e retorno são etapas funcionais abstratas, não instruções de movimentação de carga, navegação, embalagem ou engenharia.
- Nenhum peso, distância, quantidade, capacidade, custo, tempo, resistência, meio respiratório, segurança ou infraestrutura definido.
- Não presumir comunicação entre povos, circulação de segredos, relações comerciais ou propriedade; abissais marinhos distintos de demônios.
- Salvaguardas de XCIV, XCV e XCVI continuam aplicáveis. Não há integração com motor de jogo.

## Próximo recorte

Ciclo XCVIII sugerido: O que o povo registra — rastreabilidade de objetos, registros de condição, proveniência, recibos, inventários e memória de trabalho; conectar os fluxos de XCVII à produção e às demandas, com versões, campos e exemplos sintéticos, sem confirmar estoques, contratos, identidades privadas ou transações.
