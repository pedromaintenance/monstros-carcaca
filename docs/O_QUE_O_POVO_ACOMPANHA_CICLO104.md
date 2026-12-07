# Ciclo CIV — O que o povo acompanha

**v0.4.0 experimental, não homologada.** [Laboratório](../exemplos/laboratorio-narrativo-civ.html) · [Motor](../src/carcaca-narrative-dashboard.mjs) · [Testes](../tests/carcaca-narrative-dashboard.test.mjs) · [Manifesto](../data/propostas/o-que-o-povo-acompanha-ciclo104.json).

## Uso

Abra o HTML local. Registre, importe ou restaure quadros CIII na seção de continuidade. O painel é atualizado quando o quadro muda, sem salvar automaticamente. Filtre por comunidade, estado do último snapshot, estado da proposta ou busca textual. Os filtros combinam-se por interseção e o resumo JSON contém as trilhas visíveis e propostas incidentes, além dos indicadores globais e comunitários identificados como tais. Não é um arquivo de restauração; exporte o quadro CIII e a memória CII separadamente.

## Semântica

- 16 comunidades, 32 trilhas e 24 vínculos candidatos preservados. Sem registro não significa demanda ativa; não ativada não significa resolvida. Em andamento corresponde a snapshot não encerrado. Atendida e parcial valem somente para o cenário; os demais encerramentos são pendências (inclusive adiamento e recusa).
- Último snapshot é o último evento de sessão por ordem de inserção, não cronologia ficcional, decisão autoral ou avanço de campanha. Todos os anteriores permanecem consultáveis, inclusive alternativas contraditórias.
- Contagem de propostas global é única por ID; por comunidade inclui origem OU destino, portanto vínculos regionais podem aparecer em duas comunidades. Uma proposta aceita ainda sem citação não é tarefa obrigatória. Citação não equivale a execução.
- Contenda, obstáculo e critérios vêm do catálogo existente e são candidatos, não conflitos confirmados. Consequências são derivadas de replay e não efeitos automáticos.
- Quadro inicial vazio: 32 sem registro, zero sessões e propostas. Não foram inventados dados para preencher métricas.

## Validação

68 verificações aprovadas em JavaScript V8: cobertura comunitária, classificação, vínculos, conservação dos totais, filtros, resumo, imutabilidade, rejeição de quadro adulterado e compilação sintática da UI. Para executar no repositório:

```sh
node --test tests/carcaca-narrative*.test.mjs
```

Node.js, navegador real e playtest não foram executados nesta sessão. O HTML é autônomo e conserva a chave de armazenamento CIII; não há sincronização, edição de cânone, ledger, economia ou campanhas reais.

## Próximo recorte proposto

Ciclo CV — O que o povo ainda precisa: preparação de sessão a partir de pendências escolhidas pelo mestre, perguntas abertas, pistas e alternativas de continuidade; sem criação automática de eventos nem prioridade imposta.
