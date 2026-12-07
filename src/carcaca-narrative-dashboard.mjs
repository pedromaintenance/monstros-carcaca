import { summarizeConsequences } from "./carcaca-narrative-memory.mjs";
import { deriveBoard } from "./carcaca-narrative-continuity.mjs";

const statusLabels={sem_registro:"Sem registro",em_andamento:"Em andamento",nao_ativada:"Não ativada",atendida:"Atendida no cenário",parcial:"Parcial no cenário",pendente:"Pendência no cenário"};
function snapshotStatus(s){
 if(!s)return "sem_registro";
 if(s.etapa!=="encerrado")return "em_andamento";
 if(s.resultado==="nao_ativada")return "nao_ativada";
 if(s.resultado==="atendimento_sintetico")return "atendida";
 if(s.resultado==="resolucao_parcial")return "parcial";
 return "pendente";
}
function buildDashboard(board,catalog,links){
 const d=deriveBoard(board,catalog,links), used=new Map();
 for(const s of d.sessoes)for(const id of s.continuidades)used.set(id,[...(used.get(id)||[]),s.id]);
 const byTrail=new Map(), communities=catalog.comunidades.map(c=>{
  const rows=c.trilhas.map(t=>{
   const sessions=d.sessoes.filter(s=>s.simulacao.estado.trilha_id===t.id),latest=sessions.at(-1),state=latest?.simulacao.estado;
   const row={id:t.id,comunidade_id:c.id,comunidade:c.nome,setor:c.setor,nome:t.nome,demanda_id:t.demanda_id,criterio:t.criterio,abertura:t.abertura,contenda:t.contenda.nome,obstaculo:t.obstaculo,status:snapshotStatus(state),ultima_sessao:latest?.id??null,resultado:state?.resultado??null,etapa:state?.etapa??null,consequencias:latest?summarizeConsequences(latest.simulacao,catalog):null, sessoes:sessions.map(s=>({id:s.id,ordem:s.ordem,nome:s.nome,nota:s.nota,status:snapshotStatus(s.simulacao.estado),resultado:s.simulacao.estado.resultado,etapa:s.simulacao.estado.etapa,continuidades:[...s.continuidades]})),entrada:[],saida:[],vinculos_entrada:links.filter(l=>l.destino===t.id).map(l=>l.id),vinculos_saida:links.filter(l=>l.origem===t.id).map(l=>l.id)};
   if(byTrail.has(t.id))throw Error("Trilha duplicada");byTrail.set(t.id,row);return row;
  });return {id:c.id,nome:c.nome,setor:c.setor,trilhas:rows};
 });
 const proposals=d.propostas.map(p=>{
  const a=byTrail.get(p.origem),b=byTrail.get(p.destino),l=links.find(l=>l.id===p.vinculo_id);
  if(!a||!b||!l)throw Error("Referência de continuidade ausente");
  const citations=used.get(p.id)||[];
  const row={...p,origem_nome:a.nome,destino_nome:b.nome,origem_comunidade:a.comunidade_id,destino_comunidade:b.comunidade_id,escopo:l.escopo,possibilidade:l.possibilidade,condicao:l.condicao,citada_em:citations,aguarda_citacao:p.estado==="aceita"&&!citations.length};
  a.saida.push(row.id);b.entrada.push(row.id);return row;
 });
 const rows=[...byTrail.values()];
 const count=(rs,ps)=>({trilhas:rs.length,sessoes:rs.reduce((n,r)=>n+r.sessoes.length,0),...Object.fromEntries(Object.keys(statusLabels).map(k=>[k,rs.filter(r=>r.status===k).length])),propostas:ps.length,revisao_pendente:ps.filter(p=>p.estado==="pendente").length,aceitas:ps.filter(p=>p.estado==="aceita").length,rejeitadas:ps.filter(p=>p.estado==="rejeitada").length,aceitas_sem_citacao:ps.filter(p=>p.aguarda_citacao).length,aceitas_citadas:ps.filter(p=>p.estado==="aceita"&&p.citada_em.length).length});
 for(const c of communities){c.indicadores=count(c.trilhas,proposals.filter(p=>p.origem_comunidade===c.id||p.destino_comunidade===c.id));}
 return {formato:"carcaca-painel-civ",versao:"0.4.0",canon:false,campanha_real:false,comunidades:communities,propostas:proposals,indicadores:count(rows,proposals)};
}
function filterDashboard(d,f={}){
 const {comunidade="todas",status="todos",proposta="todas",busca=""}=f;
 if(comunidade!=="todas"&&!d.comunidades.some(c=>c.id===comunidade))throw Error("Comunidade desconhecida");
 if(status!=="todos"&&!Object.hasOwn(statusLabels,status))throw Error("Estado desconhecido");
 if(!["todas","pendente","aceita","rejeitada","sem_citacao","citada"].includes(proposta)||typeof busca!=="string")throw Error("Filtro inválido");
 const norm=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),q=norm(busca.trim());
 const pMatch=p=>proposta==="todas"||proposta==="sem_citacao"&&p.aguarda_citacao||proposta==="citada"&&p.citada_em.length>0||p.estado===proposta;
 const ps=d.propostas.filter(pMatch),ids=new Set(ps.flatMap(p=>[p.origem,p.destino]));
 const rows=d.comunidades.filter(c=>comunidade==="todas"||c.id===comunidade).flatMap(c=>c.trilhas).filter(r=>(status==="todos"||r.status===status)&&(proposta==="todas"||ids.has(r.id))&&(!q||norm([r.nome,r.comunidade,r.setor,r.demanda_id,r.contenda,r.abertura,r.criterio].join(" ")).includes(q)));
 const visible=new Set(rows.map(r=>r.id));
 return {trilhas:rows,propostas:ps.filter(p=>visible.has(p.origem)||visible.has(p.destino))};
}
function exportDashboard(d,f={}){
 const v=filterDashboard(d,f);
 return {formato:"carcaca-resumo-mestre-civ",versao:"0.4.0",canon:false,campanha_real:false,nota:"Snapshots alternativos; último registro por ordem de inserção, não cronologia do mundo. Sem efeitos automáticos. Resumo não importável como quadro CIII.",filtros:{...f},indicadores_globais:d.indicadores,comunidades:d.comunidades.map(c=>({id:c.id,nome:c.nome,setor:c.setor,indicadores:c.indicadores})),trilhas:v.trilhas,propostas:v.propostas};
}

export {statusLabels,snapshotStatus,buildDashboard,filterDashboard,exportDashboard};
