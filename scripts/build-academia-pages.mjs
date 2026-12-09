import fs from 'node:fs/promises';import path from 'node:path';
const out=process.argv[2];if(!out)throw Error('Informe diretório de saída');
const sources=[
  {
    "cycle": 52,
    "doc": "docs/POVOAMENTO_ECOLOGIA_EIXO_GARGANTA_RIO_FOZ_CICLO52.md",
    "data": "data/propostas/povoamento-ecologia-eixo-garganta-rio-foz-ciclo52.json"
  },
  {
    "cycle": 53,
    "doc": "docs/POVOAMENTO_ECOLOGIA_THARGRID_IRONWOOD_ELDROTH_CICLO53.md",
    "data": "data/propostas/povoamento-ecologia-thargrid-ironwood-eldroth-ciclo53.json"
  },
  {
    "cycle": 54,
    "doc": "docs/POVOAMENTO_ECOLOGIA_ALEM_SUL_CICLO54.md",
    "data": "data/propostas/povoamento-ecologia-alem-sul-ciclo54.json"
  },
  {
    "cycle": 55,
    "doc": "docs/POVOAMENTO_SHADAR_GRAMA_CAUDA_CICLO55.md",
    "data": "data/propostas/povoamento-shadar-grama-cauda-ciclo55.json"
  },
  {
    "cycle": 56,
    "doc": "docs/MICROTERRITORIOS_OFICIOS_ECOLOGIA_CICLO56.md",
    "data": "data/propostas/microterritorios-oficios-ecologia-ciclo56.json"
  },
  {
    "cycle": 57,
    "doc": "docs/CARCACA_SELVAGEM_HABITATS_SAZONALIDADE_CICLO57.md",
    "data": "data/propostas/carcaca-selvagem-habitats-sazonalidade-ciclo57.json"
  },
  {
    "cycle": 58,
    "doc": "docs/REDES_DE_VIDA_ECOSSISTEMAS_CICLO58.md",
    "data": "data/propostas/redes-de-vida-ecossistemas-ciclo58.json"
  },
  {
    "cycle": 59,
    "doc": "docs/CIVILIZACOES_SUBMERSAS_MAR_SANGUE_AGUAS_AZUIS_CICLO59.md",
    "data": "data/propostas/civilizacoes-submersas-mar-sangue-aguas-azuis-ciclo59.json"
  },
  {
    "cycle": 60,
    "doc": "docs/SOCIEDADES_PINCAS_ONIX_TINTAS_POLVO_CICLO60.md",
    "data": "data/propostas/sociedades-pincas-onix-tintas-polvo-ciclo60.json"
  },
  {
    "cycle": 61,
    "doc": "docs/SOCIEDADES_GIGANTES_MINERAIS_THARGRID_CICLO61.md",
    "data": "data/propostas/sociedades-gigantes-minerais-thargrid-ciclo61.json"
  },
  {
    "cycle": 62,
    "doc": "docs/ENGENHARIA_POLITICA_DA_FORJA_THARGRID_CICLO62.md",
    "data": "data/propostas/engenharia-politica-da-forja-thargrid-ciclo62.json"
  },
  {
    "cycle": 63,
    "doc": "docs/ABASTECIMENTO_SOB_A_MONTANHA_CICLO63.md",
    "data": "data/propostas/abastecimento-sob-a-montanha-ciclo63.json"
  },
  {
    "cycle": 64,
    "doc": "docs/VIDA_DOMESTICA_CAVERNAS_THARGRID_CICLO64.md",
    "data": "data/propostas/vida-domestica-cavernas-thargrid-ciclo64.json"
  },
  {
    "cycle": 65,
    "doc": "docs/FILHOS_DA_MONTANHA_APRENDIZAGEM_CICLO65.md",
    "data": "data/propostas/filhos-da-montanha-aprendizagem-ciclo65.json"
  },
  {
    "cycle": 66,
    "doc": "docs/FILHOS_DO_EXILIO_MEMORIA_PERTENCIMENTO_CICLO66.md",
    "data": "data/propostas/filhos-do-exilio-memoria-pertencimento-ciclo66.json"
  },
  {
    "cycle": 67,
    "doc": "docs/DIREITO_DE_TER_UM_LAR_PERTENCIMENTO_CICLO67.md",
    "data": "data/propostas/direito-de-ter-um-lar-pertencimento-ciclo67.json"
  },
  {
    "cycle": 68,
    "doc": "docs/OS_QUE_SUSTENTAM_A_VIDA_CUIDADO_CICLO68.md",
    "data": "data/propostas/os-que-sustentam-a-vida-cuidado-ciclo68.json"
  },
  {
    "cycle": 69,
    "doc": "docs/MEMORIA_DOS_MORTOS_RITOS_E_HERANCA_CICLO69.md",
    "data": "data/propostas/memoria-dos-mortos-ritos-heranca-ciclo69.json"
  },
  {
    "cycle": 70,
    "doc": "docs/CULTURA_POPULAR_FESTAS_SATIRA_CICLO70.md",
    "data": "data/propostas/cultura-popular-festas-satira-ciclo70.json"
  },
  {
    "cycle": 71,
    "doc": "docs/ARTISTAS_OFICIOS_MERCADOS_E_DESCANSO_CICLO71.md",
    "data": "data/propostas/artistas-oficios-mercados-descanso-ciclo71.json"
  },
  {
    "cycle": 72,
    "doc": "docs/SERVICOS_INVISIVEIS_INFRAESTRUTURA_CICLO72.md",
    "data": "data/propostas/servicos-invisiveis-infraestrutura-ciclo72.json"
  },
  {
    "cycle": 73,
    "doc": "docs/PROPRIEDADE_INFRAESTRUTURA_ACESSO_COLETIVO_CICLO73.md",
    "data": "data/propostas/propriedade-infraestrutura-acesso-coletivo-ciclo73.json"
  },
  {
    "cycle": 74,
    "doc": "docs/CIRCULACAO_RECURSOS_TROCAS_CREDITO_CICLO74.md",
    "data": "data/propostas/circulacao-recursos-trocas-credito-ciclo74.json"
  },
  {
    "cycle": 75,
    "doc": "docs/OS_QUE_CARREGAM_O_MUNDO_CICLO75.md",
    "data": "data/propostas/os-que-carregam-o-mundo-ciclo75.json"
  },
  {
    "cycle": 76,
    "doc": "docs/A_PALAVRA_EM_TRANSITO_CICLO76.md",
    "data": "data/propostas/a-palavra-em-transito-ciclo76.json"
  },
  {
    "cycle": 77,
    "doc": "docs/O_QUE_SE_APRENDE_E_ENSINA_CICLO77.md",
    "data": "data/propostas/o-que-se-aprende-e-ensina-ciclo77.json"
  },
  {
    "cycle": 78,
    "doc": "docs/O_TEMPO_QUE_NOS_PERTENCE_CICLO78.md",
    "data": "data/propostas/o-tempo-que-nos-pertence-ciclo78.json"
  },
  {
    "cycle": 79,
    "doc": "docs/A_BELEZA_DO_ESTRANHO_CICLO79.md",
    "data": "data/propostas/a-beleza-do-estranho-ciclo79.json"
  },
  {
    "cycle": 80,
    "doc": "docs/INVENTARIO_PEQUENAS_MARAVILHAS_CICLO80.md",
    "data": "data/propostas/inventario-pequenas-maravilhas-ciclo80.json"
  },
  {
    "cycle": 81,
    "doc": "docs/AS_MESAS_DA_CARCACA_CICLO81.md",
    "data": "data/propostas/as-mesas-da-carcaca-ciclo81.json"
  },
  {
    "cycle": 82,
    "doc": "docs/O_ESTRANHO_A_PORTA_CICLO82.md",
    "data": "data/propostas/o-estranho-a-porta-ciclo82.json"
  },
  {
    "cycle": 83,
    "doc": "docs/O_QUE_O_POVO_TEME_CICLO83.md",
    "data": "data/propostas/o-que-o-povo-teme-ciclo83.json"
  },
  {
    "cycle": 84,
    "doc": "docs/O_QUE_O_POVO_ESPERA_CICLO84.md",
    "data": "data/propostas/o-que-o-povo-espera-ciclo84.json"
  },
  {
    "cycle": 85,
    "doc": "docs/O_QUE_O_POVO_CANTA_CICLO85.md",
    "data": "data/propostas/o-que-o-povo-canta-ciclo85.json"
  },
  {
    "cycle": 86,
    "doc": "docs/O_QUE_O_POVO_ENCENA_CICLO86.md",
    "data": "data/propostas/o-que-o-povo-encena-ciclo86.json"
  },
  {
    "cycle": 87,
    "doc": "docs/O_QUE_O_POVO_LE_CICLO87.md",
    "data": "data/propostas/o-que-o-povo-le-ciclo87.json"
  },
  {
    "cycle": 88,
    "doc": "docs/O_QUE_O_POVO_JOGA_CICLO88.md",
    "data": "data/propostas/o-que-o-povo-joga-ciclo88.json"
  },
  {
    "cycle": 89,
    "doc": "docs/O_QUE_O_POVO_DISPUTA_CICLO89.md",
    "data": "data/propostas/o-que-o-povo-disputa-ciclo89.json"
  },
  {
    "cycle": 90,
    "doc": "docs/O_QUE_O_POVO_VESTE_CICLO90.md",
    "data": "data/propostas/o-que-o-povo-veste-ciclo90.json"
  },
  {
    "cycle": 91,
    "doc": "docs/O_QUE_O_POVO_CONSTROI_CICLO91.md",
    "data": "data/propostas/o-que-o-povo-constroi-ciclo91.json"
  },
  {
    "cycle": 92,
    "doc": "docs/O_QUE_O_POVO_GUARDA_CICLO92.md",
    "data": "data/propostas/o-que-o-povo-guarda-ciclo92.json"
  },
  {
    "cycle": 93,
    "doc": "docs/O_QUE_O_POVO_VENDE_CICLO93.md",
    "data": "data/propostas/o-que-o-povo-vende-ciclo93.json"
  },
  {
    "cycle": 94,
    "doc": "docs/O_QUE_O_POVO_PRECISA_CICLO94.md",
    "data": "data/propostas/o-que-o-povo-precisa-ciclo94.json"
  },
  {
    "cycle": 95,
    "doc": "docs/O_QUE_O_POVO_TRANSFORMA_CICLO95.md",
    "data": "data/propostas/o-que-o-povo-transforma-ciclo95.json"
  },
  {
    "cycle": 96,
    "doc": "docs/O_QUE_O_POVO_REAPROVEITA_CICLO96.md",
    "data": "data/propostas/o-que-o-povo-reaproveita-ciclo96.json"
  },
  {
    "cycle": 97,
    "doc": "docs/O_QUE_O_POVO_TRANSPORTA_CICLO97.md",
    "data": "data/propostas/o-que-o-povo-transporta-ciclo97.json"
  },
  {
    "cycle": 98,
    "doc": "docs/O_QUE_O_POVO_REGISTRA_CICLO98.md",
    "data": "data/propostas/o-que-o-povo-registra-ciclo98.json"
  },
  {
    "cycle": 99,
    "doc": "docs/O_QUE_O_POVO_CONTESTA_CICLO99.md",
    "data": "data/propostas/o-que-o-povo-contesta-ciclo99.json"
  },
  {
    "cycle": 100,
    "doc": "docs/A_CARCACA_EM_MOVIMENTO_CICLO100.md",
    "data": "data/propostas/a-carcaca-em-movimento-ciclo100.json"
  },
  {
    "cycle": 101,
    "doc": "docs/O_QUE_O_POVO_DECIDE_CICLO101.md",
    "data": "data/propostas/o-que-o-povo-decide-ciclo101.json"
  },
  {
    "cycle": 102,
    "doc": "docs/O_QUE_O_POVO_LEMBRA_CICLO102.md",
    "data": "data/propostas/o-que-o-povo-lembra-ciclo102.json"
  },
  {
    "cycle": 103,
    "doc": "docs/O_QUE_O_POVO_CONECTA_CICLO103.md",
    "data": "data/propostas/o-que-o-povo-conecta-ciclo103.json"
  },
  {
    "cycle": 104,
    "doc": "docs/O_QUE_O_POVO_ACOMPANHA_CICLO104.md",
    "data": "data/propostas/o-que-o-povo-acompanha-ciclo104.json"
  },
  {
    "cycle": 105,
    "doc": "docs/O_QUE_O_POVO_AINDA_PRECISA_CICLO105.md",
    "data": "data/propostas/o-que-o-povo-ainda-precisa-ciclo105.json"
  },
  {
    "cycle": 106,
    "doc": "docs/O_QUE_O_POVO_CONTA_CICLO106.md",
    "data": "data/propostas/o-que-o-povo-conta-ciclo106.json"
  },
  {
    "cycle": 107,
    "doc": "docs/O_QUE_O_POVO_DISPUTA_CICLO107.md",
    "data": "data/propostas/o-que-o-povo-disputa-ciclo107.json"
  },
  {
    "cycle": 108,
    "doc": "docs/O_QUE_O_POVO_INVESTIGA_CICLO108.md",
    "data": "data/propostas/o-que-o-povo-investiga-ciclo108.json"
  },
  {
    "cycle": 109,
    "doc": "docs/O_QUE_O_POVO_DESCOBRE_CICLO109.md",
    "data": "data/propostas/o-que-o-povo-descobre-ciclo109.json"
  },
  {
    "cycle": 110,
    "doc": "docs/O_QUE_O_POVO_TRANSMITE_CICLO110.md",
    "data": "data/propostas/o-que-o-povo-transmite-ciclo110.json"
  },
  {
    "cycle": 111,
    "doc": "docs/A_CARCACA_EM_TRANSFORMACAO_CICLO111.md",
    "data": "data/propostas/a-carcaca-em-transformacao-ciclo111.json"
  },
  {
    "cycle": 112,
    "doc": "docs/A_CARCACA_A_MESA_CICLO112.md",
    "data": "data/propostas/a-carcaca-a-mesa-ciclo112.json"
  },
  {
    "cycle": 113,
    "doc": "docs/A_CARCACA_SEM_BUROCRACIA_CICLO113.md",
    "data": "data/propostas/a-carcaca-sem-burocracia-ciclo113.json"
  },
  {
    "cycle": 114,
    "doc": "docs/A_CARCACA_CONFIAVEL_CICLO114.md",
    "data": "data/propostas/a-carcaca-confiavel-ciclo114.json"
  },
  {
    "cycle": 115,
    "doc": "docs/A_CARCACA_VALIDADA_CICLO115.md",
    "data": "data/propostas/a-carcaca-validada-ciclo115.json"
  },
  {
    "cycle": 116,
    "doc": "docs/A_CARCACA_ALEM_DO_LABORATORIO_CICLO116.md",
    "data": "data/propostas/a-carcaca-alem-do-laboratorio-ciclo116.json"
  },
  {
    "cycle": 117,
    "doc": "docs/O_QUE_A_VIDA_EXIGE_CICLO117.md",
    "data": "data/propostas/o-que-a-vida-exige-ciclo117.json"
  },
  {
    "cycle": 118,
    "doc": "docs/OS_POVOS_QUE_NAO_FALAM_COMO_NOS_CICLO118.md",
    "data": "data/propostas/os-povos-que-nao-falam-como-nos-ciclo118.json"
  },
  {
    "cycle": 119,
    "doc": "docs/AS_CIDADES_QUE_NOSSOS_CORPOS_CONSTROEM_CICLO119.md",
    "data": "data/propostas/as-cidades-que-nossos-corpos-constroem-ciclo119.json"
  },
  {
    "cycle": 120,
    "doc": "docs/AS_AGUAS_QUE_HABITAMOS_CICLO120.md",
    "data": "data/propostas/as-aguas-que-habitamos-ciclo120.json"
  },
  {
    "cycle": 121,
    "doc": "docs/O_QUE_PERMANECE_QUANDO_A_CASA_DESAPARECE_CICLO121.md",
    "data": "data/propostas/o-que-permanece-quando-a-casa-desaparece-ciclo121.json"
  },
  {
    "cycle": 122,
    "doc": "docs/O_QUE_O_POVO_LEVA_CONSIGO_CICLO122.md",
    "data": "data/propostas/o-que-o-povo-leva-consigo-ciclo122.json"
  },
  {
    "cycle": 123,
    "doc": "docs/O_QUE_SE_APRENDE_QUANDO_NINGUEM_MANDA_CICLO123.md",
    "data": "data/propostas/o-que-se-aprende-quando-ninguem-manda-ciclo123.json"
  },
  {
    "cycle": 124,
    "doc": "docs/O_TEMPO_QUE_PERTENCE_AO_POVO_CICLO124.md",
    "data": "data/propostas/o-tempo-que-pertence-ao-povo-ciclo124.json"
  },
  {
    "cycle": 125,
    "doc": "docs/OS_AMORES_E_AS_AMIZADES_QUE_NOS_SUSTENTAM_CICLO125.md",
    "data": "data/propostas/os-amores-e-as-amizades-que-nos-sustentam-ciclo125.json"
  },
  {
    "cycle": 126,
    "doc": "docs/AS_HISTORIAS_QUE_CONTAMOS_AOS_PEQUENOS_CICLO126.md",
    "data": "data/propostas/as-historias-que-contamos-aos-pequenos-ciclo126.json"
  },
  {
    "cycle": 127,
    "doc": "docs/AS_HISTORIAS_QUE_CONTAMOS_QUANDO_ESCURECE_CICLO127.md",
    "data": "data/propostas/as-historias-que-contamos-quando-escurece-ciclo127.json"
  },
  {"cycle":128,"doc":"docs/O_PALCO_E_A_MASCARA_CICLO128.md","data":"data/propostas/o-palco-e-a-mascara-ciclo128.json"},
  {"cycle":129,"doc":"docs/AS_CANCOES_QUE_ATRAVESSAM_O_TRABALHO_CICLO129.md","data":"data/propostas/as-cancoes-que-atravessam-o-trabalho-ciclo129.json"},
  {"cycle":130,"doc":"docs/AS_VOZES_DA_CARCACA_CICLO130.md","data":"data/propostas/as-vozes-da-carcaca-ciclo130.json"},
{"cycle":131,"doc":"docs/BESTIARIO_PREDADORES_E_ASSOMBROS_CICLO131.md","data":"data/propostas/bestiario-predadores-e-assombros-ciclo131.json"},
{"cycle":132,"doc":"docs/BESTIARIO_HORRORES_ABISMO_MAR_SANGUE_CICLO132.md","data":"data/propostas/bestiario-horrores-abismo-mar-sangue-ciclo132.json"},
{"cycle":133,"doc":"docs/BESTIARIO_FAUNA_IMPOSSIVEL_CICLO133.md","data":"data/propostas/bestiario-fauna-impossivel-ciclo133.json"},
{"cycle":134,"doc":"docs/BESTIARIO_MONSTROS_SOB_THARGRID_CICLO134.md","data":"data/propostas/bestiario-monstros-sob-thargrid-ciclo134.json"},
{"cycle":135,"doc":"docs/BESTIARIO_FOME_DA_CAATINGA_CICLO135.md","data":"data/propostas/bestiario-fome-da-caatinga-ciclo135.json"},
{"cycle":136,"doc":"docs/BESTIARIO_DENTES_COSTA_SUL_CICLO136.md","data":"data/propostas/bestiario-dentes-costa-sul-ciclo136.json"},
{"cycle":137,"doc":"docs/BESTIARIO_ARQUIPELAGO_CORRENTES_ERRANTES_CICLO137.md","data":"data/propostas/bestiario-arquipelago-correntes-errantes-ciclo137.json"},
{"cycle":138,"doc":"docs/BESTIARIO_HABITANTES_LINHA_VERMELHA_CICLO138.md","data":"data/propostas/bestiario-habitantes-linha-vermelha-ciclo138.json"},
{"cycle":139,"doc":"docs/BESTIARIO_COSTELAS_GOLZDOV_CICLO139.md","data":"data/propostas/bestiario-costelas-golzdov-ciclo139.json"},
{"cycle":140,"doc":"docs/BESTIARIO_MONSTROS_TRABALHAM_RUINAS_CICLO140.md","data":"data/propostas/bestiario-monstros-trabalham-ruinas-ciclo140.json"}
];
const file=path.join(out,'biblioteca','catalogo.json'),catalog=JSON.parse(await fs.readFile(file,'utf8'));
const escape=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
await fs.mkdir(path.join(out,'biblioteca','leituras'),{recursive:true});
for(const row of catalog.entries){const src=sources.find(s=>s.cycle===row.cycle);if(!src)throw Error('Ciclo sem fonte');const d=JSON.parse(await fs.readFile(src.data,'utf8'));row.communities=[...new Set([...row.communities,...(Array.isArray(d.comunidades)?d.comunidades.map(c=>c.nome||c.titulo).filter(n=>typeof n==='string'):[])])];if(row.reader){const doc=await fs.readFile(src.doc,'utf8');await fs.writeFile(path.join(out,'biblioteca',row.reader),'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(row.title)+'</title><link rel="stylesheet" href="../../portal.css"></head><body><header><a class="brand" href="../../">◈ CARCAÇA</a><nav><a href="../">Biblioteca</a><a href="../../academia/">Academia</a><a href="../../atlas/">Atlas</a></nav></header><main><div class="hero"><div class="eyebrow">Ciclo '+escape(row.roman)+' · proposta editorial</div><h1>'+escape(row.title)+'</h1><p>Texto integral original em Markdown legível. Propostas não são cânone.</p><a href="'+escape(row.source)+'">Original no GitHub</a></div><div class="reading">' +doc.split('\n').map((line,i)=>/^#{1,6} /.test(line)?'<span id="linha-'+(i+1)+'">'+escape(line)+'</span>':escape(line)).join('\n')+'</div></main></body></html>')}}
await fs.writeFile(file,JSON.stringify(catalog,null,2)+'\n');console.log('Biblioteca: '+catalog.entries.length+' ciclos.');
