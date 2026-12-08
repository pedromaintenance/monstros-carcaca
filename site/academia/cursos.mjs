export const courses = [
  {
    "id": "fundamentos",
    "title": "Fundamentos da Carcaça",
    "desc": "O continente, suas referências e a distinção entre fato e proposta.",
    "lessons": [
      {
        "id": "corpo",
        "title": "O corpo de Golzdov",
        "body": [
          "A Carcaça é um continente formado sobre os restos mortais de Golzdov, o Dragão Ancestral. A anatomia do corpo dá sentido à geografia: Garganta ocupa o crânio no extremo leste; Eldroth e Vandar estão na asa direita; Thargrid fica ao norte. O Rio Ancestral atravessa o continente e termina no Abismo, a oeste.",
          "O atlas organiza a leitura em onze setores. Eles não correspondem necessariamente a onze países ou fronteiras. Grama-Cortada, por exemplo, ainda não possui posição continental fixada. Aprender a Carcaça é conhecer o documentado e reconhecer as lacunas."
        ],
        "src": [
          "data/atlas/atlas-base-superficie-v0.1.json"
        ],
        "questions": [
          {
            "q": "Qual dragão dá suporte ao continente?",
            "opts": [
              "Voragar",
              "Golzdov",
              "Rayquaza",
              "Daegon"
            ],
            "a": 1,
            "why": "Golzdov é o ancestral morto."
          },
          {
            "q": "O que são os onze setores?",
            "opts": [
              "Países",
              "Rotas",
              "Divisões de leitura",
              "Espécies"
            ],
            "a": 2,
            "why": "Setores não são automaticamente fronteiras."
          }
        ]
      },
      {
        "id": "fontes",
        "title": "Cânone, proposta e ficção",
        "body": [
          "O acervo distingue manuscrito, síntese documental, proposta editorial e ficção intradiegética. Os dossiês LII–LV ampliam comunidades e ecologias, mas não homologam automaticamente criaturas ou assentamentos.",
          "Os contos CXXVI e CXXVII são histórias imaginadas pelos habitantes. A Cadeira Agradecida não é um monstro canônico. Uma cena proposta não equivale a um acontecimento de campanha; um ID não confere aprovação autoral."
        ],
        "src": [
          "data/atlas/atlas-base-superficie-v0.1.json",
          "data/propostas/povoamento-ecologia-eixo-garganta-rio-foz-ciclo52.json",
          "data/propostas/as-historias-que-contamos-aos-pequenos-ciclo126.json",
          "data/propostas/as-historias-que-contamos-quando-escurece-ciclo127.json"
        ],
        "questions": [
          {
            "q": "Publicar um dossiê canoniza seu conteúdo?",
            "opts": [
              "Sim",
              "Só com ID",
              "Só com imagem",
              "Não"
            ],
            "a": 3,
            "why": "A aprovação é uma decisão autoral independente."
          },
          {
            "q": "A Cadeira Agradecida é uma…",
            "opts": [
              "Figura literária",
              "Divindade",
              "Espécie homologada",
              "Relíquia confirmada"
            ],
            "a": 0,
            "why": "É uma figura da ficção de CXXVII."
          }
        ]
      }
    ]
  },
  {
    "id": "geografia",
    "title": "Geografia e ecologias",
    "desc": "Do crânio às águas azuis.",
    "lessons": [
      {
        "id": "eixos",
        "title": "O leste, o rio e a foz",
        "body": [
          "Garganta é uma cidade-fortaleza sob Varys Duskveil, associada a minas, escavações e controle das passagens. O Templo de Yolskaariin é um templo solar corrompido. Drakport, no Rio Ancestral, é um centro de escravidão associado a Morwen Nightshade. A posição precisa da ilha do Templo da Lua permanece aberta.",
          "A Foz e o Abismo estão no extremo oeste. Ulorian Uln-Shayr é associado à Boca do Abismo. A antiga sede da Rainha foi destruída ou abandonada; o Templo do Crepúsculo fica na Cauda. Essas referências não estabelecem rotas secundárias."
        ],
        "src": [
          "data/atlas/atlas-base-superficie-v0.1.json",
          "data/atlas/redes-historicas-ciclo33.json"
        ],
        "questions": [
          {
            "q": "Qual cidade ocupa o extremo leste?",
            "opts": [
              "Ironwood",
              "Garganta",
              "Drakport",
              "Portomonte"
            ],
            "a": 1,
            "why": "Garganta está no crânio."
          },
          {
            "q": "Qual eixo chega ao Abismo?",
            "opts": [
              "Uma estrada confirmada",
              "Uma fronteira",
              "Rio Ancestral",
              "Uma rota secreta"
            ],
            "a": 2,
            "why": "O rio termina na Foz e no Abismo."
          }
        ]
      },
      {
        "id": "norte-sul",
        "title": "Montanhas, florestas e mares",
        "body": [
          "Thargrid abriga anões e gigantes e o Reino Sob a Montanha; Ironwood, ao sul das montanhas, é um polo de resistência de Elara Stormoak. Eldroth e Vandar estão associados a Sylara Nightwhisper e Damaris Blackthorn. Caatinga e Costa Sul têm conflitos próprios e não estão sob ocupação feérica direta documentada.",
          "Portomonte e o Templo de Deméter são referências costeiras; tortles e tabaxis habitam ilhas monásticas. Kuo-Toa e Abissais marinhos fazem parte do quadro marítimo. As Águas Azuis ficam além das águas corrompidas, mas a delimitação precisa e a distribuição dos governos submersos permanecem em aberto."
        ],
        "src": [
          "data/atlas/atlas-base-superficie-v0.1.json",
          "data/propostas/povoamento-ecologia-alem-sul-ciclo54.json"
        ],
        "questions": [
          {
            "q": "Quem lidera Ironwood?",
            "opts": [
              "Sylara",
              "Elara Stormoak",
              "Morwen",
              "Varys"
            ],
            "a": 1,
            "why": "Elara é a referência da resistência florestal."
          },
          {
            "q": "Qual afirmação não está estabelecida?",
            "opts": [
              "Existem ilhas monásticas",
              "Portomonte é costeira",
              "Há conflitos no sul",
              "Todos os limites marítimos estão fixados"
            ],
            "a": 3,
            "why": "O limite marítimo é uma lacuna."
          }
        ]
      }
    ]
  },
  {
    "id": "historia",
    "title": "História e cronologia",
    "desc": "Da Era da Carcaça à ocupação.",
    "lessons": [
      {
        "id": "eras",
        "title": "Os primeiros reinos e as fadas",
        "body": [
          "Em 0 EC, a morte de Golzdov marca o início da Era da Carcaça. Garganta torna-se cidade-estado livre em 211 EC. A invasão Kuo-Toa pela Costa Sul é registrada em 342 EC; orcs e humanos formam uma coalizão contra os invasores em 351 EC. A Confederação dos Ossos surge em 358 EC.",
          "Em 501 EC, feéricos fogem para Eldroth e Ironwood. Em 666 EC, os Lordes se mudam oficialmente para a Carcaça. Em 711 EC, a Rainha instala-se na margem norte do Abismo. A chegada de refugiados e a conquista posterior são momentos distintos."
        ],
        "src": [
          "data/atlas/redes-historicas-ciclo33.json"
        ],
        "questions": [
          {
            "q": "Quando surge a Confederação?",
            "opts": [
              "351 EC",
              "358 EC",
              "501 EC",
              "666 EC"
            ],
            "a": 1,
            "why": "O marco é 358 EC."
          },
          {
            "q": "O que acontece em 501 EC?",
            "opts": [
              "Morte de Golzdov",
              "Conquista",
              "Fuga de feéricos",
              "Templo do Crepúsculo"
            ],
            "a": 2,
            "why": "A fuga antecede a chegada oficial dos Lordes."
          }
        ]
      },
      {
        "id": "ocupacao",
        "title": "Conquista, ruptura e resistência",
        "body": [
          "As guerras de conquista e a destruição da Confederação são registradas em 875 EC. Voragar trai seu reino em 886 EC; Rayquaza refugia-se no Reino Sob a Montanha em 888 EC. A ocupação consolida-se em 910 EC; o Reino firma-se como bastião em 912 EC. Voragar e os Dragões Ancestrais morrem em 921 EC.",
          "A invasão demoníaca de 983 EC destrói o Templo das Sombras. Em 984 EC, o Senhor do Rio toma Gualápolis. O Templo do Crepúsculo é construído em 999 EC. A cronologia não determina o destino futuro dos personagens."
        ],
        "src": [
          "data/atlas/redes-historicas-ciclo33.json"
        ],
        "questions": [
          {
            "q": "Qual marco ocorreu após 910 EC?",
            "opts": [
              "Traição de Voragar",
              "Refúgio de Rayquaza",
              "Morte de Voragar",
              "Confederação"
            ],
            "a": 2,
            "why": "A morte é registrada em 921 EC."
          },
          {
            "q": "O que marca 983 EC?",
            "opts": [
              "Invasão demoníaca e destruição do Templo das Sombras",
              "Fundação de Garganta",
              "Chegada dos Lordes",
              "Templo do Crepúsculo"
            ],
            "a": 0,
            "why": "O Templo do Crepúsculo é posterior, de 999 EC."
          }
        ]
      }
    ]
  },
  {
    "id": "politica",
    "title": "Poder, povos e resistência",
    "desc": "Redes de dominação e diversidade.",
    "lessons": [
      {
        "id": "corte",
        "title": "A Corte e seus domínios",
        "body": [
          "A influência da Corte Feérica não equivale a um governo homogêneo. Varys Duskveil em Garganta, Morwen Nightshade em Drakport, Sylara Nightwhisper em Eldroth e Damaris Blackthorn em Vandar representam poderes regionais distintos. O rio articula circulação, tributo e extração.",
          "O Reino Sob a Montanha, Ironwood e núcleos clandestinos integram a resistência, sem comando central único documentado. A revolta de Drakport não deve ser tratada como consumada."
        ],
        "src": [
          "data/atlas/atlas-base-superficie-v0.1.json",
          "data/atlas/redes-historicas-ciclo33.json"
        ],
        "questions": [
          {
            "q": "Quem está associado a Vandar?",
            "opts": [
              "Elara",
              "Damaris Blackthorn",
              "Varys",
              "Morwen"
            ],
            "a": 1,
            "why": "É o agente registrado no atlas."
          },
          {
            "q": "As redes de poder são…",
            "opts": [
              "Estradas",
              "Fronteiras exatas",
              "Relações documentais",
              "Comando único"
            ],
            "a": 2,
            "why": "Não constituem cartografia de caminhos."
          }
        ]
      },
      {
        "id": "povos",
        "title": "Povos não são facções",
        "body": [
          "O atlas distingue Abissais marinhos e demônios do Abismo. Kuo-Toa e Abissais marinhos são povos, não monstros coletivamente. No norte, a existência de gigantes e anões não autoriza atribuir instituições de um povo a todos os demais.",
          "Os quatro dossiês LII–LV ampliam povoamento e ecologia. A proposta de uma comunidade permite imaginar práticas de sustento, governo e convivência, sem confirmar que exista uma cidade ou rota. Compartilhar setor não comprova contato."
        ],
        "src": [
          "data/atlas/atlas-base-superficie-v0.1.json",
          "data/propostas/povoamento-ecologia-eixo-garganta-rio-foz-ciclo52.json",
          "data/propostas/povoamento-ecologia-thargrid-ironwood-eldroth-ciclo53.json",
          "data/propostas/povoamento-ecologia-alem-sul-ciclo54.json",
          "data/propostas/povoamento-shadar-grama-cauda-ciclo55.json"
        ],
        "questions": [
          {
            "q": "Abissais marinhos são demônios?",
            "opts": [
              "Sim",
              "Não",
              "Só no norte",
              "Só no rio"
            ],
            "a": 1,
            "why": "O atlas costeiro distingue as categorias."
          },
          {
            "q": "Compartilhar setor prova contato?",
            "opts": [
              "Sim",
              "Se sapientes",
              "Se têm ofício comum",
              "Não"
            ],
            "a": 3,
            "why": "Contato exige evidência própria."
          }
        ]
      }
    ]
  },
  {
    "id": "sociedades",
    "title": "Antropologia e vida cotidiana",
    "desc": "Objetos, aprendizagem, lazer e afetos nas propostas.",
    "lessons": [
      {
        "id": "objetos",
        "title": "Cultura material e aprendizagem",
        "body": [
          "CXXII retoma o Pouso da Panela Retornada e a Casa dos Dois Sobrenomes. A Colher das Receitas Inacabadas transmite gestos sem impor receitas; o Casaco das Duas Bordas permite pensar gosto e identidade sem inferir genealogia. A biografia de um objeto inclui produção, uso, reparo, circulação, memória e transformação.",
          "CXXIII propõe a Roda das Formas Inacabadas na Vila da Pedra que Respira e a Oficina das Margens Livres no Conclave das Letras Rasuradas. A primeira explora escultura e experiência corporal; a segunda separa registro, hipótese e ficção. São instituições candidatas."
        ],
        "src": [
          "data/propostas/o-que-o-povo-leva-consigo-ciclo122.json",
          "data/propostas/o-que-se-aprende-quando-ninguem-manda-ciclo123.json"
        ],
        "questions": [
          {
            "q": "Qual objeto pertence à Casa dos Dois Sobrenomes?",
            "opts": [
              "Casaco das Duas Bordas",
              "Colher das Receitas Inacabadas",
              "Cadeira Agradecida",
              "Carretel do Refrão"
            ],
            "a": 0,
            "why": "O casaco retoma a tradição estética candidata da Casa."
          },
          {
            "q": "O que a Oficina das Margens Livres distingue?",
            "opts": [
              "Armas e armaduras",
              "Registro, hipótese e ficção",
              "Rio e mar",
              "Preço e tributo"
            ],
            "a": 1,
            "why": "A criação não se confunde com evidência histórica."
          }
        ]
      },
      {
        "id": "afetos",
        "title": "Lazer e vínculos",
        "body": [
          "CXXIV propõe jogos de pausa, narrativa e composição no Círculo das Conchas Sonoras, e improvisação, desenho e ritmo no Canto dos Cascos Sem Rei. As celebrações são candidatas, sem calendário estabelecido.",
          "CXXV retoma a Vila das Histórias Cruzadas e a Biblioteca das Espumas Silenciosas. Lysa e Oren podem explorar um cortejo adulto opcional; não há romance ou reciprocidade confirmados. Amizade, lazer e cuidado podem constituir cenas sem missão obrigatória."
        ],
        "src": [
          "data/propostas/o-tempo-que-pertence-ao-povo-ciclo124.json",
          "data/propostas/os-amores-e-as-amizades-que-nos-sustentam-ciclo125.json"
        ],
        "questions": [
          {
            "q": "Onde se propõe a Roda dos Finais Inesperados?",
            "opts": [
              "Cascos Sem Rei",
              "Conchas Sonoras",
              "Pedra que Respira",
              "Dois Sobrenomes"
            ],
            "a": 1,
            "why": "É uma proposta do Círculo na Foz."
          },
          {
            "q": "Qual o estado de Lysa e Oren?",
            "opts": [
              "Casamento",
              "Fato de campanha",
              "Cortejo opcional",
              "Parentesco confirmado"
            ],
            "a": 2,
            "why": "O dossiê não estabelece a relação."
          }
        ]
      }
    ]
  },
  {
    "id": "literatura",
    "title": "Literatura, folclore e horror",
    "desc": "As histórias inventadas pelos habitantes.",
    "lessons": [
      {
        "id": "contos",
        "title": "As histórias dos pequenos",
        "body": [
          "CXXVI propõe contos no Mosteiro dos Registros de Vento, associado a tortles, e no Tribunal das Pupilas Viradas, associado a Kuo-Toa. Pipo tenta guardar uma brisa; uma concha deseja um chapéu. As fábulas possuem variantes e cantigas com letras completas, mas sem melodia fixada.",
          "As figuras pertencem à ficção interna. Os narradores são candidatos anteriores, não autores comprovados. O repertório oferece humor e ternura sem transformar os contos em teologia ou história real."
        ],
        "src": [
          "data/propostas/as-historias-que-contamos-aos-pequenos-ciclo126.json"
        ],
        "questions": [
          {
            "q": "Quem tenta guardar o vento?",
            "opts": [
              "Numa",
              "Pipo",
              "Oren",
              "Sael"
            ],
            "a": 1,
            "why": "Pipo é a tartaruga fictícia."
          },
          {
            "q": "Onde se propõe a história do chapéu?",
            "opts": [
              "Salas do Favor",
              "Ninho dos Relâmpagos",
              "Tribunal das Pupilas Viradas",
              "Vila das Histórias"
            ],
            "a": 2,
            "why": "É uma fábula do recorte Kuo-Toa."
          }
        ]
      },
      {
        "id": "horror",
        "title": "O que assusta os monstros",
        "body": [
          "CXXVII apresenta A Cadeira que Agradecia e O Retrato que Chegava Primeiro nas Salas do Favor Não Pago: dívida, etiqueta e identidade. O Ninho dos Relâmpagos Mudos recebe O Ramo que Lembrava de Todos e O Céu Debaixo do Último Ninho: memória e vastidão impossível.",
          "O Outro Firmamento é uma imagem literária, não uma revelação cosmológica. O mestre pode ler a história ou usar uma variante; qualquer ocorrência real inspirada pelo conto precisaria ser estabelecida separadamente."
        ],
        "src": [
          "data/propostas/as-historias-que-contamos-quando-escurece-ciclo127.json"
        ],
        "questions": [
          {
            "q": "Qual conto explora dívida interminável?",
            "opts": [
              "O Céu Debaixo do Último Ninho",
              "A Cadeira que Agradecia",
              "Pipo",
              "O Quarto"
            ],
            "a": 1,
            "why": "A cadeira cresce a cada agradecimento."
          },
          {
            "q": "O Outro Firmamento é…",
            "opts": [
              "Plano confirmado",
              "Divindade",
              "Local do atlas",
              "Imagem literária"
            ],
            "a": 3,
            "why": "Não descreve cosmologia real."
          }
        ]
      }
    ]
  }
];
