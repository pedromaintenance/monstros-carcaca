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
            "why": "Golzdov é o ancestral morto.",
            "feedback": [
              "Voragar pertence à história posterior de traição; não é o corpo fundador.",
              "Golzdov é o Dragão Ancestral cujos restos formam o continente.",
              "Rayquaza é príncipe refugiado em Thargrid, não o dragão fundador.",
              "Daegon é referência religiosa marinha, não o suporte anatômico do continente."
            ],
            "difficulty": "recordacao"
          },
          {
            "q": "O que são os onze setores?",
            "opts": [
              "Países",
              "Rotas",
              "Divisões de leitura",
              "Macrorregiões administrativas fixadas"
            ],
            "a": 2,
            "why": "Setores não são automaticamente fronteiras.",
            "feedback": [
              "Países exigem fronteiras e governos definidos; os setores não os estabelecem.",
              "Relações de leitura não fornecem trajetos navegáveis.",
              "O atlas organiza onze recortes de estudo, sem exigir unidade política.",
              "A divisão do atlas não constitui uma administração territorial comum."
            ],
            "difficulty": "interpretacao"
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
              "Só com representação cartográfica",
              "Não"
            ],
            "a": 3,
            "why": "A aprovação é uma decisão autoral independente.",
            "feedback": [
              "Publicação disponibiliza o texto, mas não equivale a aprovação.",
              "Identificadores permitem rastrear registros, não homologá-los.",
              "Uma ilustração representa uma hipótese; não decide seu estatuto.",
              "A aprovação é uma decisão autoral separada."
            ],
            "difficulty": "interpretacao"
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
            "why": "É uma figura da ficção de CXXVII.",
            "feedback": [
              "É uma figura da ficção intradiegética CXXVII.",
              "O conto não estabelece uma potência divina.",
              "A narrativa não homologa espécie.",
              "A presença na história não confirma um objeto material."
            ],
            "difficulty": "interpretacao"
          }
        ]
      },
      {
        "id": "camadas-documentais",
        "title": "Como investigar a Carcaça",
        "body": [
          "Uma afirmação autoral, uma síntese documental e uma proposta editorial têm funções diferentes. A primeira registra uma decisão ou descrição do autor; a síntese reorganiza referências em setores, redes e marcos; a proposta desenvolve hipóteses que ainda aguardam revisão. Uma cena imaginada não é acontecimento de campanha, e uma fábula não é depoimento histórico.",
          "O ciclo CXV auditou 49 comunidades nos dossiês LII–LV, 16 comunidades no laboratório e 11 setores. Não são números de habitantes, cidades canônicas ou maturidade cultural. Uma comunidade retomada em vários ciclos deve ser reconhecida pelo identificador e sua origem, não somada novamente a cada menção.",
          "Para estudar um conceito, localize a fonte, seu estatuto e suas lacunas. Grama-Cortada, por exemplo, possui descrição cultural, mas posição continental em aberto. Saber que uma posição não foi decidida faz parte do conhecimento do mundo.",
          "Uma proposta pode ser escolhida pelo mestre para uma sessão. Registre a escolha separadamente e não a transforme em fato passado ou em regra universal. Compare registros de diferentes ciclos para perceber o que foi retomado, desenvolvido ou deixado em aberto."
        ],
        "src": [
          "data/atlas/atlas-base-superficie-v0.1.json",
          "data/propostas/a-carcaca-validada-ciclo115.json",
          "data/propostas/as-vozes-da-carcaca-ciclo130.json"
        ],
        "questions": [
          {
            "q": "Quantas comunidades os dossiês LII–LV registram na auditoria CXV?",
            "opts": [
              "49",
              "16",
              "11",
              "96"
            ],
            "a": 0,
            "why": "São registros de propostas, não um censo.",
            "feedback": [
              "49 é a contagem dos dossiês LII–LV.",
              "16 é o subconjunto do laboratório.",
              "11 é o número de setores de leitura.",
              "96 pertence a outro inventário, não ao recorte LII–LV."
            ],
            "difficulty": "recordacao"
          },
          {
            "q": "Quantas comunidades estão no laboratório CXV?",
            "opts": [
              "49",
              "16",
              "11",
              "42"
            ],
            "a": 1,
            "why": "O laboratório é um subconjunto de 16 registros.",
            "feedback": [
              "49 conta o conjunto dos dossiês LII–LV.",
              "16 corresponde ao laboratório.",
              "11 são os setores.",
              "42 é outra contagem do inventário editorial, não o laboratório."
            ],
            "difficulty": "recordacao"
          },
          {
            "q": "Como evitar contar a mesma comunidade várias vezes?",
            "opts": [
              "Somar menções",
              "Excluir todos os registros",
              "Verificar identidade e origem",
              "Agrupar apenas por região"
            ],
            "a": 2,
            "why": "O identificador e a origem estabelecem continuidade.",
            "feedback": [
              "Menções repetidas multiplicam o mesmo registro.",
              "Eliminar todas as versões perde a história editorial.",
              "Identidade e origem permitem reconhecer retomadas.",
              "Agrupar apenas por região não identifica uma comunidade."
            ],
            "difficulty": "aplicacao"
          },
          {
            "q": "Qual camada reorganiza referências regionais?",
            "opts": [
              "Cantiga",
              "Ficha de combate",
              "Cena ocorrida",
              "Síntese documental"
            ],
            "a": 3,
            "why": "O atlas sintetiza fontes.",
            "feedback": [
              "A literatura pode registrar valores, mas não é a síntese territorial.",
              "Fichas de jogo descrevem mecânicas, não organizam regiões.",
              "Uma cena ocorrida pode informar uma campanha, não substitui o atlas.",
              "A síntese documental reúne referências de diferentes fontes."
            ],
            "difficulty": "interpretacao"
          },
          {
            "q": "Qual lacuna de Grama-Cortada permanece?",
            "opts": [
              "Posição continental",
              "Nome do condado",
              "Existência do índice",
              "Descrição de hospitalidade"
            ],
            "a": 0,
            "why": "O mapa não fixa sua posição.",
            "feedback": [
              "A localização continental não está fixada.",
              "O condado é nomeado.",
              "O índice existe.",
              "A hospitalidade é descrita, ainda que práticas particulares sejam propostas."
            ],
            "difficulty": "recordacao"
          },
          {
            "q": "Uma cena candidata pode ser usada como?",
            "opts": [
              "Fato passado automático",
              "Possibilidade escolhida pelo mestre",
              "Regra universal",
              "Depoimento comprovado"
            ],
            "a": 1,
            "why": "A escolha é independente da publicação.",
            "feedback": [
              "A cena não ocorreu por estar escrita.",
              "O mestre pode escolher a possibilidade e registrar seu uso.",
              "Uma proposta de cena não cria regra universal.",
              "A cena não é testemunho de um evento passado."
            ],
            "difficulty": "aplicacao"
          }
        ],
        "exercise": "Escolha um verbete e escreva três frases: fato sustentado, proposta e lacuna. Confira cada uma na fonte."
      },
      {
        "id": "caso-evidencia",
        "title": "Seminário: do indício à decisão autoral",
        "body": [
          "Situação hipotética: um mestre encontra uma cadeira falante num conto, uma criatura num bestiário candidato e um lugar no atlas. Antes de reuni-los numa aventura, deve identificar a função documental de cada registro.",
          "A Cadeira Agradecida pertence à ficção intradiegética. Um conto pode revelar valores e temores de narradores sem provar existência de entidade. A ficha candidata oferece uma possibilidade de encontro. O atlas organiza referências geográficas sem confirmar tudo que se conta a respeito delas.",
          "Construa três colunas: evidência, interpretação e decisão de mesa. Na primeira, cite o que a fonte sustenta; na segunda, registre uma hipótese e uma alternativa; na terceira, descreva o uso escolhido para uma sessão. A última não altera automaticamente o acervo.",
          "Se dois textos divergem, preserve a origem e o estatuto de ambos. Um texto posterior pode ampliar uma hipótese sem homologá-la. Procure uma decisão autoral explícita em vez de fundir registros pela semelhança dos nomes.",
          "Resposta-modelo: conto, ficha e atlas são três camadas diferentes. Nenhuma isoladamente comprova encontro passado."
        ],
        "src": [
          "data/atlas/atlas-base-superficie-v0.1.json",
          "data/propostas/as-vozes-da-carcaca-ciclo130.json",
          "data/propostas/bestiario-predadores-e-assombros-ciclo131.json"
        ],
        "questions": [
          {
            "q": "Uma criatura aparece num conto. O que isso comprova?",
            "opts": [
              "Sua presença no repertório literário",
              "Uma espécie homologada",
              "Um encontro passado",
              "Uma divindade"
            ],
            "a": 0,
            "why": "Ficção não prova ocorrência.",
            "difficulty": "analise",
            "feedback": [
              "O conto demonstra apenas presença no repertório narrativo.",
              "A homologação precisa de decisão separada.",
              "Ficção não comprova encontro ocorrido.",
              "O texto não transforma a figura em divindade."
            ]
          },
          {
            "q": "Uma ficha candidata é usada numa sessão. O que registrar?",
            "opts": [
              "Aprovação automática de todo dossiê",
              "Escolha e acontecimentos separados da aprovação autoral",
              "Nova regra universal",
              "Exclusão do original"
            ],
            "a": 1,
            "why": "Uso local não homologa o cenário.",
            "difficulty": "aplicacao",
            "feedback": [
              "Usar uma ficha não aprova todo o dossiê.",
              "O registro de mesa permanece distinto da decisão autoral.",
              "Uma aplicação local não altera regras gerais.",
              "O registro original continua útil para rastreabilidade."
            ]
          },
          {
            "q": "Dois documentos parecem contraditórios. Qual procedimento preserva evidências?",
            "opts": [
              "Escolher o mais novo sem ler",
              "Fundir nomes",
              "Registrar versões e procurar decisão autoral",
              "Apagar o primeiro"
            ],
            "a": 2,
            "why": "Preserve origem e estatuto.",
            "difficulty": "analise",
            "feedback": [
              "Data posterior não garante substituição autoral.",
              "Nomes parecidos podem designar registros diferentes.",
              "Conservar versões permite identificar a decisão que resolve a divergência.",
              "Apagar a versão anterior elimina evidência."
            ]
          }
        ],
        "exercise": "Faça uma ficha de três colunas para um conto, uma criatura e um lugar.",
        "related": [
          "literatura/antologia-vozes",
          "bestiario/ecologia-1"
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
            "why": "Garganta está no crânio.",
            "feedback": [
              "Ironwood fica ao sul das montanhas de Thargrid.",
              "Garganta ocupa o crânio no extremo leste.",
              "Drakport está associada ao eixo fluvial.",
              "Portomonte é referência costeira."
            ],
            "difficulty": "recordacao"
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
            "why": "O rio termina na Foz e no Abismo.",
            "feedback": [
              "Não há estrada integral confirmada.",
              "A fonte não define o eixo como fronteira.",
              "O Rio Ancestral termina na Foz e no Abismo.",
              "Uma rota secreta não está estabelecida pelo mapa."
            ],
            "difficulty": "recordacao"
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
            "why": "Elara é a referência da resistência florestal.",
            "feedback": [
              "Sylara está associada à ocupação de Eldroth.",
              "Elara Stormoak é a liderança ranger de Ironwood.",
              "Morwen administra Drakport.",
              "Varys ocupa a Garganta."
            ],
            "difficulty": "recordacao"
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
            "why": "O limite marítimo é uma lacuna.",
            "feedback": [
              "O texto documenta o conjunto insular monástico.",
              "Portomonte é um centro costeiro documentado.",
              "Há conflitos locais no sul.",
              "A interface marítima é variável e não possui delimitação fixa."
            ],
            "difficulty": "analise"
          }
        ]
      },
      {
        "id": "setores-onze",
        "title": "Atlas comparativo: os onze setores",
        "body": [
          "Os setores do atlas organizam a leitura, não são países nem fronteiras. Estude orientação, poder e cultura separadamente: Thargrid e Ironwood aparecem juntos na síntese, mas não são a mesma autoridade.",
          "O Crânio e a Garganta — Crânio de Golzdov, no extremo leste. Poder de referência: Ocupação shadow fey comandada por Varys Duskveil. Cultura: Humanos das escavações e da fortaleza; escrita e memória dos antigos Yokai; ocupação Shadow Fey sob Varys. Em aberto: Assentamentos menores, minas e distribuição de vestígios Yokai.",
          "O Eixo do Rio Ancestral — Veia fluvial do continente. Poder de referência: Cidades sob domínio da Corte; Drakport associada a Lady Morwen Nightshade. Cultura: Comunidades ribeirinhas não individualizadas; comércio, tributos e escravidão em Drakport; Corte Shadow Fey. Em aberto: Vilas do rio, passagens e posição longitudinal da ilha do Templo da Lua.",
          "Costa Sul e Mar de Sangue — Costa e arquipélagos do Além Sul. Poder de referência: Fora da ocupação feérica direta; conflitos terrestres e ataques sacrificiais marítimos. Cultura: Humanos costeiros e agrícolas; monasticismo insular tortle/tabaxi; comunidades Kuo-Toa; Abissais marinhos distintos de demônios. Em aberto: Individualizar ilhas, comunidades litorâneas e cidades submersas.",
          "Caatinga do Além Sul — Terras áridas do Além Sul. Poder de referência: Sem colonização feérica direta documentada; conflitos próprios entre comunidades. Cultura: Comunidades dispersas de orcs; exilados humanos; história de aliança orc-humana anti-Kuo-Toa. Em aberto: Localidade habitada nomeada, fontes d'água e limites com Costa Sul.",
          "Eldroth e Vandar — Asa direita de Golzdov. Poder de referência: Lady Sylara Nightwhisper vigia Eldroth; Lord Damaris Blackthorn ocupa Vandar. Cultura: Elfos da Floresta e círculos druídicos; estratégias de sobrevivência sob Sylara; ruínas de Vandar sob Damaris. Em aberto: Vilas, refúgios, covis e distinção entre cidade viva e ruína ocupada.",
          "Montanhas de Thargrid e Ironwood — Montanhas do norte e fortaleza florestal ao sul delas. Poder de referência: Reino Sob a Montanha independente; Ironwood é principal força irregular sob Elara Stormoak. Cultura: Clãs anões mineradores e ferreiros; gigantes com Ordenamento; draconatos de juramentos; rangers e refugiados de Ironwood. Em aberto: Núcleos subterrâneos, aldeias de gigantes, refúgios e fronteiras de Ironwood.",
          "A Foz e o Abismo — Extremo oeste; queda colossal do Rio Ancestral. Poder de referência: Ulorian Uln-Shayr ocupa a Boca do Abismo; antiga sede da Rainha destruída/abandonada. Cultura: Memória Yokai ligada ao Arquivo; antiga Gualápolis; ocupação Shadow Fey de Ulorian. Em aberto: Relação territorial exata entre Gualápolis, Boca do Abismo e Shadar-Riverie.",
          "Shadar-Riverie e a aristocracia — Geografia precisa sob revisão, com vínculos à foz. Poder de referência: Casa Shayr e aristocracia shadow fey. Cultura: Aristocracia Shadow Fey, diplomacia e casas nobres; não equiparar todos os feéricos à Corte. Em aberto: Topologia histórica com Gualápolis, bairros e comunidades civis.",
          "Condado de Grama-Cortada — Localização continental ainda não fixada em mapa. Poder de referência: Autonomia comunitária descrita, sem governo territorial único confirmado. Cultura: Hobbits de agricultura, despensas, memórias orais, hospitalidade e redes comunitárias. Em aberto: Localização continental e povoados nomeados do condado.",
          "Cauda e Templo do Crepúsculo — Cauda de Golzdov, além do Abismo. Poder de referência: Sarastra Aestruum, Rainha da Noite. Cultura: Corte da Rainha da Noite e seus séquitos; palácio no Templo do Crepúsculo. Em aberto: Acesso ao outro lado do Abismo e outros espaços habitados.",
          "Águas azuis e fronteira marítima — Mar aberto além das águas corrompidas. Poder de referência: Autonomias dos povos do mar; distribuição de governos desconhecida. Cultura: Tritões de patrulha marítima; Sereias de memória, genealogia e canto; sociedades submarinas autônomas. Em aberto: Individualizar cidades submersas e a fronteira variável com o Mar de Sangue.",
          "Compare Costa Sul e Águas Azuis: ambas se relacionam ao mar, mas a primeira reúne costas, ilhas e conflitos; a segunda descreve a fronteira além das águas corrompidas. Não se pode inferir uma linha fixa."
        ],
        "src": [
          "data/atlas/atlas-base-superficie-v0.1.json"
        ],
        "questions": [
          {
            "q": "Qual setor corresponde à orientação: Crânio de Golzdov, no extremo leste?",
            "opts": [
              "O Eixo do Rio Ancestral",
              "Eldroth e Vandar",
              "O Crânio e a Garganta",
              "Shadar-Riverie e a aristocracia"
            ],
            "a": 2,
            "why": "A orientação está registrada para O Crânio e a Garganta.",
            "feedback": [
              "Este recorte se refere a: Veia fluvial do continente. Não é a orientação solicitada.",
              "Este recorte se refere a: Asa direita de Golzdov. Não é a orientação solicitada.",
              "Corresponde ao recorte: Crânio de Golzdov, no extremo leste. É a orientação solicitada.",
              "Este recorte se refere a: Geografia precisa sob revisão, com vínculos à foz. Não é a orientação solicitada."
            ],
            "difficulty": "recordacao"
          },
          {
            "q": "Qual setor corresponde à orientação: Veia fluvial do continente?",
            "opts": [
              "Costa Sul e Mar de Sangue",
              "Montanhas de Thargrid e Ironwood",
              "Condado de Grama-Cortada",
              "O Eixo do Rio Ancestral"
            ],
            "a": 3,
            "why": "A orientação está registrada para O Eixo do Rio Ancestral.",
            "feedback": [
              "Este recorte se refere a: Costa e arquipélagos do Além Sul. Não é a orientação solicitada.",
              "Este recorte se refere a: Montanhas do norte e fortaleza florestal ao sul delas. Não é a orientação solicitada.",
              "Este recorte se refere a: Localização continental ainda não fixada em mapa. Não é a orientação solicitada.",
              "Corresponde ao recorte: Veia fluvial do continente. É a orientação solicitada."
            ],
            "difficulty": "recordacao"
          },
          {
            "q": "Qual setor corresponde à orientação: Costa e arquipélagos do Além Sul?",
            "opts": [
              "Costa Sul e Mar de Sangue",
              "Caatinga do Além Sul",
              "A Foz e o Abismo",
              "Cauda e Templo do Crepúsculo"
            ],
            "a": 0,
            "why": "A orientação está registrada para Costa Sul e Mar de Sangue.",
            "feedback": [
              "Corresponde ao recorte: Costa e arquipélagos do Além Sul. É a orientação solicitada.",
              "Este recorte se refere a: Terras áridas do Além Sul. Não é a orientação solicitada.",
              "Este recorte se refere a: Extremo oeste; queda colossal do Rio Ancestral. Não é a orientação solicitada.",
              "Este recorte se refere a: Cauda de Golzdov, além do Abismo. Não é a orientação solicitada."
            ],
            "difficulty": "recordacao"
          },
          {
            "q": "Qual setor corresponde à orientação: Terras áridas do Além Sul?",
            "opts": [
              "Eldroth e Vandar",
              "Caatinga do Além Sul",
              "Shadar-Riverie e a aristocracia",
              "Águas azuis e fronteira marítima"
            ],
            "a": 1,
            "why": "A orientação está registrada para Caatinga do Além Sul.",
            "feedback": [
              "Este recorte se refere a: Asa direita de Golzdov. Não é a orientação solicitada.",
              "Corresponde ao recorte: Terras áridas do Além Sul. É a orientação solicitada.",
              "Este recorte se refere a: Geografia precisa sob revisão, com vínculos à foz. Não é a orientação solicitada.",
              "Este recorte se refere a: Mar aberto além das águas corrompidas. Não é a orientação solicitada."
            ],
            "difficulty": "recordacao"
          },
          {
            "q": "Qual setor corresponde à orientação: Asa direita de Golzdov?",
            "opts": [
              "Montanhas de Thargrid e Ironwood",
              "Condado de Grama-Cortada",
              "Eldroth e Vandar",
              "O Crânio e a Garganta"
            ],
            "a": 2,
            "why": "A orientação está registrada para Eldroth e Vandar.",
            "feedback": [
              "Este recorte se refere a: Montanhas do norte e fortaleza florestal ao sul delas. Não é a orientação solicitada.",
              "Este recorte se refere a: Localização continental ainda não fixada em mapa. Não é a orientação solicitada.",
              "Corresponde ao recorte: Asa direita de Golzdov. É a orientação solicitada.",
              "Este recorte se refere a: Crânio de Golzdov, no extremo leste. Não é a orientação solicitada."
            ],
            "difficulty": "recordacao"
          },
          {
            "q": "Qual setor corresponde à orientação: Montanhas do norte e fortaleza florestal ao sul delas?",
            "opts": [
              "A Foz e o Abismo",
              "Cauda e Templo do Crepúsculo",
              "O Eixo do Rio Ancestral",
              "Montanhas de Thargrid e Ironwood"
            ],
            "a": 3,
            "why": "A orientação está registrada para Montanhas de Thargrid e Ironwood.",
            "feedback": [
              "Este recorte se refere a: Extremo oeste; queda colossal do Rio Ancestral. Não é a orientação solicitada.",
              "Este recorte se refere a: Cauda de Golzdov, além do Abismo. Não é a orientação solicitada.",
              "Este recorte se refere a: Veia fluvial do continente. Não é a orientação solicitada.",
              "Corresponde ao recorte: Montanhas do norte e fortaleza florestal ao sul delas. É a orientação solicitada."
            ],
            "difficulty": "recordacao"
          },
          {
            "q": "Qual setor corresponde à orientação: Extremo oeste; queda colossal do Rio Ancestral?",
            "opts": [
              "A Foz e o Abismo",
              "Shadar-Riverie e a aristocracia",
              "Águas azuis e fronteira marítima",
              "Costa Sul e Mar de Sangue"
            ],
            "a": 0,
            "why": "A orientação está registrada para A Foz e o Abismo.",
            "feedback": [
              "Corresponde ao recorte: Extremo oeste; queda colossal do Rio Ancestral. É a orientação solicitada.",
              "Este recorte se refere a: Geografia precisa sob revisão, com vínculos à foz. Não é a orientação solicitada.",
              "Este recorte se refere a: Mar aberto além das águas corrompidas. Não é a orientação solicitada.",
              "Este recorte se refere a: Costa e arquipélagos do Além Sul. Não é a orientação solicitada."
            ],
            "difficulty": "recordacao"
          },
          {
            "q": "Qual setor corresponde à orientação: Geografia precisa sob revisão, com vínculos à foz?",
            "opts": [
              "Condado de Grama-Cortada",
              "Shadar-Riverie e a aristocracia",
              "O Crânio e a Garganta",
              "Caatinga do Além Sul"
            ],
            "a": 1,
            "why": "A orientação está registrada para Shadar-Riverie e a aristocracia.",
            "feedback": [
              "Este recorte se refere a: Localização continental ainda não fixada em mapa. Não é a orientação solicitada.",
              "Corresponde ao recorte: Geografia precisa sob revisão, com vínculos à foz. É a orientação solicitada.",
              "Este recorte se refere a: Crânio de Golzdov, no extremo leste. Não é a orientação solicitada.",
              "Este recorte se refere a: Terras áridas do Além Sul. Não é a orientação solicitada."
            ],
            "difficulty": "recordacao"
          },
          {
            "q": "Qual setor corresponde à orientação: Localização continental ainda não fixada em mapa?",
            "opts": [
              "Cauda e Templo do Crepúsculo",
              "O Eixo do Rio Ancestral",
              "Condado de Grama-Cortada",
              "Eldroth e Vandar"
            ],
            "a": 2,
            "why": "A orientação está registrada para Condado de Grama-Cortada.",
            "feedback": [
              "Este recorte se refere a: Cauda de Golzdov, além do Abismo. Não é a orientação solicitada.",
              "Este recorte se refere a: Veia fluvial do continente. Não é a orientação solicitada.",
              "Corresponde ao recorte: Localização continental ainda não fixada em mapa. É a orientação solicitada.",
              "Este recorte se refere a: Asa direita de Golzdov. Não é a orientação solicitada."
            ],
            "difficulty": "recordacao"
          },
          {
            "q": "Qual setor corresponde à orientação: Cauda de Golzdov, além do Abismo?",
            "opts": [
              "Águas azuis e fronteira marítima",
              "Costa Sul e Mar de Sangue",
              "Montanhas de Thargrid e Ironwood",
              "Cauda e Templo do Crepúsculo"
            ],
            "a": 3,
            "why": "A orientação está registrada para Cauda e Templo do Crepúsculo.",
            "feedback": [
              "Este recorte se refere a: Mar aberto além das águas corrompidas. Não é a orientação solicitada.",
              "Este recorte se refere a: Costa e arquipélagos do Além Sul. Não é a orientação solicitada.",
              "Este recorte se refere a: Montanhas do norte e fortaleza florestal ao sul delas. Não é a orientação solicitada.",
              "Corresponde ao recorte: Cauda de Golzdov, além do Abismo. É a orientação solicitada."
            ],
            "difficulty": "recordacao"
          },
          {
            "q": "Qual setor corresponde à orientação: Mar aberto além das águas corrompidas?",
            "opts": [
              "Águas azuis e fronteira marítima",
              "O Crânio e a Garganta",
              "Caatinga do Além Sul",
              "A Foz e o Abismo"
            ],
            "a": 0,
            "why": "A orientação está registrada para Águas azuis e fronteira marítima.",
            "feedback": [
              "Corresponde ao recorte: Mar aberto além das águas corrompidas. É a orientação solicitada.",
              "Este recorte se refere a: Crânio de Golzdov, no extremo leste. Não é a orientação solicitada.",
              "Este recorte se refere a: Terras áridas do Além Sul. Não é a orientação solicitada.",
              "Este recorte se refere a: Extremo oeste; queda colossal do Rio Ancestral. Não é a orientação solicitada."
            ],
            "difficulty": "recordacao"
          }
        ],
        "exercise": "Construa fichas de três setores com orientação, poder, cultura e lacuna. Não desenhe fronteiras inexistentes."
      },
      {
        "id": "cartografia-critica",
        "title": "Cartografia: o que podemos desenhar",
        "body": [
          "A Carta XXXVIII distingue oito classes qualitativas: leste, oeste, norte, sul, relativo, transversal, indeterminado e contestado. Ela não oferece projeção, coordenadas ou escala. Uma oposição cardinal não é um caminho.",
          "Crânio / Garganta: Colocar a referência de Garganta no extremo leste; não determinar largura ou altitude.",
          "Asa direita / Eldroth: Assinalar Eldroth na asa direita de Golzdov, sem converter direita anatômica em leste.",
          "Cauda / Templo do Crepúsculo: Mostrar apenas que a cauda fica além do Abismo; travessia não documentada.",
          "Thargrid: Orientação setentrional conhecida, sem delimitar a cadeia montanhosa.",
          "Ironwood: Situar somente ao sul das montanhas de Thargrid; sem borda compartilhada com Eldroth.",
          "A fronteira marítima é transição móvel; a fonte admite faixa variável, não uma linha fixa. Decisões pendentes devem permanecer visíveis."
        ],
        "src": [
          "data/atlas/carta-cartografica-ciclo38.json"
        ],
        "questions": [
          {
            "q": "Qual o sistema da carta XXXVIII?",
            "opts": [
              "Coordenadas métricas",
              "Orientação qualitativa sem projeção",
              "Latitude e longitude",
              "Escala de viagem"
            ],
            "a": 1,
            "why": "A carta é uma bússola qualitativa.",
            "feedback": [
              "Não existem coordenadas métricas estabelecidas.",
              "A carta define relações qualitativas de orientação.",
              "Não fornece latitude ou longitude.",
              "Não fornece escala para calcular viagens."
            ],
            "difficulty": "interpretacao"
          },
          {
            "q": "A asa direita de Golzdov significa o quê?",
            "opts": [
              "Longitude exata",
              "Estrada oriental",
              "Referência anatômica, sem leste automático",
              "Fronteira fixa"
            ],
            "a": 2,
            "why": "A carta distingue anatomia e direção cardinal.",
            "feedback": [
              "A asa não determina longitude.",
              "O recorte não comprova estrada.",
              "Direita anatômica não equivale a leste cartográfico.",
              "A referência não fixa fronteira."
            ],
            "difficulty": "interpretacao"
          },
          {
            "q": "Como representar a interface marítima?",
            "opts": [
              "Linha fixa",
              "Muralha",
              "Polígono soberano",
              "Faixa variável"
            ],
            "a": 3,
            "why": "A transição é móvel.",
            "feedback": [
              "Uma linha fixa contradiz a variabilidade descrita.",
              "Uma muralha não está documentada como limite.",
              "Um polígono soberano implicaria jurisdição não fixada.",
              "Faixa variável expressa a transição sem inventar fronteira."
            ],
            "difficulty": "aplicacao"
          },
          {
            "q": "O que sabemos da Cauda?",
            "opts": [
              "Além do Abismo, sem travessia documentada",
              "Ponte segura",
              "Estrada de caravanas",
              "Travessia medida"
            ],
            "a": 0,
            "why": "Não inferir rota.",
            "feedback": [
              "A Cauda está além do Abismo; a travessia não foi estabelecida.",
              "Ponte segura não está documentada.",
              "Estrada de caravanas seria hipótese adicional.",
              "Não há medida de travessia."
            ],
            "difficulty": "interpretacao"
          },
          {
            "q": "Como situar Ironwood?",
            "opts": [
              "Dentro de Vandar",
              "Ao sul das montanhas de Thargrid",
              "Na Foz",
              "Na costa azul"
            ],
            "a": 1,
            "why": "Relação qualitativa documentada.",
            "feedback": [
              "Vandar pertence ao recorte Eldroth, não contém Ironwood.",
              "A relação sul das montanhas é registrada.",
              "A Foz constitui outro recorte.",
              "As águas azuis não são a posição documentada."
            ],
            "difficulty": "recordacao"
          },
          {
            "q": "O que uma oposição cardinal prova?",
            "opts": [
              "Tempo de viagem",
              "Custo de transporte",
              "Orientação relativa, não caminho",
              "Conexão rodoviária"
            ],
            "a": 2,
            "why": "A geometria permanece em aberto.",
            "feedback": [
              "Tempo depende de percurso e condições.",
              "Custo requer dados materiais.",
              "A oposição estabelece orientação, sem demonstrar caminho.",
              "Não permite inferir ligação rodoviária."
            ],
            "difficulty": "analise"
          }
        ],
        "exercise": "Desenhe uma bússola qualitativa e explique quais informações não pode extrair dela."
      },
      {
        "id": "caso-mapa",
        "title": "Seminário: cartografia de uma viagem desconhecida",
        "body": [
          "Situação hipotética: um viajante deseja partir de Ironwood para a Boca do Abismo. Conhece as relações qualitativas do atlas, mas não dispõe de itinerário. O problema é saber o que pode desenhar sem inventar cartografia.",
          "Thargrid e Ironwood têm relação norte–sul; o Rio Ancestral desemboca no Abismo. A Carta XXXVIII não fornece projeção, distâncias nem conexões locais entre esses pontos. São relações em escalas diferentes.",
          "O índice XXXIII registra redes de resistência e refúgio; XLI registra contato clandestino e acolhimento. Uma linha de relação social não é uma estrada. A topografia de Shadar e Gualápolis também permanece aberta.",
          "Planejar uma viagem exigiria partida, destino, obstáculos, meios de deslocamento, condições do terreno e alternativas. Caso um mestre precise criar uma passagem, poderá fazê-lo para a sessão, separando essa decisão da cartografia autoral.",
          "Resposta-modelo: use bússola qualitativa, setores e lista de lacunas; deixe o percurso em aberto."
        ],
        "src": [
          "data/atlas/atlas-base-superficie-v0.1.json",
          "data/atlas/redes-historicas-ciclo33.json",
          "data/atlas/carta-cartografica-ciclo38.json",
          "data/atlas/circulacao-material-ciclo41.json"
        ],
        "questions": [
          {
            "q": "Contato clandestino entre rangers e druidas permite desenhar…",
            "opts": [
              "Estrada segura",
              "Distância em quilômetros",
              "Fronteira estatal",
              "Relação social sem estrada determinada"
            ],
            "a": 3,
            "why": "Contato não determina geometria.",
            "difficulty": "aplicacao",
            "feedback": [
              "Contato social não comprova estrada segura.",
              "Distância necessita escala e geometria.",
              "Contato não fixa fronteira política.",
              "É permitido representar o vínculo sem definir seu percurso."
            ]
          },
          {
            "q": "Para calcular duração da viagem, o que falta?",
            "opts": [
              "Trajeto e condições de deslocamento",
              "Ano EC",
              "Nome de um povo",
              "Existência de facção"
            ],
            "a": 0,
            "why": "Orientação não fornece distância ou velocidade.",
            "difficulty": "aplicacao",
            "feedback": [
              "Percurso e condições são necessários para estimar duração.",
              "Ano não informa velocidade ou distância.",
              "Identidade de um povo não define percurso.",
              "Facção não define tempo de deslocamento."
            ]
          },
          {
            "q": "Uma passagem inventada para a sessão é…",
            "opts": [
              "Fato anterior",
              "Decisão de mesa, não rota homologada",
              "Mapa universal",
              "Fronteira política"
            ],
            "a": 1,
            "why": "A hipótese pode ser usada sem alterar atlas.",
            "difficulty": "analise",
            "feedback": [
              "Inventar uma passagem não prova passado.",
              "É decisão da sessão, não alteração do atlas.",
              "Uso em mesa não homologa mapa geral.",
              "A passagem não cria fronteira."
            ]
          }
        ],
        "exercise": "Desenhe setores e uma lista de dados ausentes, sem rota confirmada.",
        "related": [
          "politica/redes-poder",
          "economia/eco-costa"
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
      },
      {
        "id": "cronologia-integral",
        "title": "Seminário de cronologia: 17 marcos",
        "body": [
          "O índice XXXIII organiza 17 marcos históricos. A sequência distingue formação política, invasões, chegada feérica, ocupação, resistência e deslocamento da sede da Corte. Ordem cronológica não comprova todas as relações causais.",
          "0 EC — Morte de Golzdov e Era da Carcaça.",
          "211 EC — Garganta como cidade-estado livre.",
          "342 EC — Invasão Kuo-Toa pela Costa Sul.",
          "351 EC — Coalizão de orcs e humanos contra os Kuo-Toa. O manuscrito menciona expulsão do Extremo Oeste em 351 EC, embora o confronto se estenda de Garganta; manter redação sem criar caminho.",
          "358 EC — Formação da Confederação dos Ossos.",
          "501 EC — Fuga de feéricos para Eldroth e Ironwood.",
          "666 EC — Mudança oficial dos Lordes para a Carcaça.",
          "711 EC — Instalação da Rainha na margem norte do Abismo.",
          "875 EC — Guerras de conquista e destruição da Confederação.",
          "886 EC — Traição de Voragar e fortaleza na coluna dorsal. A fortaleza de Voragar na coluna dorsal não tem região formalizada no atlas; não a posicionar por aproximação.",
          "888 EC — Rayquaza se refugia no Reino Sob a Montanha.",
          "910 EC — Consolidação da ocupação e Drakport como centro de escravidão.",
          "912 EC — Reino Sob a Montanha como bastião da resistência.",
          "921 EC — Morte de Voragar e dos Dragões Ancestrais.",
          "983 EC — Invasão demoníaca destrói Templo das Sombras.",
          "984 EC — Tomada de Gualápolis pelo Senhor do Rio. Gualápolis é atribuída ao setor da foz neste índice, mas o vínculo com Shadar-Riverie permanece incerto no próprio manuscrito.",
          "999 EC — Construção do Templo do Crepúsculo.",
          "Intervalos calculados entre marcos: 358–875 EC, 517 anos; 501–666 EC, 165 anos; 983–999 EC, 16 anos. Estes são intervalos aritméticos, não duração comprovada de guerras ou obras."
        ],
        "src": [
          "data/atlas/redes-historicas-ciclo33.json"
        ],
        "questions": [
          {
            "q": "Em que ano ocorreu: Morte de Golzdov e Era da Carcaça?",
            "opts": [
              "342 EC",
              "501 EC",
              "886 EC",
              "0 EC"
            ],
            "a": 3,
            "why": "O índice registra 0 EC."
          },
          {
            "q": "Em que ano ocorreu: Garganta como cidade-estado livre?",
            "opts": [
              "211 EC",
              "351 EC",
              "666 EC",
              "888 EC"
            ],
            "a": 0,
            "why": "O índice registra 211 EC."
          },
          {
            "q": "Em que ano ocorreu: Invasão Kuo-Toa pela Costa Sul?",
            "opts": [
              "358 EC",
              "342 EC",
              "711 EC",
              "910 EC"
            ],
            "a": 1,
            "why": "O índice registra 342 EC."
          },
          {
            "q": "Em que ano ocorreu: Coalizão de orcs e humanos contra os Kuo-Toa?",
            "opts": [
              "501 EC",
              "875 EC",
              "351 EC",
              "912 EC"
            ],
            "a": 2,
            "why": "O índice registra 351 EC."
          },
          {
            "q": "Em que ano ocorreu: Instalação da Rainha na margem norte do Abismo?",
            "opts": [
              "886 EC",
              "912 EC",
              "999 EC",
              "711 EC"
            ],
            "a": 3,
            "why": "O índice registra 711 EC."
          },
          {
            "q": "Em que ano ocorreu: Guerras de conquista e destruição da Confederação?",
            "opts": [
              "875 EC",
              "888 EC",
              "921 EC",
              "0 EC"
            ],
            "a": 0,
            "why": "O índice registra 875 EC."
          },
          {
            "q": "Em que ano ocorreu: Traição de Voragar e fortaleza na coluna dorsal?",
            "opts": [
              "910 EC",
              "886 EC",
              "983 EC",
              "211 EC"
            ],
            "a": 1,
            "why": "O índice registra 886 EC."
          },
          {
            "q": "Em que ano ocorreu: Rayquaza se refugia no Reino Sob a Montanha?",
            "opts": [
              "912 EC",
              "984 EC",
              "888 EC",
              "342 EC"
            ],
            "a": 2,
            "why": "O índice registra 888 EC."
          },
          {
            "q": "Em que ano ocorreu: Reino Sob a Montanha como bastião da resistência?",
            "opts": [
              "983 EC",
              "0 EC",
              "358 EC",
              "912 EC"
            ],
            "a": 3,
            "why": "O índice registra 912 EC."
          },
          {
            "q": "Em que ano ocorreu: Tomada de Gualápolis pelo Senhor do Rio?",
            "opts": [
              "984 EC",
              "0 EC",
              "351 EC",
              "711 EC"
            ],
            "a": 0,
            "why": "O índice registra 984 EC."
          },
          {
            "q": "Em que ano ocorreu: Construção do Templo do Crepúsculo?",
            "opts": [
              "211 EC",
              "999 EC",
              "358 EC",
              "875 EC"
            ],
            "a": 1,
            "why": "O índice registra 999 EC."
          },
          {
            "q": "Qual intervalo separa 501 e 666 EC?",
            "opts": [
              "517 anos",
              "16 anos",
              "165 anos",
              "165 dias"
            ],
            "a": 2,
            "why": "666 − 501 = 165."
          },
          {
            "q": "O intervalo entre dois marcos mede automaticamente uma guerra?",
            "opts": [
              "Sim, sempre",
              "Sim, se envolve a Corte",
              "Sim, se há um mapa",
              "Não, exige datas específicas"
            ],
            "a": 3,
            "why": "Intervalo não é duração comprovada."
          }
        ],
        "exercise": "Reconstitua os 17 marcos sem consultar a lista e confira suas respostas."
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
      },
      {
        "id": "redes-poder",
        "title": "Redes de poder e autonomia",
        "body": [
          "Os sete conjuntos de redes XXXIII organizam relações de circulação, ocupação, resistência, subsistência, disputa marítima, deslocamento da Corte e refúgio. São relações documentais, não estradas ou jurisdições delimitadas.",
          "O Rio Ancestral — circulação e controle: Uma via continental de comércio, dominação e guerra; ilhas e margens locais ainda não cartografadas. Limite: Não transformar o eixo de circulação em mapa de rotas secundárias.",
          "Corte Feérica — centros de poder: A aristocracia domina centros e rotas com intensidade desigual. O mapa de influência não é uma fronteira estadual. Limite: Não supor governo homogêneo entre os domínios dos Lordes.",
          "Resistência — polos sem comando único: Reino Sob a Montanha, Ironwood e núcleos clandestinos cooperam sem um comando central. Limite: Não incluir Drakport como cidade libertada nem decidir o resultado futuro da revolta.",
          "Além Sul — disputa por subsistência: Áreas áridas e pradarias costeiras se influenciam por migração, guerra e disputa de recursos. Limite: Não atribuir pilhagens a todos os orcs ou colonização feérica direta à Caatinga.",
          "Mar de Sangue — águas e fronteiras: As culturas costeiras e submersas convivem numa fronteira de águas corrompidas e mares azuis. Limite: Não inventar um limite estático nem confundir Abissais marinhos com demônios.",
          "O Abismo — guerra e deslocamento da Corte: A incursão demoníaca forçou a mudança da sede palaciana do Abismo para a cauda. Limite: Deslocamento histórico não implica existência de ponte, trilha ou rota segura.",
          "Deslocamento forçado e refúgio: Há refugiados de Eldroth em maiores assentamentos costeiros e acolhimento de refugiados nas montanhas; não pressupõe rotas comuns. Limite: Não definir cidade receptora, número de deslocados ou trajeto físico a partir da afirmação geral.",
          "Compare Reino Sob a Montanha, Ironwood e Boca do Abismo. Os primeiros integram a resistência; Ulorian conserva vínculo com a Corte mesmo diante da aliança tensa contra incursões demoníacas. Ameaça comum não estabelece aliança política permanente."
        ],
        "src": [
          "data/atlas/redes-historicas-ciclo33.json"
        ],
        "questions": [
          {
            "q": "Como se organiza a resistência no índice?",
            "opts": [
              "Polos sem comando central único",
              "Exército único",
              "Drakport libertada",
              "Dinastia de Ironwood"
            ],
            "a": 0,
            "why": "A fonte recusa centralização automática."
          },
          {
            "q": "Quem conserva vínculo com a Corte na Boca do Abismo?",
            "opts": [
              "Elara Stormoak",
              "Ulorian Uln-Shayr",
              "Rayquaza",
              "Damaris como líder da resistência"
            ],
            "a": 1,
            "why": "A esfera registra aliança tensa e vínculo com a Corte."
          },
          {
            "q": "Ausência de ocupação direta na Caatinga significa…",
            "opts": [
              "Paz definitiva",
              "Governo comum",
              "Não implica paz ou unidade",
              "Colonização direta"
            ],
            "a": 2,
            "why": "A fonte descreve conflitos locais."
          },
          {
            "q": "A rede de refúgio não estabelece…",
            "opts": [
              "Refugiados de Eldroth",
              "Acolhimento nas montanhas",
              "Deslocamento forçado",
              "Trajetos físicos comuns"
            ],
            "a": 3,
            "why": "Não individualiza trajetos."
          },
          {
            "q": "Qual distinção a rede marítima preserva?",
            "opts": [
              "Abissais marinhos não são demônios",
              "Todo Kuo-Toa é demônio",
              "Todo povo marinho integra a Corte",
              "O mar azul tem limite fixo"
            ],
            "a": 0,
            "why": "São categorias distintas."
          },
          {
            "q": "Esfera de influência significa…",
            "opts": [
              "Fronteira exata",
              "Relação de poder, não fronteira",
              "Mapa de rotas",
              "Censo"
            ],
            "a": 1,
            "why": "Escala de domínio é analítica."
          }
        ],
        "exercise": "Compare dois polos de resistência e um centro da Corte, distinguindo agente, forma de poder e lacuna."
      },
      {
        "id": "economia-material",
        "title": "Circulação, tributos e dependências",
        "body": [
          "O ciclo XLI organiza 24 nodos e 15 vínculos materiais. Nodos são referências de funções; vínculos podem representar relações institucionais sem determinar itinerário, preço, quantidade ou frequência.",
          "Nos centros comerciais do Rio Ancestral, há comércio, cidades e circulação, mas o circuito de portos não foi individualizado. O vínculo tributário liga centros fluviais ao aparelho tributário; a origem de cada arrecadação não está estabelecida.",
          "O XLI lista 12 lacunas. A questão de quais bens e quantias são tributados e onde ficam os pontos de arrecadação permanece aberta. É possível identificar cobrança sem estimar seu volume ou impacto numérico.",
          "Uma exigência de tributo não é prova de uma mercadoria entregue. O diagrama permite estudar dependência material sem inventar rota física. Um campo nulo não significa zero."
        ],
        "src": [
          "data/atlas/circulacao-material-ciclo41.json"
        ],
        "questions": [
          {
            "q": "Quantos nodos o XLI registra?",
            "opts": [
              "15",
              "12",
              "24",
              "49"
            ],
            "a": 2,
            "why": "São 24 referências funcionais."
          },
          {
            "q": "Quantos vínculos materiais?",
            "opts": [
              "24",
              "12",
              "17",
              "15"
            ],
            "a": 3,
            "why": "Contagem distinta de nodos."
          },
          {
            "q": "Qual relação o Rio sustenta?",
            "opts": [
              "Circulação e cobrança tributária",
              "Frete tabelado",
              "Rede ferroviária",
              "Alíquota universal"
            ],
            "a": 0,
            "why": "Cobrança documentada, quantias em aberto."
          },
          {
            "q": "Um vínculo tributário comprova uma carga transportada?",
            "opts": [
              "Sim, com rio",
              "Não",
              "Sim, com mercado",
              "Sim, com desenho"
            ],
            "a": 1,
            "why": "É relação institucional."
          },
          {
            "q": "Qual dado falta sobre tributos?",
            "opts": [
              "Nome do rio",
              "Existência do índice",
              "Bens, quantias e pontos de cobrança",
              "Quantidade de nodos"
            ],
            "a": 2,
            "why": "A lacuna é explícita."
          },
          {
            "q": "Volume nulo significa…",
            "opts": [
              "Comércio zero",
              "Tributo abolido",
              "Transporte gratuito",
              "Não informado"
            ],
            "a": 3,
            "why": "Nulo não é zero."
          }
        ],
        "exercise": "Desenhe uma relação de cobrança e liste dados necessários para estimar uma carga real."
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
      },
      {
        "id": "objetos-trabalho",
        "title": "Quem produz a hospitalidade?",
        "body": [
          "O Pouso da Panela Retornada (CXXII) é comunidade candidata de hobbits anfitriões, cozinheiros e viajantes ocasionais. Sua contradição é quem controla comida e camas e quem trabalha para acolher. A panela depende de água, combustível, ingredientes, cultivo, transporte, preparo, limpeza e reparo.",
          "A cultura material acompanha produção, uso, reparo, circulação, memória e transformação. Uma colher pode transmitir gestos sem impor uma receita. Uma peça de tecido pode indicar repouso, sem pressupor festa anual. Hospitalidade não é atributo biológico de todos os hobbits.",
          "Na Vila da Pedra que Respira (CXXIII), elementais de pedra e escultores gigantes são uma proposta de convivência. Uma parede pode integrar uma identidade consciente; o metabolismo permanece em aberto. Não se deve presumir matéria inerte pela aparência.",
          "Tempo de experimentação e acesso material ao conhecimento são princípios do CXXIII. A aprendizagem pode ser recíproca. Os casos permitem comparar trabalho, acesso a materiais e autonomia, sem presumir origem cultural comum."
        ],
        "src": [
          "data/propostas/o-que-o-povo-leva-consigo-ciclo122.json",
          "data/propostas/o-que-se-aprende-quando-ninguem-manda-ciclo123.json"
        ],
        "questions": [
          {
            "q": "Qual tensão estrutura o Pouso?",
            "opts": [
              "Quem acolhe e quem controla recursos",
              "Localização norte",
              "Domínio marítimo",
              "Origem divina da panela"
            ],
            "a": 0,
            "why": "Comida, camas e trabalho são centrais."
          },
          {
            "q": "Hospitalidade depende materialmente de…",
            "opts": [
              "Apenas ancestralidade",
              "Água, combustível, ingredientes e trabalho",
              "Apenas magia",
              "Somente prestígio"
            ],
            "a": 1,
            "why": "A fonte explicita dependências."
          },
          {
            "q": "O que uma colher pode transmitir?",
            "opts": [
              "Rota",
              "Genealogia comprovada",
              "Gestos sem impor receita",
              "Lei continental"
            ],
            "a": 2,
            "why": "Objetos podem transmitir saber."
          },
          {
            "q": "Qual aspecto dos elementais está em aberto?",
            "opts": [
              "Nome da proposta",
              "Nome da vila",
              "Existência do dossiê",
              "Metabolismo"
            ],
            "a": 3,
            "why": "Não inferir biologia."
          },
          {
            "q": "Qual cuidado orienta escultura?",
            "opts": [
              "Não presumir matéria inerte",
              "Toda parede é matéria livre",
              "Todo elemental deve esculpir",
              "Todo gigante governa"
            ],
            "a": 0,
            "why": "A parede pode ter identidade."
          },
          {
            "q": "Tempo de experimentar é…",
            "opts": [
              "Pagamento obrigatório",
              "Condição da criação",
              "Punição",
              "Prova militar"
            ],
            "a": 1,
            "why": "Criar não exige encomenda."
          }
        ],
        "exercise": "Escreva a biografia de um objeto cotidiano indicando quem trabalha em cada etapa."
      },
      {
        "id": "caso-oficina",
        "title": "Seminário: trabalho por trás de um objeto",
        "body": [
          "O Pouso da Panela Retornada e a Casa dos Dois Sobrenomes são propostas retomadas em CXXII; Vila da Pedra que Respira e Conclave das Letras Rasuradas, em CXXIII. Compare práticas sem presumir contato.",
          "Uma colher que transmite gestos não cria comida. Seu uso depende de material, fabricação, água, combustível, preparo, limpeza e reparo. A biografia social do objeto revela trabalho antes e depois do uso visível.",
          "Na oficina candidata, experiência técnica pode orientar práticas enquanto participantes discutem acesso a ferramentas e tempo para experimentar. Aprendizagem não implica necessariamente comando político, nem toda instrução é coerção.",
          "Compare valor de uso e memória. Um objeto pode ser conservado pela função ou por lembrar alguém. Não atribua preço, genealogia ou transferência histórica não documentada.",
          "Resposta-modelo: identifique quem trabalha em cada etapa, quais recursos são necessários e o que é hipótese de mesa."
        ],
        "src": [
          "data/propostas/o-que-o-povo-leva-consigo-ciclo122.json",
          "data/propostas/o-que-se-aprende-quando-ninguem-manda-ciclo123.json"
        ],
        "questions": [
          {
            "q": "Colher transmite gestos. Que trabalho ainda é necessário?",
            "opts": [
              "Nenhum, produz comida",
              "Só narrar lenda",
              "Só pagar tributo",
              "Preparar, limpar e reparar"
            ],
            "a": 3,
            "why": "Cultura material depende de trabalho.",
            "difficulty": "aplicacao"
          },
          {
            "q": "Saber técnico equivale a autoridade política?",
            "opts": [
              "Não; relações distintas",
              "Sim, sempre",
              "Sim, em oficina",
              "Sim, com aprendiz"
            ],
            "a": 0,
            "why": "Distinguir saber e poder.",
            "difficulty": "analise"
          },
          {
            "q": "Práticas parecidas em dossiês diferentes demonstram…",
            "opts": [
              "Rota comum",
              "Possibilidade de comparação, não contato",
              "Origem única",
              "Comércio comprovado"
            ],
            "a": 1,
            "why": "Semelhança não prova contato.",
            "difficulty": "analise"
          }
        ],
        "exercise": "Escreva uma biografia social de objeto, com produção, uso, reparo, circulação e memória.",
        "related": [
          "economia/caso-agua",
          "fundamentos/caso-evidencia"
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
      },
      {
        "id": "antologia-vozes",
        "title": "Seminário: As Vozes da Carcaça",
        "body": [
          "O ciclo CXXX reúne 56 entradas: 50 obras principais e seis variantes, 36 canções, quatro versões anteriores vinculadas, 23 comunidades, 13 rótulos regionais, 45 pessoas referenciadas, 16 cenas, 64 opções e oito roteiros. É consolidação, não criação de novas obras.",
          "Uma entrada identifica título, tipo, tom, comunidade, contexto, dependência de outra obra e fonte. Linha e cabeçalho permitem localizar o texto original. Uma variante não é necessariamente obra independente, nem versão definitiva.",
          "No Mosteiro dos Registros de Vento, A tartaruga que levou o vento no bolso recebe a variante Pipo e o bolso do avesso. O quarto que batia à porta e Dorme, pequeno intervalo também integram o repertório. A concha que queria um chapéu é uma fábula do Tribunal das Pupilas Viradas.",
          "Escolha uma obra, consulte o original e use uma cena ou roteiro, se desejar. A duração é estimativa editorial; o mestre não precisa converter ficção em ameaça real."
        ],
        "src": [
          "data/propostas/as-vozes-da-carcaca-ciclo130.json"
        ],
        "questions": [
          {
            "q": "Quantas entradas há na antologia?",
            "opts": [
              "50",
              "36",
              "56",
              "23"
            ],
            "a": 2,
            "why": "Inclui seis variantes."
          },
          {
            "q": "Quantas obras principais?",
            "opts": [
              "56",
              "45",
              "16",
              "50"
            ],
            "a": 3,
            "why": "50 principais e seis variantes."
          },
          {
            "q": "Quantas canções?",
            "opts": [
              "36",
              "23",
              "64",
              "8"
            ],
            "a": 0,
            "why": "36 canções indexadas."
          },
          {
            "q": "Quantas comunidades?",
            "opts": [
              "13",
              "23",
              "45",
              "50"
            ],
            "a": 1,
            "why": "Rótulos regionais são outra contagem."
          },
          {
            "q": "Qual é uma variante de Pipo?",
            "opts": [
              "O quarto que batia à porta",
              "Dorme, pequeno intervalo",
              "Pipo e o bolso do avesso",
              "A concha que queria um chapéu"
            ],
            "a": 2,
            "why": "Está vinculada ao conto da tartaruga."
          },
          {
            "q": "Para que serve a referência de linha?",
            "opts": [
              "Canonizar evento",
              "Criar melodia",
              "Fixar autoria",
              "Localizar o texto original"
            ],
            "a": 3,
            "why": "É rastreabilidade."
          },
          {
            "q": "Quantos roteiros de mesa?",
            "opts": [
              "8",
              "16",
              "64",
              "36"
            ],
            "a": 0,
            "why": "CXXX inclui oito roteiros."
          }
        ],
        "exercise": "Abra a antologia, escolha uma obra e uma variante e prepare uma breve cena de leitura."
      }
    ]
  },
  {
    "id": "bestiario",
    "title": "Bestiário e ecologia",
    "desc": "As seis criaturas propostas do CXXXI, sinais, ecologia e fichas de RPG.",
    "lessons": [
      {
        "id": "ecologia-1",
        "title": "Predadores e grandes formas marinhas",
        "body": [
          "O CXXXI apresenta seis criaturas não canônicas, com descrição ecológica, sinais e encontros opcionais. Não se presume que sejam ameaças inevitáveis ou encontros ocorridos.",
          "Medusa das Âncoras Mudadas — região candidata: Mar de Sangue; tipo proposto: fera sobrenatural. Campânula translúcida da cor de vinho diluído, com franjas que lembram cabos de navio; dentro dela, pequenas placas de ferrugem orbitam uma luz pálida.",
          "Predadora oportunista de pequenos animais junto a ferragens submersas. Filamentos se prendem a superfícies e recolhem partículas metálicas; a criatura pode abandonar um ponto de caça quando a corrente muda. Sinais possíveis: Cabos que oscilam contra a corrente, ferrugem suspensa, silhueta arredondada imóvel acima de um destroço.",
          "Um equipamento recuperável está preso entre filamentos. A medusa se contrai quando alguém se aproxima; é possível esperar a dispersão, oferecer outra fonte de vibração ou confrontá-la. Ficha DW candidata: 10 PV; armadura 0; dano d6+1.",
          "Manta das Costuras Rubras — região candidata: Mar de Sangue; tipo proposto: fera sobrenatural. Manta colossal com bordas recortadas, linhas rubras que parecem costuras e boca ventral cercada por placas flexíveis.",
          "Filtradora que captura presas oportunistas. Percorre massas de água abertas; a força de seu corpo é perigosa principalmente quando acuada ou quando protege a própria passagem. Sinais possíveis: Sedimento levantado em duas faixas, pequenos peixes dispersando e sombra larga demais para uma embarcação comum.",
          "Uma manta passa entre o grupo e uma estrutura submersa. Seus movimentos anunciam uma mudança de direção; insistir na aproximação pode tornar o encontro violento. Ficha DW candidata: 20 PV; armadura 1; dano d10+5.",
          "Observação, recuo ou interação podem preceder conflito. DW e D&D são fichas separadas; consulte a fonte para movimentos e traços completos."
        ],
        "src": [
          "data/propostas/bestiario-predadores-e-assombros-ciclo131.json"
        ],
        "questions": [
          {
            "q": "Qual região candidata de Medusa das Âncoras Mudadas?",
            "opts": [
              "Shadar",
              "Mar de Sangue",
              "Caatinga",
              "Ironwood"
            ],
            "a": 1,
            "why": "CXXXI propõe Mar de Sangue, sem confirmar ocorrência."
          },
          {
            "q": "Qual sinal corresponde a Medusa das Âncoras Mudadas?",
            "opts": [
              "Sedimento levantado em duas faixas, pequenos peixes dispersando e sombra larga demais para uma embarcação comum.",
              "Restos de argamassa em cima de apoios, ornamentos em posições diferentes, ruído de pedra raspando.",
              "Cabos que oscilam contra a corrente, ferrugem suspensa, silhueta arredondada imóvel acima de um destroço.",
              "Dois focos luminosos sobre a mesma paisagem, sombra aparentemente duplicada, aves que circulam sem se aproximar."
            ],
            "a": 2,
            "why": "Sinal candidato na descrição."
          },
          {
            "q": "Qual ecologia é proposta para Medusa das Âncoras Mudadas?",
            "opts": [
              "Filtradora que captura presas oportunistas. Percorre massas de água abertas; a força de seu corpo é perigosa principalmente quando acuada ou quando protege a própria passagem.",
              "Animada por magia residual candidata, procura superfícies estáveis para repousar e incorpora caliça solta. Não é servidora automática da Corte.",
              "Alimenta-se de carcaças e pequenos animais debilitados; seus halos ilusórios confundem distâncias e tornam difícil encontrar a origem de uma sombra.",
              "Predadora oportunista de pequenos animais junto a ferragens submersas. Filamentos se prendem a superfícies e recolhem partículas metálicas; a criatura pode abandonar um ponto de caça quando a corrente muda."
            ],
            "a": 3,
            "why": "Descrição candidata de CXXXI."
          },
          {
            "q": "Quais PV e armadura DW para Medusa das Âncoras Mudadas?",
            "opts": [
              "10 PV / 0",
              "20 PV / 1",
              "16 PV / 3",
              "6 PV / 0"
            ],
            "a": 0,
            "why": "Estatística proposta no CXXXI."
          },
          {
            "q": "Qual região candidata de Manta das Costuras Rubras?",
            "opts": [
              "Shadar",
              "Mar de Sangue",
              "Caatinga",
              "Ironwood"
            ],
            "a": 1,
            "why": "CXXXI propõe Mar de Sangue, sem confirmar ocorrência."
          },
          {
            "q": "Qual sinal corresponde a Manta das Costuras Rubras?",
            "opts": [
              "Cabos que oscilam contra a corrente, ferrugem suspensa, silhueta arredondada imóvel acima de um destroço.",
              "Restos de argamassa em cima de apoios, ornamentos em posições diferentes, ruído de pedra raspando.",
              "Sedimento levantado em duas faixas, pequenos peixes dispersando e sombra larga demais para uma embarcação comum.",
              "Dois focos luminosos sobre a mesma paisagem, sombra aparentemente duplicada, aves que circulam sem se aproximar."
            ],
            "a": 2,
            "why": "Sinal candidato na descrição."
          },
          {
            "q": "Qual ecologia é proposta para Manta das Costuras Rubras?",
            "opts": [
              "Predadora oportunista de pequenos animais junto a ferragens submersas. Filamentos se prendem a superfícies e recolhem partículas metálicas; a criatura pode abandonar um ponto de caça quando a corrente muda.",
              "Animada por magia residual candidata, procura superfícies estáveis para repousar e incorpora caliça solta. Não é servidora automática da Corte.",
              "Alimenta-se de carcaças e pequenos animais debilitados; seus halos ilusórios confundem distâncias e tornam difícil encontrar a origem de uma sombra.",
              "Filtradora que captura presas oportunistas. Percorre massas de água abertas; a força de seu corpo é perigosa principalmente quando acuada ou quando protege a própria passagem."
            ],
            "a": 3,
            "why": "Descrição candidata de CXXXI."
          },
          {
            "q": "Quais PV e armadura DW para Manta das Costuras Rubras?",
            "opts": [
              "20 PV / 1",
              "10 PV / 0",
              "16 PV / 3",
              "6 PV / 0"
            ],
            "a": 0,
            "why": "Estatística proposta no CXXXI."
          }
        ],
        "exercise": "Escolha uma criatura e diferencie aparência, ecologia, sinal e encontro. Proponha uma interpretação alternativa do sinal."
      },
      {
        "id": "ecologia-2",
        "title": "Pedra, ossos e percepção",
        "body": [
          "O CXXXI apresenta seis criaturas não canônicas, com descrição ecológica, sinais e encontros opcionais. Não se presume que sejam ameaças inevitáveis ou encontros ocorridos.",
          "Gárgula de Caliça Solta — região candidata: Shadar; tipo proposto: constructo animado. Escultura inacabada, feita de rostos erodidos, fragmentos de capitel e argamassa. Uma asa parece recém-esculpida; a outra é apenas um arco de pedra.",
          "Animada por magia residual candidata, procura superfícies estáveis para repousar e incorpora caliça solta. Não é servidora automática da Corte. Sinais possíveis: Restos de argamassa em cima de apoios, ornamentos em posições diferentes, ruído de pedra raspando.",
          "Durante um reparo, uma estátua muda de posição e se agarra à estrutura. A prioridade é retirar pessoas ameaçadas e separar o monstro do apoio instável. Ficha DW candidata: 16 PV; armadura 3; dano d10.",
          "Urubu do Segundo Sol — região candidata: Caatinga; tipo proposto: fera sobrenatural. Ave necrófaga de plumagem negra e cabeça alaranjada. As penas do pescoço formam um disco que parece um segundo sol quando visto de longe.",
          "Alimenta-se de carcaças e pequenos animais debilitados; seus halos ilusórios confundem distâncias e tornam difícil encontrar a origem de uma sombra. Sinais possíveis: Dois focos luminosos sobre a mesma paisagem, sombra aparentemente duplicada, aves que circulam sem se aproximar.",
          "O grupo avista uma claridade que parece indicar outro acampamento. Ao se aproximar, encontra aves disputando uma carcaça; pode desviar, observar ou investigar. Ficha DW candidata: 6 PV; armadura 0; dano d6.",
          "Carrilhão de Vértebras — região candidata: Ironwood; tipo proposto: constructo sobrenatural. Um conjunto de aros de ossos animais, madeira seca e fibras vegetais que se move como um artrópode suspenso. Cada aro produz uma nota diferente quando se dobra.",
          "Constructo candidato de origem desconhecida. Procura restos minerais e madeira morta para substituir partes desgastadas; não se alimenta de pessoas e não requer um criador identificado. Sinais possíveis: Notas graves sem vento, fibras esticadas entre ramos e restos ósseos sem marcas de predação recentes.",
          "Uma passagem é atravessada por aros vibrantes. O monstro reage a tentativas de remover seus fragmentos; uma alternativa é recuar e procurar uma passagem autorizada pelo mestre. Ficha DW candidata: 20 PV; armadura 3; dano d10+3.",
          "Observação, recuo ou interação podem preceder conflito. DW e D&D são fichas separadas; consulte a fonte para movimentos e traços completos."
        ],
        "src": [
          "data/propostas/bestiario-predadores-e-assombros-ciclo131.json"
        ],
        "questions": [
          {
            "q": "Qual região candidata de Gárgula de Caliça Solta?",
            "opts": [
              "Mar de Sangue",
              "Shadar",
              "Caatinga",
              "Ironwood"
            ],
            "a": 1,
            "why": "CXXXI propõe Shadar, sem confirmar ocorrência."
          },
          {
            "q": "Qual sinal corresponde a Gárgula de Caliça Solta?",
            "opts": [
              "Cabos que oscilam contra a corrente, ferrugem suspensa, silhueta arredondada imóvel acima de um destroço.",
              "Sedimento levantado em duas faixas, pequenos peixes dispersando e sombra larga demais para uma embarcação comum.",
              "Restos de argamassa em cima de apoios, ornamentos em posições diferentes, ruído de pedra raspando.",
              "Dois focos luminosos sobre a mesma paisagem, sombra aparentemente duplicada, aves que circulam sem se aproximar."
            ],
            "a": 2,
            "why": "Sinal candidato na descrição."
          },
          {
            "q": "Qual ecologia é proposta para Gárgula de Caliça Solta?",
            "opts": [
              "Predadora oportunista de pequenos animais junto a ferragens submersas. Filamentos se prendem a superfícies e recolhem partículas metálicas; a criatura pode abandonar um ponto de caça quando a corrente muda.",
              "Filtradora que captura presas oportunistas. Percorre massas de água abertas; a força de seu corpo é perigosa principalmente quando acuada ou quando protege a própria passagem.",
              "Alimenta-se de carcaças e pequenos animais debilitados; seus halos ilusórios confundem distâncias e tornam difícil encontrar a origem de uma sombra.",
              "Animada por magia residual candidata, procura superfícies estáveis para repousar e incorpora caliça solta. Não é servidora automática da Corte."
            ],
            "a": 3,
            "why": "Descrição candidata de CXXXI."
          },
          {
            "q": "Quais PV e armadura DW para Gárgula de Caliça Solta?",
            "opts": [
              "16 PV / 3",
              "10 PV / 0",
              "20 PV / 1",
              "6 PV / 0"
            ],
            "a": 0,
            "why": "Estatística proposta no CXXXI."
          },
          {
            "q": "Qual região candidata de Urubu do Segundo Sol?",
            "opts": [
              "Mar de Sangue",
              "Caatinga",
              "Shadar",
              "Ironwood"
            ],
            "a": 1,
            "why": "CXXXI propõe Caatinga, sem confirmar ocorrência."
          },
          {
            "q": "Qual sinal corresponde a Urubu do Segundo Sol?",
            "opts": [
              "Cabos que oscilam contra a corrente, ferrugem suspensa, silhueta arredondada imóvel acima de um destroço.",
              "Sedimento levantado em duas faixas, pequenos peixes dispersando e sombra larga demais para uma embarcação comum.",
              "Dois focos luminosos sobre a mesma paisagem, sombra aparentemente duplicada, aves que circulam sem se aproximar.",
              "Restos de argamassa em cima de apoios, ornamentos em posições diferentes, ruído de pedra raspando."
            ],
            "a": 2,
            "why": "Sinal candidato na descrição."
          },
          {
            "q": "Qual ecologia é proposta para Urubu do Segundo Sol?",
            "opts": [
              "Predadora oportunista de pequenos animais junto a ferragens submersas. Filamentos se prendem a superfícies e recolhem partículas metálicas; a criatura pode abandonar um ponto de caça quando a corrente muda.",
              "Filtradora que captura presas oportunistas. Percorre massas de água abertas; a força de seu corpo é perigosa principalmente quando acuada ou quando protege a própria passagem.",
              "Animada por magia residual candidata, procura superfícies estáveis para repousar e incorpora caliça solta. Não é servidora automática da Corte.",
              "Alimenta-se de carcaças e pequenos animais debilitados; seus halos ilusórios confundem distâncias e tornam difícil encontrar a origem de uma sombra."
            ],
            "a": 3,
            "why": "Descrição candidata de CXXXI."
          },
          {
            "q": "Quais PV e armadura DW para Urubu do Segundo Sol?",
            "opts": [
              "6 PV / 0",
              "10 PV / 0",
              "20 PV / 1",
              "16 PV / 3"
            ],
            "a": 0,
            "why": "Estatística proposta no CXXXI."
          },
          {
            "q": "Qual região candidata de Carrilhão de Vértebras?",
            "opts": [
              "Mar de Sangue",
              "Ironwood",
              "Shadar",
              "Caatinga"
            ],
            "a": 1,
            "why": "CXXXI propõe Ironwood, sem confirmar ocorrência."
          },
          {
            "q": "Qual sinal corresponde a Carrilhão de Vértebras?",
            "opts": [
              "Cabos que oscilam contra a corrente, ferrugem suspensa, silhueta arredondada imóvel acima de um destroço.",
              "Sedimento levantado em duas faixas, pequenos peixes dispersando e sombra larga demais para uma embarcação comum.",
              "Notas graves sem vento, fibras esticadas entre ramos e restos ósseos sem marcas de predação recentes.",
              "Restos de argamassa em cima de apoios, ornamentos em posições diferentes, ruído de pedra raspando."
            ],
            "a": 2,
            "why": "Sinal candidato na descrição."
          },
          {
            "q": "Qual ecologia é proposta para Carrilhão de Vértebras?",
            "opts": [
              "Predadora oportunista de pequenos animais junto a ferragens submersas. Filamentos se prendem a superfícies e recolhem partículas metálicas; a criatura pode abandonar um ponto de caça quando a corrente muda.",
              "Filtradora que captura presas oportunistas. Percorre massas de água abertas; a força de seu corpo é perigosa principalmente quando acuada ou quando protege a própria passagem.",
              "Animada por magia residual candidata, procura superfícies estáveis para repousar e incorpora caliça solta. Não é servidora automática da Corte.",
              "Constructo candidato de origem desconhecida. Procura restos minerais e madeira morta para substituir partes desgastadas; não se alimenta de pessoas e não requer um criador identificado."
            ],
            "a": 3,
            "why": "Descrição candidata de CXXXI."
          },
          {
            "q": "Quais PV e armadura DW para Carrilhão de Vértebras?",
            "opts": [
              "20 PV / 3",
              "10 PV / 0",
              "20 PV / 1",
              "16 PV / 3"
            ],
            "a": 0,
            "why": "Estatística proposta no CXXXI."
          }
        ],
        "exercise": "Escolha uma criatura e diferencie aparência, ecologia, sinal e encontro. Proponha uma interpretação alternativa do sinal."
      },
      {
        "id": "ecologia-3",
        "title": "A Foz e a leitura de fichas",
        "body": [
          "O CXXXI apresenta seis criaturas não canônicas, com descrição ecológica, sinais e encontros opcionais. Não se presume que sejam ameaças inevitáveis ou encontros ocorridos.",
          "Lampreia do Sino Vazio — região candidata: Foz do Rio Ancestral; tipo proposto: fera sobrenatural. Peixe alongado de pele cinzenta com boca anelar e bolsas laterais que vibram como sinos cobertos de pano.",
          "Predadora de pequenos animais e consumidora oportunista de restos orgânicos; usa vibrações para reconhecer obstáculos em água turva. Sinais possíveis: Toques abafados em água parada, ondulações circulares e pequenas marcas arredondadas em objetos submersos.",
          "O grupo ouve um toque sob a água, confundindo-o com um sino perdido. Ao investigar, percebe pequenos animais circulando uma fonte de alimento. Ficha DW candidata: 6 PV; armadura 1; dano d6.",
          "Observação, recuo ou interação podem preceder conflito. DW e D&D são fichas separadas; consulte a fonte para movimentos e traços completos."
        ],
        "src": [
          "data/propostas/bestiario-predadores-e-assombros-ciclo131.json"
        ],
        "questions": [
          {
            "q": "Qual região candidata de Lampreia do Sino Vazio?",
            "opts": [
              "Mar de Sangue",
              "Foz do Rio Ancestral",
              "Shadar",
              "Caatinga"
            ],
            "a": 1,
            "why": "CXXXI propõe Foz do Rio Ancestral, sem confirmar ocorrência."
          },
          {
            "q": "Qual sinal corresponde a Lampreia do Sino Vazio?",
            "opts": [
              "Cabos que oscilam contra a corrente, ferrugem suspensa, silhueta arredondada imóvel acima de um destroço.",
              "Sedimento levantado em duas faixas, pequenos peixes dispersando e sombra larga demais para uma embarcação comum.",
              "Toques abafados em água parada, ondulações circulares e pequenas marcas arredondadas em objetos submersos.",
              "Restos de argamassa em cima de apoios, ornamentos em posições diferentes, ruído de pedra raspando."
            ],
            "a": 2,
            "why": "Sinal candidato na descrição."
          },
          {
            "q": "Qual ecologia é proposta para Lampreia do Sino Vazio?",
            "opts": [
              "Predadora oportunista de pequenos animais junto a ferragens submersas. Filamentos se prendem a superfícies e recolhem partículas metálicas; a criatura pode abandonar um ponto de caça quando a corrente muda.",
              "Filtradora que captura presas oportunistas. Percorre massas de água abertas; a força de seu corpo é perigosa principalmente quando acuada ou quando protege a própria passagem.",
              "Animada por magia residual candidata, procura superfícies estáveis para repousar e incorpora caliça solta. Não é servidora automática da Corte.",
              "Predadora de pequenos animais e consumidora oportunista de restos orgânicos; usa vibrações para reconhecer obstáculos em água turva."
            ],
            "a": 3,
            "why": "Descrição candidata de CXXXI."
          },
          {
            "q": "Quais PV e armadura DW para Lampreia do Sino Vazio?",
            "opts": [
              "6 PV / 1",
              "10 PV / 0",
              "20 PV / 1",
              "16 PV / 3"
            ],
            "a": 0,
            "why": "Estatística proposta no CXXXI."
          },
          {
            "q": "Como relacionar fichas DW e D&D?",
            "opts": [
              "ND igual a PV DW",
              "Sistemas distintos; não converter ND automaticamente",
              "CA igual à armadura DW",
              "Dano idêntico"
            ],
            "a": 1,
            "why": "São duas fichas separadas."
          },
          {
            "q": "Qual estado das seis criaturas?",
            "opts": [
              "Ocorrências confirmadas",
              "Espécies homologadas",
              "Propostas não canônicas",
              "Eventos de campanha"
            ],
            "a": 2,
            "why": "Nenhuma ocorrência confirmada."
          },
          {
            "q": "Recompensa candidata estabelece…",
            "opts": [
              "Preço fixo",
              "Item mágico garantido",
              "Tesouro obrigatório",
              "Possibilidade sem preço ou efeito homologado"
            ],
            "a": 3,
            "why": "Não é recompensa confirmada."
          }
        ],
        "exercise": "Escolha uma criatura e diferencie aparência, ecologia, sinal e encontro. Proponha uma interpretação alternativa do sinal."
      },
      {
        "id": "ecologia-cxxxii",
        "title": "Horrores do Abismo e do Mar de Sangue",
        "body": [
          "CXXXII propõe três criaturas demoníacas e três perfis marinhos; Oficiante da Maré Cega é perfil cultual, não espécie. Abissais marinhos não são demônios.",
          "Rasga-Selo — Abismo e suas margens. Um demônio do tamanho de um cão, com quatro braços finos, cabeça de máscara rachada e dentes semelhantes a lascas de cera negra. Sua sombra parece procurar frestas independentemente do corpo.",
          "Proposta de pequeno demônio que ronda barreiras, proteções e passagens. Não se presume que consiga atravessar qualquer selo; prefere explorar brechas já existentes. Sinais: Cera esfarelada, arranhões junto a portas, pequenos estalos que respondem uns aos outros. DW: 3 PV, armadura 1.",
          "Carcereiro de Mandíbulas — Abismo e suas margens. Demônio robusto cujo tórax se abre como uma gaiola de mandíbulas. Os braços terminam em ganchos de osso e as pernas se dobram em ângulos diferentes a cada passo.",
          "Caçador e captor demoníaco candidato. Procura separar oponentes e retê-los vivos quando isso atende seus interesses; não representa uma hierarquia demoníaca confirmada. Sinais: Marcas de ganchos, rangido de dentes em sequência, objetos presos entre estruturas quebradas. DW: 16 PV, armadura 2.",
          "Demônio do Coro Oco — Abismo e suas margens. Um gigante demoníaco de três gargantas verticais e costelas que vibram como tubos de órgão. No lugar do rosto, uma membrana escura mostra expressões que nunca coincidem com a voz.",
          "Entidade demoníaca que imita vozes para perturbar grupos e proteger seu domínio imediato. Nenhuma relação hierárquica com a invasão de 983 EC é estabelecida. Sinais: Ordens repetidas com timbres diferentes, ecos que parecem vir de pessoas ausentes, vibração em superfícies próximas. DW: 20 PV, armadura 3.",
          "Cria do Olho Invertido — Mar de Sangue. Criatura pequena, semelhante a uma larva de peixe com seis nadadeiras transparentes. O único olho fica dentro de uma cavidade que se vira para fora quando detecta movimento.",
          "Parasita oportunista de animais marinhos, proposto sem relação necessária com cultos ou demônios. Busca alimento em águas turvas e pode aderir a superfícies. Sinais: Pequenos olhos emergindo da turbidez, rastros de muco em superfícies e animais tentando esfregar-se. DW: 3 PV, armadura 0.",
          "Oficiante da Maré Cega — Mar de Sangue. Abissal marinho com véu de membranas e anéis ritualísticos, armado com um tridente de pontas curvas. Os adornos evocam olhos fechados e correntes descendentes.",
          "Perfil de combatente cultual das profundezas, não uma nova espécie. Atua em incursões ou defesa ritual quando o mestre escolher; não presume que todos os Abissais tenham a mesma função ou que sejam demônios. Sinais: Fragmentos de ornamentos, cantos abafados, marcas de tridente em superfícies submersas. DW: 6 PV, armadura 2.",
          "Leviatã dos Olhos Emprestados — Mar de Sangue profundo. Uma massa colossal de cartilagem alongada, com nadadeiras semelhantes a mantos e dezenas de olhos de tamanhos diferentes em membranas externas. Quando se contrai, os olhos desaparecem sob uma pele escura.",
          "Predador sobrenatural candidato, que persegue grandes presas e reage à luminosidade. A hipótese de olhos externos é estética e funcional, não implica roubo de almas ou relação comprovada com Daegon. Sinais: Peixes dispersando, silhuetas que parecem olhos na água, correntes desviadas por uma massa extensa. DW: 20 PV, armadura 2.",
          "Fichas e ocorrências candidatas. Não deduzir hierarquia com invasão de 983 EC ou ligação cultual pela aparência."
        ],
        "src": [
          "data/propostas/bestiario-horrores-abismo-mar-sangue-ciclo132.json"
        ],
        "questions": [
          {
            "q": "Qual criatura corresponde ao sinal: Cera esfarelada, arranhões junto a portas, pequenos estalos que respondem uns aos outros.?",
            "opts": [
              "Rasga-Selo",
              "Carcereiro de Mandíbulas",
              "Demônio do Coro Oco",
              "Cria do Olho Invertido"
            ],
            "a": 0,
            "why": "Sinal candidato no CXXXII."
          },
          {
            "q": "Qual criatura corresponde ao sinal: Marcas de ganchos, rangido de dentes em sequência, objetos presos entre estruturas quebradas.?",
            "opts": [
              "Demônio do Coro Oco",
              "Carcereiro de Mandíbulas",
              "Cria do Olho Invertido",
              "Oficiante da Maré Cega"
            ],
            "a": 1,
            "why": "Sinal candidato no CXXXII."
          },
          {
            "q": "Qual criatura corresponde ao sinal: Ordens repetidas com timbres diferentes, ecos que parecem vir de pessoas ausentes, vibração em superfícies próximas.?",
            "opts": [
              "Cria do Olho Invertido",
              "Oficiante da Maré Cega",
              "Demônio do Coro Oco",
              "Leviatã dos Olhos Emprestados"
            ],
            "a": 2,
            "why": "Sinal candidato no CXXXII."
          },
          {
            "q": "Qual criatura corresponde ao sinal: Pequenos olhos emergindo da turbidez, rastros de muco em superfícies e animais tentando esfregar-se.?",
            "opts": [
              "Oficiante da Maré Cega",
              "Leviatã dos Olhos Emprestados",
              "Rasga-Selo",
              "Cria do Olho Invertido"
            ],
            "a": 3,
            "why": "Sinal candidato no CXXXII."
          },
          {
            "q": "Qual criatura corresponde ao sinal: Fragmentos de ornamentos, cantos abafados, marcas de tridente em superfícies submersas.?",
            "opts": [
              "Oficiante da Maré Cega",
              "Leviatã dos Olhos Emprestados",
              "Rasga-Selo",
              "Carcereiro de Mandíbulas"
            ],
            "a": 0,
            "why": "Sinal candidato no CXXXII."
          },
          {
            "q": "Qual criatura corresponde ao sinal: Peixes dispersando, silhuetas que parecem olhos na água, correntes desviadas por uma massa extensa.?",
            "opts": [
              "Rasga-Selo",
              "Leviatã dos Olhos Emprestados",
              "Carcereiro de Mandíbulas",
              "Demônio do Coro Oco"
            ],
            "a": 1,
            "why": "Sinal candidato no CXXXII."
          },
          {
            "q": "Oficiante é…",
            "opts": [
              "Nova espécie",
              "Demônio por definição",
              "Perfil de combatente cultual",
              "Divindade"
            ],
            "a": 2,
            "why": "Não define todo o povo."
          },
          {
            "q": "Leviatã ligado a Daegon de forma confirmada?",
            "opts": [
              "Sim",
              "Avatar",
              "Sacerdote",
              "Não"
            ],
            "a": 3,
            "why": "Associação não comprovada."
          }
        ],
        "exercise": "Compare sinais demoníacos e marinhos sem confirmar presença."
      },
      {
        "id": "ecologia-cxxxiii",
        "title": "Eldroth e Ironwood: simbioses e decomposição",
        "body": [
          "Seis perfis candidatos; não são espécies homologadas, ocorrências ou cadeia alimentar universal. Compare recursos, sinais e convivência.",
          "Lagarta do Verniz Vivo — fauna; região candidata: Ironwood. Lagarta cor de cobre velho, coberta de cerdas translúcidas e gotas opalescentes. O casulo parece uma gota de resina fosca pendurada na casca.",
          "Herbívora. A película deixada depois da saída do adulto pode proteger superfícies vegetais; a extensão desse benefício é hipótese. Seu consumo de folhas e a disponibilidade de hospedeiras limitam o tamanho das colônias. Sinais: Galhos de brilho fosco e casulos opalescentes; remover a película antes da saída pode matar a cria. Convivência: Recolher somente película abandonada, se houver; preservar hospedeiras. A lagarta não procura conflito.. DW: 3 PV, armadura 0, dano d4-2.",
          "Furão das Folhas Ocas — fauna; região candidata: Ironwood. Mustelídeo esguio, com pelos achatados que lembram folhas secas e uma cauda cuja ponta parece oco de galho. Quando corre, seu dorso muda de tom com o substrato.",
          "Predador de pequenos roedores. Troncos caídos podem abrigar crias; procura alimento em depósitos desprotegidos quando a caça escasseia. O furão não é sentinela treinada de Ironwood. Sinais: Estalos sob folhas, pegadas junto a troncos e vestígios de alimento removido. Convivência: Guardar alimento, permitir fuga e conservar abrigos desocupados de interesse humano; não confundir visita à despensa com agressão deliberada.. DW: 6 PV, armadura 1, dano d6.",
          "Caramujo da Chuva Tardia — fauna; região candidata: Eldroth. Caramujo de concha espiral translúcida, com manchas verdes e cinzentas. Seu rastro refrata luz em pequenos arcos que parecem caracteres quando vistos de longe.",
          "Consome líquens e folhas em decomposição em áreas úmidas. A fragmentação da matéria pode favorecer outros decompositores; não se presume efeito sobre toda a floresta. Sinais: Trilhas refrativas que lembram inscrições e madeira úmida ou fragilizada. Convivência: Observar marcas naturais, evitar pisoteio e não confundi-las com escrita Yokai ou espionagem.. DW: 6 PV, armadura 2, dano d6.",
          "Fungo do Segundo Fôlego — fungo parasita sobrenatural; região candidata: Eldroth. Colônia de filamentos cor de marfim que reveste um animal já morto, sustentando-o por feixes externos de hifas. Os frutos do fungo parecem pequenos pulmões que se expandem e se fecham.",
          "Decompositor de cadáveres, com fase parasitária candidata em pequenos animais vivos. A ficha descreve um corpo colonial sustentado por substrato morto, não uma vítima viva nem um miconídeo. Quando os recursos diminuem, a colônia abandona a mobilidade e frutifica. Sinais: Movimentos sem respiração do hospedeiro morto, tufos de frutos pálidos e odor de madeira úmida. Convivência: Evitar a zona colonizada, distinguir a colônia de seres sapientes e recuar quando os frutos começam a contrair-se. Destruir um exemplar não elimina toda a população.. DW: 12 PV, armadura 1, dano d10.",
          "Onça do Musgo de Sombra — predador simbiótico sobrenatural; região candidata: Ironwood. Felino grande de pelagem escura, com placas de musgo violeta na nuca e nos flancos. Quando repousa, o musgo ondula como pequenas folhas sob água; o animal parece parte de um tronco caído.",
          "Hipótese de simbiose: o felino transporta fragmentos do musgo e fornece matéria orgânica residual, enquanto o musgo melhora sua camuflagem em substratos compatíveis. A onça caça animais de médio porte e evita ferimentos desnecessários. Sinais: Pegadas felinas com pequenos fragmentos vegetais, manchas de musgo em superfícies de descanso e silêncio repentino de pequenas presas. Convivência: Oferecer espaço de retirada, manter distância de presas abatidas e não perseguir a onça até seu abrigo. Não presumir que fragmentos de musgo funcionem fora do hospedeiro.. DW: 16 PV, armadura 1, dano d10+3.",
          "Catedral de Raízes Andantes — organismo vegetal colossal; região candidata: Eldroth. Um emaranhado de árvores aparentemente unidas por raízes em arcos de catedral. Entre os troncos, flores pálidas se abrem quando a massa se move. Galhos mortos caem de sua copa durante o deslocamento.",
          "Organismo vegetal móvel candidato que busca umidade e matéria em decomposição. Seu movimento desloca substratos e pode abrir clareiras ou destruir abrigos; não precisa ser maligno ou sapiente. A escala, periodicidade e distribuição permanecem indefinidas. Sinais: Raízes erguidas como arcos, estalos espaçados, pequenas criaturas deixando o chão e alteração gradual da inclinação dos troncos. Convivência: Dar passagem, retirar pessoas e objetos essenciais se possível e observar onde a massa se dirige. Não pressupor que seja necessário abatê-la; não há rota mapeada ou controle pela Corte.. DW: 20 PV, armadura 3, dano d10+5.",
          "DW e D&D 5e são sistemas distintos. Consulte a fonte para fichas completas. Um organismo não hostil pode constituir cena sem combate."
        ],
        "src": [
          "data/propostas/bestiario-fauna-impossivel-ciclo133.json"
        ],
        "questions": [
          {
            "q": "Qual perfil apresenta esta ecologia? Herbívora. A película deixada depois da saída do adulto pode proteger superfícies vegetais; a extensão desse benefício é hipótese. Seu consumo de folhas e a disponibilidade de hospedeiras limitam o tamanho das colônias.",
            "opts": [
              "Furão das Folhas Ocas",
              "Caramujo da Chuva Tardia",
              "Lagarta do Verniz Vivo",
              "Fungo do Segundo Fôlego"
            ],
            "a": 2,
            "why": "Descrição candidata do ciclo 133.",
            "difficulty": "recordacao"
          },
          {
            "q": "Qual perfil apresenta esta ecologia? Predador de pequenos roedores. Troncos caídos podem abrigar crias; procura alimento em depósitos desprotegidos quando a caça escasseia. O furão não é sentinela treinada de Ironwood.",
            "opts": [
              "Lagarta do Verniz Vivo",
              "Caramujo da Chuva Tardia",
              "Fungo do Segundo Fôlego",
              "Furão das Folhas Ocas"
            ],
            "a": 3,
            "why": "Descrição candidata do ciclo 133.",
            "difficulty": "recordacao"
          },
          {
            "q": "Qual perfil apresenta esta ecologia? Consome líquens e folhas em decomposição em áreas úmidas. A fragmentação da matéria pode favorecer outros decompositores; não se presume efeito sobre toda a floresta.",
            "opts": [
              "Caramujo da Chuva Tardia",
              "Lagarta do Verniz Vivo",
              "Furão das Folhas Ocas",
              "Fungo do Segundo Fôlego"
            ],
            "a": 0,
            "why": "Descrição candidata do ciclo 133.",
            "difficulty": "recordacao"
          },
          {
            "q": "Um rastro refrativo parece escrita. Qual interpretação é adequada?",
            "opts": [
              "Confirmar inscrição Yokai",
              "Considerar Caramujo da Chuva Tardia como hipótese e investigar",
              "Confirmar elemental",
              "Confirmar alteração de toda floresta"
            ],
            "a": 1,
            "why": "Rastro semelhante não comprova origem.",
            "difficulty": "analise"
          }
        ],
        "exercise": "Compare dois organismos e prepare um encontro não violento, identificando lacunas.",
        "related": [
          "geografia/setores-onze",
          "fundamentos/caso-evidencia"
        ]
      },
      {
        "id": "ecologia-cxxxiv",
        "title": "Thargrid: vida entre minerais",
        "body": [
          "Seis perfis candidatos; não são espécies homologadas, ocorrências ou cadeia alimentar universal. Compare recursos, sinais e convivência.",
          "Tatu-de-Escória — fauna mineralizada; região candidata: Thargrid. Carapaça de placas cinza-azuladas que incorporam grãos de escória fria; focinho curto e garras largas, com ventre macio cor de cobre.",
          "Escava refugo já frio em busca de larvas. As placas mineralizadas protegem contra atrito; não se alimenta de metal fundido nem trabalha para as forjas. Sua escavação revolve o substrato e pode desestabilizar pilhas. Sinais: Sulcos em cascalho, pequenas cavidades e marcas de garras; montes instáveis se desfazem quando o animal foge. Convivência: Separar descarte de áreas de abrigo, não perseguir um animal acuado e deixar uma saída livre.. DW: 6 PV, armadura 2, dano d8.",
          "Musgo do Fôlego Mineral — colônia vegetal sobrenatural; região candidata: Thargrid. Película verde-petróleo com bolhas diminutas que parecem respirar através da pedra. Ao secar, contrai-se em um tecido fosco aderido às fissuras.",
          "Colônia dependente de umidade, recolhe-se em condições secas. A retenção superficial de água pode mascarar infiltrações; não gera oxigênio suficiente para sustentar aventureiros nem indica presença de um elemental. Sinais: Brilho úmido, superfície lisa e uma película que se contrai quando perde água. Convivência: Examinar a rocha sem arrancar a colônia; contornar a superfície ou atravessar devagar quando houver apoio firme.. DW sem estatísticas de combate; ausência não é zero.",
          "Mariposa do Degelo Cego — fauna polinizadora; região candidata: Thargrid. Asas translúcidas de nervuras brancas e abdômen coberto por penugem azulada. Voa em ondas que refletem a luz, como pequenos fragmentos de gelo suspenso.",
          "Polinizadora sazonal candidata de flores de altitude. Abriga-se junto a pedras aquecidas; concentrações de indivíduos podem atrapalhar a visão, sem que cada mariposa seja um predador. A época exata de reprodução permanece aberta. Sinais: Asas brilhantes próximas de pedras e concentração de pequenos indivíduos ao redor de luz. Convivência: Reduzir luz artificial, evitar capturas em massa e aguardar dispersão quando a visibilidade estiver comprometida.. DW sem estatísticas de combate; ausência não é zero.",
          "Centopeia de Quartzo Serrado — predador litófago parcial; região candidata: Thargrid. Artrópode comprido com vinte pares de pernas escuras; suas placas dorsais têm cristas de quartzo leitoso que se entrechocam quando rasteja. Mandíbulas em forma de pinças carregam lascas minerais.",
          "Caça pequenos animais de cavernas e raspa minerais para renovar a carapaça. A litofagia candidata é suplementar, não uma fonte comprovada de energia. Pode ocupar cavidades vazias, mas não abre túneis em qualquer rocha. Sinais: Ranhuras paralelas, fragmentos de quartzo sem padrão de ferramenta e ruído de cristais antes de uma investida. Convivência: Não bloquear sua fuga; evitar tocar em fissuras ocupadas e afastar-se de restos de presas. Não é instrumento de mineração.. DW: 16 PV, armadura 2, dano d10+1.",
          "Fungo Carrapato-de-Veio — fungo sobrenatural parasitário; região candidata: Thargrid. Colônia móvel parecida com um carrapato de porcelana, formada por tufos cinzentos sobre um nódulo mineral. Filamentos cor de ferrugem saem de seu ventre e procuram pequenas irregularidades.",
          "Candidato a organismo fúngico que se alimenta de depósitos minerais associados a resíduos de energia elemental. Pode parasitar o exterior de seres minerais vivos, sem assumir que todos os elementais tenham a mesma fisiologia. Também coloniza fragmentos desprendidos. A ficha representa uma colônia móvel individual, não o hospedeiro. Sinais: Pontos de ferrugem em superfícies, nódulos que mudam de posição e filamentos vibrando perto de matéria mineral. Convivência: Examinar o hospedeiro com sua autorização quando sapiente; oferecer retirada da colônia ou substrato alternativo se a ficção permitir. Não confundir fungos comuns ou seres sapientes com parasitas.. DW: 6 PV, armadura 1, dano d6.",
          "Maciço das Sete Bocas — organismo elemental mineral colossal; região candidata: Thargrid. Uma massa de rocha segmentada, sustentada por quatro pilares articulados. Sete fendas semelhantes a bocas se abrem ao redor do corpo, por onde a criatura tritura fragmentos minerais; veios dourados pulsam antes de cada movimento.",
          "Hipótese de elemental não sapiente que incorpora matéria mineral solta e se desloca quando o substrato se torna inadequado. Seu movimento altera a circulação, sem pressupor que toda montanha seja viva ou que as sociedades de elementais sejam recursos exploráveis. Não é um habitante confirmado de qualquer mina. Sinais: Poeira saindo de fissuras, veios que oscilam em brilho, vibrações espaçadas e pequenos animais deixando a cavidade. Convivência: Manter distância, dar passagem e priorizar evacuação em vez de destruir a criatura. A anatomia mineral não indica valor de extração nem justifica escavar seus parentes sapientes.. DW: 24 PV, armadura 3, dano d10+5.",
          "DW e D&D 5e são sistemas distintos. Consulte a fonte para fichas completas. Um organismo não hostil pode constituir cena sem combate."
        ],
        "src": [
          "data/propostas/bestiario-monstros-sob-thargrid-ciclo134.json"
        ],
        "questions": [
          {
            "q": "Qual perfil apresenta esta ecologia? Escava refugo já frio em busca de larvas. As placas mineralizadas protegem contra atrito; não se alimenta de metal fundido nem trabalha para as forjas. Sua escavação revolve o substrato e pode desestabilizar pilhas.",
            "opts": [
              "Musgo do Fôlego Mineral",
              "Mariposa do Degelo Cego",
              "Tatu-de-Escória",
              "Centopeia de Quartzo Serrado"
            ],
            "a": 2,
            "why": "Descrição candidata do ciclo 134.",
            "difficulty": "recordacao"
          },
          {
            "q": "Qual perfil apresenta esta ecologia? Colônia dependente de umidade, recolhe-se em condições secas. A retenção superficial de água pode mascarar infiltrações; não gera oxigênio suficiente para sustentar aventureiros nem indica presença de um elemental.",
            "opts": [
              "Tatu-de-Escória",
              "Mariposa do Degelo Cego",
              "Centopeia de Quartzo Serrado",
              "Musgo do Fôlego Mineral"
            ],
            "a": 3,
            "why": "Descrição candidata do ciclo 134.",
            "difficulty": "recordacao"
          },
          {
            "q": "Qual perfil apresenta esta ecologia? Polinizadora sazonal candidata de flores de altitude. Abriga-se junto a pedras aquecidas; concentrações de indivíduos podem atrapalhar a visão, sem que cada mariposa seja um predador. A época exata de reprodução permanece aberta.",
            "opts": [
              "Mariposa do Degelo Cego",
              "Tatu-de-Escória",
              "Musgo do Fôlego Mineral",
              "Centopeia de Quartzo Serrado"
            ],
            "a": 0,
            "why": "Descrição candidata do ciclo 134.",
            "difficulty": "recordacao"
          },
          {
            "q": "Uma colônia úmida aparece numa passagem. O que não se deve presumir?",
            "opts": [
              "Pode reter água superficial",
              "Musgo do Fôlego Mineral fornece oxigênio suficiente aos aventureiros",
              "Pode recolher-se em condição seca",
              "Pode ser resolvido sem combate"
            ],
            "a": 1,
            "why": "O dossiê rejeita garantia de oxigênio.",
            "difficulty": "analise"
          }
        ],
        "exercise": "Compare dois organismos e prepare um encontro não violento, identificando lacunas.",
        "related": [
          "geografia/setores-onze",
          "fundamentos/caso-evidencia"
        ]
      },
      {
        "id": "ecologia-cxxxv",
        "title": "Caatinga: água, calor e sobrevivência",
        "body": [
          "Seis perfis candidatos; não são espécies homologadas, ocorrências ou cadeia alimentar universal. Compare recursos, sinais e convivência.",
          "Aranha do Orvalho Roubado — fauna fantástica; região candidata: Caatinga (Além Sul). Aranha do tamanho de uma mão, pernas cor de casca e abdômen de vidro fosco. De madrugada, a teia parece um rosário de gotas.",
          "Embosca insetos pequenos e concentra orvalho em fios que conduzem gotas a refúgios; não cria água nem garante potabilidade. Na estiagem extrema reduz a atividade. Outros animais aproveitam gotas residuais. Sinais: Teias úmidas em abrigos, restos de insetos; não comprovam nascente. Convivência: Contornar as teias e buscar água por outros meios; não coletar aranhas em massa.. DW sem estatísticas de combate; ausência não é zero.",
          "Besouro da Argila Oca — fauna fantástica; região candidata: Caatinga (Além Sul). Besouro arredondado com élitros da cor da terracota. Suas pernas traseiras moldam bolas de barro com câmaras internas.",
          "Reaproveita barro e matéria orgânica na construção de tocas, reduzindo a exposição ao calor; pode fragilizar depósitos abandonados. Não pertence por inferência a povos insetoides sapientes. Sinais: Esferas ocas, rastros baixos e grãos de argila nas bordas. Convivência: Mover materiais e reforçar recipientes sem destruir a colônia; deixar espaço de fuga.. DW sem estatísticas de combate; ausência não é zero.",
          "Mocó-Cantil — fauna fantástica; região candidata: Caatinga (Além Sul). Roedor robusto, orelhas curtas, duas bolsas translúcidas ao lado do pescoço e patas aderentes. Quando corre, ouve-se um discreto ruído líquido.",
          "Armazena parte da água ingerida em bolsas biológicas fictícias e repousa em fendas úmidas. Não fabrica água; bebe na estação favorável e consome a reserva aos poucos. É presa de carcarás e outros caçadores. Sinais: Pegadas nas pedras, fezes ressecadas e ruído líquido quando salta. Convivência: Não capturar para obter água; preservar fendas e observar deslocamentos sem supor que apontem para uma fonte ativa.. DW: 6 PV, armadura 1, dano d8.",
          "Mandacaru de Boca Funda — planta monstruosa; região candidata: Caatinga (Além Sul). Cacto alto com costelas verdes, flores creme e espinhos negros. No centro, uma fenda vertical abre-se em pétalas dentadas; raízes musculares emergem do solo.",
          "Armazena água em tecidos como outras plantas xerófitas, mas a carnivoria macroscópica é sobrenatural. Embosca presas atraídas por odor floral e obtém nutrientes delas. Não precisa devorar continuamente. Sinais: Ossos pequenos perto da base, flores que fecham quando há vibração e raízes em arco. Convivência: Contornar o alcance das raízes; usar uma vara distante para investigar; não destruir exemplares fora de risco imediato.. DW: 16 PV, armadura 2, dano d10+1.",
          "Carcará do Vidro Quente — monstruosidade aviária; região candidata: Caatinga (Além Sul). Ave de rapina de penas metálicas e crista fulva. As pontas das asas parecem dissolver-se em vidro líquido; no calor, sua sombra se multiplica.",
          "Caça pequenos animais e aproveita carniça; distorce a luz por magia, projetando falsos reflexos de si e do terreno. A miragem não é água nem altera a matéria. Pode perseguir presas feridas, mas evita confrontos custosos. Sinais: Sombras inconsistentes com o sol, gritos vindos de um único ponto e reflexos que somem ao mudar de ângulo. Convivência: Buscar abrigo coberto, não seguir o brilho e deixar carniça longe do acampamento.. DW: 16 PV, armadura 1, dano d8+1.",
          "Besta da Estação Roubada — elemental de estiagem; região candidata: Caatinga (Além Sul). Quadrúpede colossal de ossos esbranquiçados e barro rachado; galhadas lembram juremas sem folhas. Entre as costelas gira uma esfera de poeira. Onde pisa, o chão se cobre de sal fino.",
          "Elemental não sapiente, desloca-se em busca de umidade e converte magicamente água superficial e tecidos vegetais em vapor. A zona alterada é local e reversível por chuva ou reposição real de água. Não explica toda a seca da Caatinga nem sua origem política. Um corpo destruído não garante chuva. Sinais: Poças diminuem depressa, folhas se enrolam, sal estala e a nuvem nas costelas escurece antes da descarga. Convivência: Evacuar o corredor, proteger reservas fechadas e deixar o elemental seguir. Desviar por terreno firme; não sacrificar comunidades ou animais.. DW: 24 PV, armadura 3, dano d10+5.",
          "DW e D&D 5e são sistemas distintos. Consulte a fonte para fichas completas. Um organismo não hostil pode constituir cena sem combate."
        ],
        "src": [
          "data/propostas/bestiario-fome-da-caatinga-ciclo135.json"
        ],
        "questions": [
          {
            "q": "Qual perfil apresenta esta ecologia? Embosca insetos pequenos e concentra orvalho em fios que conduzem gotas a refúgios; não cria água nem garante potabilidade. Na estiagem extrema reduz a atividade. Outros animais aproveitam gotas residuais.",
            "opts": [
              "Besouro da Argila Oca",
              "Mocó-Cantil",
              "Aranha do Orvalho Roubado",
              "Mandacaru de Boca Funda"
            ],
            "a": 2,
            "why": "Descrição candidata do ciclo 135.",
            "difficulty": "recordacao"
          },
          {
            "q": "Qual perfil apresenta esta ecologia? Reaproveita barro e matéria orgânica na construção de tocas, reduzindo a exposição ao calor; pode fragilizar depósitos abandonados. Não pertence por inferência a povos insetoides sapientes.",
            "opts": [
              "Aranha do Orvalho Roubado",
              "Mocó-Cantil",
              "Mandacaru de Boca Funda",
              "Besouro da Argila Oca"
            ],
            "a": 3,
            "why": "Descrição candidata do ciclo 135.",
            "difficulty": "recordacao"
          },
          {
            "q": "Qual perfil apresenta esta ecologia? Armazena parte da água ingerida em bolsas biológicas fictícias e repousa em fendas úmidas. Não fabrica água; bebe na estação favorável e consome a reserva aos poucos. É presa de carcarás e outros caçadores.",
            "opts": [
              "Mocó-Cantil",
              "Aranha do Orvalho Roubado",
              "Besouro da Argila Oca",
              "Mandacaru de Boca Funda"
            ],
            "a": 0,
            "why": "Descrição candidata do ciclo 135.",
            "difficulty": "recordacao"
          },
          {
            "q": "Teia com gotas e reflexo de água: qual conclusão é sustentada?",
            "opts": [
              "Miragem é água",
              "Nenhum sinal confirma nascente ou potabilidade",
              "Aranha fabrica água",
              "Besta explica toda seca"
            ],
            "a": 1,
            "why": "Concentração, miragem e disponibilidade são distintas.",
            "difficulty": "analise"
          }
        ],
        "exercise": "Compare dois organismos e prepare um encontro não violento, identificando lacunas.",
        "related": [
          "geografia/setores-onze",
          "fundamentos/caso-evidencia"
        ]
      },
      {
        "id": "ecologia-cxxxvi",
        "title": "Costa Sul: marés, falésias e transição rubra",
        "body": [
          "Seis perfis candidatos, não ocorrências confirmadas. Compare alimentação, substrato e sinais. A convivência e o recuo são alternativas ao combate.",
          "Caranguejo dos Degraus Salgados — fauna fantástica; região candidata: Costa Sul. Crustáceo do tamanho de um cão, com patas achatadas, carapaça cinzenta em camadas como degraus e pinças revestidas de depósitos brancos. Move-se lateralmente entre pedras.",
          "Remove carniça e detritos; cava em material solto sob pedras. A toca pode agravar uma instabilidade preexistente, mas não corta cantaria íntegra. Não pressupõe terraços agrícolas no alcance das marés. Sinais: Cascas perto de pedras, rastros laterais e escadas úmidas com areia revolvida. Convivência: Afastar resíduos da estrutura e reforçar bases sem enterrar as tocas; deixar rota de fuga.. DW candidato: 6 PV, armadura 2, dano d8.",
          "Albatroz da Vela Rasgada — fauna fantástica; região candidata: Ilhas da Costa Sul. Ave marinha de asas longas, dorso cinza e bico amarelo pálido. Os ninhos parecem velas desmontadas, entrelaçados com fibras vegetais e cordas descartadas.",
          "Forra ninhos com fibras flutuantes; pesca e aproveita restos de alimento. Segue embarcações por oportunidade alimentar, não para guiá-las. Aves podem abandonar ninhos perturbados; fibras em ninhos indicam resíduos, não rotas seguras. Sinais: Fios nos ninhos, silhuetas planando junto a embarcações, colônias vocalizando. Convivência: Recolher cabos soltos longe de áreas de reprodução e dar distância aos ninhos.. DW sem estatísticas de combate.",
          "Manta das Costuras Rubras — fera sobrenatural; região candidata: Transição costeira com o Mar de Sangue. Raia de quatro metros de envergadura, com linhas carmesim sobre a pele escura que lembram pontos de sutura. As fendas filtradoras se iluminam quando partículas atravessam suas brânquias.",
          "Filtra partículas orgânicas e captura presas oportunistas. Suporta água turva e parte da contaminação local, mas não remove automaticamente a corrupção mágica nem torna água potável. Pode deslocar equipamentos quando cercada. Sinais: Ondulação larga, turvação súbita, faixas rubras sob a superfície. Convivência: Dar espaço de manobra, suspender redes e evitar bloquear correntes de fuga.. DW candidato: 16 PV, armadura 1, dano d10+3.",
          "Polvo dos Espelhos de Maré — monstruosidade cefalópode; região candidata: Costa Sul. Polvo de braços curtos e fortes, pele iridescente que reproduz padrões de pedra molhada. Pequenos olhos secundários ilusórios surgem no manto como reflexos de poças.",
          "Aguarda marés favoráveis e embosca pequenos crustáceos. Uma ilusão simples esconde o contorno do corpo em água rasa; não cria passagens reais ou imita pessoas. Fica em cavidades úmidas na vazante. Sinais: Conchas vazias agrupadas, ondulações contra o vento e reflexo que se atrasa. Convivência: Examinar a poça de fora do alcance dos braços; evitar retirar o animal de seu abrigo e deixá-lo submerso.. DW candidato: 12 PV, armadura 1, dano d8.",
          "Mordente das Falésias — monstruosidade anfíbia; região candidata: Costa Sul. Quadrúpede alongado, pele escamada de ardósia e patas com membranas e garras curvas. A cabeça lembra uma moréia, com uma segunda fileira de dentes visível quando abre a boca. A cauda achata-se em remo.",
          "Caça peixes e animais que cruzam plataformas rochosas. Sobe por fendas firmes e transporta alimento para cavernas expostas à maré. Esta linhagem candidata é sensível a perturbação abissal, mas não é por natureza um servo de Daegon. Sinais: Escamas presas a rochas, restos de peixe em locais elevados e marcas de arrasto rumo à água. Convivência: Cruzar fora da área de caça, evitar encurralá-lo e separar resíduos de pesca dos abrigos.. DW candidato: 16 PV, armadura 2, dano d10+3.",
          "Coroa da Rebentação Morta — elemental costeiro alterado por influência abissal; região candidata: Costa Sul / transição com o Mar de Sangue. Colosso de pedra porosa e conchas, com um anel de mandíbulas minerais ao redor de um núcleo de água rubra. A espuma que escorre de suas articulações deixa pequenos ecos luminosos na areia. O corpo ergue-se como uma falésia arrancada.",
          "Hipótese de elemental local alterado por corrupção abissal, com impulso de reunir água e sedimentos em seu corpo e avançar por caminhos costeiros. Não é demônio, avatar de Daegon, causa do Mar de Sangue ou criatura confirmada em Portomonte. A alteração fantástica do terreno permanece localizada; não cria marés regionais. Sinais: Espuma que corre contra a onda, conchas vibrando e água acumulando-se dentro do anel antes de uma descarga. Convivência: Evacuar plataformas, afastar pessoas e deixar rotas de água abertas; proteger estruturas sem tentar conter o oceano inteiro. A derrota não purifica o mar.. DW candidato: 24 PV, armadura 3, dano d10+5.",
          "A Manta das Costuras Rubras retoma um perfil anterior com ficha candidata diferente. Não unifique as estatísticas nem conte os dois registros como espécies distintas. A Coroa não é causa do Mar de Sangue.",
          "Exercício de mesa: descreva sinais ambíguos e ofereça três escolhas — investigar, contornar ou negociar quando houver agente sapiente. A presença e o resultado continuam por decidir."
        ],
        "src": [
          "data/propostas/bestiario-dentes-costa-sul-ciclo136.json"
        ],
        "questions": [
          {
            "q": "Qual perfil apresenta esta ecologia? Remove carniça e detritos; cava em material solto sob pedras. A toca pode agravar uma instabilidade preexistente, mas não corta cantaria íntegra. Não pressupõe terraços agrícolas no alcance das marés.",
            "opts": [
              "Caranguejo dos Degraus Salgados",
              "Albatroz da Vela Rasgada",
              "Manta das Costuras Rubras",
              "Polvo dos Espelhos de Maré"
            ],
            "a": 0,
            "why": "Descrição candidata do ciclo 136.",
            "difficulty": "recordacao"
          },
          {
            "q": "Qual perfil apresenta esta ecologia? Forra ninhos com fibras flutuantes; pesca e aproveita restos de alimento. Segue embarcações por oportunidade alimentar, não para guiá-las. Aves podem abandonar ninhos perturbados; fibras em ninhos indicam resíduos, não rotas seguras.",
            "opts": [
              "Caranguejo dos Degraus Salgados",
              "Albatroz da Vela Rasgada",
              "Manta das Costuras Rubras",
              "Polvo dos Espelhos de Maré"
            ],
            "a": 1,
            "why": "Descrição candidata do ciclo 136.",
            "difficulty": "recordacao"
          },
          {
            "q": "Qual perfil apresenta esta ecologia? Filtra partículas orgânicas e captura presas oportunistas. Suporta água turva e parte da contaminação local, mas não remove automaticamente a corrupção mágica nem torna água potável. Pode deslocar equipamentos quando cercada.",
            "opts": [
              "Caranguejo dos Degraus Salgados",
              "Albatroz da Vela Rasgada",
              "Manta das Costuras Rubras",
              "Polvo dos Espelhos de Maré"
            ],
            "a": 2,
            "why": "Descrição candidata do ciclo 136.",
            "difficulty": "recordacao"
          },
          {
            "q": "Qual perfil apresenta esta ecologia? Aguarda marés favoráveis e embosca pequenos crustáceos. Uma ilusão simples esconde o contorno do corpo em água rasa; não cria passagens reais ou imita pessoas. Fica em cavidades úmidas na vazante.",
            "opts": [
              "Caranguejo dos Degraus Salgados",
              "Albatroz da Vela Rasgada",
              "Manta das Costuras Rubras",
              "Polvo dos Espelhos de Maré"
            ],
            "a": 3,
            "why": "Descrição candidata do ciclo 136.",
            "difficulty": "recordacao"
          },
          {
            "q": "Qual perfil apresenta esta ecologia? Caça peixes e animais que cruzam plataformas rochosas. Sobe por fendas firmes e transporta alimento para cavernas expostas à maré. Esta linhagem candidata é sensível a perturbação abissal, mas não é por natureza um servo de Daegon.",
            "opts": [
              "Mordente das Falésias",
              "Caranguejo dos Degraus Salgados",
              "Albatroz da Vela Rasgada",
              "Manta das Costuras Rubras"
            ],
            "a": 0,
            "why": "Descrição candidata do ciclo 136.",
            "difficulty": "recordacao"
          },
          {
            "q": "Qual perfil apresenta esta ecologia? Hipótese de elemental local alterado por corrupção abissal, com impulso de reunir água e sedimentos em seu corpo e avançar por caminhos costeiros. Não é demônio, avatar de Daegon, causa do Mar de Sangue ou criatura confirmada em Portomonte. A alteração fantástica do terreno permanece localizada; não cria marés regionais.",
            "opts": [
              "Caranguejo dos Degraus Salgados",
              "Coroa da Rebentação Morta",
              "Albatroz da Vela Rasgada",
              "Manta das Costuras Rubras"
            ],
            "a": 1,
            "why": "Descrição candidata do ciclo 136.",
            "difficulty": "recordacao"
          },
          {
            "q": "O albatroz segue uma embarcação. Qual interpretação é sustentada?",
            "opts": [
              "Conhece uma rota segura",
              "É enviado por Daegon",
              "Procura oportunidade alimentar, não garante orientação",
              "Prevê toda maré"
            ],
            "a": 2,
            "why": "A ecologia distingue seguir por alimento de guiar.",
            "difficulty": "analise"
          },
          {
            "q": "Uma manta filtra matéria orgânica. O que isso não demonstra?",
            "opts": [
              "Alimentação por filtragem",
              "Adaptação à água turva",
              "Possibilidade de deslocar equipamento",
              "Purificação automática da corrupção mágica"
            ],
            "a": 3,
            "why": "CXXXVI não confirma purificação.",
            "difficulty": "analise"
          },
          {
            "q": "Qual conclusão contraria explicitamente o limite ecológico da Coroa da Rebentação Morta?",
            "opts": [
              "A derrota da criatura purifica o Mar de Sangue",
              "A alteração descrita é local",
              "Pode-se proteger pessoas e estruturas",
              "O encontro não comprova presença em Portomonte"
            ],
            "a": 0,
            "why": "A criatura é candidata local, não causa do mar.",
            "difficulty": "analise"
          }
        ],
        "exercise": "Compare dois perfis e prepare um encontro aberto com sinais, três alternativas e uma lacuna.",
        "related": [
          "economia/eco-costa",
          "geografia/cartografia-critica"
        ]
      },
      {
        "id": "ecologia-cxxxvii",
        "title": "Águas azuis: recifes, associações e correntes",
        "body": [
          "Seis perfis candidatos, não ocorrências confirmadas. Compare alimentação, substrato e sinais. A convivência e o recuo são alternativas ao combate.",
          "Rêmora de Nácar — fauna fantástica; região candidata: Águas azuis. Peixe do comprimento de um antebraço, com disco dorsal em lamelas peroladas. Vários indivíduos aderidos parecem bordados iridescentes sobre o hospedeiro.",
          "Alimenta-se de pequenos parasitas externos e restos orgânicos de grandes animais. O mutualismo desta espécie fictícia é hipótese, não garantia para todos os hospedeiros. Não cura ferimentos, doenças ou corrupção. Sinais: Pontos iridescentes acompanhando a silhueta de um animal maior. Convivência: Preservar associações naturais, observar a alimentação e evitar capturas indiscriminadas.. DW sem estatísticas de combate.",
          "Coral das Marés Lentas — animal colonial fantástico; região candidata: Águas azuis. Ramos azulados, brancos e dourados cobertos de pólipos minúsculos que acendem em ondas lentas; pequenos organismos abrigam-se entre eles.",
          "Colônia filtradora de crescimento lento, cuja estrutura abriga outras formas de vida. Brilho variável não prevê marés. Retirada de colônias para obras destrói habitat; não há regeneração instantânea. Sinais: Ondas de brilho, pequenos peixes abrigados e superfícies frágeis com pólipos. Convivência: Evitar ancorar sobre a colônia, preservar matrizes e limitar retirada de material vivo.. DW sem estatísticas de combate.",
          "Lagartixa da Vela Verde — fauna fantástica; região candidata: Ilhas da Costa Sul. Lagartixa do tamanho de um gato, com dedos largos e membranas verdes entre os flancos e a cauda. Ao saltar, abre a pele como uma vela; manchas salinas desenham círculos em seu dorso.",
          "Caça pequenos invertebrados e protege os ovos. A membrana permite planar em descidas, não voar. A distribuição insular é hipótese, sem ilha determinada ou exclusividade comprovada. Sinais: Peles presas a ramos, rastros de dedos largos e silhuetas planando de rocha em rocha. Convivência: Preservar ninhos, não capturar ovos e deixar uma rota de fuga.. DW candidato: 6 PV, armadura 1, dano d8.",
          "Serra de Recife — monstruosidade pisciforme; região candidata: Águas azuis e entorno insular. Peixe achatado, cabeça em cunha e bordas ósseas serrilhadas. O dorso imita coral morto; barbilhões sob a mandíbula vibram ao detectar presas.",
          "Embosca peixes e crustáceos em passagens estreitas. A camuflagem é corporal; não consome coral vivo como alimento principal. Abandona perseguições longe da cobertura. Sinais: Riscos paralelos em conchas vazias, peixes fugindo de uma fenda e barbilhões oscilando sem corrente aparente. Convivência: Nadar em áreas abertas, não encurralar o animal e evitar persegui-lo no recife.. DW candidato: 16 PV, armadura 2, dano d10+3.",
          "Espírito do Nó Desatado — espírito elemental sapiente; região candidata: Águas azuis e passagens entre ilhas. Silhueta de água translúcida, sem pernas, com dedos que se desfazem em filamentos. Círculos de espuma flutuam dentro do peito como nós que se desatam. Sua voz soa como corda esticada ao vento.",
          "Entidade que busca a continuidade de um fluxo local. Negocia passagem com navegantes, mas não conhece todas as rotas nem representa religião alguma. Aquan é opção mecânica provisória, não tradição insular homologada. Sinais: Espuma em direções opostas, nós que se afrouxam e uma voz audível junto à água. Convivência: Negociar um fluxo alternativo ou tempo para retirar uma obstrução sem presumir que toda intervenção costeira seja ilícita.. DW candidato: 16 PV, armadura 4, dano d8.",
          "Arquitetor das Correntes Errantes — monstruosidade oceânica sobrenatural; região candidata: Águas azuis e entorno oceânico insular. Colosso serpentiforme com três pares de nadadeiras em forma de velas, placas azul-escuras e crista luminosa. Anéis de água giram entre as nadadeiras como aros de astrolábio. Seus olhos observam o movimento, não o horizonte.",
          "Predador que concentra magicamente correntes próximas para favorecer sua caça ou deslocamento. O poder limita-se à cena: não cria clima, marés continentais ou portais. Pode ignorar embarcações que não bloqueiem sua trajetória; não serve a culto por natureza. Sinais: Anéis de espuma, cardumes desviando juntos e linhas luminosas convergindo antes de mudar de direção. Convivência: Não interceptar a trajetória; proteger pessoas, deixar espaço e usar intervalos do fluxo para sair da área.. DW candidato: 20 PV, armadura 2, dano d10+5.",
          "Uma associação entre animais não garante benefício universal. A escala do Arquitetor limita-se à cena; não invente mapas de correntes ou clima continental.",
          "Exercício de mesa: descreva sinais ambíguos e ofereça três escolhas — investigar, contornar ou negociar quando houver agente sapiente. A presença e o resultado continuam por decidir."
        ],
        "src": [
          "data/propostas/bestiario-arquipelago-correntes-errantes-ciclo137.json"
        ],
        "questions": [
          {
            "q": "Qual perfil apresenta esta ecologia? Alimenta-se de pequenos parasitas externos e restos orgânicos de grandes animais. O mutualismo desta espécie fictícia é hipótese, não garantia para todos os hospedeiros. Não cura ferimentos, doenças ou corrupção.",
            "opts": [
              "Coral das Marés Lentas",
              "Rêmora de Nácar",
              "Lagartixa da Vela Verde",
              "Serra de Recife"
            ],
            "a": 1,
            "why": "Descrição candidata do ciclo 137.",
            "difficulty": "recordacao"
          },
          {
            "q": "Qual perfil apresenta esta ecologia? Colônia filtradora de crescimento lento, cuja estrutura abriga outras formas de vida. Brilho variável não prevê marés. Retirada de colônias para obras destrói habitat; não há regeneração instantânea.",
            "opts": [
              "Rêmora de Nácar",
              "Lagartixa da Vela Verde",
              "Coral das Marés Lentas",
              "Serra de Recife"
            ],
            "a": 2,
            "why": "Descrição candidata do ciclo 137.",
            "difficulty": "recordacao"
          },
          {
            "q": "Qual perfil apresenta esta ecologia? Caça pequenos invertebrados e protege os ovos. A membrana permite planar em descidas, não voar. A distribuição insular é hipótese, sem ilha determinada ou exclusividade comprovada.",
            "opts": [
              "Rêmora de Nácar",
              "Coral das Marés Lentas",
              "Serra de Recife",
              "Lagartixa da Vela Verde"
            ],
            "a": 3,
            "why": "Descrição candidata do ciclo 137.",
            "difficulty": "recordacao"
          },
          {
            "q": "Qual perfil apresenta esta ecologia? Embosca peixes e crustáceos em passagens estreitas. A camuflagem é corporal; não consome coral vivo como alimento principal. Abandona perseguições longe da cobertura.",
            "opts": [
              "Serra de Recife",
              "Rêmora de Nácar",
              "Coral das Marés Lentas",
              "Lagartixa da Vela Verde"
            ],
            "a": 0,
            "why": "Descrição candidata do ciclo 137.",
            "difficulty": "recordacao"
          },
          {
            "q": "Qual perfil apresenta esta ecologia? Entidade que busca a continuidade de um fluxo local. Negocia passagem com navegantes, mas não conhece todas as rotas nem representa religião alguma. Aquan é opção mecânica provisória, não tradição insular homologada.",
            "opts": [
              "Rêmora de Nácar",
              "Espírito do Nó Desatado",
              "Coral das Marés Lentas",
              "Lagartixa da Vela Verde"
            ],
            "a": 1,
            "why": "Descrição candidata do ciclo 137.",
            "difficulty": "recordacao"
          },
          {
            "q": "Qual perfil apresenta esta ecologia? Predador que concentra magicamente correntes próximas para favorecer sua caça ou deslocamento. O poder limita-se à cena: não cria clima, marés continentais ou portais. Pode ignorar embarcações que não bloqueiem sua trajetória; não serve a culto por natureza.",
            "opts": [
              "Rêmora de Nácar",
              "Coral das Marés Lentas",
              "Arquitetor das Correntes Errantes",
              "Lagartixa da Vela Verde"
            ],
            "a": 2,
            "why": "Descrição candidata do ciclo 137.",
            "difficulty": "recordacao"
          },
          {
            "q": "Rêmora acompanha um animal maior. Qual conclusão é adequada?",
            "opts": [
              "Cura qualquer doença",
              "Remove corrupção",
              "Comprova mutualismo universal",
              "Possível associação alimentar, não cura garantida"
            ],
            "a": 3,
            "why": "A associação permanece hipótese.",
            "difficulty": "analise"
          },
          {
            "q": "Coral brilha antes de uma viagem. O que não se pode concluir?",
            "opts": [
              "Que o brilho prevê marés",
              "Que é colônia filtradora",
              "Que seu substrato abriga vida",
              "Que retirada pode destruir habitat"
            ],
            "a": 0,
            "why": "O brilho não é previsão.",
            "difficulty": "analise"
          },
          {
            "q": "Um espírito negocia passagem. Qual limite deve ser mantido?",
            "opts": [
              "É guia infalível",
              "Não conhece todas as rotas nem representa necessariamente culto",
              "Define religião insular",
              "Garante caminho até o Abismo"
            ],
            "a": 1,
            "why": "O CXXXVII não homologa rotas ou religião.",
            "difficulty": "analise"
          }
        ],
        "exercise": "Compare dois perfis e prepare um encontro aberto com sinais, três alternativas e uma lacuna.",
        "related": [
          "economia/eco-costa",
          "geografia/cartografia-critica"
        ]
      },
      {
        "id": "ecologia-cxxxviii",
        "title": "A linha vermelha: sinais, amostras e transições",
        "body": [
          "CXXXVIII reúne seis perfis candidatos da transição entre águas azuis e Mar de Sangue, sem localização fixada. A Medusa das Âncoras Mudadas retoma um nome anterior com estatísticas próprias; não unifique perfis automaticamente.",
          "Medusa das Âncoras Mudadas — fera sobrenatural cnidária. Campânula leitosa do tamanho de um barril, com veios rubros e filamentos azulados. Tentáculos quase transparentes terminam em ganchos gelatinosos e arrastam-se como cordames de um navio invisível.",
          "Caça pequenas presas junto a superfícies submersas; fixa-se em ferragens ou pedras para resistir à corrente. Filamentos podem arrastar objetos leves, mas não âncoras pesadas por automatismo. A tolerância a águas contrastantes é hipótese. Sinais: Fios presos a ferragens, presas imóveis e campânula pulsando junto ao substrato. Convivência: Examinar passagens, evitar contato e redirecionar circulação.. DW candidato: 16 PV, armadura 0.",
          "Ostra dos Três Tons — fauna fantástica sensível ao ambiente. Molusco de concha escura com bordo interno azul-vítreo, cinza-pérola ou vermelho-escuro. A tonalidade muda lentamente, como tinta em tecido molhado.",
          "Filtra partículas e responde à qualidade da água e à carga mágica local. Temperatura, sedimentos e estresse também podem alterar a cor; não identifica a origem da corrupção nem purifica água. Sinais: Conchas com bordas de cores diferentes, valvas cerradas e mudanças em ritmos distintos. Convivência: Observar vários indivíduos ao longo do tempo, preservar colônias e comparar outras evidências.. Sem estatísticas de combate DW.",
          "Bagre do Sino Mudo — monstruosidade pisciforme. Peixe negro de cabeça achatada, oito barbilhões brancos e um saco gular em forma de sino que vibra durante a caça, inaudível acima da superfície.",
          "Localiza presas pelas vibrações de curta distância. Usa sedimento como cobertura; caça peixes e animais pequenos e evita perseguir presas longe de águas turvas. Sinais: Barbilhões na espuma, batidas abafadas dentro d’água e cardumes dispersando-se. Convivência: Reduzir agitação, não bloquear sua fuga e sair da zona turva por caminho livre.. DW candidato: 16 PV, armadura 1.",
          "Tainha das Duas Peles — fauna fantástica migratória. Peixe prateado fusiforme com segunda camada de escamas opacas cor de cobre. Em cardumes, o brilho oscila como uma fita que vira do avesso.",
          "Atravessa águas contrastantes quando encontra condições toleráveis. Troca gradual da camada externa reduz exposição a certos agentes ambientais fictícios, sem imunidade universal. Não estabelece calendário ou rota fixa. Sinais: Escamas opacas flutuando, cardumes bicolores e mudanças de direção. Convivência: Não fechar canais com redes; observar à distância, sem presumir navegação segura.. DW candidato: 6 PV, armadura 2.",
          "Cartógrafo de Sal — aberração sapiente independente. Torso estreito, seis membros translúcidos, rosto de círculos concêntricos e cristais flutuantes ao redor da cabeça. Os dedos traçam mapas efêmeros com partículas de sal.",
          "Interpreta variações locais e registra padrões em cristais que se dissolvem. Busca mudanças por curiosidade e para escolher abrigo. Seus mapas representam amostras e não revelam a verdade cosmológica; negocia observações sem pertencer a culto estabelecido. Sinais: Geometrias que desaparecem na corrente, resíduos cristalinos e perguntas transmitidas como imagens mentais. Convivência: Oferecer observações e negociar acesso, sem entregar comunidades ou impor servidão.. DW candidato: 12 PV, armadura 4.",
          "Baleia do Avesso Rubro — monstruosidade oceânica sobrenatural. Cetáceo colossal de dorso azul-negro e ventre vermelho translúcido. Cavidades laterais expelem plumas de partículas; as nadadeiras parecem lâminas de água. Ao rolar, a superfície parece trocar de cor, sem deslocar o horizonte.",
          "Captura pequenas presas e defende espaço quando acuada. Concentra magicamente partículas presentes em plumas rubras e faixas de água clara; altera visibilidade local, não natureza cosmológica da água. Respira ar e precisa emergir. Não define a fronteira nem purifica o mar. Sinais: Faixa de água escura, bolhas em círculos e intervalo claro antes de nova pluma. Convivência: Evitar bloquear subida, retirar pessoas da área marcada e aproveitar clareiras para manter contato visual.. DW candidato: 20 PV, armadura 2.",
          "Compare três tipos de observação: mudança de cor, amostra local e clareira de visibilidade. Nenhum identifica automaticamente a origem da corrupção. Uma cena com um agente sapiente pode ser negociada; a ficção não estabelece contato prévio nem rota."
        ],
        "src": [
          "data/propostas/bestiario-habitantes-linha-vermelha-ciclo138.json"
        ],
        "questions": [
          {
            "q": "Qual perfil corresponde a esta ecologia? Caça pequenas presas junto a superfícies submersas; fixa-se em ferragens ou pedras para resistir à corrente. Filamentos podem arrastar objetos leves, mas não âncoras pesadas por automatismo. A tolerância a águas contrastantes é hipótese.",
            "opts": [
              "Bagre do Sino Mudo",
              "Medusa das Âncoras Mudadas",
              "Ostra dos Três Tons",
              "Tainha das Duas Peles"
            ],
            "a": 1,
            "why": "Descrição candidata CXXXVIII; não comprova ocorrência.",
            "difficulty": "recordacao",
            "feedback": [
              "Localiza presas pelas vibrações de curta distância. Usa sedimento como cobertura; caça peixes e animais pequenos e evita perseguir presas longe de águas turvas.",
              "Caça pequenas presas junto a superfícies submersas; fixa-se em ferragens ou pedras para resistir à corrente. Filamentos podem arrastar objetos leves, mas não âncoras pesadas por automatismo. A tolerância a águas contrastantes é hipótese.",
              "Filtra partículas e responde à qualidade da água e à carga mágica local. Temperatura, sedimentos e estresse também podem alterar a cor; não identifica a origem da corrupção nem purifica água.",
              "Atravessa águas contrastantes quando encontra condições toleráveis. Troca gradual da camada externa reduz exposição a certos agentes ambientais fictícios, sem imunidade universal. Não estabelece calendário ou rota fixa."
            ]
          },
          {
            "q": "Qual perfil corresponde a esta ecologia? Filtra partículas e responde à qualidade da água e à carga mágica local. Temperatura, sedimentos e estresse também podem alterar a cor; não identifica a origem da corrupção nem purifica água.",
            "opts": [
              "Bagre do Sino Mudo",
              "Medusa das Âncoras Mudadas",
              "Ostra dos Três Tons",
              "Tainha das Duas Peles"
            ],
            "a": 2,
            "why": "Descrição candidata CXXXVIII; não comprova ocorrência.",
            "difficulty": "recordacao",
            "feedback": [
              "Localiza presas pelas vibrações de curta distância. Usa sedimento como cobertura; caça peixes e animais pequenos e evita perseguir presas longe de águas turvas.",
              "Caça pequenas presas junto a superfícies submersas; fixa-se em ferragens ou pedras para resistir à corrente. Filamentos podem arrastar objetos leves, mas não âncoras pesadas por automatismo. A tolerância a águas contrastantes é hipótese.",
              "Filtra partículas e responde à qualidade da água e à carga mágica local. Temperatura, sedimentos e estresse também podem alterar a cor; não identifica a origem da corrupção nem purifica água.",
              "Atravessa águas contrastantes quando encontra condições toleráveis. Troca gradual da camada externa reduz exposição a certos agentes ambientais fictícios, sem imunidade universal. Não estabelece calendário ou rota fixa."
            ]
          },
          {
            "q": "Qual perfil corresponde a esta ecologia? Localiza presas pelas vibrações de curta distância. Usa sedimento como cobertura; caça peixes e animais pequenos e evita perseguir presas longe de águas turvas.",
            "opts": [
              "Bagre do Sino Mudo",
              "Medusa das Âncoras Mudadas",
              "Ostra dos Três Tons",
              "Tainha das Duas Peles"
            ],
            "a": 0,
            "why": "Descrição candidata CXXXVIII; não comprova ocorrência.",
            "difficulty": "recordacao",
            "feedback": [
              "Localiza presas pelas vibrações de curta distância. Usa sedimento como cobertura; caça peixes e animais pequenos e evita perseguir presas longe de águas turvas.",
              "Caça pequenas presas junto a superfícies submersas; fixa-se em ferragens ou pedras para resistir à corrente. Filamentos podem arrastar objetos leves, mas não âncoras pesadas por automatismo. A tolerância a águas contrastantes é hipótese.",
              "Filtra partículas e responde à qualidade da água e à carga mágica local. Temperatura, sedimentos e estresse também podem alterar a cor; não identifica a origem da corrupção nem purifica água.",
              "Atravessa águas contrastantes quando encontra condições toleráveis. Troca gradual da camada externa reduz exposição a certos agentes ambientais fictícios, sem imunidade universal. Não estabelece calendário ou rota fixa."
            ]
          },
          {
            "q": "Qual perfil corresponde a esta ecologia? Atravessa águas contrastantes quando encontra condições toleráveis. Troca gradual da camada externa reduz exposição a certos agentes ambientais fictícios, sem imunidade universal. Não estabelece calendário ou rota fixa.",
            "opts": [
              "Bagre do Sino Mudo",
              "Medusa das Âncoras Mudadas",
              "Ostra dos Três Tons",
              "Tainha das Duas Peles"
            ],
            "a": 3,
            "why": "Descrição candidata CXXXVIII; não comprova ocorrência.",
            "difficulty": "recordacao",
            "feedback": [
              "Localiza presas pelas vibrações de curta distância. Usa sedimento como cobertura; caça peixes e animais pequenos e evita perseguir presas longe de águas turvas.",
              "Caça pequenas presas junto a superfícies submersas; fixa-se em ferragens ou pedras para resistir à corrente. Filamentos podem arrastar objetos leves, mas não âncoras pesadas por automatismo. A tolerância a águas contrastantes é hipótese.",
              "Filtra partículas e responde à qualidade da água e à carga mágica local. Temperatura, sedimentos e estresse também podem alterar a cor; não identifica a origem da corrupção nem purifica água.",
              "Atravessa águas contrastantes quando encontra condições toleráveis. Troca gradual da camada externa reduz exposição a certos agentes ambientais fictícios, sem imunidade universal. Não estabelece calendário ou rota fixa."
            ]
          },
          {
            "q": "Qual perfil corresponde a esta ecologia? Interpreta variações locais e registra padrões em cristais que se dissolvem. Busca mudanças por curiosidade e para escolher abrigo. Seus mapas representam amostras e não revelam a verdade cosmológica; negocia observações sem pertencer a culto estabelecido.",
            "opts": [
              "Bagre do Sino Mudo",
              "Cartógrafo de Sal",
              "Medusa das Âncoras Mudadas",
              "Ostra dos Três Tons"
            ],
            "a": 1,
            "why": "Descrição candidata CXXXVIII; não comprova ocorrência.",
            "difficulty": "recordacao",
            "feedback": [
              "Localiza presas pelas vibrações de curta distância. Usa sedimento como cobertura; caça peixes e animais pequenos e evita perseguir presas longe de águas turvas.",
              "Interpreta variações locais e registra padrões em cristais que se dissolvem. Busca mudanças por curiosidade e para escolher abrigo. Seus mapas representam amostras e não revelam a verdade cosmológica; negocia observações sem pertencer a culto estabelecido.",
              "Caça pequenas presas junto a superfícies submersas; fixa-se em ferragens ou pedras para resistir à corrente. Filamentos podem arrastar objetos leves, mas não âncoras pesadas por automatismo. A tolerância a águas contrastantes é hipótese.",
              "Filtra partículas e responde à qualidade da água e à carga mágica local. Temperatura, sedimentos e estresse também podem alterar a cor; não identifica a origem da corrupção nem purifica água."
            ]
          },
          {
            "q": "Qual perfil corresponde a esta ecologia? Captura pequenas presas e defende espaço quando acuada. Concentra magicamente partículas presentes em plumas rubras e faixas de água clara; altera visibilidade local, não natureza cosmológica da água. Respira ar e precisa emergir. Não define a fronteira nem purifica o mar.",
            "opts": [
              "Bagre do Sino Mudo",
              "Baleia do Avesso Rubro",
              "Medusa das Âncoras Mudadas",
              "Ostra dos Três Tons"
            ],
            "a": 1,
            "why": "Descrição candidata CXXXVIII; não comprova ocorrência.",
            "difficulty": "recordacao",
            "feedback": [
              "Localiza presas pelas vibrações de curta distância. Usa sedimento como cobertura; caça peixes e animais pequenos e evita perseguir presas longe de águas turvas.",
              "Captura pequenas presas e defende espaço quando acuada. Concentra magicamente partículas presentes em plumas rubras e faixas de água clara; altera visibilidade local, não natureza cosmológica da água. Respira ar e precisa emergir. Não define a fronteira nem purifica o mar.",
              "Caça pequenas presas junto a superfícies submersas; fixa-se em ferragens ou pedras para resistir à corrente. Filamentos podem arrastar objetos leves, mas não âncoras pesadas por automatismo. A tolerância a águas contrastantes é hipótese.",
              "Filtra partículas e responde à qualidade da água e à carga mágica local. Temperatura, sedimentos e estresse também podem alterar a cor; não identifica a origem da corrupção nem purifica água."
            ]
          },
          {
            "q": "A Ostra dos Três Tons muda de cor. Qual investigação é sustentada?",
            "opts": [
              "Identificar automaticamente a origem da corrupção",
              "Comparar indivíduos, temperatura, sedimentos e outras evidências",
              "Declarar a água purificada",
              "Fixar a fronteira marítima"
            ],
            "a": 1,
            "why": "Cor pode responder a vários fatores; não diagnostica origem.",
            "difficulty": "analise",
            "feedback": [
              "A cor não identifica a origem da corrupção.",
              "O dossiê indica múltiplas condições e comparação de evidências.",
              "Filtragem não equivale à purificação.",
              "A transição continua móvel e sem localização fixada."
            ]
          },
          {
            "q": "O Cartógrafo de Sal oferece um mapa. Qual uso respeita a proposta?",
            "opts": [
              "Tratar as amostras como registros locais e negociar observações",
              "Fixar todas as correntes oceânicas",
              "Adotar uma cosmologia comprovada",
              "Presumir filiação cultual"
            ],
            "a": 0,
            "why": "O mapa descreve amostras; não resolve cosmologia nem rotas.",
            "difficulty": "aplicacao",
            "feedback": [
              "A proposta permite intercâmbio de observações locais.",
              "Não há cartografia oceânica completa.",
              "A entidade não revela verdade cosmológica.",
              "Não pertence por definição a culto."
            ]
          },
          {
            "q": "A Baleia do Avesso Rubro cria faixa clara na água. O que permanece aberto?",
            "opts": [
              "Se a visibilidade local pode mudar",
              "Se a água clara é purificada ou se indica fronteira fixa",
              "Se precisa emergir",
              "Se pode reagir quando acuada"
            ],
            "a": 1,
            "why": "Clareza visual não significa purificação ou delimitação.",
            "difficulty": "analise",
            "feedback": [
              "A descrição estabelece alteração local de visibilidade como hipótese do perfil.",
              "Não se pode deduzir purificação nem limite fixo.",
              "A descrição candidata indica respiração aérea.",
              "A defesa de espaço consta do perfil."
            ]
          }
        ],
        "exercise": "Prepare uma cena de investigação com dois sinais ambíguos, uma hipótese alternativa e três escolhas dos personagens. Não confirme fronteiras ou purificação.",
        "related": [
          "geografia/cartografia-critica",
          "cosmologia/cos-planos"
        ]
      }
    ]
  },
  {
    "id": "cosmologia",
    "title": "Cosmologia e religiões",
    "desc": "Pluralidade religiosa e planos conhecidos; sem segredos de mestre.",
    "lessons": [
      {
        "id": "cos-pluralismo",
        "title": "Deuses reais, devoções plurais",
        "body": [
          "O manuscrito registra deuses de diversas tradições e devoções múltiplas. Existência de divindades não significa igreja única nem obediência moral obrigatória.",
          "Ateísmo Arcano — Posição filosófica de magos que reconhecem a existência de deuses, mas negam-lhes autoridade automática. (Manuscrito, p. 24, 25.)",
          "Daegon — Deus das profundezas venerado por kuo-toa e abissais com culturas religiosas diferentes. (Manuscrito, p. 5, 14, 15, 24.)",
          "Deméter — Deusa vinculada ao templo de purificação das águas em Portomonte. (Manuscrito, p. 5, 12, 23, 25.)",
          "Pelor — Divindade solar com culto disseminado e interpretação teológica controversa quanto a Yolskaariin. (Manuscrito, p. 23, 25.)",
          "Yolskaariin — Divindade solar ligada a Garganta; sua identidade em relação a Pelor é debate aberto. (Manuscrito, p. 3, 23.)",
          "Golzdov é ancestral morto venerado; a condição divina permanece controversa no recorte público. Ateísmo arcano questiona autoridade automática, não existência divina."
        ],
        "src": [
          "data/lore/hack-carcaca-dw-indice-tematico.json",
          "docs/LORE_HACK_CARCACA_DW.md"
        ],
        "questions": [
          {
            "q": "Qual verbete corresponde à descrição: Posição filosófica de magos que reconhecem a existência de deuses, mas negam-lhes autoridade automática.?",
            "opts": [
              "Ateísmo Arcano",
              "Daegon",
              "Deméter",
              "Pelor"
            ],
            "a": 0,
            "why": "O índice associa a descrição a Ateísmo Arcano."
          },
          {
            "q": "Qual verbete corresponde à descrição: Deus das profundezas venerado por kuo-toa e abissais com culturas religiosas diferentes.?",
            "opts": [
              "Deméter",
              "Daegon",
              "Pelor",
              "Yolskaariin"
            ],
            "a": 1,
            "why": "O índice associa a descrição a Daegon."
          },
          {
            "q": "Qual verbete corresponde à descrição: Deusa vinculada ao templo de purificação das águas em Portomonte.?",
            "opts": [
              "Pelor",
              "Yolskaariin",
              "Deméter",
              "Ateísmo Arcano"
            ],
            "a": 2,
            "why": "O índice associa a descrição a Deméter."
          },
          {
            "q": "Qual verbete corresponde à descrição: Divindade solar com culto disseminado e interpretação teológica controversa quanto a Yolskaariin.?",
            "opts": [
              "Yolskaariin",
              "Ateísmo Arcano",
              "Daegon",
              "Pelor"
            ],
            "a": 3,
            "why": "O índice associa a descrição a Pelor."
          },
          {
            "q": "Qual verbete corresponde à descrição: Divindade solar ligada a Garganta; sua identidade em relação a Pelor é debate aberto.?",
            "opts": [
              "Yolskaariin",
              "Ateísmo Arcano",
              "Daegon",
              "Deméter"
            ],
            "a": 0,
            "why": "O índice associa a descrição a Yolskaariin."
          },
          {
            "q": "Uma devoção exclui as demais?",
            "opts": [
              "Sim",
              "Não",
              "Só se solar",
              "Só em Thargrid"
            ],
            "a": 1,
            "why": "O pluralismo é documentado."
          }
        ],
        "exercise": "Compare poder, existência e autoridade moral."
      },
      {
        "id": "cos-sol",
        "title": "Yolskaariin e Pelor",
        "body": [
          "Yolskaariin está ligado à Garganta; Pelor tem culto solar disseminado. O manuscrito deixa aberta a discussão sobre serem deuses distintos ou manifestações solares.",
          "O antigo templo de Yolskaariin aparece corrompido. Isso não estabelece o destino da divindade, dos sacerdotes ou de todos os cultos solares.",
          "Um personagem pode defender uma hipótese religiosa sem que sua voz determine o mundo. Não importar cosmologia de outro cenário.",
          "Separe nomes usados por comunidades, práticas de culto e identidade ontológica. Coincidência de símbolos solares não comprova identidade divina; dois nomes tampouco demonstram duas entidades independentes. A questão continua aberta.",
          "A corrupção do templo também permite investigar acesso a lugares sagrados sob ocupação. Quem conserva a memória de práticas antigas? Quem pode frequentar o templo? São perguntas de investigação, não respostas já estabelecidas."
        ],
        "src": [
          "docs/LORE_HACK_CARCACA_DW.md",
          "data/lore/hack-carcaca-dw-indice-tematico.json"
        ],
        "questions": [
          {
            "q": "Divindade solar ligada à Garganta?",
            "opts": [
              "Daegon",
              "Deméter",
              "Yolskaariin",
              "Pelor como identidade confirmada"
            ],
            "a": 2,
            "why": "Índice associa Yolskaariin a Garganta."
          },
          {
            "q": "Relação Yolskaariin–Pelor?",
            "opts": [
              "Identidade comprovada",
              "Rivalidade comprovada",
              "Parentesco comprovado",
              "Debate aberto"
            ],
            "a": 3,
            "why": "Não há conclusão no recorte."
          },
          {
            "q": "Condição do antigo templo?",
            "opts": [
              "Corrompido",
              "Submerso",
              "Sede anã",
              "Não mencionado"
            ],
            "a": 0,
            "why": "A síntese registra corrupção."
          },
          {
            "q": "Corrupção prova morte divina?",
            "opts": [
              "Sim",
              "Não",
              "Só em 999 EC",
              "Só em Thargrid"
            ],
            "a": 1,
            "why": "Não inferir destino."
          },
          {
            "q": "Como tratar doutrina?",
            "opts": [
              "Canonizar crenças",
              "Excluir religião",
              "Distinguir crença de fato",
              "Fundir panteões"
            ],
            "a": 2,
            "why": "Uma interpretação não resolve o debate."
          }
        ],
        "exercise": "Escreva duas interpretações hipotéticas."
      },
      {
        "id": "cos-demeter",
        "title": "Deméter e condições de vida",
        "body": [
          "O caderno LI separa seis afirmações documentadas de decisões ainda abertas. O templo está relacionado à agricultura costeira.",
          "Portomonte é um assentamento humano na Costa Sul, protegido por penhascos. Limite: Portomonte é documentada como comunidade humana em ambiente costeiro; a distância a outros lugares não consta da fonte.",
          "Existe em Portomonte um templo de Deméter relacionado à purificação das águas próximas. Limite: A fonte não explica mecanismo, volume, fronteiras da área purificada ou efeitos em águas distantes.",
          "A atuação do templo permite agricultura sobre a costa pedregosa em Portomonte. Limite: A fonte não nomeia cultivos, rendimentos, irrigação, estoques ou produção excedente.",
          "Portomonte atua como centro de comércio e sobrevivência da Costa Sul. Limite: Não há informação sobre cargas, preços, distâncias, portos individualizados ou trajetos de suprimento.",
          "A região enfrenta incursões de Kuo-Toa e Abissais, com histórico de confronto e alianças humanas e orcs. Limite: Não comprova bloqueio específico de Portomonte nem política local de proteção do templo.",
          "Cultos gregos são comuns em antigas cidades humanas e na Costa Sul; Deméter ocupa posição central em Portomonte. Limite: O manuscrito não descreve organograma do templo, vínculo ao governo civil nem monopólio político.",
          "Purificação não significa potabilidade doméstica. Vazão, raio, custos e acesso não estão fixados."
        ],
        "src": [
          "data/atlas/portomonte-demeter-decisoes-ciclo51.json"
        ],
        "questions": [
          {
            "q": "Onde fica o templo?",
            "opts": [
              "Garganta",
              "Drakport",
              "Vandar",
              "Portomonte"
            ],
            "a": 3,
            "why": "Caderno LI."
          },
          {
            "q": "Atividade sustentada?",
            "opts": [
              "Agricultura",
              "Navegação universal",
              "Mineração",
              "Produção de armas"
            ],
            "a": 0,
            "why": "Vínculo documentado."
          },
          {
            "q": "Potabilidade doméstica confirmada?",
            "opts": [
              "Sim",
              "Não",
              "Só nobres",
              "Só maré alta"
            ],
            "a": 1,
            "why": "Questão aberta."
          },
          {
            "q": "Proteção geográfica?",
            "opts": [
              "Muralha de gelo",
              "Ponte",
              "Penhascos",
              "Floresta subterrânea"
            ],
            "a": 2,
            "why": "Fonte menciona penhascos."
          },
          {
            "q": "Parâmetro em aberto?",
            "opts": [
              "Nome do templo",
              "Vínculo agrícola",
              "Existência do comércio",
              "Raio e volume da purificação"
            ],
            "a": 3,
            "why": "Não há números."
          },
          {
            "q": "Monopólio político confirmado?",
            "opts": [
              "Não",
              "Sim",
              "Só ilhas",
              "Só Caatinga"
            ],
            "a": 0,
            "why": "Governo civil em aberto."
          }
        ],
        "exercise": "Liste dados necessários para distinguir água agrícola de potável."
      },
      {
        "id": "cos-planos",
        "title": "Shadowfade, Abismo e profundezas",
        "body": [
          "Shadowfade é mundo de origem de parte dos feéricos, afetado por invasão demoníaca. Fuga em 501 EC e migração oficial em 666 EC não fixam rota interplanar.",
          "Shadowfade — Mundo original de parte dos feéricos e da Corte, afetado por invasão demoníaca. (Manuscrito, p. 5, 6, 8, 9, 15, 16, 17, 24.)",
          "Meio-Demônios — Descendentes de linhagens demoníacas misturadas; ascendência não determina moralidade. (Manuscrito, p. 21.)",
          "Abissais marinhos — Civilização anfíbia de profundezas, associada a Daegon, tributos, pactos e conquista; não são demônios do Abismo. (Manuscrito, p. 4, 5, 12, 14, 15, 24.)",
          "Daegon — Deus das profundezas venerado por kuo-toa e abissais com culturas religiosas diferentes. (Manuscrito, p. 5, 14, 15, 24.)",
          "O Abismo da foz é queda monumental e limiar de incursões. Abissais marinhos não são demônios. Demônios, diabos, cambions e tieflings compartilham natureza demoníaca; ascendência não determina caráter. Não se ensina cosmologia primordial reservada."
        ],
        "src": [
          "data/lore/hack-carcaca-dw-indice-tematico.json",
          "docs/LORE_HACK_CARCACA_DW.md"
        ],
        "questions": [
          {
            "q": "Qual verbete corresponde à descrição: Mundo original de parte dos feéricos e da Corte, afetado por invasão demoníaca.?",
            "opts": [
              "Meio-Demônios",
              "Shadowfade",
              "Abissais marinhos",
              "Daegon"
            ],
            "a": 1,
            "why": "O índice associa a descrição a Shadowfade."
          },
          {
            "q": "Qual verbete corresponde à descrição: Descendentes de linhagens demoníacas misturadas; ascendência não determina moralidade.?",
            "opts": [
              "Abissais marinhos",
              "Daegon",
              "Meio-Demônios",
              "Shadowfade"
            ],
            "a": 2,
            "why": "O índice associa a descrição a Meio-Demônios."
          },
          {
            "q": "Qual verbete corresponde à descrição: Civilização anfíbia de profundezas, associada a Daegon, tributos, pactos e conquista; não são demônios do Abismo.?",
            "opts": [
              "Daegon",
              "Shadowfade",
              "Meio-Demônios",
              "Abissais marinhos"
            ],
            "a": 3,
            "why": "O índice associa a descrição a Abissais marinhos."
          },
          {
            "q": "Qual verbete corresponde à descrição: Deus das profundezas venerado por kuo-toa e abissais com culturas religiosas diferentes.?",
            "opts": [
              "Daegon",
              "Shadowfade",
              "Meio-Demônios",
              "Abissais marinhos"
            ],
            "a": 0,
            "why": "O índice associa a descrição a Daegon."
          },
          {
            "q": "Marco da fuga feérica?",
            "opts": [
              "666 EC",
              "501 EC",
              "983 EC",
              "999 EC"
            ],
            "a": 1,
            "why": "Fuga antecede chegada oficial."
          },
          {
            "q": "Ascendência determina moralidade?",
            "opts": [
              "Sim",
              "Só meio-demônios",
              "Não",
              "Só cambions"
            ],
            "a": 2,
            "why": "A fonte não determina caráter."
          }
        ],
        "exercise": "Diferencie povo, lugar, divindade e origem."
      }
    ]
  },
  {
    "id": "magia",
    "title": "Magia, linguagem e práticas arcanas",
    "desc": "Escrita Yokai e dependências documentais do Hack DW.",
    "lessons": [
      {
        "id": "mag-yokai",
        "title": "Escrita dos ossos e direito de nomear",
        "body": [
          "Os antigos elfos Yokai são associados a língua ritual herdada de humanos remotos do Leste. Kanji nos ossos de Golzdov são inscrições de poder.",
          "Elfos Yokai antigos — Civilização élfica ancestral com escrita de poder sobre os ossos de Golzdov; não confundir automaticamente com taxonomia bestiária de yokai. (Manuscrito, p. 4, 6, 11, 16, 17, 19, 21.)",
          "Kanji dos Ossos — Inscrições Yokai nos ossos de Golzdov capazes de ordenar ou alterar elementos da realidade. (Manuscrito, p. 4, 17.)",
          "Direito de Nomear — Fundamento simbólico da legitimidade territorial associado à antiga escrita ritual Yokai. (Manuscrito, p. 2, 11.)",
          "A Corte pode controlar economia e exércitos sem controlar o fundamento simbólico de nomear. Desaparecimento dos Yokai permanece aberto; povo e categoria bestiária não são automaticamente iguais."
        ],
        "src": [
          "data/lore/hack-carcaca-dw-indice-tematico.json",
          "docs/LORE_HACK_CARCACA_DW.md"
        ],
        "questions": [
          {
            "q": "Civilização da escrita ritual?",
            "opts": [
              "Tortles",
              "Gigantes do Gelo",
              "Sereias",
              "Elfos Yokai antigos"
            ],
            "a": 3,
            "why": "Manuscrito."
          },
          {
            "q": "Suporte dos Kanji?",
            "opts": [
              "Ossos de Golzdov",
              "Conchas",
              "Forjas anãs",
              "Retratos"
            ],
            "a": 0,
            "why": "Inscrições nos ossos."
          },
          {
            "q": "Escrita e legitimidade?",
            "opts": [
              "Ordenamento",
              "Direito de Nomear",
              "Mudança do Oceano",
              "Sabá"
            ],
            "a": 1,
            "why": "Fundamento simbólico."
          },
          {
            "q": "Controle militar garante direito de nomear?",
            "opts": [
              "Sim",
              "Só Drakport",
              "Não automaticamente",
              "Sim com tributo"
            ],
            "a": 2,
            "why": "Poder material e simbólico distintos."
          },
          {
            "q": "Destino dos Yokai?",
            "opts": [
              "Extintos",
              "Todos em Ironwood",
              "Todos no Arquivo",
              "Em aberto"
            ],
            "a": 3,
            "why": "Não explicado."
          },
          {
            "q": "Povo e categoria Yokai são iguais?",
            "opts": [
              "Não automaticamente",
              "Sim",
              "Só no sul",
              "Só no rio"
            ],
            "a": 0,
            "why": "Índice distingue usos."
          }
        ],
        "exercise": "Compare escrita, autoridade e poder material."
      },
      {
        "id": "mag-mago",
        "title": "Mago: escolas e raízes",
        "body": [
          "42 movimentos, 77 opções, 131 partes e 21 REQUER diretos. As 14 raízes incluem Grimório, Estudo Rápido, Alterar a Fórmula, Assinatura Arcana, Ritual, Abjuração, Conjuração, Adivinhação, Encantamento, Evocação, Ilusão, Transmutação, Telecinese e Contramágica.",
          "Pesquisa Arcana depende de Grimório; Não Era Eu de Ilusão; Voo Arcano de Telecinese. Grimório não é requisito universal.",
          "Raízes são dependências mecânicas, não subclasses. Transcrição sem revisão mecânica.",
          "Examine o requisito imediato e seus antecedentes, não apenas a classe. Possuir Grimório não satisfaz Telecinese para Voo Arcano. Uma raiz extensa não se torna requisito de todos os movimentos.",
          "Um mago com Ilusão pode satisfazer o requisito nomeado de Não Era Eu, mas a prévia documental não autoriza compra. O estudo preserva a cadeia sem alterar efeitos, fichas ou decisões de mesa."
        ],
        "src": [
          "docs/INTEGRACAO_MAGO_HACK_DW.md"
        ],
        "questions": [
          {
            "q": "Movimentos de Mago?",
            "opts": [
              "37",
              "42",
              "49",
              "21"
            ],
            "a": 1,
            "why": "Contagem."
          },
          {
            "q": "Pesquisa Arcana requer?",
            "opts": [
              "Ilusão",
              "Telecinese",
              "Grimório",
              "Pacto"
            ],
            "a": 2,
            "why": "Literal."
          },
          {
            "q": "Não Era Eu requer?",
            "opts": [
              "Ritual",
              "Abjuração",
              "Grimório",
              "Ilusão"
            ],
            "a": 3,
            "why": "Literal."
          },
          {
            "q": "Voo Arcano requer?",
            "opts": [
              "Telecinese",
              "Encantamento",
              "Conjuração",
              "Presságio"
            ],
            "a": 0,
            "why": "Literal."
          },
          {
            "q": "Grimório universal?",
            "opts": [
              "Sim",
              "Não",
              "Só Bruxo",
              "Só Clérigo"
            ],
            "a": 1,
            "why": "Não generalizar."
          },
          {
            "q": "Raízes são subclasses?",
            "opts": [
              "Sim",
              "14 classes novas",
              "Não",
              "Divindades"
            ],
            "a": 2,
            "why": "Dependências."
          }
        ],
        "exercise": "Desenhe três cadeias e explique os limites."
      },
      {
        "id": "mag-clerigo",
        "title": "Clérigo: runas e espíritos",
        "body": [
          "37 movimentos, 26 opções, 68 trechos e 19 REQUER. Raízes: Sacerdote, Presságio, Runa, Espíritos Estão por Toda Parte, Empreste Seu Corpo, Círculo de Convocação.",
          "Runa → Runa Viva → Pele Escrita. Possuir Runa não dispensa Runa Viva. Sacerdote não é requisito universal.",
          "Transcrição mecânica não descreve automaticamente práticas de todo sacerdote.",
          "Runa, Runa Viva e Pele Escrita são nós distintos. Verificar apenas Runa produz um falso positivo se Runa Viva estiver ausente. REQUER é obrigatório mesmo em concessões gratuitas quando consta da fonte.",
          "Não confunda a cadeia mecânica com a organização de um templo: a presença de Presságio e Círculo de Convocação na classe não comprova que todos os sacerdotes os pratiquem."
        ],
        "src": [
          "docs/INTEGRACAO_CLERIGO_HACK_DW.md"
        ],
        "questions": [
          {
            "q": "Movimentos?",
            "opts": [
              "42",
              "49",
              "19",
              "37"
            ],
            "a": 3,
            "why": "Contagem."
          },
          {
            "q": "Requisito imediato de Pele Escrita?",
            "opts": [
              "Runa Viva",
              "Runa isolada",
              "Sacerdote",
              "Pacto"
            ],
            "a": 0,
            "why": "Cadeia explícita."
          },
          {
            "q": "Raízes?",
            "opts": [
              "14",
              "6",
              "5",
              "19"
            ],
            "a": 1,
            "why": "Seis."
          },
          {
            "q": "Todos os ramos exigem Sacerdote?",
            "opts": [
              "Sim",
              "Só Runa",
              "Não",
              "Só Presságio"
            ],
            "a": 2,
            "why": "Não universalizar."
          },
          {
            "q": "REQUER literais?",
            "opts": [
              "21",
              "43",
              "26",
              "19"
            ],
            "a": 3,
            "why": "Contagem."
          },
          {
            "q": "Diagnóstico libera compra?",
            "opts": [
              "Não automaticamente",
              "Sim",
              "Só com divindade",
              "Sim sem Runa Viva"
            ],
            "a": 0,
            "why": "Não autoriza aquisição."
          }
        ],
        "exercise": "Explique a cadeia a um jogador que possui apenas Runa."
      },
      {
        "id": "mag-bruxo",
        "title": "Bruxo: pacto e autonomia",
        "body": [
          "49 movimentos, 59 opções, 120 trechos, 43 REQUER. Pacto tem 30 dependentes; Maldição 5, Magia Simpática 3, Caldeirão 2, Olho Gordo 3; Sabá não tem REQUER nem dependentes.",
          "Maldição, Magia Simpática, Caldeirão, Olho Gordo e Sabá não exigem Pacto em seus cabeçalhos. Mais Uma Invocação requer Invocador Místico, que requer Rajada Mística, que requer Pacto.",
          "A escolha de Patrono e condições ficcionais permanece. Não padronizar cosmologia.",
          "Percorra os requisitos do movimento desejado até a raiz. A extensão do ramo Pacto não o transforma em condição de todos os demais; Caldeirão e Olho Gordo não recebem esse requisito por analogia.",
          "Separe relação ficcional com patrono de dependência mecânica. A árvore não estabelece uma cosmologia universal dos patronos, nem torna todos os praticantes de Maldição pactuantes."
        ],
        "src": [
          "docs/INTEGRACAO_BRUXO_HACK_DW.md"
        ],
        "questions": [
          {
            "q": "Movimentos?",
            "opts": [
              "42",
              "49",
              "37",
              "43"
            ],
            "a": 1,
            "why": "Contagem."
          },
          {
            "q": "Raiz com 30 dependentes?",
            "opts": [
              "Maldição",
              "Caldeirão",
              "Pacto",
              "Olho Gordo"
            ],
            "a": 2,
            "why": "Diretos ou indiretos."
          },
          {
            "q": "Sabá tem REQUER?",
            "opts": [
              "Pacto",
              "Maldição",
              "Rajada Mística",
              "Não"
            ],
            "a": 3,
            "why": "Independente."
          },
          {
            "q": "Requisito imediato de Mais Uma Invocação?",
            "opts": [
              "Invocador Místico",
              "Pacto isolado",
              "Caldeirão",
              "Runa Viva"
            ],
            "a": 0,
            "why": "Cadeia."
          },
          {
            "q": "Magia Simpática exige Pacto?",
            "opts": [
              "Sim",
              "Não",
              "Só com Sabá",
              "Só com Olho Gordo"
            ],
            "a": 1,
            "why": "Raiz independente."
          },
          {
            "q": "Árvore define patronos universais?",
            "opts": [
              "Sim",
              "Define planos",
              "Não",
              "Define religiões"
            ],
            "a": 2,
            "why": "Mecânica não resolve cosmologia."
          }
        ],
        "exercise": "Compare os ramos Pacto e Maldição."
      }
    ]
  },
  {
    "id": "etnologia",
    "title": "Etnologia e povos sapientes",
    "desc": "Diversidade cultural e condições de vida.",
    "lessons": [
      {
        "id": "etn-montanha",
        "title": "Thargrid: povos e especializações",
        "body": [
          "Thargrid reúne clãs anões, gigantes e draconatos. Minas, forjas e depósitos sustentam resistência.",
          "Anões de Thargrid — Clãs de galerias, forjas, provisões, engenharia e infraestrutura material da resistência. (Manuscrito, p. 6, 7, 9, 12, 13, 19, 20, 22.)",
          "Gigantes de Pedra — Construtores de pontes, portões e estruturas defensivas em Thargrid. (Manuscrito, p. 13, 22.)",
          "Gigantes do Gelo — Povos dos picos gelados de Thargrid e sentinelas distantes. (Manuscrito, p. 13.)",
          "Gigantes do Fogo — Famílias de metalurgistas e engenheiros das regiões quentes subterrâneas de Thargrid. (Manuscrito, p. 13, 22.)",
          "Draconatos de Thargrid — Clãs de honra, juramentos, mediação política, passagens e defesa montanhosa. (Manuscrito, p. 13, 22, 23.)",
          "Ordenamento dos Gigantes — Hierarquia tradicional gigante que não implica autoridade sobre outros povos de Thargrid. (Manuscrito, p. 12, 13, 23.)",
          "Ordenamento é hierarquia interna gigante, não supremacia jurídica sobre outros povos. Especialização regional não é destino individual."
        ],
        "src": [
          "data/lore/hack-carcaca-dw-indice-tematico.json",
          "docs/LORE_HACK_CARCACA_DW.md"
        ],
        "questions": [
          {
            "q": "Qual verbete corresponde à descrição: Clãs de galerias, forjas, provisões, engenharia e infraestrutura material da resistência.?",
            "opts": [
              "Gigantes de Pedra",
              "Gigantes do Gelo",
              "Gigantes do Fogo",
              "Anões de Thargrid"
            ],
            "a": 3,
            "why": "O índice associa a descrição a Anões de Thargrid."
          },
          {
            "q": "Qual verbete corresponde à descrição: Construtores de pontes, portões e estruturas defensivas em Thargrid.?",
            "opts": [
              "Gigantes de Pedra",
              "Gigantes do Gelo",
              "Gigantes do Fogo",
              "Draconatos de Thargrid"
            ],
            "a": 0,
            "why": "O índice associa a descrição a Gigantes de Pedra."
          },
          {
            "q": "Qual verbete corresponde à descrição: Povos dos picos gelados de Thargrid e sentinelas distantes.?",
            "opts": [
              "Gigantes do Fogo",
              "Gigantes do Gelo",
              "Draconatos de Thargrid",
              "Ordenamento dos Gigantes"
            ],
            "a": 1,
            "why": "O índice associa a descrição a Gigantes do Gelo."
          },
          {
            "q": "Qual verbete corresponde à descrição: Famílias de metalurgistas e engenheiros das regiões quentes subterrâneas de Thargrid.?",
            "opts": [
              "Draconatos de Thargrid",
              "Ordenamento dos Gigantes",
              "Gigantes do Fogo",
              "Anões de Thargrid"
            ],
            "a": 2,
            "why": "O índice associa a descrição a Gigantes do Fogo."
          },
          {
            "q": "Qual verbete corresponde à descrição: Clãs de honra, juramentos, mediação política, passagens e defesa montanhosa.?",
            "opts": [
              "Ordenamento dos Gigantes",
              "Anões de Thargrid",
              "Gigantes de Pedra",
              "Draconatos de Thargrid"
            ],
            "a": 3,
            "why": "O índice associa a descrição a Draconatos de Thargrid."
          },
          {
            "q": "Qual verbete corresponde à descrição: Hierarquia tradicional gigante que não implica autoridade sobre outros povos de Thargrid.?",
            "opts": [
              "Ordenamento dos Gigantes",
              "Anões de Thargrid",
              "Gigantes de Pedra",
              "Gigantes do Gelo"
            ],
            "a": 0,
            "why": "O índice associa a descrição a Ordenamento dos Gigantes."
          }
        ],
        "exercise": "Compare cinco grupos numa obra defensiva hipotética."
      },
      {
        "id": "etn-mar",
        "title": "Povos insulares e submarinos",
        "body": [
          "As tradições marítimas diferem. Presença de tortles e tabaxis não comprova coabitação em toda ilha.",
          "Kuo-Toa — Habitantes de cavernas e cidades submarinas que veneram Daegon; grupos realizam capturas sacrificiais, não pilhagens alimentares. (Manuscrito, p. 5, 9, 12, 14, 15, 24.)",
          "Abissais marinhos — Civilização anfíbia de profundezas, associada a Daegon, tributos, pactos e conquista; não são demônios do Abismo. (Manuscrito, p. 4, 5, 12, 14, 15, 24.)",
          "Tortles — Povos insulares monásticos com escolas, arquivos orais, viagens sazonais e hospitalidade. (Manuscrito, p. 5, 14, 15.)",
          "Tabaxis — Povos monásticos insulares cuja formação valoriza viagem, descoberta e retorno com conhecimento. (Manuscrito, p. 5, 14, 15.)",
          "Tritões — Povos das águas azuis que patrulham a fronteira variável contra a corrupção e cultos de Daegon. (Manuscrito, p. 15, 24.)",
          "Sereias — Comunidades marinhas de memória, genealogia, navegação e cantos rituais. (Manuscrito, p. 15, 24.)",
          "Mudança do Oceano — Manifestação tardia de ancestralidade anfíbia entre descendentes de abissais e povos da superfície. (Manuscrito, p. 14.)",
          "Mudança do Oceano é manifestação tardia de ancestralidade anfíbia em certos descendentes. Não inferir desenvolvimento universal."
        ],
        "src": [
          "data/lore/hack-carcaca-dw-indice-tematico.json",
          "docs/LORE_HACK_CARCACA_DW.md"
        ],
        "questions": [
          {
            "q": "Qual verbete corresponde à descrição: Habitantes de cavernas e cidades submarinas que veneram Daegon; grupos realizam capturas sacrificiais, não pilhagens alimentares.?",
            "opts": [
              "Abissais marinhos",
              "Kuo-Toa",
              "Tortles",
              "Tabaxis"
            ],
            "a": 1,
            "why": "O índice associa a descrição a Kuo-Toa."
          },
          {
            "q": "Qual verbete corresponde à descrição: Civilização anfíbia de profundezas, associada a Daegon, tributos, pactos e conquista; não são demônios do Abismo.?",
            "opts": [
              "Tortles",
              "Tabaxis",
              "Abissais marinhos",
              "Tritões"
            ],
            "a": 2,
            "why": "O índice associa a descrição a Abissais marinhos."
          },
          {
            "q": "Qual verbete corresponde à descrição: Povos insulares monásticos com escolas, arquivos orais, viagens sazonais e hospitalidade.?",
            "opts": [
              "Tabaxis",
              "Tritões",
              "Sereias",
              "Tortles"
            ],
            "a": 3,
            "why": "O índice associa a descrição a Tortles."
          },
          {
            "q": "Qual verbete corresponde à descrição: Povos monásticos insulares cuja formação valoriza viagem, descoberta e retorno com conhecimento.?",
            "opts": [
              "Tabaxis",
              "Tritões",
              "Sereias",
              "Mudança do Oceano"
            ],
            "a": 0,
            "why": "O índice associa a descrição a Tabaxis."
          },
          {
            "q": "Qual verbete corresponde à descrição: Povos das águas azuis que patrulham a fronteira variável contra a corrupção e cultos de Daegon.?",
            "opts": [
              "Sereias",
              "Tritões",
              "Mudança do Oceano",
              "Kuo-Toa"
            ],
            "a": 1,
            "why": "O índice associa a descrição a Tritões."
          },
          {
            "q": "Qual verbete corresponde à descrição: Comunidades marinhas de memória, genealogia, navegação e cantos rituais.?",
            "opts": [
              "Mudança do Oceano",
              "Kuo-Toa",
              "Sereias",
              "Abissais marinhos"
            ],
            "a": 2,
            "why": "O índice associa a descrição a Sereias."
          },
          {
            "q": "Qual verbete corresponde à descrição: Manifestação tardia de ancestralidade anfíbia entre descendentes de abissais e povos da superfície.?",
            "opts": [
              "Kuo-Toa",
              "Abissais marinhos",
              "Tortles",
              "Mudança do Oceano"
            ],
            "a": 3,
            "why": "O índice associa a descrição a Mudança do Oceano."
          }
        ],
        "exercise": "Compare duas tradições marítimas por habitação, trabalho e religião."
      },
      {
        "id": "etn-terra",
        "title": "Humanos, orcs, hobbits e gnomos",
        "body": [
          "Coalizão orc-humana em 351 EC não prova aliança universal permanente. Conflitos não definem caráter de todos.",
          "Humanos — Povo disperso entre o rio, a Caatinga e a Costa Sul; situações diversas perante a ocupação. (Manuscrito, p. 4, 5, 7, 9, 12, 14, 17, 18, 21, 23, 24.)",
          "Orcs da Caatinga — Clãs de longa história política, inclusive aliança anti-kuo-toa em 351 EC; conflitos modernos não definem todo o povo. (Manuscrito, p. 5, 7, 9, 12, 14, 21.)",
          "Hobbits — Comunidades agrícolas descentralizadas de memória oral, despensas e apoio clandestino. (Manuscrito, p. 6, 15, 18, 19, 21, 23.)",
          "Gnomos — Artesãos, cartógrafos e engenheiros de oficinas, bairros urbanos e enclaves ocultos. (Manuscrito, p. 6, 15, 18, 19, 20, 21, 23.)",
          "Gnomos da Floresta — Comunidades discretas vinculadas a ilusões, bosques e rotas de resistência. (Manuscrito, p. 20.)",
          "Gnomos das Rochas — Inventores de oficinas e centros comerciais. (Manuscrito, p. 20.)",
          "Gnomos das Profundezas — Enclaves subterrâneos, mineração de gemas e passagens secretas nos ossos de Golzdov. (Manuscrito, p. 20.)",
          "Ofícios e habitação são referências coletivas. Índice não é censo."
        ],
        "src": [
          "data/lore/hack-carcaca-dw-indice-tematico.json",
          "docs/LORE_HACK_CARCACA_DW.md"
        ],
        "questions": [
          {
            "q": "Qual verbete corresponde à descrição: Povo disperso entre o rio, a Caatinga e a Costa Sul; situações diversas perante a ocupação.?",
            "opts": [
              "Humanos",
              "Orcs da Caatinga",
              "Hobbits",
              "Gnomos"
            ],
            "a": 0,
            "why": "O índice associa a descrição a Humanos."
          },
          {
            "q": "Qual verbete corresponde à descrição: Clãs de longa história política, inclusive aliança anti-kuo-toa em 351 EC; conflitos modernos não definem todo o povo.?",
            "opts": [
              "Hobbits",
              "Orcs da Caatinga",
              "Gnomos",
              "Gnomos da Floresta"
            ],
            "a": 1,
            "why": "O índice associa a descrição a Orcs da Caatinga."
          },
          {
            "q": "Qual verbete corresponde à descrição: Comunidades agrícolas descentralizadas de memória oral, despensas e apoio clandestino.?",
            "opts": [
              "Gnomos",
              "Gnomos da Floresta",
              "Hobbits",
              "Gnomos das Rochas"
            ],
            "a": 2,
            "why": "O índice associa a descrição a Hobbits."
          },
          {
            "q": "Qual verbete corresponde à descrição: Artesãos, cartógrafos e engenheiros de oficinas, bairros urbanos e enclaves ocultos.?",
            "opts": [
              "Gnomos da Floresta",
              "Gnomos das Rochas",
              "Gnomos das Profundezas",
              "Gnomos"
            ],
            "a": 3,
            "why": "O índice associa a descrição a Gnomos."
          },
          {
            "q": "Qual verbete corresponde à descrição: Comunidades discretas vinculadas a ilusões, bosques e rotas de resistência.?",
            "opts": [
              "Gnomos da Floresta",
              "Gnomos das Rochas",
              "Gnomos das Profundezas",
              "Humanos"
            ],
            "a": 0,
            "why": "O índice associa a descrição a Gnomos da Floresta."
          },
          {
            "q": "Qual verbete corresponde à descrição: Inventores de oficinas e centros comerciais.?",
            "opts": [
              "Gnomos das Profundezas",
              "Gnomos das Rochas",
              "Humanos",
              "Orcs da Caatinga"
            ],
            "a": 1,
            "why": "O índice associa a descrição a Gnomos das Rochas."
          },
          {
            "q": "Qual verbete corresponde à descrição: Enclaves subterrâneos, mineração de gemas e passagens secretas nos ossos de Golzdov.?",
            "opts": [
              "Humanos",
              "Orcs da Caatinga",
              "Gnomos das Profundezas",
              "Hobbits"
            ],
            "a": 2,
            "why": "O índice associa a descrição a Gnomos das Profundezas."
          }
        ],
        "exercise": "Diferencie prática regional, personagem e estereótipo."
      },
      {
        "id": "etn-feericos",
        "title": "Feéricos, dissidência e resistência",
        "body": [
          "Fuga e conquista são processos distintos. Nem todo feérico integra a Corte.",
          "Feéricos e fadas — Povos e entidades feéricas heterogêneos, nem todos integrantes ou apoiadores da Corte. (Manuscrito, p. 9, 16, 17, 20.)",
          "Shadow Fey — Povo vindo do Shadowfade; aristocracia colonial dominante, mas com castas e indivíduos dissidentes. (Manuscrito, p. 2, 4, 6, 7, 8, 12, 13, 15, 16, 17, 19, 21, 23, 24.)",
          "Elfos da Floresta — Comunidades ancestrais de Eldroth e Ironwood, divididas em estratégias de resistência e sobrevivência. (Manuscrito, p. 17, 18, 24.)",
          "Druidas de Eldroth — Círculos ligados à própria floresta como comunidade sagrada; perseguidos, dispersos ou cooptados. (Manuscrito, p. 17, 18.)",
          "Rangers de Ironwood — Células de guerrilha, sabotagem, comunicação e proteção de rotas/refugiados. (Manuscrito, p. 7, 11, 17, 18, 20.)",
          "Druidas permaneceram ocultos, foram cooptados ou se refugiaram. Rangers constituem outra tradição."
        ],
        "src": [
          "data/lore/hack-carcaca-dw-indice-tematico.json",
          "docs/LORE_HACK_CARCACA_DW.md"
        ],
        "questions": [
          {
            "q": "Qual verbete corresponde à descrição: Povos e entidades feéricas heterogêneos, nem todos integrantes ou apoiadores da Corte.?",
            "opts": [
              "Shadow Fey",
              "Elfos da Floresta",
              "Druidas de Eldroth",
              "Feéricos e fadas"
            ],
            "a": 3,
            "why": "O índice associa a descrição a Feéricos e fadas."
          },
          {
            "q": "Qual verbete corresponde à descrição: Povo vindo do Shadowfade; aristocracia colonial dominante, mas com castas e indivíduos dissidentes.?",
            "opts": [
              "Shadow Fey",
              "Elfos da Floresta",
              "Druidas de Eldroth",
              "Rangers de Ironwood"
            ],
            "a": 0,
            "why": "O índice associa a descrição a Shadow Fey."
          },
          {
            "q": "Qual verbete corresponde à descrição: Comunidades ancestrais de Eldroth e Ironwood, divididas em estratégias de resistência e sobrevivência.?",
            "opts": [
              "Druidas de Eldroth",
              "Elfos da Floresta",
              "Rangers de Ironwood",
              "Feéricos e fadas"
            ],
            "a": 1,
            "why": "O índice associa a descrição a Elfos da Floresta."
          },
          {
            "q": "Qual verbete corresponde à descrição: Círculos ligados à própria floresta como comunidade sagrada; perseguidos, dispersos ou cooptados.?",
            "opts": [
              "Rangers de Ironwood",
              "Feéricos e fadas",
              "Druidas de Eldroth",
              "Shadow Fey"
            ],
            "a": 2,
            "why": "O índice associa a descrição a Druidas de Eldroth."
          },
          {
            "q": "Qual verbete corresponde à descrição: Células de guerrilha, sabotagem, comunicação e proteção de rotas/refugiados.?",
            "opts": [
              "Feéricos e fadas",
              "Shadow Fey",
              "Elfos da Floresta",
              "Rangers de Ironwood"
            ],
            "a": 3,
            "why": "O índice associa a descrição a Rangers de Ironwood."
          },
          {
            "q": "Todo feérico apoia a Corte?",
            "opts": [
              "Não",
              "Sim",
              "Só elfos",
              "Só após 666 EC"
            ],
            "a": 0,
            "why": "Heterogeneidade explícita."
          }
        ],
        "exercise": "Compare estratégias de sobrevivência sob ocupação."
      },
      {
        "id": "caso-trabalho",
        "title": "Seminário: cooperação sem homogeneização em Thargrid",
        "body": [
          "Thargrid abriga clãs anões, gigantes e draconatos. As referências regionais distinguem infraestrutura anã, construção dos gigantes de pedra, metalurgia dos do fogo, picos dos do gelo e mediação por juramentos dos draconatos. Não são profissões obrigatórias de indivíduos.",
          "Imagine uma obra defensiva que demande ferramentas, materiais e acordos de passagem. É hipótese de estudo, não obra existente. Diferentes conhecimentos podem favorecer cooperação sem definir chefia ou propriedade.",
          "O Ordenamento regula relações internas gigantes e não se impõe automaticamente a outros povos. A decisão sobre a obra exigiria conhecer autoridade, acordos e acesso a recursos de cada grupo.",
          "Conhecimento técnico não equivale a autoridade política. Alguém pode saber construir sem governar os usuários da estrutura; outro pode mediar sem deter ferramentas. Dependência recíproca não implica homogeneidade.",
          "Resposta-modelo: use as especializações como contexto, sem atribuir profissão, chefia ou caráter por ancestralidade."
        ],
        "src": [
          "data/lore/hack-carcaca-dw-indice-tematico.json",
          "docs/LORE_HACK_CARCACA_DW.md",
          "data/atlas/circulacao-material-ciclo41.json"
        ],
        "questions": [
          {
            "q": "Conhecimento de construção concede autoridade automática sobre anões?",
            "opts": [
              "Sim, por tamanho",
              "Não; Ordenamento não estabelece supremacia externa",
              "Sim, por profissão",
              "Sim, por viver em Thargrid"
            ],
            "a": 1,
            "why": "Hierarquia interna.",
            "difficulty": "aplicacao"
          },
          {
            "q": "Um draconato prefere atividade diferente da referência regional. Como interpretar?",
            "opts": [
              "Erro de espécie",
              "Mudança canônica",
              "Indivíduo possível sem invalidar descrição coletiva",
              "Outro povo obrigatório"
            ],
            "a": 2,
            "why": "Referência regional não é destino.",
            "difficulty": "analise"
          },
          {
            "q": "Cooperação hipotética comprova obra defensiva existente?",
            "opts": [
              "Sim, por ofícios",
              "Sim, por forjas",
              "Sim, por resistência",
              "Não; obra exige estabelecimento separado"
            ],
            "a": 3,
            "why": "Condições não comprovam ocorrência.",
            "difficulty": "aplicacao"
          }
        ],
        "exercise": "Distribua responsabilidades de obra fictícia por conhecimento, não por espécie.",
        "related": [
          "economia/eco-montanha",
          "sociedades/objetos-trabalho"
        ]
      }
    ]
  },
  {
    "id": "economia",
    "title": "Economia política e produção",
    "desc": "Trabalho, circulação, subsistência e extração.",
    "lessons": [
      {
        "id": "eco-rio",
        "title": "Trabalho forçado e extração fluvial",
        "body": [
          "Rio Ancestral sustenta circulação e cobrança colonial. Drakport está ligada à escravidão. O índice XLI distingue relação institucional de transporte físico.",
          "O rio concentra sistemas de tributos e controle colonial; origem exata de cada arrecadação não é conhecida. Limite: A relação é institucional entre centros fluviais e aparelho tributário, não um lote de mercadorias. ",
          "Drakport alimenta a estrutura de dominação por escravidão e abastecimento humano e espiritual. Limite: Não quantificar pessoas, destinos, trabalhos, trajetos ou o significado físico de abastecimento espiritual.",
          "Abissais exigem tributos e proteção negociada para acesso à pesca e navegação. Limite: Exigência não prova pagamento efetivo de tributo por comunidades específicas.",
          "Exigência de tributo não prova pagamento."
        ],
        "src": [
          "data/atlas/circulacao-material-ciclo41.json",
          "data/atlas/redes-historicas-ciclo33.json"
        ],
        "questions": [
          {
            "q": "Cidade de escravidão fluvial?",
            "opts": [
              "Portomonte",
              "Drakport",
              "Ironwood",
              "Vandar"
            ],
            "a": 1,
            "why": "Esfera documentada."
          },
          {
            "q": "Cobrança prova carga?",
            "opts": [
              "Sim",
              "Só rio",
              "Não",
              "Só mar"
            ],
            "a": 2,
            "why": "Relação institucional."
          },
          {
            "q": "Relação distinta de tributo?",
            "opts": [
              "Coordenada",
              "Escala",
              "Cantiga",
              "Trabalho forçado"
            ],
            "a": 3,
            "why": "Tipo de vínculo."
          },
          {
            "q": "Exigência prova pagamento?",
            "opts": [
              "Não",
              "Sim",
              "Toda Costa Sul",
              "Portomonte"
            ],
            "a": 0,
            "why": "Não comprovado."
          },
          {
            "q": "Dado desconhecido?",
            "opts": [
              "Nome do rio",
              "Quantidades e destinos do trabalho forçado",
              "Nome Drakport",
              "Existência do índice"
            ],
            "a": 1,
            "why": "Não quantificar."
          }
        ],
        "exercise": "Represente trabalho, cobrança e circulação."
      },
      {
        "id": "eco-montanha",
        "title": "Minas, forjas e abastecimento",
        "body": [
          "Infraestrutura material de resistência inclui transformação mineral, ferramentas e provisões.",
          "As minas fornecem minério e as forjas o convertem em armas e ferramentas. Limite: Não individualizar minério, quantidade, logística ou oficina.",
          "A infraestrutura anã, incluindo forjas, sustenta a resistência. Limite: Não deduzir distribuição entre facções, rota, volume ou liderança única.",
          "Depósitos anões e comunidades livres mantêm provisões e apoio à resistência. Limite: Não inferir dependência exclusiva nem volume de abastecimento.",
          "Alguns enclaves trocam gemas, informações e conhecimento de passagens com clãs anões. Limite: Não generalizar o pacto a todos os svirfneblin ou a toda a rede subterrânea.",
          "Em contrapartida os clãs parceiros oferecem metal trabalhado, alimentos ou proteção militar. Limite: Não pressupor preços, paridade, rotas, adesão universal ou fluxo contínuo.",
          "Trocas específicas não estabelecem preços, paridade ou fluxo contínuo."
        ],
        "src": [
          "data/atlas/circulacao-material-ciclo41.json",
          "docs/LORE_HACK_CARCACA_DW.md"
        ],
        "questions": [
          {
            "q": "O que forjas transformam?",
            "opts": [
              "Água em tributos",
              "Histórias em rotas",
              "Minério em armas e ferramentas",
              "Gemas em população"
            ],
            "a": 2,
            "why": "Transformação registrada."
          },
          {
            "q": "Infraestrutura da resistência?",
            "opts": [
              "Tributo ao Templo da Lua",
              "Comércio marítimo obrigatório",
              "Estrada única",
              "Forjas e provisões anãs"
            ],
            "a": 3,
            "why": "Apoio material."
          },
          {
            "q": "Oferta de alguns enclaves?",
            "opts": [
              "Gemas, informação e conhecimento de passagens",
              "Alíquota fixa",
              "Todo minério",
              "Frota universal"
            ],
            "a": 0,
            "why": "Troca limitada."
          },
          {
            "q": "Contrapartida?",
            "opts": [
              "Moeda única",
              "Metal trabalhado, alimentos ou proteção",
              "Acesso a planos",
              "Governo universal"
            ],
            "a": 1,
            "why": "Vínculo."
          },
          {
            "q": "Preço fixado?",
            "opts": [
              "Sim",
              "Só gemas",
              "Não",
              "Só metal"
            ],
            "a": 2,
            "why": "Não quantificar."
          }
        ],
        "exercise": "Construa cadeia de produção qualitativa."
      },
      {
        "id": "eco-costa",
        "title": "Costa, subsistência e acolhimento",
        "body": [
          "Costa Sul e Caatinga têm conflitos e deslocamentos. O XLI distingue comércio, pilhagem, circulação sazonal, acolhimento e refúgio.",
          "Refugiados de Eldroth encontram abrigo nos maiores assentamentos costeiros. Limite: Não desenhar caminho direto ou presumir que todos chegam a Portomonte.",
          "O manuscrito associa refugiados de Eldroth a Thargrid; há acolhimento montanhês. Limite: Não determinar passagem física entre as florestas nem número de deslocados.",
          "Portomonte é centro de comércio entre assentamentos da costa. Limite: Não inferir itens vendidos, saldo comercial, itinerários ou portos específicos.",
          "Grupos das terras áridas realizam ataques e pilhagens contra agricultores da Costa Sul. Limite: Não classificar todos os orcs ou habitantes da Caatinga como saqueadores.",
          "Tortles e tabaxis viajam sazonalmente por recursos e histórias, e parte trabalha na navegação costeira. Limite: Não atribuir embarcações, cargas, itinerários ou periodicidade exatos.",
          "A resistência hobbit oferece comida escondida e abrigo a fugitivos. Limite: Não afirmar uma rota de Grama-Cortada para outros centros de resistência.",
          "Refúgio não prova trajetória comum. Não generalizar ataques de grupos."
        ],
        "src": [
          "data/atlas/circulacao-material-ciclo41.json",
          "data/atlas/portomonte-demeter-decisoes-ciclo51.json"
        ],
        "questions": [
          {
            "q": "Centro comercial costeiro?",
            "opts": [
              "Garganta",
              "Shadar",
              "Vandar",
              "Portomonte"
            ],
            "a": 3,
            "why": "Centro documentado."
          },
          {
            "q": "Povos de viagens sazonais?",
            "opts": [
              "Tortles e tabaxis",
              "Gigantes do gelo e fogo",
              "Druidas e demônios",
              "Sereias e anões"
            ],
            "a": 0,
            "why": "Circulação insular."
          },
          {
            "q": "Acolhimento hobbit?",
            "opts": [
              "Rota fixa",
              "Comida escondida e abrigo",
              "Tributo obrigatório",
              "Frota comum"
            ],
            "a": 1,
            "why": "Apoio clandestino."
          },
          {
            "q": "Todos os orcs saqueiam?",
            "opts": [
              "Sim",
              "Só após 351 EC",
              "Não",
              "Só terras áridas"
            ],
            "a": 2,
            "why": "Não generalizar."
          },
          {
            "q": "Refúgio prova estrada?",
            "opts": [
              "Sim",
              "Só Portomonte",
              "Só Caatinga",
              "Não"
            ],
            "a": 3,
            "why": "Não inferir trajetos."
          }
        ],
        "exercise": "Compare comércio e acolhimento."
      },
      {
        "id": "caso-agua",
        "title": "Seminário: água, produção e poder em Portomonte",
        "body": [
          "Portomonte é centro humano comercial costeiro. O templo de Deméter está relacionado à purificação das águas próximas e à agricultura sobre costa pedregosa. O estudo busca compreender dependências materiais sem preencher números ausentes.",
          "Separe entrada, processo e resultado: água disponível, purificação e possibilidade agrícola. O caderno LI não informa vazão, potabilidade doméstica, produtividade, raio de efeito, estoques ou custos. Não há balanço quantitativo real possível.",
          "Compare acesso comum à água e acesso controlado por uma instituição como hipóteses didáticas. A primeira requer conhecer a distribuição de trabalho e decisão; a segunda, critérios de acesso. Nenhuma comprova monopólio do templo.",
          "Produção requer trabalho, ferramentas, sementes, armazenamento e distribuição. São categorias de análise, não inventário de infraestrutura confirmada. Comércio não prova excedente ou rota específica.",
          "Resposta-modelo: a dependência entre purificação e agricultura está documentada, mas a potabilidade, a autoridade civil e o excedente não estão determinados."
        ],
        "src": [
          "data/atlas/portomonte-demeter-decisoes-ciclo51.json",
          "data/atlas/circulacao-material-ciclo41.json",
          "data/atlas/redes-historicas-ciclo33.json"
        ],
        "questions": [
          {
            "q": "Qual conclusão NÃO é sustentada pela purificação agrícola?",
            "opts": [
              "Vínculo entre templo e agricultura",
              "Portomonte é costeira",
              "Toda água é potável para consumo",
              "Purificação documentada"
            ],
            "a": 2,
            "why": "O LI distingue agricultura de potabilidade.",
            "difficulty": "analise"
          },
          {
            "q": "Para estimar excedente, quais dados faltam?",
            "opts": [
              "Nome da deusa",
              "Ano de fundação",
              "Mapa de Golzdov",
              "Produção, consumo, perdas e estoques"
            ],
            "a": 3,
            "why": "Balanço exige quantidades.",
            "difficulty": "aplicacao"
          },
          {
            "q": "Hipótese de acesso controlado prova monopólio do templo?",
            "opts": [
              "Não; exige evidência institucional",
              "Sim, por ser templo",
              "Sim, por haver agricultura",
              "Sim, por haver comércio"
            ],
            "a": 0,
            "why": "Autoridade civil permanece aberta.",
            "difficulty": "analise"
          }
        ],
        "exercise": "Compare dois regimes hipotéticos de acesso à água, sem adotar nenhum.",
        "related": [
          "cosmologia/cos-demeter",
          "politica/economia-material"
        ]
      }
    ]
  },
  {
    "id": "prosopografia",
    "title": "Prosopografia: pessoas e poder",
    "desc": "Papéis, biografias e relações políticas documentadas.",
    "lessons": [
      {
        "id": "pro-corte",
        "title": "Lordes e territórios",
        "body": [
          "Prosopografia compara pessoas e papéis sociais. Atuação não determina automaticamente parentesco, caráter ou destino.",
          "Varys Duskveil — Lorde shadow fey e ocupante de Garganta. (Manuscrito, p. 2.)",
          "Morwen Nightshade — Lady shadow fey associada à administração de Drakport. (Manuscrito, p. 4.)",
          "Sylara Nightwhisper — Governante de Eldroth, usa criaturas da floresta para perseguir a resistência. (Manuscrito, p. 5, 16, 17.)",
          "Damaris Blackthorn — Lorde élfico sombrio que ocupa Vandar com exército de mortos-vivos. (Manuscrito, p. 5.)",
          "Sarastra Aestruum — Rainha da Noite, arquifada e soberana da Corte; soberania militar ligada à fuga do Shadowfade e ao colonialismo. (Manuscrito, p. 2, 3, 5, 6, 7, 8, 9, 16, 17, 21, 24.)",
          "Ocupação desigual; cargo de lorde não prova fronteira administrativa."
        ],
        "src": [
          "data/lore/hack-carcaca-dw-indice-tematico.json",
          "docs/LORE_HACK_CARCACA_DW.md"
        ],
        "questions": [
          {
            "q": "Qual verbete corresponde à descrição: Lorde shadow fey e ocupante de Garganta.?",
            "opts": [
              "Morwen Nightshade",
              "Varys Duskveil",
              "Sylara Nightwhisper",
              "Damaris Blackthorn"
            ],
            "a": 1,
            "why": "O índice associa a descrição a Varys Duskveil."
          },
          {
            "q": "Qual verbete corresponde à descrição: Lady shadow fey associada à administração de Drakport.?",
            "opts": [
              "Sylara Nightwhisper",
              "Damaris Blackthorn",
              "Morwen Nightshade",
              "Sarastra Aestruum"
            ],
            "a": 2,
            "why": "O índice associa a descrição a Morwen Nightshade."
          },
          {
            "q": "Qual verbete corresponde à descrição: Governante de Eldroth, usa criaturas da floresta para perseguir a resistência.?",
            "opts": [
              "Damaris Blackthorn",
              "Sarastra Aestruum",
              "Varys Duskveil",
              "Sylara Nightwhisper"
            ],
            "a": 3,
            "why": "O índice associa a descrição a Sylara Nightwhisper."
          },
          {
            "q": "Qual verbete corresponde à descrição: Lorde élfico sombrio que ocupa Vandar com exército de mortos-vivos.?",
            "opts": [
              "Damaris Blackthorn",
              "Sarastra Aestruum",
              "Varys Duskveil",
              "Morwen Nightshade"
            ],
            "a": 0,
            "why": "O índice associa a descrição a Damaris Blackthorn."
          },
          {
            "q": "Qual verbete corresponde à descrição: Rainha da Noite, arquifada e soberana da Corte; soberania militar ligada à fuga do Shadowfade e ao colonialismo.?",
            "opts": [
              "Varys Duskveil",
              "Sarastra Aestruum",
              "Morwen Nightshade",
              "Sylara Nightwhisper"
            ],
            "a": 1,
            "why": "O índice associa a descrição a Sarastra Aestruum."
          },
          {
            "q": "Cargo prova domínio de todo o povo?",
            "opts": [
              "Sim",
              "Só Vandar",
              "Não",
              "Só Rio"
            ],
            "a": 2,
            "why": "Não confundir povo e autoridade."
          }
        ],
        "exercise": "Faça fichas de cinco agentes com atuação e lacuna."
      },
      {
        "id": "pro-resistencia",
        "title": "Rayquaza, Voragar e Elara",
        "body": [
          "886, 888 e 921 EC distinguem traição, refúgio e derrota de Voragar e dos Dragões Ancestrais.",
          "Príncipe Rayquaza — Herói da resistência, exilado em Thargrid; derrotou Voragar e os Dragões Ancestrais, mas seu destino posterior é desconhecido. (Manuscrito, p. 7, 9, 11, 13.)",
          "Voragar — Tio e traidor de Rayquaza, associado à corrupção dos Dragões Ancestrais. (Manuscrito, p. 7, 9, 13.)",
          "Elara Stormoak — Liderança ranger de Ironwood. (Manuscrito, p. 6, 18.)",
          "Destino posterior de Rayquaza em aberto. Elara lidera rangers, não toda resistência."
        ],
        "src": [
          "data/lore/hack-carcaca-dw-indice-tematico.json",
          "data/atlas/redes-historicas-ciclo33.json"
        ],
        "questions": [
          {
            "q": "Traição de 886 EC?",
            "opts": [
              "Rayquaza",
              "Elara",
              "Varys",
              "Voragar"
            ],
            "a": 3,
            "why": "Marco."
          },
          {
            "q": "Refúgio de 888 EC?",
            "opts": [
              "Rayquaza",
              "Voragar",
              "Morwen",
              "Ulorian"
            ],
            "a": 0,
            "why": "Marco."
          },
          {
            "q": "Liderança de Ironwood?",
            "opts": [
              "Sylara",
              "Elara Stormoak",
              "Damaris",
              "Sarastra"
            ],
            "a": 1,
            "why": "Liderança ranger."
          },
          {
            "q": "Destino posterior em aberto?",
            "opts": [
              "Golzdov em 0 EC",
              "Voragar em 921 EC",
              "Rayquaza",
              "Templo em 999 EC"
            ],
            "a": 2,
            "why": "Índice."
          },
          {
            "q": "Comando único da resistência?",
            "opts": [
              "Sim, Elara",
              "Sim, Voragar",
              "Sim, Morwen",
              "Não"
            ],
            "a": 3,
            "why": "Descentralizada."
          }
        ],
        "exercise": "Trace os marcos e compare liderança e exílio."
      },
      {
        "id": "pro-fronteiras",
        "title": "Ulorian, Severina e Menelau",
        "body": [
          "Personagens podem ter papel político, ritual ou narrativo.",
          "Ulorian Uln-Shayr — Senhor do Rio; articulou aliança tensa com nativos e estabeleceu a Boca do Abismo. (Manuscrito, p. 5, 6, 7.)",
          "Severina Shadowbloom — Responsável por rituais do Templo da Lua no Rio Ancestral. (Manuscrito, p. 4.)",
          "Menelau Folha-Seca — Bardo hobbit e voz narrativa de trechos de ambientação, com tom deliberadamente não confiável. (Manuscrito, p. 2, 18.)",
          "Ulorian mantém vínculo com Corte. Severina não tem autoridade universal comprovada. Menelau é narrador de tom não confiável."
        ],
        "src": [
          "data/lore/hack-carcaca-dw-indice-tematico.json",
          "docs/LORE_HACK_CARCACA_DW.md",
          "data/atlas/redes-historicas-ciclo33.json"
        ],
        "questions": [
          {
            "q": "Senhor do Rio?",
            "opts": [
              "Ulorian Uln-Shayr",
              "Menelau",
              "Severina",
              "Varys"
            ],
            "a": 0,
            "why": "Boca do Abismo."
          },
          {
            "q": "Responsável por rituais do Templo da Lua?",
            "opts": [
              "Elara",
              "Severina Shadowbloom",
              "Menelau",
              "Sylara"
            ],
            "a": 1,
            "why": "Papel ritual."
          },
          {
            "q": "Bardo hobbit narrador?",
            "opts": [
              "Ulorian",
              "Rayquaza",
              "Menelau Folha-Seca",
              "Voragar"
            ],
            "a": 2,
            "why": "Voz narrativa."
          },
          {
            "q": "Ulorian deixa Corte pela aliança?",
            "opts": [
              "Sim",
              "Após 999 EC",
              "Assume Ironwood",
              "Não"
            ],
            "a": 3,
            "why": "Vínculo permanece."
          },
          {
            "q": "Topografia Gualápolis e Shadar resolvida?",
            "opts": [
              "Não",
              "Sim",
              "Por mapa de rotas",
              "São sinônimos"
            ],
            "a": 0,
            "why": "Lacuna documentada."
          }
        ],
        "exercise": "Diferencie os três papéis."
      },
      {
        "id": "caso-agentes",
        "title": "Seminário: aliança, cargo e lealdade",
        "body": [
          "Ulorian é o Senhor do Rio associado à Boca do Abismo. XXXIII registra aliança tensa contra incursões demoníacas e continuidade do vínculo com Corte. Elara lidera rangers de Ironwood; o Reino Sob a Montanha é outro polo de resistência.",
          "Compare pertença institucional, cargo e cooperação circunstancial. Uma ameaça comum pode motivar cooperação sem produzir adesão a todos os objetivos do parceiro. Uma relação não substitui as demais.",
          "Uma ficha prosopográfica registra nome, papel, fonte, relações e lacunas. Não invente ruptura de Ulorian, comando de Elara sobre Thargrid nem destino posterior de Rayquaza.",
          "Numa cena diplomática hipotética, formule interesses a partir dos papéis conhecidos e deixe decisões abertas. Não atribua falas históricas, motivos íntimos ou acordos não documentados.",
          "Resposta-modelo: a aliança contra incursões é compatível com vínculo de Ulorian à Corte. Não demonstra unidade política geral."
        ],
        "src": [
          "data/lore/hack-carcaca-dw-indice-tematico.json",
          "data/atlas/redes-historicas-ciclo33.json"
        ],
        "questions": [
          {
            "q": "Cooperação de Ulorian contra incursões significa…",
            "opts": [
              "Aliança tensa com vínculo à Corte preservado",
              "Ruptura definitiva",
              "Comando de toda resistência",
              "Governo de Ironwood"
            ],
            "a": 0,
            "why": "XXXIII registra ambos.",
            "difficulty": "analise"
          },
          {
            "q": "Qual inferência sobre Elara é indevida?",
            "opts": [
              "Liderança ranger",
              "Comando automático do Reino Sob a Montanha",
              "Ironwood é polo",
              "Polos distintos"
            ],
            "a": 1,
            "why": "Não há comando central.",
            "difficulty": "aplicacao"
          },
          {
            "q": "Uma ficha biográfica precisa distinguir…",
            "opts": [
              "Só povo",
              "Só combate",
              "Cargo, relações documentadas e lacunas",
              "Só nascimento"
            ],
            "a": 2,
            "why": "Preserva evidências.",
            "difficulty": "aplicacao"
          }
        ],
        "exercise": "Faça fichas de três agentes e uma matriz de interesses hipotéticos.",
        "related": [
          "politica/redes-poder",
          "historia/cronologia-integral"
        ]
      }
    ]
  }
];
