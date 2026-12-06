# Ciclo XCVI — O que o povo reaproveita

**Estado:** proposta editorial não homologada. [JSON](../data/propostas/o-que-o-povo-reaproveita-ciclo96.json). Continuidade de [cadeias XCV](O_QUE_O_POVO_TRANSFORMA_CICLO95.md) e [demandas XCIV](O_QUE_O_POVO_PRECISA_CICLO94.md).

## Economia circular

32 circuitos: 25 materiais e 7 informacionais. 128 opções de intervenção, 8 comparações de aproveitamento e 16 novos especialistas. Nenhum resíduo, reparo, descarte ou deslocamento é confirmado.

## Modelo experimental de condição

Não é procedimento de engenharia nem regra de durabilidade homologada. Condição desconhecida não autoriza uso ou descarte. A avaliação deve ser específica ao exemplar e à finalidade. Para registros e planos, a trilha é de validade, autorização, revisão e controle de versões, não de desgaste físico.

1. Sem autorização, não intervir.
2. Sem avaliação ou condição desconhecida, avaliar ou manter pendência.
3. Apto ao uso avaliado: manter exclusivamente esse uso.
4. Degradado com reparo viável: reparar e reavaliar; não retornar automaticamente ao uso.
5. Uso alternativo especificamente validado: reaproveitar dentro dos limites.
6. Substituto validado: substituir e segregar o original até decisão própria.
7. Rejeitado para uso avaliado com destino autorizado e avaliado: destinar conforme decisão.
8. Nos demais casos, segregar e manter pendência.

```mermaid
flowchart TD
 A[Recurso candidato] --> B{Autorizado?}
 B -- Não --> N[Não intervir]
 B -- Sim --> C{Condição avaliada?}
 C -- Não --> P[Manter pendente]
 C -- Sim --> D{Apto ao uso?}
 D -- Sim --> M[Manter uso delimitado]
 D -- Não --> E{Degradado e reparável?}
 E -- Sim --> R[Reparar e reavaliar]
 E -- Não --> F{Novo uso validado?}
 F -- Sim --> U[Reaproveitar no uso validado]
 F -- Não --> G{Substituto validado?}
 G -- Sim --> S[Substituir e segregar original]
 G -- Não --> H{Rejeitado e destino avaliado e autorizado?}
 H -- Sim --> T[Destinar conforme decisão]
 H -- Não --> P
```

## Catálogo

### A Aldeia das Corujas de Bronze — Garganta

**Especialista:** Nix Asa-de-Retalho — Goblin recuperador de componentes e visitante de oficinas (proposta). Maneirismo: Dá apelidos às sobras de madeira. Objetivo: Fazer aprendizes construírem sem depender de aparato caro. Contradição: Acumula peças que ainda não avaliou.

**Retomados:** Nero Bico-de-Gabarito (`pessoa:xcv:corujas:1`); Teli Bico-de-Lima (`pessoa:xciv:corujas:1`).

#### Asas de segunda montagem

**ID:** `circuito:xcvi:corujas:1` · **Trilha:** material. **Cadeia anterior:** Bancada de montagem ajustável (`cadeia:xcv:corujas:1`). **Demanda:** Uma bancada para mãos pequenas (`demanda:xciv:corujas:1`).

**Recurso candidato:** Aparas candidatas de bancada e ferragens retiradas.

**Indicação:** Sobra de preparação ou ajuste de dimensão.

**Avaliação:** Conferir origem, condição e compatibilidade com o uso pretendido.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Ajustar peça existente mediante avaliação. |
| reaproveitar | Separar material adequado para maquetes ou componentes independentes. |
| substituir | Encomendar componente simples sem ornamento dispensável. |
| segregar_ou_restringir | Segregar sobras rejeitadas até definir destino autorizado. |

**Conflito:** Colecionador exige que toda sobra seja reservada ao aparato.

**Objetivo da demanda original:** Usuário e artífice aceitam solução efetivamente avaliada.

Sem intervenção ou desfecho ocorrido.

#### O puxador sem gaveta

**ID:** `circuito:xcvi:corujas:2` · **Trilha:** material. **Cadeia anterior:** Revisão do gaveteiro (`cadeia:xcv:corujas:2`). **Demanda:** O gaveteiro que não fecha (`demanda:xciv:corujas:2`).

**Recurso candidato:** Puxadores e componentes de gaveteiro autorizado.

**Indicação:** Dificuldade de abertura relatada.

**Avaliação:** Identificar qual componente perdeu função, sem abrir conteúdo privado.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Reparar somente componente avaliado. |
| reaproveitar | Recuperar puxador removido se apto a outro uso. |
| substituir | Substituir componente incompatível e reavaliar conjunto. |
| segregar_ou_restringir | Guardar peça rejeitada separada de peças aptas. |

**Conflito:** Uma etiqueta de pronta pode ocultar peça pendente.

**Objetivo da demanda original:** Responsável confirma reparo ou alternativa que conserva função.

Sem intervenção ou desfecho ocorrido.

### As Toldas da Última Colheita — Rio Ancestral

**Especialista:** Tana Trama-de-Retorno — Goblin trançadeira de cestaria e remendos (proposta). Maneirismo: Distingue fibra pelo uso anterior relatado. Objetivo: Preservar objetos de partilha. Contradição: Às vezes conserva trama além do razoável.

**Retomados:** Lena Retalho-de-Trama (`pessoa:xcv:toldas:1`); Rina Retalho-de-Cesto (`pessoa:xciv:toldas:1`).

#### O cesto que ganha outra borda

**ID:** `circuito:xcvi:toldas:1` · **Trilha:** material. **Cadeia anterior:** Cestaria de faixas (`cadeia:xcv:toldas:1`). **Demanda:** Um cesto para cada escolha (`demanda:xciv:toldas:1`).

**Recurso candidato:** Fibras remanescentes e borda de cesto autorizado.

**Indicação:** Trama frouxa ou sobra de fabricação.

**Avaliação:** Conferir origem da fibra e condição do trecho; avaliar adequação ao uso.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Revisar borda ou trama localizada quando viável. |
| reaproveitar | Reservar fibras aptas para amostras e pequenos objetos não alimentares. |
| substituir | Usar recipiente independente compatível. |
| segregar_ou_restringir | Segregar fibra imprópria sem pressupor compostagem. |

**Conflito:** Doador exige posse das sobras de um cesto coletivo.

**Objetivo da demanda original:** Usuários aceitam separação e recursos verificados.

Sem intervenção ou desfecho ocorrido.

#### Retalho sem sobrenome

**ID:** `circuito:xcvi:toldas:2` · **Trilha:** material. **Cadeia anterior:** Remendo de borda discreta (`cadeia:xcv:toldas:2`). **Demanda:** O remendo que ninguém reconhece (`demanda:xciv:toldas:2`).

**Recurso candidato:** Retalhos de reparo autorizado.

**Indicação:** Sobra de tecido ou desgaste localizado.

**Avaliação:** Comparar compatibilidade, condição e autorização para reproduzir padrão.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Reparar desgaste preservando escolha de aparência. |
| reaproveitar | Usar retalho aprovado em amostra ou remendo de outra peça consentida. |
| substituir | Escolher tecido alternativo ou adiar. |
| segregar_ou_restringir | Separar material inadequado sem revelar identidade do usuário. |

**Conflito:** Um comprador quer usar o retalho para identificar uma família.

**Objetivo da demanda original:** Reparo avaliado e aceito, sem identidade divulgada.

Sem intervenção ou desfecho ocorrido.

### Cooperativa do Nó Desfeito — Foz

**Especialista:** Jari Ponta-de-Retorno — Humano restaurador de módulos (proposta). Maneirismo: Desenha encaixes que possam ser desfeitos. Objetivo: Evitar que mobiliário comum se torne refém de credores. Contradição: Insiste em módulos onde uma peça simples bastaria.

**Retomados:** Pera Nó-de-Medida (`pessoa:xcv:no:1`); Bela Ponta-de-Mesa (`pessoa:xciv:no:1`).

#### Mostruário que muda de forma

**ID:** `circuito:xcvi:no:1` · **Trilha:** material. **Cadeia anterior:** Mostruário de módulos independentes (`cadeia:xcv:no:1`). **Demanda:** Espaço para as mãos anônimas (`demanda:xciv:no:1`).

**Recurso candidato:** Módulos de exposição desocupados com autorização.

**Indicação:** Mudança de amostras ou perda de função de painel.

**Avaliação:** Conferir integridade, encaixe e disponibilidade consentida.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Reparar módulo em vez de refazer todo mostruário, se viável. |
| reaproveitar | Reconfigurar painel aprovado para outra exposição. |
| substituir | Produzir novo módulo independente quando necessário. |
| segregar_ou_restringir | Segregar componente rejeitado sem vender bens comuns. |

**Conflito:** Credor quer receber módulo como pagamento não acordado.

**Objetivo da demanda original:** Autores controlam exposição e suporte é avaliado.

Sem intervenção ou desfecho ocorrido.

#### A fila que se reescreve

**ID:** `circuito:xcvi:no:2` · **Trilha:** informacao. **Cadeia anterior:** Distribuição de uso de bancada (`cadeia:xcv:no:2`). **Demanda:** A oficina sem fila infinita (`demanda:xciv:no:2`).

**Recurso candidato:** Plano autorizado de uso de bancada.

**Indicação:** Mudança de prioridades ou conflito de solicitações.

**Avaliação:** Conferir se dados ainda correspondem à necessidade e se autorização permanece.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Revisar ordem com trabalhadores. |
| reaproveitar | Reaplicar estrutura do plano a novas solicitações sem copiar dados privados. |
| substituir | Elaborar outro plano com participantes. |
| segregar_ou_restringir | Arquivar versão autorizada ou restringir acesso conforme decisão dos envolvidos. |

**Conflito:** Fornecedor quer transformar prioridade antiga em direito permanente.

**Objetivo da demanda original:** Acordo aceito; conflitos remanescentes explícitos.

Sem intervenção ou desfecho ocorrido.

### Cidadela das Gemas Silenciosas — Thargrid

**Especialista:** Vira Faceta-de-Resto — Svirfneblin escultora de fragmentos (proposta). Maneirismo: Faz pequenas maquetes de cada sobra. Objetivo: Encontrar usos que não dependam de gemas. Contradição: Confunde brilho com condição.

**Retomados:** Dera Faceta-de-Gabarito (`pessoa:xcv:gemas:1`); Tovi Faceta-de-Giz (`pessoa:xciv:gemas:1`).

#### Faceta de uma segunda mesa

**ID:** `circuito:xcvi:gemas:1` · **Trilha:** material. **Cadeia anterior:** Mesa de facetas sem gemas (`cadeia:xcv:gemas:1`). **Demanda:** A mesa que cabe no desenho (`demanda:xciv:gemas:1`).

**Recurso candidato:** Fragmentos inertes de superfícies e acabamentos candidatos.

**Indicação:** Apara ou dano em painel poligonal.

**Avaliação:** Verificar se material não sapiente está íntegro e se o novo uso é compatível.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Recuperar acabamento sem supor resistência estrutural. |
| reaproveitar | Usar fragmento avaliado em amostra ornamental. |
| substituir | Substituir painel ou escolher suporte de madeira avaliado. |
| segregar_ou_restringir | Separar fragmento rejeitado para destinação a definir. |

**Conflito:** Cliente tenta vender uma sobra ornamental como gema.

**Objetivo da demanda original:** Usuário e responsável aprovam solução avaliada.

Sem intervenção ou desfecho ocorrido.

#### A lanterna que vira escultura

**ID:** `circuito:xcvi:gemas:2` · **Trilha:** material. **Cadeia anterior:** Acabamento ornamental da faceta pálida (`cadeia:xcv:gemas:2`). **Demanda:** O brilho que não se compra (`demanda:xciv:gemas:2`).

**Recurso candidato:** Corpo ornamental da faceta pálida, caso existente.

**Indicação:** Incompatibilidade com necessidade de iluminação.

**Avaliação:** Avaliar condição e separar função decorativa de emissão luminosa.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Recuperar acabamento, não prometer luz. |
| reaproveitar | Reclassificar corpo apto como escultura voluntariamente. |
| substituir | Buscar meio de iluminação verificado ou outro meio expressivo. |
| segregar_ou_restringir | Segregar material que não possa ser usado com segurança. |

**Conflito:** Vendedor deseja anunciar a escultura como luminária mágica.

**Objetivo da demanda original:** Autores e público apreciam obra em meio verificado, sem brilho inventado.

Sem intervenção ou desfecho ocorrido.

### Oratório das Raízes Sem Nome — Ironwood

**Especialista:** Neri Folha-de-Reparo — Elfa reparadora de suportes independentes (proposta). Maneirismo: Desenha o vazio em torno de cada peça. Objetivo: Poupar árvores e habitantes vegetais. Contradição: Recusa até alternativas inertes bem avaliadas.

**Retomados:** Eri Raiz-de-Molde (`pessoa:xcv:raizes:1`); Ari Folha-de-Recanto (`pessoa:xciv:raizes:1`).

#### A madeira que já teve uma vida

**ID:** `circuito:xcvi:raizes:1` · **Trilha:** material. **Cadeia anterior:** Mesa de raiz estilizada (`cadeia:xcv:raizes:1`). **Demanda:** A raiz que não precisa morrer (`demanda:xciv:raizes:1`).

**Recurso candidato:** Aparas de madeira de origem verificada, se houver.

**Indicação:** Sobra de fabricação ou módulo substituído.

**Avaliação:** Conferir origem e aptidão para novo uso sem incorporar organismo vivo.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Recuperar acabamento ou componente autorizado. |
| reaproveitar | Usar apara aprovada como amostra ou suporte pequeno. |
| substituir | Escolher outro material inerte independente. |
| segregar_ou_restringir | Separar fragmentos rejeitados sem inventar destinação ambiental. |

**Conflito:** Patrono insiste em matéria viva em vez de reaproveitamento.

**Objetivo da demanda original:** Solução compatível e origem verificadas, nenhum organismo incorporado.

Sem intervenção ou desfecho ocorrido.

#### A almofada de outra forma

**ID:** `circuito:xcvi:raizes:2` · **Trilha:** material. **Cadeia anterior:** Ajuste de apoio de repouso (`cadeia:xcv:raizes:2`). **Demanda:** Descanso em outra forma (`demanda:xciv:raizes:2`).

**Recurso candidato:** Tecido ou enchimento autorizado de apoio de repouso.

**Indicação:** Mudança de preferência ou perda de adequação.

**Avaliação:** Avaliar individualmente condição, higiene e compatibilidade, sem presumir validação.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Ajustar forma mediante decisão da pessoa interessada. |
| reaproveitar | Separar tecido apto para outro uso autorizado não corporal, se apropriado. |
| substituir | Escolher outro apoio avaliado ou nenhum. |
| segregar_ou_restringir | Segregar material rejeitado até destino apropriado. |

**Conflito:** Um anfitrião trata a adaptação como obrigação de usar.

**Objetivo da demanda original:** Pessoa aceita opção adequada após verificação.

Sem intervenção ou desfecho ocorrido.

### O Velório dos que Aprenderam a Falar — Eldroth

**Especialista:** Ivo Fivela-de-Retorno — Morto-vivo consciente restaurador de molduras (proposta). Maneirismo: Pergunta qual obra virá a seguir. Objetivo: Conservar objetos sem prender pessoas ao passado. Contradição: Restaura demais acabamentos que o dono queria mudar.

**Retomados:** Maro Fivela-de-Molde (`pessoa:xcv:velorio:1`); Reno Fivela-de-Esboço (`pessoa:xciv:velorio:1`).

#### Moldura de um novo amanhã

**ID:** `circuito:xcvi:velorio:1` · **Trilha:** material. **Cadeia anterior:** Moldura do próximo projeto (`cadeia:xcv:velorio:1`). **Demanda:** Uma moldura para depois (`demanda:xciv:velorio:1`).

**Recurso candidato:** Bordas de molduras autorizadas.

**Indicação:** Obra retirada ou mudança de formato.

**Avaliação:** Conferir encaixe, origem e escolha do autor.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Reparar junção ou acabamento quando viável. |
| reaproveitar | Recompor bordas avaliadas em nova moldura independente. |
| substituir | Apresentar obra sem moldura ou fabricar novo suporte. |
| segregar_ou_restringir | Segregar componente rejeitado sem preservar imagem privada junto dele. |

**Conflito:** Colecionador exige manter retrato anterior como condição de compra.

**Objetivo da demanda original:** Reno escolhe meio compatível e mantém controle da obra.

Sem intervenção ou desfecho ocorrido.

#### O programa que pode esquecer

**ID:** `circuito:xcvi:velorio:2` · **Trilha:** informacao. **Cadeia anterior:** Curadoria de obras reversíveis (`cadeia:xcv:velorio:2`). **Demanda:** A mostra de quem mudou de ideia (`demanda:xciv:velorio:2`).

**Recurso candidato:** Seleção consentida de uma mostra.

**Indicação:** Retirada de obra ou revogação de exposição.

**Avaliação:** Conferir autorização vigente por obra e por meio.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Atualizar programa retirando o que deixou de ser autorizado. |
| reaproveitar | Reusar estrutura de seleção sem biografias ou obras retiradas. |
| substituir | Planejar mostra menor ou cancelar. |
| segregar_ou_restringir | Restringir ou eliminar cópia de trabalho conforme autorização e necessidade de preservação legítima. |

**Conflito:** Patrono insiste que autorização antiga é irrevogável.

**Objetivo da demanda original:** Autores aprovam seleção e meio; retiradas respeitadas.

Sem intervenção ou desfecho ocorrido.

### A Casa dos Dois Sobrenomes — Costa Sul

**Especialista:** Bara Dois-Remendos — Orc restauradora de móveis domésticos (proposta). Maneirismo: Faz duas amostras de cada acabamento. Objetivo: Preservar escolhas familiares distintas. Contradição: Tenta solucionar conflitos só pela aparência.

**Retomados:** Daro Dois-Gabaritos (`pessoa:xcv:sobrenomes:1`); Tara Dois-Entalhes (`pessoa:xciv:sobrenomes:1`).

#### Bordas que sobrevivem à mesa

**ID:** `circuito:xcvi:sobrenomes:1` · **Trilha:** material. **Cadeia anterior:** Mesa de bordas independentes (`cadeia:xcv:sobrenomes:1`). **Demanda:** Duas bordas, uma mesa (`demanda:xciv:sobrenomes:1`).

**Recurso candidato:** Acabamentos e encaixes retirados de mesa autorizada.

**Indicação:** Desgaste localizado ou mudança estética.

**Avaliação:** Distinguir função da peça, condição e direito de intervenção.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Reparar borda avaliada sem alterar outra parte. |
| reaproveitar | Reusar acabamento apto em peça independente consentida. |
| substituir | Substituir apenas componente inadequado. |
| segregar_ou_restringir | Separar peça rejeitada sem decidir herança. |

**Conflito:** Parente atribui propriedade da mesa inteira a quem forneceu a borda.

**Objetivo da demanda original:** Usuários aceitam uso e solução avaliada sem definir titularidade.

Sem intervenção ou desfecho ocorrido.

#### Baú com passado preservado

**ID:** `circuito:xcvi:sobrenomes:2` · **Trilha:** material. **Cadeia anterior:** Reacabamento de baú particular (`cadeia:xcv:sobrenomes:2`). **Demanda:** O brasão que não entrou (`demanda:xciv:sobrenomes:2`).

**Recurso candidato:** Amostras de acabamento de baú particular.

**Indicação:** Superfície desgastada ou motivo indesejado.

**Avaliação:** Inspecionar apenas exterior autorizado e compatibilidade do acabamento.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Recuperar superfície com aprovação do titular. |
| reaproveitar | Reusar amostra autorizada em outro acabamento sem copiar insígnia privada. |
| substituir | Manter acabamento anterior ou escolher alternativa. |
| segregar_ou_restringir | Segregar sobras inadequadas sem abrir o baú. |

**Conflito:** Parente exige acesso ao conteúdo antes de liberar reparo.

**Objetivo da demanda original:** Titular aprova intervenção ou alternativa; conteúdo privado.

Sem intervenção ou desfecho ocorrido.

### Catedral do Limo Paciente — Mar de Sangue

**Especialista:** Vorr Voluta-de-Retorno — Abissal marinho, restaurador de representações (proposta). Maneirismo: Preserva lacunas em espirais. Objetivo: Reusar motivos sem aprisionar interpretações. Contradição: Discute a teologia de cada desenho.

**Retomados:** Aven Voluta-de-Gabarito (`pessoa:xcv:limo:1`); Vesh Voluta-de-Esboço (`pessoa:xciv:limo:1`).

#### A espiral que muda de suporte

**ID:** `circuito:xcvi:limo:1` · **Trilha:** material. **Cadeia anterior:** Placa de voluta independente (`cadeia:xcv:limo:1`). **Demanda:** Uma espiral para a assembleia (`demanda:xciv:limo:1`).

**Recurso candidato:** Placa inerte autorizada ou maquete de voluta.

**Indicação:** Mudança de meio de apresentação ou dano no suporte.

**Avaliação:** Conferir origem, condição e compatibilidade no meio escolhido.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Restaurar superfície apenas se o meio e a intervenção forem avaliados. |
| reaproveitar | Reusar suporte inerte apto com novo motivo autorizado. |
| substituir | Apresentar desenho em outro meio ou dispensar ornamento. |
| segregar_ou_restringir | Segregar suporte rejeitado sem presumir descarte no mar. |

**Conflito:** Facção quer que restauração exija renovação de voto.

**Objetivo da demanda original:** Participantes aceitam apresentação sem adesão compulsória.

Sem intervenção ou desfecho ocorrido.

#### A face que pode voltar

**ID:** `circuito:xcvi:limo:2` · **Trilha:** informacao. **Cadeia anterior:** Composição de interpretações paralelas (`cadeia:xcv:limo:2`). **Demanda:** A segunda face que falta (`demanda:xciv:limo:2`).

**Recurso candidato:** Versões consentidas de interpretação.

**Indicação:** Revisão autoral ou retirada de uma versão.

**Avaliação:** Conferir autoria, autorização e distinção entre versões.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Atualizar composição preservando divergência autorizada. |
| reaproveitar | Reusar esquema de duas faces sem copiar interpretação revogada. |
| substituir | Apresentar versões separadas ou nenhuma. |
| segregar_ou_restringir | Restringir cópia não autorizada, mantendo história editorial apenas se consentida. |

**Conflito:** Patrono exige apagar a versão rival.

**Objetivo da demanda original:** Versões autorizadas apresentadas sem validar verdade sobrenatural.

Sem intervenção ou desfecho ocorrido.

### Conselho dos Corais Livres — Águas Azuis

**Especialista:** Neri Ramo-de-Retorno — Tritão recuperador de suportes artísticos (proposta). Maneirismo: Compara os espaços entre ramos. Objetivo: Evitar extração de coral por ornamentação. Contradição: Descarta peças cedo demais.

**Retomados:** Lera Ramo-de-Gabarito (`pessoa:xcv:corais:1`); Taren Ramo-de-Esboço (`pessoa:xciv:corais:1`).

#### Ramos inertes de outra mostra

**ID:** `circuito:xcvi:corais:1` · **Trilha:** material. **Cadeia anterior:** Composição radial de mesa inerte (`cadeia:xcv:corais:1`). **Demanda:** O ramo que basta em desenho (`demanda:xciv:corais:1`).

**Recurso candidato:** Componentes não vivos de composição radial.

**Indicação:** Desmontagem autorizada ou mudança de exposição.

**Avaliação:** Avaliar origem, integridade e compatibilidade do suporte.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Reparar componente viável, sem assumir estabilidade. |
| reaproveitar | Reusar peças aprovadas em maquete ou composição independente. |
| substituir | Escolher representação em meio adequado sem nova mesa. |
| segregar_ou_restringir | Segregar material rejeitado, sem descarte em recife presumido. |

**Conflito:** Colecionador oferece prêmio por incorporar coral vivo.

**Objetivo da demanda original:** Artistas aceitam meio e origem verificados, sem coral vivo.

Sem intervenção ou desfecho ocorrido.

#### O contorno emprestado

**ID:** `circuito:xcvi:corais:2` · **Trilha:** material. **Cadeia anterior:** Reprodução de moldura para consignação (`cadeia:xcv:corais:2`). **Demanda:** A moldura sem dono de mentira (`demanda:xciv:corais:2`).

**Recurso candidato:** Moldura independente autorizada para reprodução.

**Indicação:** Consignação recusada ou alteração de obra.

**Avaliação:** Confirmar titularidade e consentimento de reprodução e condição física.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Reparar suporte sem alterar obra alheia. |
| reaproveitar | Reusar moldura apta apenas sob nova autorização. |
| substituir | Criar suporte independente ou retirar oferta. |
| segregar_ou_restringir | Devolver ao responsável ou segregar com autorização. |

**Conflito:** Intermediário reivindica a peça após recusa de venda.

**Objetivo da demanda original:** Autor aceita condições explícitas; eventual entrega só vale se ocorrer.

Sem intervenção ou desfecho ocorrido.

### O Ateliê das Máscaras Legíveis — Shadar

**Especialista:** Ema Avesso-de-Retorno — Humana subjugada, remendadora e restauradora (proposta). Maneirismo: Mostra emendas escondidas antes da face dourada. Objetivo: Fazer reparos remunerados sem apagar autoria. Contradição: Subestima retaliação dos patronos.

**Retomados:** Nara Avesso-de-Gabarito (`pessoa:xcv:mascaras:1`); Mira Avesso-de-Linha (`pessoa:xciv:mascaras:1`).

#### O luxo feito de retalhos

**ID:** `circuito:xcvi:mascaras:1` · **Trilha:** material. **Cadeia anterior:** Revestimento de aparato sob medida (`cadeia:xcv:mascaras:1`). **Demanda:** Um assento que paga as mãos (`demanda:xciv:mascaras:1`).

**Recurso candidato:** Retalhos de revestimento e acabamento autorizado.

**Indicação:** Sobra de corte ou desgaste de revestimento.

**Avaliação:** Conferir tecido, compatibilidade e autorização de uso do motivo.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Recuperar trecho de revestimento mediante acordo das trabalhadoras. |
| reaproveitar | Reusar retalho apto como amostra ou ornamento independente. |
| substituir | Simplificar acabamento com remuneração pactuada. |
| segregar_ou_restringir | Segregar tecido rejeitado sem expor assinatura privada. |

**Conflito:** Patrono reivindica sobras e trabalho gratuito.

**Objetivo da demanda original:** Condições aceitas livremente pelas trabalhadoras; execução verificada se iniciada.

Sem intervenção ou desfecho ocorrido.

#### O bastidor de segunda tentativa

**ID:** `circuito:xcvi:mascaras:2` · **Trilha:** material. **Cadeia anterior:** Revisão do bastidor têxtil (`cadeia:xcv:mascaras:2`). **Demanda:** O bastidor antes do baile (`demanda:xciv:mascaras:2`).

**Recurso candidato:** Componente retirado de bastidor autorizado.

**Indicação:** Perda de função ou avaliação inconclusiva.

**Avaliação:** Registrar condição e competência necessária antes de intervenção.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Reparar componente se avaliado viável. |
| reaproveitar | Reaproveitar componente retirado apenas para uso aprovado. |
| substituir | Substituir componente incompatível ou replanejar trabalho. |
| segregar_ou_restringir | Isolar rejeitado de peças liberadas. |

**Conflito:** Fornecedor exige favor para devolver uma peça.

**Objetivo da demanda original:** Responsáveis confirmam reparo avaliado ou alternativa compatível.

Sem intervenção ou desfecho ocorrido.

### As Forjas de Cinza Fria — Thargrid

**Especialista:** Borin Cinza-de-Triagem — Anão avaliador itinerante candidato (proposta). Maneirismo: Marca incógnitas antes de escrever decisões. Objetivo: Evitar que peças pendentes retornem ao trabalho. Contradição: Conserva registros demais.

**Retomados:** Harn Cinza-de-Gabarito (`pessoa:xcv:forjas:1`); Dagna Rebite-de-Giz (`pessoa:xciv:forjas:1`).

#### O suporte não é sucata por decreto

**ID:** `circuito:xcvi:forjas:1` · **Trilha:** material. **Cadeia anterior:** Avaliação delimitada de suporte de peça (`cadeia:xcv:forjas:1`). **Demanda:** O suporte que espera (`demanda:xciv:forjas:1`).

**Recurso candidato:** Suporte autorizado de condição indefinida.

**Indicação:** Dano relatado ou decisão de condição pendente.

**Avaliação:** Responsável competente verifica condição e finalidade, mantendo incerteza explícita.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Reparar somente mediante solução avaliada e posterior verificação. |
| reaproveitar | Recuperar componente apenas para uso especificamente avaliado. |
| substituir | Usar alternativa validada ou replanejar tarefa. |
| segregar_ou_restringir | Segregar rejeitado e definir destinação autorizada; não assumir sucata vendável. |

**Conflito:** Mestre exige liberação porque já pagou orçamento.

**Objetivo da demanda original:** Responsável competente registra decisão verificável.

Sem intervenção ou desfecho ocorrido.

#### O quadro de outra revisão

**ID:** `circuito:xcvi:forjas:2` · **Trilha:** informacao. **Cadeia anterior:** Quadro de estados de avaliação (`cadeia:xcv:forjas:2`). **Demanda:** O quadro que diz ainda não (`demanda:xciv:forjas:2`).

**Recurso candidato:** Quadro ou registro autorizado de estados.

**Indicação:** Nova avaliação ou mudança de necessidade de registro.

**Avaliação:** Conferir autoria, versão, evidência e acesso.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Atualizar campos sem alterar decisão técnica indevidamente. |
| reaproveitar | Reusar estrutura de registro com novo contexto identificado. |
| substituir | Adotar suporte alternativo autorizado. |
| segregar_ou_restringir | Arquivar versão anterior com controle de acesso. |

**Conflito:** Patrono exige apagar pendência sem avaliação.

**Objetivo da demanda original:** Equipe distingue estado de evidência; quadro não aprova componentes.

Sem intervenção ou desfecho ocorrido.

### Pouso da Panela Retornada — Grama-Cortada

**Especialista:** Bela Tacho-de-Reparo — Hobbit restauradora de bancos e cerâmica decorativa (proposta). Maneirismo: Dá nome a cada marca de uso. Objetivo: Preservar acolhimento com objetos apropriados. Contradição: Acha toda peça antiga bonita.

**Retomados:** Timo Tacho-de-Molde (`pessoa:xcv:panela:1`); Bela Tacho-de-Colher (`pessoa:xciv:panela:1`).

#### O banco de mais um causo

**ID:** `circuito:xcvi:panela:1` · **Trilha:** material. **Cadeia anterior:** Banco arredondado individualizado (`cadeia:xcv:panela:1`). **Demanda:** O banco para uma visita diferente (`demanda:xciv:panela:1`).

**Recurso candidato:** Componentes de banco autorizado.

**Indicação:** Desgaste, mudança de uso ou dano relatado.

**Avaliação:** Avaliar condição e necessidades do usuário; sem estimar carga por aparência.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Recuperar componente avaliado e reavaliar conjunto. |
| reaproveitar | Reusar peça apta em maquete ou uso independente avaliado. |
| substituir | Escolher outro apoio compatível. |
| segregar_ou_restringir | Segregar componente rejeitado. |

**Conflito:** Anfitrião quer conservar banco a qualquer custo por nostalgia.

**Objetivo da demanda original:** Visitantes e anfitriões aceitam solução compatível verificada.

Sem intervenção ou desfecho ocorrido.

#### A tigela depois da sopa

**ID:** `circuito:xcvi:panela:2` · **Trilha:** material. **Cadeia anterior:** Triagem de tigela para substituição (`cadeia:xcv:panela:2`). **Demanda:** A tigela que voltou rachada (`demanda:xciv:panela:2`).

**Recurso candidato:** Recipiente rejeitado para uso pretendido.

**Indicação:** Rachadura ou condição desconhecida.

**Avaliação:** Avaliar material e risco do novo uso, sem presumir higiene ou estabilidade.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Reparar apenas se intervenção apropriada e função reavaliada. |
| reaproveitar | Considerar uso exclusivamente ornamental se avaliado adequado. |
| substituir | Substituir por recipiente de condição verificada. |
| segregar_ou_restringir | Segregar recipiente rejeitado sem prometer reciclagem. |

**Conflito:** Comerciante tenta revender tigela rejeitada como apta para alimento.

**Objetivo da demanda original:** Objeto compatível disponibilizado por acordo e avaliação.

Sem intervenção ou desfecho ocorrido.

### Porto da Trégua Quebrada — Ilhas da Costa Sul

**Especialista:** Talo Casco-de-Retorno — Tortle reparador itinerante candidato de instrumentos (proposta). Maneirismo: Guarda versões antigas de cada anotação. Objetivo: Evitar medidas e procedências inventadas. Contradição: Confia demais em marcas de oficinas.

**Retomados:** Rami Casco-de-Gabarito (`pessoa:xcv:porto:1`); Tera Casco-de-Acordo (`pessoa:xciv:porto:1`).

#### A balança que espera evidência

**ID:** `circuito:xcvi:porto:1` · **Trilha:** material. **Cadeia anterior:** Avaliação de instrumento de comparação (`cadeia:xcv:porto:1`). **Demanda:** A balança de duas versões (`demanda:xciv:porto:1`).

**Recurso candidato:** Instrumento de comparação autorizado.

**Indicação:** Medida inconsistente ou referência indisponível.

**Avaliação:** Conferir condição, finalidade, método e competência necessários.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Reparar apenas mediante avaliação e nova verificação metrológica. |
| reaproveitar | Reusar componente somente em finalidade avaliada, não como padrão. |
| substituir | Usar instrumento validado ou suspender troca dependente de medida. |
| segregar_ou_restringir | Segregar instrumento rejeitado sem certificado fictício. |

**Conflito:** Mercador quer comprar uma marca de calibração.

**Objetivo da demanda original:** Método e medida verificados ou negociação independe deles.

Sem intervenção ou desfecho ocorrido.

#### Uma origem que admite correção

**ID:** `circuito:xcvi:porto:2` · **Trilha:** informacao. **Cadeia anterior:** Produção de placa de procedência (`cadeia:xcv:porto:2`). **Demanda:** A vela de origem incerta (`demanda:xciv:porto:2`).

**Recurso candidato:** Registro autorizado de procedência.

**Indicação:** Nova evidência ou inconsistência entre relatos.

**Avaliação:** Separar afirmações, evidências e lacunas; proteger rotas privadas.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Corrigir versão com evidência e atribuição. |
| reaproveitar | Reutilizar estrutura de registro sem copiar alegação de origem. |
| substituir | Adotar outro meio de registro consentido. |
| segregar_ou_restringir | Arquivar versão anterior conforme autorização; não apagar incerteza histórica. |

**Conflito:** Intermediário quer preservar naufrágio inventado para valorizar oferta.

**Objetivo da demanda original:** Declaração distingue alegação, evidência e lacuna, sem revelar rota.

Sem intervenção ou desfecho ocorrido.

### O Tribunal das Pupilas Viradas — Mar de Sangue

**Especialista:** Kirr Olho-de-Retorno — Kuo-Toa restaurador de ornamentos (proposta). Maneirismo: Vira figuras ao examinar desgastes. Objetivo: Criar novos usos para motivos antigos. Contradição: Transforma reparo em debate de doutrina.

**Retomados:** Krel Olho-de-Gabarito (`pessoa:xcv:pupilas:1`); Skrik Olho-de-Esboço (`pessoa:xciv:pupilas:1`).

#### A mesa sem pupila central

**ID:** `circuito:xcvi:pupilas:1` · **Trilha:** material. **Cadeia anterior:** Mesa de pupilas divergentes (`cadeia:xcv:pupilas:1`). **Demanda:** Uma mesa sem lado certo (`demanda:xciv:pupilas:1`).

**Recurso candidato:** Superfícies e motivos de mesa autorizada.

**Indicação:** Mudança de disposição ou desgaste de acabamento.

**Avaliação:** Conferir integridade, meio e escolha de participantes.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Reparar superfície compatível sem impor posição religiosa. |
| reaproveitar | Reusar motivo ou componente avaliado em composição independente. |
| substituir | Organizar encontro sem móvel ou produzir outro suporte. |
| segregar_ou_restringir | Segregar material inadequado sem atribuir impureza religiosa. |

**Conflito:** Facção exige que peça rejeitada seja condenada como herética.

**Objetivo da demanda original:** Participantes aceitam meio avaliado, posição não implica fé.

Sem intervenção ou desfecho ocorrido.

#### O chapéu que virou outra história

**ID:** `circuito:xcvi:pupilas:2` · **Trilha:** material. **Cadeia anterior:** Vaso do chapéu cômico (`cadeia:xcv:pupilas:2`). **Demanda:** O chapéu que não responde (`demanda:xciv:pupilas:2`).

**Recurso candidato:** Vaso ornamental ou maquete autorizada.

**Indicação:** Mudança de narrativa ou dano decorativo.

**Avaliação:** Conferir condição e adequação do novo uso; não supor vedação.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Restaurar apenas acabamento viável. |
| reaproveitar | Reaproveitar forma apta em outra fábula, sem efeito mágico. |
| substituir | Contar história sem objeto ou produzir representação. |
| segregar_ou_restringir | Separar rejeitado sem pressupor descarte subaquático. |

**Conflito:** Pregador quer vender fragmentos como relíquias proféticas.

**Objetivo da demanda original:** Autor aceita representação cômica sem efeito sobrenatural confirmado.

Sem intervenção ou desfecho ocorrido.

### O Conclave das Letras Rasuradas — Garganta

**Especialista:** Dori Margem-de-Retorno — Gnoma restauradora de suportes e registros (proposta). Maneirismo: Mantém lado a lado original e revisão. Objetivo: Preservar dúvida e facilitar consulta. Contradição: Conserva versões mesmo quando o acesso foi revogado.

**Retomados:** Iren Margem-de-Gabarito (`pessoa:xcv:rasuras:1`); Nima Margem-de-Giz (`pessoa:xciv:rasuras:1`).

#### A rasura que não se perde

**ID:** `circuito:xcvi:rasuras:1` · **Trilha:** informacao. **Cadeia anterior:** Comparação de versões autorizadas (`cadeia:xcv:rasuras:1`). **Demanda:** A palavra entre duas margens (`demanda:xciv:rasuras:1`).

**Recurso candidato:** Quadro comparativo autorizado de versões.

**Indicação:** Nova interpretação ou correção documentada.

**Avaliação:** Conferir fonte, permissão e diferença entre hipótese e evidência.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Revisar comparação sem substituir silenciosamente a versão anterior. |
| reaproveitar | Reusar método em textos autorizados novos. |
| substituir | Elaborar comparação independente sem fonte reservada. |
| segregar_ou_restringir | Restringir material não autorizado; preservar somente o permitido. |

**Conflito:** Patrono exige converter versão antiga em prova falsa.

**Objetivo da demanda original:** Comparação distingue versões, hipóteses e lacunas sem divulgar fonte privada.

Sem intervenção ou desfecho ocorrido.

#### Atril de segunda inclinação

**ID:** `circuito:xcvi:rasuras:2` · **Trilha:** material. **Cadeia anterior:** Atril de bordas desiguais (`cadeia:xcv:rasuras:2`). **Demanda:** Um atril para outra leitura (`demanda:xciv:rasuras:2`).

**Recurso candidato:** Componentes autorizados de atril.

**Indicação:** Mudança do meio de leitura ou desgaste.

**Avaliação:** Avaliar apoio, encaixe, material e preferência individual.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Adaptar inclinação conceitual mediante avaliação. |
| reaproveitar | Reutilizar componente apto em suporte compatível. |
| substituir | Usar apresentação independente ou outro apoio. |
| segregar_ou_restringir | Segregar peça rejeitada sem pressupor venda. |

**Conflito:** Cliente quer declarar adaptação universal sem consultar usuários.

**Objetivo da demanda original:** Leitor confirma meio compatível avaliado.

Sem intervenção ou desfecho ocorrido.

### As Salas do Favor Não Pago — Shadar

**Especialista:** Vael Broche-de-Retorno — Shadow fey restaurador de mobiliário de aparato (proposta). Maneirismo: Oferece amostras antes de elogios. Objetivo: Separar conservação de prestígio compulsório. Contradição: Gosta demais de acabamentos caros.

**Retomados:** Aryn Broche-de-Gabarito (`pessoa:xcv:favor:1`); Elar Broche-de-Giz (`pessoa:xciv:favor:1`).

#### O assento que não precisa de brasão

**ID:** `circuito:xcvi:favor:1` · **Trilha:** material. **Cadeia anterior:** Assento de acabamento equivalente (`cadeia:xcv:favor:1`). **Demanda:** Dois bancos para uma conversa (`demanda:xciv:favor:1`).

**Recurso candidato:** Acabamentos e componentes autorizados de assento.

**Indicação:** Desgaste ou mudança de disposição social.

**Avaliação:** Conferir condição, material e escolha dos usuários.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Recuperar acabamento sem validar carga por aparência. |
| reaproveitar | Reusar revestimento apto em outro modelo consentido. |
| substituir | Escolher apoio avaliado independente de status. |
| segregar_ou_restringir | Segregar material rejeitado sem converter em favor. |

**Conflito:** Nobre reserva peças recuperadas a aliados.

**Objetivo da demanda original:** Condições aceitas e adequação verificada sem cargo inferido.

Sem intervenção ou desfecho ocorrido.

#### A promessa que nunca existiu

**ID:** `circuito:xcvi:favor:2` · **Trilha:** informacao. **Cadeia anterior:** Desenho de propostas recusáveis (`cadeia:xcv:favor:2`). **Demanda:** A proposta que pode ser recusada (`demanda:xciv:favor:2`).

**Recurso candidato:** Quadro autorizado de propostas.

**Indicação:** Recusa, mudança de interesse ou condição.

**Avaliação:** Conferir consentimento, estado da negociação e informação necessária.

| Decisão | Proposta |
|---|---|
| manter_ou_reparar | Atualizar proposta como recusada, aberta ou aceita apenas conforme fato ocorrido. |
| reaproveitar | Reusar modelo de comparação sem dados pessoais nem obrigações anteriores. |
| substituir | Redigir proposta nova ou encerrar consulta. |
| segregar_ou_restringir | Restringir registros privados e preservar somente o autorizado. |

**Conflito:** Intermediário tenta cobrar por proposta antiga recusada.

**Objetivo da demanda original:** Requerente compreende alternativas e escolhe livremente.

Sem intervenção ou desfecho ocorrido.

## Comparações de aproveitamento

Não representam remessas, negócios, rotas ou disponibilidade física.

| Circuito de origem | Circuito candidato de uso | Recurso | Condição |
|---|---|---|---|
| Asas de segunda montagem | Mostruário que muda de forma | Aparas de madeira avaliadas → Madeira candidata para componentes de mostruário | Verificar dimensões, integridade, origem e consentimento; não assumir intercambialidade. |
| Retalho sem sobrenome | O luxo feito de retalhos | Retalhos têxteis avaliados → Amostras de acabamento | Verificar compatibilidade e autoria; não revelar identidade. |
| Faceta de uma segunda mesa | Ramos inertes de outra mostra | Fragmentos minerais não vivos avaliados → Maquetes de composição radial | Verificar adequação ao meio; não assumir transporte ou uso subaquático. |
| A madeira que já teve uma vida | Atril de segunda inclinação | Aparas de madeira de origem verificável → Maquetes de atril | Conferir origem, encaixe e finalidade. |
| Moldura de um novo amanhã | O contorno emprestado | Bordas de moldura avaliadas → Desenho de suporte de reprodução | Verificar autorização de titular e compatibilidade. |
| Bordas que sobrevivem à mesa | O assento que não precisa de brasão | Componentes de acabamento avaliados → Amostras de acabamento de assento | Não presumir capacidade de carga ou propriedade. |
| O quadro de outra revisão | Uma origem que admite correção | Estrutura de registro de estados → Modelo de registro de procedência | Transferir somente estrutura abstrata autorizada, não registros privados. |
| A face que pode voltar | A rasura que não se perde | Estrutura de comparação de versões → Método de comparação autorizado | Não transmitir conteúdo religioso ou textual sem autorização. |

## Testes da lógica editorial

- Sem autorização: nao_intervir — passou.
- Sem avaliação: avaliar_ou_manter_pendente — passou.
- Condição desconhecida: avaliar_ou_manter_pendente — passou.
- Apto ao uso delimitado: manter_uso_delimitado — passou.
- Reparo viável: reparar_e_reavaliar — passou.
- Uso alternativo avaliado: reaproveitar_em_uso_delimitado — passou.
- Substituto validado: substituir_e_segregar_original — passou.
- Destino autorizado e avaliado: destinar_conforme_avaliacao — passou.
- Rejeição sem destino: segregar_e_manter_pendente — passou.
- Degradado não é descarte automático: segregar_e_manter_pendente — passou.
- Rejeitado não volta por reparo genérico: segregar_e_manter_pendente — passou.

276 identificadores locais únicos; 32 referências a cadeias validadas. Testes sintéticos de decisão, não playtest, engenharia ou simulação de economia.

## Princípios

- Condição de um exemplar não se transfere para todo modelo.
- Separar indicação, avaliação, decisão e execução.
- Desconhecido não é apto nem sucata.
- Reparo não é liberação; reavaliar função e contexto.
- Reaproveitamento não comprova disponibilidade nem segurança de uso alternativo.
- Desmontagem somente mediante autorização e avaliação apropriada.
- Destinação não é sinônimo de venda, reciclagem, descarte no ambiente ou destruição automática.
- Informação tem validade e acesso, não desgaste físico; revisão não comprova veracidade.
- Não expor conteúdo privado, autoria ou identidade para recuperar objetos.
- Não incorporar seres sapientes, coral vivo ou organismos vivos como materiais.
- Comparações entre comunidades não constituem rotas, contatos ou cadeia logística.
- Sem vida útil, probabilidade de falha, intervalo, rendimento, preço ou efeitos do RPG definidos.

## Limites

- Propostas não homologadas: nenhuma peça, oficina, estoque, resíduo, intervenção ou evento confirmado.
- Modelo de condição experimental para jogos, sem critérios físicos universais ou instruções de manutenção reais; destino autorizado pressupõe avaliação específica.
- Nenhum intervalo, vida útil, rendimento, quantidade, capacidade, segurança, preço, transação ou deslocamento estabelecido.
- Preservar acesso original, privacidade, autoria, distinção entre abissais marinhos e demônios, e segredos de mestre. As salvaguardas dos ciclos XCV e XCIV permanecem aplicáveis.
- Nenhuma exportação para motor de jogo, crafting, inventário ou regras DW/D&D.

## Próximo recorte

Ciclo XCVII sugerido: O que o povo transporta — logística material de curta distância, embalagens, unidades de manuseio conceituais, responsáveis, pontos de consolidação, impedimentos e alternativas; relacionar demandas, produção e recuperação sem criar rotas, frotas, capacidades, distâncias ou entregas confirmadas.
