import fs from 'node:fs/promises';import path from 'node:path';
export const sources=["data/propostas/bestiario-predadores-e-assombros-ciclo131.json","data/propostas/bestiario-horrores-abismo-mar-sangue-ciclo132.json","data/propostas/bestiario-fauna-impossivel-ciclo133.json","data/propostas/bestiario-monstros-sob-thargrid-ciclo134.json","data/propostas/bestiario-fome-da-caatinga-ciclo135.json","data/propostas/bestiario-dentes-costa-sul-ciclo136.json","data/propostas/bestiario-arquipelago-correntes-errantes-ciclo137.json","data/propostas/bestiario-habitantes-linha-vermelha-ciclo138.json","data/propostas/bestiario-costelas-golzdov-ciclo139.json"];
export async function profiles(){
 const rows=[];
 for(const [i,source] of sources.entries()){const d=JSON.parse(await fs.readFile(source,'utf8'));if(d.criaturas.length!==6||d.criaturas.some(x=>x.aprovacao_autoral!==false||x.ocorrencia_confirmada!==false))throw Error('Fonte não candidata: '+source);
 for(const [j,x] of d.criaturas.entries()){const cycle=131+i,lesson=cycle===131?(j<2?'ecologia-1':j<5?'ecologia-2':'ecologia-3'):cycle===139?null:'ecologia-cxxx'+['ii','iii','iv','v','vi','vii','viii'][i-1];rows.push({id:x.id,name:x.nome,cycle,lesson,region:x.regiao_candidata,nature:x.natureza||x.tipo_proposto||'Não especificada',ecology:x.ecologia,signs:x.sinais,status:'proposta não homologada',dw:{pv:x.dungeon_world?.pv??null,armor:x.dungeon_world?.armadura??null,damage:x.dungeon_world?.dano??null},dnd:{pv:x.dnd5e?.pv??null,ca:x.dnd5e?.ca??null,nd:x.dnd5e?.nd_provisorio??x.dnd5e?.nd??null},source:'https://github.com/pedromaintenance/monstros-carcaca/blob/main/'+source})}}
 if(rows.length!==54||new Set(rows.map(r=>r.id)).size!==54)throw Error('Perfis inválidos');
 for(const r of rows)r.sameName=rows.filter(x=>x.name.toLowerCase()===r.name.toLowerCase()).map(x=>({id:x.id,cycle:x.cycle}));
 return rows
}
export async function writeProfiles(out){await fs.writeFile(path.join(out,'academia/perfis-candidatos.json'),JSON.stringify(await profiles(),null,2)+'\n')}
