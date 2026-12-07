# Ciclo CXX — As águas que habitamos

**Dossiê de mestre · propostas não homologadas.** Continuidade de XLVII, LIV, LIX e LX; abordagem conceitual do CXIX. Oito espaços, oito instituições e oito personagens do LX são retomados com referências compostas (sociedade + ID local). Quatro interfaces espaciais novas são propostas; nenhum assentamento novo. Os grafos são relações de uso, cuidado e informação, não plantas físicas nem rotas.

## O Berçário das Pinças de Ônix — Mar de Sangue

Referência de assentamento: `comunidade:xlvii:submersa:04` · sociedade: `povo:lx:pinças` · continuidade: `comunidade:lix:03`, `povo:lx:pinças`.

**Base anterior, ainda proposta:** Crustáceos sapientes extraordinários, espécie inventada. Cuidado comunitário de descendentes com liderança por estação. Alimentação bentônica e reprodução ainda não demonstradas. Conjunto de cascos e conchas habitados como casas comunitárias. Representantes de Daegon pretendem usar ovos como pagamento de proteção.

### Chegada

> O visitante vê primeiro uma concha voltada para outra, e depois percebe que o intervalo entre ambas também é habitado. Uma pinça apoia cuidadosamente um fragmento de casco. Ao redor, os moradores evitam perturbar a água junto de uma abertura reservada. Um reparador aponta para um vão que parece desocupado: não é um lugar vazio; foi deixado livre para que alguém possa repousar, aproximar-se ou receber cuidado quando precisar.

### Forma espacial, território e mobilidade

O núcleo pode organizar-se como um conjunto de abrigos recuperados próximos ao substrato, articulados por interfaces de aproximação e zonas de cuidado. Não é necessário imaginar ruas pavimentadas, edifícios estanques ou domos cheios de ar. O espaço entre conchas tem função própria: passagem, comunicação, repouso ou preservação de condições ambientais. Nenhuma dessas configurações garante ocupação em toda profundidade ou em todo o Mar de Sangue.

O território candidato deriva da dependência entre abrigos, áreas de cuidado e recursos, não de uma fronteira cartográfica. A autoridade sobre uma concha não implica propriedade da água que passa por ela. A liderança por estação, preservada da proposta XLVII, permanece sem duração ou critério biológico definido; o Conselho das Pinças Abertas pode discutir usos comuns sem monopolizar o mar.

As ligações podem exigir apoio no substrato, manipulação ou deslocamento na água conforme a anatomia escolhida. Uma pessoa em muda, caso essa biologia seja aprovada, pode precisar de acesso diferente. Um visitante nadador não recebe automaticamente acesso às conchas privadas. Não fixar forma de caranguejo, capacidade de natação, força das pinças ou tolerância à emersão.

### Seis zonas funcionais

| Zona | Origem | Uso | Acesso |
|---|---|---|---|
| Anel das Mudas | LX: anel | Conservar o Anel das Mudas como espaço de repouso condicionado à hipótese de muda; não estabelecer tratamento ou cura. | Moradores em cuidado e pessoas consentidas. |
| Galeria das Conchas Cedidas | LX: conchas | Conservar a Galeria das Conchas Cedidas como conjunto de abrigos, com procedência contestável e diferentes possibilidades de ocupação. | Ocupantes e reparadores autorizados. |
| Vão dos Ovos Guardados | LX: vigia | Conservar o Vão dos Ovos Guardados, se postura e cuidado comunitário forem escolhidos. | Cuidadores e pessoas autorizadas; sem acesso por tributo. |
| Pedra da Promessa Curta | LX: pedra | Conservar a Pedra da Promessa Curta como interface de pactos e deliberação. | Interlocução consentida em canal compreensível. |
| O Intervalo das Conchas | CXX, candidata | Zona candidata de recepção, aproximação e espera, sem entrar em abrigo privado. | Visitantes e moradores, se condições permitirem. |
| O Vão da Água Observada | CXX, candidata | Ponto candidato de observação de mudanças nas condições da água e de dependências dos abrigos. | Moradores e observadores autorizados; não é estação de tratamento. |

### Grafo conceitual

```mermaid
graph TD
  anel["Anel das Mudas"]
  conchas["Galeria das Conchas Cedidas"]
  vigia["Vão dos Ovos Guardados"]
  pedra["Pedra da Promessa Curta"]
  interface["O Intervalo das Conchas"]
  conferencia["O Vão da Água Observada"]
  interface --- pedra
  interface --- conchas
  conchas --- anel
  conchas --- vigia
  conchas --- conferencia
  conferencia --- vigia
  anel --- vigia
  pedra --- conchas
```

- O Intervalo das Conchas ↔ Pedra da Promessa Curta: recepção e negociação.
- O Intervalo das Conchas ↔ Galeria das Conchas Cedidas: aproximação autorizada.
- Galeria das Conchas Cedidas ↔ Anel das Mudas: coordenação de repouso.
- Galeria das Conchas Cedidas ↔ Vão dos Ovos Guardados: trabalho de cuidado.
- Galeria das Conchas Cedidas ↔ O Vão da Água Observada: observação de condições.
- O Vão da Água Observada ↔ Vão dos Ovos Guardados: comunicação de alterações.
- Anel das Mudas ↔ Vão dos Ovos Guardados: redistribuição consentida de cuidado.
- Pedra da Promessa Curta ↔ Galeria das Conchas Cedidas: deliberação sobre ocupação.

Nenhuma relação confirma caminho, distância, dimensão, segurança ou geometria.

### Condições materiais

| Tema | Necessidade | Contradição | Limite |
|---|---|---|---|
| Circulação da água | Condições compatíveis com respiração e cuidado, a definir. | Uma alteração no abrigo de um morador pode afetar outros. | Não estabelecer direção, vazão, oxigenação ou efeito da corrente. |
| Substrato e suporte | Conchas e cascos com procedência e condição adequadas. | Coletar um abrigo pode deslocar um ocupante anterior. | Não presumir estabilidade, resistência ou disponibilidade. |
| Alimento | Dieta e acesso a recursos bentônicos a definir. | Tempo de coleta compete com cuidado e reparo. | Não usar ovos ou moradores sapientes como insumo alimentar. |
| Mar de Sangue | Definir condições específicas de vida no recorte escolhido. | A aparência da água pode levar visitantes a pressupor perigos ou poderes. | Não deduzir composição, visibilidade, toxicidade, respiração ou proteção mágica. |

### Organização do trabalho e do cuidado

1. Identificar ocupantes, funções e dependências antes de modificar um abrigo.
2. Consultar o Conselho das Pinças Abertas e pessoas afetadas; distinguir autorização de posse.
3. Conferir procedência e condição dos materiais com o Ofício das Conchas Devolvidas.
4. Negociar trabalho, repouso e cuidado com a Roda dos Guardadores de Postura, se aplicável.
5. Observar efeitos após a intervenção; suspender ou rever quando houver dúvida, sem declarar segurança.

### Instituições retomadas de LX

- **Conselho das Pinças Abertas** (assembleia): Decidir usos comuns sem retirar autonomia corporal ou familiar.
- **Roda dos Guardadores de Postura** (cuidado): Articular acesso reservado, descanso e cuidado sem contabilizar crias como dívida.
- **Ofício das Conchas Devolvidas** (materiais): Examinar procedência antes de redistribuir abrigos.
- **Testemunhas do Prazo Quebrável** (pacto): Delimitar prazo e consentimento de qualquer promessa de proteção, sem penhor de descendentes.

### Personagens retomados de LX

- **Mava Sete-Mudas** (mava): Avaliar a distribuição do repouso e do trabalho de cuidado; não transformar ajuda em submissão.
- **Orkel Concha-Cedida** (orkel): Examinar procedência de uma concha e a tensão entre proteção contra saque e exclusão.
- **Draun do Prazo Curto** (draun): Distinguir promessa de proteção, obrigação e direito de entrada; verificar limites da tradução.
- **Sezri Pinça-Fechada** (sezri): Questionar decisões que dependem do saber cotidiano de cuidadores sem lhes conceder voz.

### Práticas candidatas

- **A concha ainda habitada:** Antes de considerar um casco disponível, consultar ocupantes ou buscar sinais com meios não invasivos; dúvida não equivale a abandono.
- **O intervalo que não se ocupa:** Uma área livre pode ter finalidade de aproximação e cuidado. Seu uso deve ser discutido antes de receber novo abrigo.
- **O repouso que não vira pedágio:** Hipótese de reciprocidade em que o cuidado temporário não constitui direito sobre corpo, descendentes ou moradia.

### Aventuras abertas

#### A concha que fechou o intervalo

Orkel propõe instalar uma concha cedida em espaço aparentemente vazio. Mava e Sezri afirmam que o intervalo pode servir ao acesso de pessoas em cuidado. Não se conhece ainda a condição da água ou a função precisa do vão.

**Questão:** Quem pode transformar espaço compartilhado em abrigo privativo?

| Escolha | Consequência condicional |
|---|---|
| Suspender a instalação e ouvir usuários | Pode revelar dependências ou manter dúvida; não confirma capacidade. |
| Conferir procedência e condição da concha | Pode justificar outro uso, se material e lugar existirem. |
| Negociar ocupação reversível | Somente com consentimento e condições adequadas; não garante segurança. |
| Manter a demanda de abrigo aberta | Preserva a possibilidade de outra solução; não resolve automaticamente a falta de espaço. |

Outras escolhas são possíveis. Nenhum acontecimento ocorreu.

#### A proteção que pede entrada

Um emissário afirma que um pacto de proteção lhe concede direito de acessar o Vão dos Ovos Guardados. Draun questiona os termos e Sezri contesta a representação dos descendentes. O emissário pode reivindicar autoridade de Daegon, mas sua presença, mandato e pacto são elementos opcionais da cena.

**Questão:** Uma promessa de segurança pode transferir autoridade sobre espaços de cuidado?

| Escolha | Consequência condicional |
|---|---|
| Solicitar termos e testemunhos consentidos | Pode esclarecer limites ou revelar divergência; não autentica o pacto. |
| Oferecer interlocução na Pedra da Promessa Curta | Pode permitir negociação sem entrada em área reservada. |
| Renegociar ou recusar o acesso | As partes podem divergir; não predeterminar retaliação ou proteção. |
| Não mediar | Os moradores decidem dentro de suas possibilidades; nenhuma cobrança se torna fato. |

Outras escolhas são possíveis. Nenhum acontecimento ocorreu.

### Perguntas autorais

- Quais formas de deslocamento e respiração são possíveis em cada fase de vida?
- A muda, os ovos e a convalescença têm quais condições e duração?
- Que materiais e condições da água permitem habitação estável nesse recorte do Mar de Sangue?
- Como se reconhece uma concha desocupada sem presumir titularidade?
- Que autoridade, se alguma, agentes de Daegon realmente exercem sobre essa comunidade?

## A Vila das Tintas de Polvo — Águas Azuis

Referência de assentamento: `comunidade:xlvii:submersa:10` · sociedade: `povo:lx:tintas` · continuidade: `povoamento:liv:15`, `comunidade:lix:09`, `povo:lx:tintas`.

**Base anterior, ainda proposta:** Polvos inteligentes de sociedade própria, espécie proposta. Conselho por mudança de cor e memória de abrigos. Predação e cultivo de organismos de recife hipotéticos. Tocas compartilhadas e espaços de escrita cromática propostos. Uma cidade tritã deseja controlar seus sinais como código militar.

### Chegada

> Uma forma colorida aparece à entrada de uma fresta, desaparece atrás de uma pedra e reaparece com outro contraste. O visitante tenta seguir a sequência, mas uma moradora o orienta para uma superfície compartilhada. Aquilo que ele tomou por uma placa de endereço talvez fosse uma mensagem familiar. Em vez de mostrar onde alguém vive, o espaço público lhe oferece um lugar para perguntar.

### Forma espacial, território e mobilidade

As Tocas de Fresta Aberta podem formar núcleos de ocupação descontínuos em substrato recifal candidato. A vila não depende de fachada ou praça permanente; o espaço coletivo pode surgir de superfícies onde diferentes pessoas conseguem perceber mensagens. Entre núcleos, algumas relações são comunicação ou memória, não trajetos. Não presumir que cavidades sejam vazias, que recifes possam ser escavados ou que o mar tenha iluminação uniforme.

O Conselho do Fundo Mutável pode negociar uso de abrigos e limites de coleta sem estabelecer soberania sobre todo o recife. Uma história sobre uma toca não é prova de propriedade nem autorização de entrada. Moradores deslocados podem preservar lembranças sem revelar abrigo presente; a autoridade de quem traduz sinais não é autoridade sobre o território.

A possibilidade de atravessar uma fresta depende da anatomia, do tamanho e das condições locais; não presumir deformação ilimitada, oito braços universais ou natação sem restrição. Outras espécies podem necessitar de interfaces distintas. Alterações de visibilidade podem mudar a acessibilidade comunicativa sem alterar a possibilidade física de deslocamento.

### Seis zonas funcionais

| Zona | Origem | Uso | Acesso |
|---|---|---|---|
| Tocas de Fresta Aberta | LX: abrigo | Conservar as Tocas de Fresta Aberta como ocupações privadas ou compartilhadas, evitando apropriar substrato vivo sem avaliação. | Moradores e visitantes especificamente convidados. |
| Sala dos Contrastes Vivos | LX: cor | Conservar a Sala dos Contrastes Vivos como deliberação com canais alternativos. | Participantes por modalidades compatíveis e consentidas. |
| Galeria dos Abrigos Lembrados | LX: lembranca | Conservar a Galeria dos Abrigos Lembrados sem expor localização atual de deslocados. | Memória pública consentida; detalhes reservados. |
| Fenda do Recado Suspenso | LX: ajuda | Conservar a Fenda do Recado Suspenso para mensagens que aguardam resposta. | Autores e destinatários conforme autorização. |
| O Limiar sem Endereço | CXX, candidata | Interface candidata de acolhimento e tradução sem divulgar tocas privadas. | Visitantes consentidos; não comprova entrada. |
| A Margem dos Recifes em Descanso | CXX, candidata | Zona candidata de discussão de condições ambientais e limites de intervenção. | Moradores e observadores autorizados; não estabelece área protegida oficial. |

### Grafo conceitual

```mermaid
graph TD
  abrigo["Tocas de Fresta Aberta"]
  cor["Sala dos Contrastes Vivos"]
  lembranca["Galeria dos Abrigos Lembrados"]
  ajuda["Fenda do Recado Suspenso"]
  interface["O Limiar sem Endereço"]
  observacao["A Margem dos Recifes em Descanso"]
  interface --- cor
  interface --- ajuda
  cor --- abrigo
  cor --- lembranca
  cor --- observacao
  ajuda --- abrigo
  observacao --- abrigo
  lembranca --- ajuda
```

- O Limiar sem Endereço ↔ Sala dos Contrastes Vivos: interlocução pública.
- O Limiar sem Endereço ↔ Fenda do Recado Suspenso: entrega consentida de mensagem.
- Sala dos Contrastes Vivos ↔ Tocas de Fresta Aberta: deliberação sobre uso de abrigos.
- Sala dos Contrastes Vivos ↔ Galeria dos Abrigos Lembrados: consulta a memória pública.
- Sala dos Contrastes Vivos ↔ A Margem dos Recifes em Descanso: negociação de limites ambientais.
- Fenda do Recado Suspenso ↔ Tocas de Fresta Aberta: comunicação reservada, sem passagem implícita.
- A Margem dos Recifes em Descanso ↔ Tocas de Fresta Aberta: verificação de dependências do substrato.
- Galeria dos Abrigos Lembrados ↔ Fenda do Recado Suspenso: contato consentido sem endereço obrigatório.

Nenhuma relação confirma caminho, distância, dimensão, segurança ou geometria.

### Condições materiais

| Tema | Necessidade | Contradição | Limite |
|---|---|---|---|
| Visibilidade e contraste | Condições perceptivas adequadas à expressão escolhida. | Uma mudança ambiental pode excluir participantes da deliberação. | Não estabelecer profundidade, cor visível ou alcance de sinais. |
| Substrato recifal | Abrigos e superfícies que não comprometam condições de vida. | Demanda por moradia pode competir com a conservação do habitat. | Não provar espécie de coral, capacidade de extração ou taxa de recuperação. |
| Alimento e cuidado | Recursos compatíveis com biologia em aberto. | Restrições de coleta podem afetar moradores sem reserva. | Não confirmar cultivo, dieta ou produtividade. |
| Comunicação e privacidade | Canais alternativos e consentimento para registro. | Padronizar mensagens pode favorecer controle externo e interno. | Não transformar linguagem em código militar universal ou mapa. |

### Organização do trabalho e do cuidado

1. Identificar necessidade de abrigo ou interface sem pressupor nova escavação.
2. Consultar ocupantes, Conselho do Fundo Mutável e pessoas responsáveis pelo cuidado.
3. Examinar condições e dependências do substrato com o Ofício das Presas Bastantes.
4. Negociar modalidades de expressão e limites de divulgação com os Intérpretes de Contraste e Guardiões das Tocas Ausentes.
5. Rever efeitos e acessibilidade; conservar memória consentida sem publicar endereços.

### Instituições retomadas de LX

- **Conselho do Fundo Mutável** (conselho): Negociar uso de abrigos e limites de intervenções sem governar outras sociedades.
- **Intérpretes de Contraste** (tradução): Definir tradução pública consentida e alternativas em condições perceptivas distintas.
- **Guardiões das Tocas Ausentes** (memoria): Preservar relatos e omitir detalhes que exponham moradores.
- **Ofício das Presas Bastantes** (sustento): Discutir coleta e conservação sem monopolizar a definição de quem é pessoa.

### Personagens retomados de LX

- **Riel Sete-Contrastes** (riel): Negociar acesso a informação pública sem monopolizar interpretação.
- **Voora da Toca Esquecida** (voora): Separar memória de endereço e possibilidade de localização de deslocados.
- **Ossu Matiz-Quebrado** (ossu): Discutir conservação do recife e necessidades alimentares imediatas.
- **Tenna da Tinta Recusada** (tenna): Defender sinais familiares contra apropriação, considerando a necessidade de reparar abrigos.

### Práticas candidatas

- **A fresta que não é porta:** Reconhecer que uma abertura física não é convite nem prova de que o interior está desocupado.
- **O contraste repartido:** Combinar canais diferentes para deliberar quando uma modalidade se torna inacessível, sem impor tradução.
- **A lembrança sem localização:** Uma representação candidata pode guardar relações, afetos e histórias sem indicar como alcançar o lugar.

### Aventuras abertas

#### Quando o fundo deixou de responder em cores

Uma alteração de visibilidade candidata dificulta interpretar mensagens na Sala dos Contrastes Vivos. Riel propõe outro canal; Tenna teme que o novo registro exponha padrões familiares. A causa ambiental permanece em aberto.

**Questão:** Como manter participação coletiva sem entregar confidências para obter acesso à palavra?

| Escolha | Consequência condicional |
|---|---|
| Suspender decisões irreversíveis e verificar compreensão | Pode identificar limites sem diagnosticar a água. |
| Negociar modalidade alternativa | Pode permitir participação; nenhuma técnica universal é garantida. |
| Separar mensagem pública de expressão privada | Pode reduzir exposição, se autores concordarem. |
| Registrar divergência e adiar | Não transforma ausência de resposta em decisão. |

Outras escolhas são possíveis. Nenhum acontecimento ocorreu.

#### Uma toca para quem chegou sem endereço

Um morador pede abrigo sem revelar seu local anterior. Ossu alerta para possíveis efeitos de adaptar uma fresta; Voora se opõe a exigir histórico completo de deslocamento. Não se confirma migração, perseguição ou disponibilidade de moradia.

**Questão:** Como conciliar acolhimento, privacidade e dependências ecológicas?

| Escolha | Consequência condicional |
|---|---|
| Ouvir necessidades sem exigir endereço anterior | Pode esclarecer demanda, sem garantir vaga. |
| Verificar opções já consentidas de ocupação | Pode permitir uso temporário se condições existirem. |
| Negociar alternativa sem modificar substrato vivo | Depende de recursos, corpos e consentimento. |
| Manter o pedido aberto | A comunidade pode continuar a discutir; nenhuma expulsão ou instalação é automática. |

Outras escolhas são possíveis. Nenhum acontecimento ocorreu.

### Perguntas autorais

- Quais anatomias, modalidades sensoriais e limites de deslocamento são possíveis?
- Que condições de iluminação, água e substrato permitem habitação e comunicação?
- Como se organizam reprodução, cuidado e longevidade sem copiar polvos reais?
- Que limites distinguem registro de memória, identificação de pessoa e localização de abrigo?
- Qual relação concreta, se houver, existe com autoridades tritãs e outros povos das Águas Azuis?


## Comparação sem contato comprovado

| Dimensão | Pinças de Ônix | Tintas de Polvo |
|---|---|---|
| Morfologia | Conchas e cascos recuperados | Frestas e interfaces de contraste |
| Dependência ambiental | Condições da água em abrigos e cuidado | Visibilidade, substrato e condições de expressão |
| Privacidade | Limites de acesso aos espaços de cuidado | Memória e mensagens sem endereço obrigatório |
| Trabalho | Reparo, coleta e cuidado | Conservação, interpretação e coleta |
| Contradição | Apropriação de abrigo e descendentes por dívida | Apropriação de linguagem e informação territorial |

## Princípios de urbanismo aquático

- **A água é ambiente compartilhado:** Ocupação de um abrigo não implica posse de toda a água nem controle sobre seus efeitos.
- **Vazio pode ter função:** Intervalos podem servir a acesso, cuidado, comunicação ou condições ambientais.
- **Visibilidade não é autorização:** Perceber uma mensagem ou uma abertura não concede acesso.
- **Habitat não é estoque:** Substrato vivo e conchas ocupadas não são matéria disponível automaticamente.
- **Mobilidade não é uniforme:** Cada corpo e condição de vida pode exigir alternativa de acesso.
- **A manutenção protege a vida:** Avaliar dependências e efeitos antes de intervir; a ficção não substitui engenharia.

## Salvaguardas

- Não fixar profundidade, pressão, salinidade, oxigenação, correntes, visibilidade, toxicidade ou regime de respiração.
- Não confundir sangue eterno e corrupção nem revelar segredos cosmológicos.
- A fronteira rubra/azul móvel não define soberania, rotas ou vizinhança.
- Nenhum organismo, habitat ou espécie nova; não pressupor contato entre ecologias anteriormente propostas.
- Abissais marinhos não são demônios do Abismo; não atribuir comportamento único aos cultos de Daegon ou autoridades tritãs.
- Os ovos de povos sapientes não são tributo nem matéria-prima.
- Não declarar estruturas construídas, segurança, engenharia, população, eventos ou contratos confirmados.
- Sem playtest humano; validação estrutural não equivale a biologia, engenharia ou qualidade literária.

## Validação

17 verificações estruturais em V8: origens, referências, reuso, contagens, unicidade e conectividade. Não são testes de engenharia, condições aquáticas, jogabilidade ou qualidade literária. Biologia anterior permanece hipotética; nenhuma espécie ou nova localidade criada.

## Próximo recorte

CXXI — O que permanece quando a casa desaparece: retomar comunidades propostas de Eldroth e do Rio Ancestral ligadas a exílio, memória e acolhimento, verificando as fontes antes de escolher. Explorar habitação temporária, reconstrução de vínculos e continuidade cultural sem inventar deslocamentos históricos ou criar motores.
