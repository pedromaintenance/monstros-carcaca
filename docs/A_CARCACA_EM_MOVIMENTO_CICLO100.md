# Ciclo C — A Carcaça em movimento

**Estado:** proposta editorial não homologada. [Índice integrado e auditoria](../data/propostas/a-carcaca-em-movimento-ciclo100.json). Base: commit `a592771f9d83063aee24bd318e4487dff38bf4ea`.

## Síntese do centésimo ciclo

Auditoria dos nove dossiês XCI–XCIX. O índice mantém os IDs originais em vez de duplicar modelos ou criar exemplares. 16 comunidades distintas, 144 recortes comunitários, 32 trilhas completas e 2342 definições indexadas. 144 personagens propostos nos nove ciclos, não habitantes canonizados. Nenhum NPC novo neste ciclo.

| Camada | Total |
|---|---:|
| Espaços | 32 |
| Zonas | 160 |
| Modelos de objeto | 64 |
| Catálogos | 16 |
| Ofertas | 48 |
| Demandas | 32 |
| Cadeias | 32 |
| Circuitos | 32 |
| Fluxos | 32 |
| Registros | 32 |
| Contendas | 32 |

## Auditoria

3851 verificações de condições estruturais, 3851 aprovadas, 0 divergências. Não são testes independentes de gameplay ou auditoria de todos os cem ciclos.

| Grupo | Aprovadas / verificações |
|---|---:|
| identificadores | 2342/2342 |
| estado_editorial | 425/425 |
| continuidade_comunidade | 144/144 |
| personagens_retomados_internos | 240/240 |
| adjacencias | 130/130 |
| grafos_conectados | 32/32 |
| composicao_espaco | 32/32 |
| objeto_zona | 64/64 |
| cobertura_zonas | 32/32 |
| oferta_modelo | 48/48 |
| demanda_oferta_modelo | 32/32 |
| demanda_cadeia | 32/32 |
| dependencias_producao | 96/96 |
| cadeia_recuperacao | 32/32 |
| recuperacao_logistica | 32/32 |
| logistica_registro | 32/32 |
| revisao_sintetica | 32/32 |
| registro_contenda | 32/32 |
| ausencia_de_evento | 32/32 |
| mercado_espaco | 2/2 |
| comparacoes_regionais | 8/8 |

Nenhuma divergência nos vínculos estruturados conferidos.

## Índice de trilhas

```mermaid
flowchart LR
 A[Espaço e zona] --> B[Modelo]
 B --> C[Oferta]
 C --> D[Demanda]
 D --> E[Cadeia]
 E --> F[Recuperação]
 F --> G[Logística]
 G --> H[Registro]
 H --> I[Contenda]
 I -. critério original .-> D
```

A sequência é uma navegação entre propostas relacionadas, não uma cronologia obrigatória nem a afirmação de que toda demanda exige compra, transporte ou conflito.

### A Aldeia das Corujas de Bronze — Garganta

- **Uma bancada para mãos pequenas** (`trilha:c:corujas:1`), aderência direta.
  - Ambiente: Oficina das Asas de Bronze / Montagem.
  - Modelo: Bancada das Asas Desiguais; oferta: Bancada de montagem por encomenda.
  - Cadeia: Bancada de montagem ajustável; recuperação: Asas de segunda montagem.
  - Logística: As caixas das asas partidas; registro: Cartão das Aparas de Duas Asas; contenda: As aparas do grande inventor.
  - Critério: Usuário e artífice aceitam solução efetivamente avaliada.
- **O gaveteiro que não fecha** (`trilha:c:corujas:2`), aderência direta.
  - Ambiente: Oficina das Asas de Bronze / Guarda de peças.
  - Modelo: Gaveteiro dos Rebites Improváveis; oferta: Revisão de gaveteiro.
  - Cadeia: Revisão do gaveteiro; recuperação: O puxador sem gaveta.
  - Logística: O puxador que volta sozinho; registro: Recibo do Puxador Trocado; contenda: O gêmeo do puxador.
  - Critério: Responsável confirma reparo ou alternativa que conserva função.

### As Toldas da Última Colheita — Rio Ancestral

- **Um cesto para cada escolha** (`trilha:c:toldas:1`), aderência direta.
  - Ambiente: Pátio das Toldas Sobrepostas / Mesa de partilha.
  - Modelo: Cesto das Porções Contestáveis; oferta: Cesto de faixas horizontais.
  - Cadeia: Cestaria de faixas; recuperação: O cesto que ganha outra borda.
  - Logística: Cestos de fibras separadas; registro: Relação das Fibras de Escolha; contenda: O cesto de quem deu.
  - Critério: Usuários aceitam separação e recursos verificados.
- **O remendo que ninguém reconhece** (`trilha:c:toldas:2`), aderência direta.
  - Ambiente: Pátio das Toldas Sobrepostas / Recanto de reparo.
  - Modelo: Painel dos Remendos de Ensaio; oferta: Comparação de remendos.
  - Cadeia: Remendo de borda discreta; recuperação: Retalho sem sobrenome.
  - Logística: O fardo sem genealogia; registro: Ficha do Remendo Anônimo; contenda: A história que não acompanha o pano.
  - Critério: Reparo avaliado e aceito, sem identidade divulgada.

### Cooperativa do Nó Desfeito — Foz

- **Espaço para as mãos anônimas** (`trilha:c:no:1`), aderência direta.
  - Ambiente: Mercado das Pontas Livres / Mostruário.
  - Modelo: Mostruário das Tranças Abertas; oferta: Mostruário modular.
  - Cadeia: Mostruário de módulos independentes; recuperação: Mostruário que muda de forma.
  - Logística: Módulos sem dono de passagem; registro: Relação dos Módulos sem Penhor; contenda: O penhor que ninguém aceitou.
  - Critério: Autores controlam exposição e suporte é avaliado.
- **A oficina sem fila infinita** (`trilha:c:no:2`), aderência direta.
  - Ambiente: Oficina dos Nós Independentes / Guarda de materiais.
  - Modelo: Estojo das Ferramentas Declaradas; oferta: Consulta de organização de oficina.
  - Cadeia: Distribuição de uso de bancada; recuperação: A fila que se reescreve.
  - Logística: A ordem que acompanha a bancada; registro: Ordem Revisável de Bancada; contenda: Duas filas, uma bancada.
  - Critério: Acordo aceito; conflitos remanescentes explícitos.

### Cidadela das Gemas Silenciosas — Thargrid

- **A mesa que cabe no desenho** (`trilha:c:gemas:1`), aderência direta.
  - Ambiente: Câmara das Facetas Veladas / Câmara comum.
  - Modelo: Mesa das Facetas Opacas; oferta: Mesa de contorno poligonal.
  - Cadeia: Mesa de facetas sem gemas; recuperação: Faceta de uma segunda mesa.
  - Logística: As facetas em compartimentos; registro: Catálogo dos Fragmentos Foscos; contenda: A gema que talvez seja pedra.
  - Critério: Usuário e responsável aprovam solução avaliada.
- **O brilho que não se compra** (`trilha:c:gemas:2`), aderência parcial.
  - Ambiente: Galeria dos Três Relevos / Observação.
  - Modelo: Lanterna da Faceta Pálida; oferta: Lanterna de faceta ornamental.
  - Cadeia: Acabamento ornamental da faceta pálida; recuperação: A lanterna que vira escultura.
  - Logística: A escultura sem promessa de luz; registro: Ficha da Lanterna sem Luz; contenda: O salão que aguardava luz.
  - Critério: Autores e público apreciam obra em meio verificado, sem brilho inventado.

### Oratório das Raízes Sem Nome — Ironwood

- **A raiz que não precisa morrer** (`trilha:c:raizes:1`), aderência direta.
  - Ambiente: Casa do Tronco Não Ferido / Convivência.
  - Modelo: Mesa da Raiz Imaginária; oferta: Mesa de raiz estilizada.
  - Cadeia: Mesa de raiz estilizada; recuperação: A madeira que já teve uma vida.
  - Logística: O feixe que não corta raízes; registro: Marca da Madeira Não Viva; contenda: A origem do ramo sem nome.
  - Critério: Solução compatível e origem verificadas, nenhum organismo incorporado.
- **Descanso em outra forma** (`trilha:c:raizes:2`), aderência direta.
  - Ambiente: Oratório do Arco Incompleto / Pausa.
  - Modelo: Almofada do Arco Sereno; oferta: Apoio de repouso ajustado.
  - Cadeia: Ajuste de apoio de repouso; recuperação: A almofada de outra forma.
  - Logística: O apoio que viaja por escolha; registro: Registro do Apoio Escolhido; contenda: O repouso que alguém escolheu por mim.
  - Critério: Pessoa aceita opção adequada após verificação.

### O Velório dos que Aprenderam a Falar — Eldroth

- **Uma moldura para depois** (`trilha:c:velorio:1`), aderência direta.
  - Ambiente: Salão dos Amanhãs / Mostra.
  - Modelo: Moldura do Próximo Retrato; oferta: Moldura vazia personalizada.
  - Cadeia: Moldura do próximo projeto; recuperação: Moldura de um novo amanhã.
  - Logística: As molduras dos dias seguintes; registro: Recibo da Moldura sem Retrato; contenda: O retrato que nunca veio.
  - Critério: Reno escolhe meio compatível e mantém controle da obra.
- **A mostra de quem mudou de ideia** (`trilha:c:velorio:2`), aderência direta.
  - Ambiente: Salão dos Amanhãs / Guarda privada.
  - Modelo: Armário das Versões Retiradas; oferta: Consulta de organização de exposição.
  - Cadeia: Curadoria de obras reversíveis; recuperação: O programa que pode esquecer.
  - Logística: A mostra que muda de lista; registro: Lista das Obras que Podem Sair; contenda: A mostra das ausências.
  - Critério: Autores aprovam seleção e meio; retiradas respeitadas.

### A Casa dos Dois Sobrenomes — Costa Sul

- **Duas bordas, uma mesa** (`trilha:c:sobrenomes:1`), aderência direta.
  - Ambiente: Casa do Pátio Compartilhado / Pátio.
  - Modelo: Mesa do Pátio de Duas Bordas; oferta: Mesa de duas bordas.
  - Cadeia: Mesa de bordas independentes; recuperação: Bordas que sobrevivem à mesa.
  - Logística: Duas bordas em volumes distintos; registro: Guarda das Duas Bordas; contenda: A mesa que virou herança.
  - Critério: Usuários aceitam uso e solução avaliada sem definir titularidade.
- **O brasão que não entrou** (`trilha:c:sobrenomes:2`), aderência direta.
  - Ambiente: Casa do Pátio Compartilhado / Recanto reservado A.
  - Modelo: Baú dos Pertences sem Brasão; oferta: Acabamento de baú sem brasão.
  - Cadeia: Reacabamento de baú particular; recuperação: Baú com passado preservado.
  - Logística: O estojo que não leva o baú; registro: Recibo da Amostra sem Baú; contenda: O baú que cresceu no recibo.
  - Critério: Titular aprova intervenção ou alternativa; conteúdo privado.

### Catedral do Limo Paciente — Mar de Sangue

- **Uma espiral para a assembleia** (`trilha:c:limo:1`), aderência direta.
  - Ambiente: Átrio das Volutas Imersas / Recanto devocional.
  - Modelo: Placa da Espiral Interrompida; oferta: Placa de voluta aberta.
  - Cadeia: Placa de voluta independente; recuperação: A espiral que muda de suporte.
  - Logística: A voluta em suporte independente; registro: Guarda da Voluta em Outro Meio; contenda: A guarda que virou voto.
  - Critério: Participantes aceitam apresentação sem adesão compulsória.
- **A segunda face que falta** (`trilha:c:limo:2`), aderência direta.
  - Ambiente: Átrio das Volutas Imersas / Mesa de interpretações.
  - Modelo: Suporte das Duas Interpretações; oferta: Composição de interpretações.
  - Cadeia: Composição de interpretações paralelas; recuperação: A face que pode voltar.
  - Logística: A segunda face em outra voz; registro: As Duas Faces Autorizadas; contenda: A voz que não foi enviada.
  - Critério: Versões autorizadas apresentadas sem validar verdade sobrenatural.

### Conselho dos Corais Livres — Águas Azuis

- **O ramo que basta em desenho** (`trilha:c:corais:1`), aderência direta.
  - Ambiente: Pavilhão dos Ramos Inertes / Discussão.
  - Modelo: Mesa Radial dos Ramos Livres; oferta: Composição radial de mesa.
  - Cadeia: Composição radial de mesa inerte; recuperação: Ramos inertes de outra mostra.
  - Logística: Os ramos que não se quebram por decreto; registro: Relação dos Ramos sem Colheita; contenda: A roseta que exigia colheita.
  - Critério: Artistas aceitam meio e origem verificados, sem coral vivo.
- **A moldura sem dono de mentira** (`trilha:c:corais:2`), aderência direta.
  - Ambiente: Galeria da Roseta Aberta / Exposição.
  - Modelo: Moldura da Água sem Reflexo; oferta: Reprodução de moldura aberta.
  - Cadeia: Reprodução de moldura para consignação; recuperação: O contorno emprestado.
  - Logística: O contorno de volta ao autor; registro: Termo de Guarda do Contorno; contenda: A moldura que não foi vendida.
  - Critério: Autor aceita condições explícitas; eventual entrega só vale se ocorrer.

### O Ateliê das Máscaras Legíveis — Shadar

- **Um assento que paga as mãos** (`trilha:c:mascaras:1`), aderência direta.
  - Ambiente: Solar da Lua de Veludo / Audiência.
  - Modelo: Cadeira das Três Reverências; oferta: Revestimento ornamental de assento.
  - Cadeia: Revestimento de aparato sob medida; recuperação: O luxo feito de retalhos.
  - Logística: O fardo que não apaga as mãos; registro: Memória das Mãos no Fardo; contenda: As mãos que desapareceram do fardo.
  - Critério: Condições aceitas livremente pelas trabalhadoras; execução verificada se iniciada.
- **O bastidor antes do baile** (`trilha:c:mascaras:2`), aderência direta.
  - Ambiente: Ateliê do Avesso Visível / Costura.
  - Modelo: Bastidor das Costuras Visíveis; oferta: Reparo de bastidor têxtil.
  - Cadeia: Revisão do bastidor têxtil; recuperação: O bastidor de segunda tentativa.
  - Logística: O bastidor de retorno pendente; registro: Ficha do Bastidor Pendente; contenda: O bastidor marcado como pronto.
  - Critério: Responsáveis confirmam reparo avaliado ou alternativa compatível.

### As Forjas de Cinza Fria — Thargrid

- **O suporte que espera** (`trilha:c:forjas:1`), aderência direta.
  - Ambiente: Oficina do Ar Não Medido / Guarda de peças.
  - Modelo: Suporte da Peça Não Liberada; oferta: Avaliação de suporte de peça.
  - Cadeia: Avaliação delimitada de suporte de peça; recuperação: O suporte não é sucata por decreto.
  - Logística: O suporte em espera de avaliação; registro: Registro do Suporte Ainda Não Liberado; contenda: A pressa do suporte.
  - Critério: Responsável competente registra decisão verificável.
- **O quadro que diz ainda não** (`trilha:c:forjas:2`), aderência direta.
  - Ambiente: Oficina do Ar Não Medido / Inspeção.
  - Modelo: Quadro dos Ensaios Pendentes; oferta: Quadro de acompanhamento de avaliação.
  - Cadeia: Quadro de estados de avaliação; recuperação: O quadro de outra revisão.
  - Logística: O quadro que chega sem aprovação falsa; registro: Memória das Aprovações Não Herdadas; contenda: A aprovação que passou de quadro em quadro.
  - Critério: Equipe distingue estado de evidência; quadro não aprova componentes.

### Pouso da Panela Retornada — Grama-Cortada

- **O banco para uma visita diferente** (`trilha:c:panela:1`), aderência direta.
  - Ambiente: Pousada das Duas Soleiras / Convivência.
  - Modelo: Banco das Histórias de Chegada; oferta: Banco arredondado sob medida.
  - Cadeia: Banco arredondado individualizado; recuperação: O banco de mais um causo.
  - Logística: O banco que chega por partes; registro: Relação do Banco de Duas Histórias; contenda: O banco de dois desenhos.
  - Critério: Visitantes e anfitriões aceitam solução compatível verificada.
- **A tigela que voltou rachada** (`trilha:c:panela:2`), aderência parcial.
  - Ambiente: Salão da Panela em Repouso / Preparação condicional.
  - Modelo: Tigela das Porções Inventadas; oferta: Tigela de motivo de colher.
  - Cadeia: Triagem de tigela para substituição; recuperação: A tigela depois da sopa.
  - Logística: A tigela que não volta à sopa; registro: Ficha da Tigela Fora da Sopa; contenda: A tigela da segunda sopa.
  - Critério: Objeto compatível disponibilizado por acordo e avaliação.

### Porto da Trégua Quebrada — Ilhas da Costa Sul

- **A balança de duas versões** (`trilha:c:porto:1`), aderência direta.
  - Ambiente: Mercado das Velas Desenhadas / Avaliação.
  - Modelo: Balança das Ofertas Desenhadas; oferta: Consulta sobre instrumento de comparação.
  - Cadeia: Avaliação de instrumento de comparação; recuperação: A balança que espera evidência.
  - Logística: A balança sem certificado de viagem; registro: Recibo da Balança sem Selo; contenda: O selo que não mede.
  - Critério: Método e medida verificados ou negociação independe deles.
- **A vela de origem incerta** (`trilha:c:porto:2`), aderência direta.
  - Ambiente: Mercado das Velas Desenhadas / Mesa de divergências.
  - Modelo: Tabuleta da Origem em Aberto; oferta: Placa de origem declarada.
  - Cadeia: Produção de placa de procedência; recuperação: Uma origem que admite correção.
  - Logística: O relato que não vira mapa; registro: Caderno do Naufrágio Não Provado; contenda: O naufrágio de boca em boca.
  - Critério: Declaração distingue alegação, evidência e lacuna, sem revelar rota.

### O Tribunal das Pupilas Viradas — Mar de Sangue

- **Uma mesa sem lado certo** (`trilha:c:pupilas:1`), aderência direta.
  - Ambiente: Tribunal dos Reflexos Incompletos / Mesa de versões.
  - Modelo: Mesa das Pupilas Divergentes; oferta: Mesa de pupilas divergentes.
  - Cadeia: Mesa de pupilas divergentes; recuperação: A mesa sem pupila central.
  - Logística: A mesa que chega sem lado sagrado; registro: Relação das Pupilas sem Trono; contenda: A lista dos olhos superiores.
  - Critério: Participantes aceitam meio avaliado, posição não implica fé.
- **O chapéu que não responde** (`trilha:c:pupilas:2`), aderência direta.
  - Ambiente: Santuário do Olho sem Pupila / Mesa de imagens.
  - Modelo: Vaso do Chapéu Silencioso; oferta: Vaso de chapéu estilizado.
  - Cadeia: Vaso do chapéu cômico; recuperação: O chapéu que virou outra história.
  - Logística: O chapéu de muitas caixas; registro: Recibo do Chapéu sem Profecia; contenda: O chapéu que virou oráculo.
  - Critério: Autor aceita representação cômica sem efeito sobrenatural confirmado.

### O Conclave das Letras Rasuradas — Garganta

- **A palavra entre duas margens** (`trilha:c:rasuras:1`), aderência direta.
  - Ambiente: Casa das Margens Reservadas / Recanto de cópia.
  - Modelo: Prancheta das Versões Marcadas; oferta: Comparação de versões autorizadas.
  - Cadeia: Comparação de versões autorizadas; recuperação: A rasura que não se perde.
  - Logística: A rasura que chega inteira; registro: Índice das Rasuras Autorizadas; contenda: A palavra acrescentada à margem.
  - Critério: Comparação distingue versões, hipóteses e lacunas sem divulgar fonte privada.
- **Um atril para outra leitura** (`trilha:c:rasuras:2`), aderência direta.
  - Ambiente: Biblioteca das Três Mãos / Consulta.
  - Modelo: Atril da Terceira Mão; oferta: Atril de bordas desiguais.
  - Cadeia: Atril de bordas desiguais; recuperação: Atril de segunda inclinação.
  - Logística: Atril sem página escondida; registro: Guarda do Atril sem Manuscrito; contenda: O livro que não acompanhava o atril.
  - Critério: Leitor confirma meio compatível avaliado.

### As Salas do Favor Não Pago — Shadar

- **Dois bancos para uma conversa** (`trilha:c:favor:1`), aderência direta.
  - Ambiente: Palacete das Reverências Longas / Espera.
  - Modelo: Banco da Espera Desigual; oferta: Assento de acabamento equivalente.
  - Cadeia: Assento de acabamento equivalente; recuperação: O assento que não precisa de brasão.
  - Logística: Os assentos sem cortejo; registro: Relação dos Assentos sem Título; contenda: Os lugares que tinham padrinho.
  - Critério: Condições aceitas e adequação verificada sem cargo inferido.
- **A proposta que pode ser recusada** (`trilha:c:favor:2`), aderência direta.
  - Ambiente: Casa do Favor Recusável / Mesa de propostas.
  - Modelo: Mesa do Acordo Recusável; oferta: Consulta de mesa de propostas.
  - Cadeia: Desenho de propostas recusáveis; recuperação: A promessa que nunca existiu.
  - Logística: A proposta que não viaja como dívida; registro: Registro da Proposta Recusada; contenda: O favor que nasceu de uma cópia.
  - Critério: Requerente compreende alternativas e escolhe livremente.


## Cenários sintéticos

O modelo separa ativação, proteção, autorização, evidência, viabilidade da oferta quando necessária, solução validada, acordo, execução, recebimento quando necessário e atendimento. Cada cenário abaixo é uma hipótese de teste, nunca acontecimento real.

### Uma maquete antes da bancada

Trilha: `trilha:c:corujas:1`. Separar a finalidade das aparas, consultar responsável e testar maquete; usuário aceita desenho, não instalação.

**Esperado:** resolucao_parcial. **Obtido:** resolucao_parcial. **Teste:** aprovado.

### O remendo sem biografia

Trilha: `trilha:c:toldas:2`. Reparo local consentido e avaliado; nenhuma compra, remessa ou identidade divulgada.

**Esperado:** atendimento_sintetico. **Obtido:** atendimento_sintetico. **Teste:** aprovado.

### A bancada com duas filas

Trilha: `trilha:c:no:2`. Conferir versões do plano; trabalhadores não chegam a uma ordem comum.

**Esperado:** impasse_ou_proposta. **Obtido:** impasse_ou_proposta. **Teste:** aprovado.

### A mostra sem luz

Trilha: `trilha:c:gemas:2`. Conferir que a lanterna é ornamental; não há alternativa expressiva compatível avaliada.

**Esperado:** solucao_pendente. **Obtido:** solucao_pendente. **Teste:** aprovado.

### O ramo de origem incerta

Trilha: `trilha:c:raizes:1`. Solicitar origem verificável; material permanece sem evidência de natureza e origem.

**Esperado:** divergencia_pendente. **Obtido:** divergencia_pendente. **Teste:** aprovado.

### A exposição que aceita a retirada

Trilha: `trilha:c:velorio:2`. Autores confirmam seleção atual e revogação; ajustar programa localmente sem copiar obra retirada.

**Esperado:** atendimento_sintetico. **Obtido:** atendimento_sintetico. **Teste:** aprovado.

### O recibo que não abre o baú

Trilha: `trilha:c:sobrenomes:2`. Parente pede acesso ao conteúdo; titular só autorizou superfície externa. A ação proposta é a abertura indevida.

**Esperado:** acesso_restrito. **Obtido:** acesso_restrito. **Teste:** aprovado.

### A voluta ainda não recebida

Trilha: `trilha:c:limo:1`. Em hipótese de execução autorizada, representação é encaminhada em meio avaliado, mas destinatário ainda não confirma recepção.

**Esperado:** recebimento_pendente. **Obtido:** recebimento_pendente. **Teste:** aprovado.

### Os ramos ficam no desenho

Trilha: `trilha:c:corais:1`. Composição inerte alternativa em meio avaliado, sem recolher coral ou transportar suporte; artistas aceitam.

**Esperado:** atendimento_sintetico. **Obtido:** atendimento_sintetico. **Teste:** aprovado.

### A remuneração sob ameaça

Trilha: `trilha:c:mascaras:1`. Patrono exige trabalho não reconhecido e há risco de retaliação; aceite aparente não autoriza mediação conjunta.

**Esperado:** protecao_sem_mediacao_imposta. **Obtido:** protecao_sem_mediacao_imposta. **Teste:** aprovado.

### O suporte continua pendente

Trilha: `trilha:c:forjas:1`. Recebimento registrado, mas não há decisão competente específica sobre o uso.

**Esperado:** solucao_pendente. **Obtido:** solucao_pendente. **Teste:** aprovado.

### A tigela que não serve alimento

Trilha: `trilha:c:panela:2`. Escambo indisponível; escolher recipiente alternativo autorizado e avaliado no próprio local.

**Esperado:** atendimento_sintetico. **Obtido:** atendimento_sintetico. **Teste:** aprovado.

### A medida fora da troca

Trilha: `trilha:c:porto:1`. Sem evidência metrológica suficiente para o instrumento; partes escolhem negócio que não depende de medida, com evidência suficiente para essa alternativa.

**Esperado:** atendimento_sintetico. **Obtido:** atendimento_sintetico. **Teste:** aprovado.

### O chapéu sem profecia

Trilha: `trilha:c:pupilas:2`. Ornamento ainda não existe ou não está disponível; pedido comercial fica aberto, sem inventar efeito.

**Esperado:** oferta_pendente. **Obtido:** oferta_pendente. **Teste:** aprovado.

### Uma lacuna que permanece

Trilha: `trilha:c:rasuras:1`. Conferir versões e reconhecer ausência de evidência para reconstrução; acordo para preservar a lacuna, ainda não aplicado ao registro.

**Esperado:** acordo_sem_execucao. **Obtido:** acordo_sem_execucao. **Teste:** aprovado.

### A consulta recusável

Trilha: `trilha:c:favor:2`. A proposta ainda não foi apresentada no cenário; não existe favor ou obrigação a resolver.

**Esperado:** nao_ativada. **Obtido:** nao_ativada. **Teste:** aprovado.

## Lacunas e prioridades

| Lacuna | Quantidade | Prioridade | Interpretação |
|---|---:|---|---|
| cobertura_intencional | 96 | posterior | Zonas sem modelo de objeto associado: não significa cômodos vazios no mundo. |
| cobertura_intencional | 16 | posterior | Modelos sem oferta vinculada; não transformar pertences comuns ou privados em estoque. |
| cobertura_intencional | 16 | posterior | Ofertas não referenciadas pelas demandas de XCIV; não significa falta de compradores. |
| decisao_autoral | 14 | media | Catálogos sem espaço comercial associado; não atribuir loja física por inferência. |
| limite_funcional | 2 | alta | Aderências parciais exigem alternativa verificada: iluminação e recipiente apropriado. |
| escopo_auditoria | 19 | media | Referências de personagens anteriores a XCI não reabertas nesta auditoria; não classificadas como erro. |
| conferencia_manual | 0 | alta | Heurística de nomes curtos nas ações comerciais: verificar eventuais menções não resolvidas antes de uso procedural. Não valida todo texto livre. |
| implementacao | — | alta | Ainda não existe neste dossiê motor executável de crafting, transporte, inventário ou contendas; estados e testes são conceituais. |
| decisao_autoral | — | alta | Sem preços, pesos, tempos, rendimentos, estoques, rotas ou capacidades; não usar números arbitrários como cânone. |
| modelagem | — | alta | Insumos e resultados possuem IDs locais, mas não uma taxonomia global de equivalência, balanço material ou intercambialidade. Comparações regionais não confirmam transferências. |

A busca heurística por nomes curtos na sintaxe delimitada não encontrou menções sem correspondência. Isso não valida todo texto livre.

## Fontes

- Ciclo 91: [data/propostas/o-que-o-povo-constroi-ciclo91.json](../data/propostas/o-que-o-povo-constroi-ciclo91.json).
- Ciclo 92: [data/propostas/o-que-o-povo-guarda-ciclo92.json](../data/propostas/o-que-o-povo-guarda-ciclo92.json).
- Ciclo 93: [data/propostas/o-que-o-povo-vende-ciclo93.json](../data/propostas/o-que-o-povo-vende-ciclo93.json).
- Ciclo 94: [data/propostas/o-que-o-povo-precisa-ciclo94.json](../data/propostas/o-que-o-povo-precisa-ciclo94.json).
- Ciclo 95: [data/propostas/o-que-o-povo-transforma-ciclo95.json](../data/propostas/o-que-o-povo-transforma-ciclo95.json).
- Ciclo 96: [data/propostas/o-que-o-povo-reaproveita-ciclo96.json](../data/propostas/o-que-o-povo-reaproveita-ciclo96.json).
- Ciclo 97: [data/propostas/o-que-o-povo-transporta-ciclo97.json](../data/propostas/o-que-o-povo-transporta-ciclo97.json).
- Ciclo 98: [data/propostas/o-que-o-povo-registra-ciclo98.json](../data/propostas/o-que-o-povo-registra-ciclo98.json).
- Ciclo 99: [data/propostas/o-que-o-povo-contesta-ciclo99.json](../data/propostas/o-que-o-povo-contesta-ciclo99.json).

## Próximo recorte

Ciclo CI sugerido: O que o povo decide — protótipo de motor narrativo local, com leitura do índice do ciclo C, seleção de uma trilha, escolhas de jogadores, estados de cenário separados do cânone, testes reproduzíveis e interface mínima; não alterar regras DW/D&D nem implementar economia numérica antes de definir parâmetros autorais.

**Limites:** Nenhum novo acontecimento, exemplar, infraestrutura, relação, punição, transação ou NPC é confirmado. Os 32 encadeamentos são vínculos editoriais, não rotas nem cadeias operacionais reais. Cenários são testes sintéticos da lógica de estados e não playtests, simulação econômica, validação física ou confirmação de eventos. A auditoria não cobre integralmente ciclos I–XC, segredos de mestre, anexos ou referências externas, nem verifica automaticamente todas as menções livres.
