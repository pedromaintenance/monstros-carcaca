# Ciclo XCI — O que o povo constrói

**Status:** proposta editorial não homologada. [Dados estruturados](../data/propostas/o-que-o-povo-constroi-ciclo91.json).

## Arquitetura conceitual

32 módulos em 16 comunidades, 160 zonas e 130 adjacências. Os grafos funcionais não definem escala, orientação, passagem física, construção ou localização. São referências para o mestre criar futuros mapas, não projetos de engenharia. As conexões com espaço preservado podem significar somente relação visual ou funcional, não acesso corporal.

## Índice

| Espaço | Região | Categoria |
|---|---|---|
| Oficina das Asas de Bronze | Garganta | oficina |
| Casa das Corujas de Janela Torta | Garganta | moradia |
| Pátio das Toldas Sobrepostas | Rio Ancestral | comunitario |
| Morada da Costura Horizontal | Rio Ancestral | moradia |
| Mercado das Pontas Livres | Foz | mercado |
| Oficina dos Nós Independentes | Foz | oficina |
| Câmara das Facetas Veladas | Thargrid | moradia |
| Galeria dos Três Relevos | Thargrid | cultural |
| Casa do Tronco Não Ferido | Ironwood | moradia |
| Oratório do Arco Incompleto | Ironwood | religioso |
| Casa das Molduras Vazias | Eldroth | moradia |
| Salão dos Amanhãs | Eldroth | cultural |
| Casa do Pátio Compartilhado | Costa Sul | moradia |
| Casa de Reparos sem Brasão | Costa Sul | oficina |
| Átrio das Volutas Imersas | Mar de Sangue | religioso |
| Câmara das Duas Marés | Mar de Sangue | moradia |
| Pavilhão dos Ramos Inertes | Águas Azuis | comunitario |
| Galeria da Roseta Aberta | Águas Azuis | cultural |
| Solar da Lua de Veludo | Shadar | prestigio |
| Ateliê do Avesso Visível | Shadar | oficina |
| Oficina do Ar Não Medido | Thargrid | oficina |
| Casa do Turno Encerrado | Thargrid | moradia |
| Pousada das Duas Soleiras | Grama-Cortada | hospitalidade |
| Salão da Panela em Repouso | Grama-Cortada | hospitalidade |
| Casa do Banco de Retorno | Ilhas da Costa Sul | hospitalidade |
| Mercado das Velas Desenhadas | Ilhas da Costa Sul | mercado |
| Tribunal dos Reflexos Incompletos | Mar de Sangue | administrativo |
| Santuário do Olho sem Pupila | Mar de Sangue | religioso |
| Biblioteca das Três Mãos | Garganta | arquivo |
| Casa das Margens Reservadas | Garganta | arquivo |
| Palacete das Reverências Longas | Shadar | prestigio |
| Casa do Favor Recusável | Shadar | comunitario |

## A Aldeia das Corujas de Bronze

**Região:** Garganta · **Povos propostos:** Goblins fundidores, gnomos das rochas e aves mecânicas não sencientes propostas · [Fonte anterior](../data/propostas/o-que-o-povo-veste-ciclo90.json).

**Projetista candidato:** Nara Bico-de-Esquadro (`pessoa:xci:corujas:1`) — Gnoma das rochas, desenhista de oficinas (proposta). Maneirismo: Desenha fachadas de perfil. Desejo: Separar exposição e fabricação. Contradição: Exagera ornamentos.

**Retomados:** Liri Bico-de-Bainha (`pessoa:xc:corujas:1`).


### Oficina das Asas de Bronze

**ID:** `espaco:xci:corujas:1` · **Categoria:** oficina · **Inspiração:** Avental dos Rebites Oblíquos (`traje:xc:corujas:1`).

**Silhueta:** Beirais curvos, entrada em bico e placas oblíquas.

**Materiais candidatos:** Pedra, madeira e placas metálicas candidatas.

**Paleta:** #342D29 · #B68B4E · #77928B

**Programa de ambientes**

1. Entrada
2. Montagem
3. Mesa de desenho
4. Guarda de peças
5. Pátio de avaliação

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Entrada"]
  Z2["2. Montagem"]
  Z3["3. Mesa de desenho"]
  Z4["4. Guarda de peças"]
  Z5["5. Pátio de avaliação"]
  Z1 --- Z3
  Z3 --- Z2
  Z2 --- Z4
  Z3 --- Z5
  Z2 --- Z5
```

**Acesso candidato:** Visita pela mesa de desenho; montagem por acordo.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Encomenda luxuosa ocupa bancada de reparos.

**Elemento descobrível condicional:** Dois desenhos reservam o mesmo banco para usos incompatíveis.

- Renegociar prioridade
- Dividir horários
- Adiar encomenda

### Casa das Corujas de Janela Torta

**ID:** `espaco:xci:corujas:2` · **Categoria:** moradia · **Inspiração:** Colete do Bico Redondo (`traje:xc:corujas:2`).

**Silhueta:** Telhado em dois planos, nichos circulares e pálpebras decorativas.

**Materiais candidatos:** Madeira e argila candidatas.

**Paleta:** #342D29 · #B68B4E · #77928B

**Programa de ambientes**

1. Soleira
2. Sala comum
3. Quarto reservado
4. Leitura
5. Guarda doméstica

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Soleira"]
  Z2["2. Sala comum"]
  Z3["3. Quarto reservado"]
  Z4["4. Leitura"]
  Z5["5. Guarda doméstica"]
  Z1 --- Z2
  Z2 --- Z3
  Z2 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Quarto e guarda privados.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Colecionador exige demonstração de autômato que só existe como motivo.

**Elemento descobrível condicional:** Janela desenhada com olhos assimétricos.

- Explicar o ornamento
- Propor maquete inerte
- Recusar demonstração

## As Toldas da Última Colheita

**Região:** Rio Ancestral · **Povos propostos:** Goblins horticultores, humanos e parentes de fugitivos · [Fonte anterior](../data/propostas/o-que-o-povo-veste-ciclo90.json).

**Projetista candidato:** Tero Retalho-de-Viga (`pessoa:xci:toldas:1`) — Humano, projetista de coberturas (proposta). Maneirismo: Compara peças pela possibilidade de troca. Desejo: Criar abrigos reparáveis. Contradição: Subestima a falta de tecidos.

**Retomados:** Mara Retalho-de-Sol (`pessoa:xc:toldas:1`).


### Pátio das Toldas Sobrepostas

**ID:** `espaco:xci:toldas:1` · **Categoria:** comunitario · **Inspiração:** Capa da Tolda de Duas Faces (`traje:xc:toldas:3`).

**Silhueta:** Faixas de cobertura de alturas distintas e emendas ocres.

**Materiais candidatos:** Tecido e suportes não dimensionados.

**Paleta:** #5D5841 · #BA784F · #E2CB9A

**Programa de ambientes**

1. Limiar
2. Encontro
3. Mesa de partilha
4. Guarda reservada
5. Recanto de reparo

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Limiar"]
  Z2["2. Encontro"]
  Z3["3. Mesa de partilha"]
  Z4["4. Guarda reservada"]
  Z5["5. Recanto de reparo"]
  Z1 --- Z2
  Z2 --- Z3
  Z3 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Convite coletivo, sem divulgar famílias.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Comprador reivindica exclusividade sobre a partilha.

**Elemento descobrível condicional:** Dois modelos reservam a mesma área gráfica para usos distintos.

- Defender uso comum
- Separar área de troca
- Recusar exclusividade

### Morada da Costura Horizontal

**ID:** `espaco:xci:toldas:2` · **Categoria:** moradia · **Inspiração:** Casaco das Margens Costuradas (`traje:xc:toldas:1`).

**Silhueta:** Volumes térreos justapostos e painéis de cores descontínuas.

**Materiais candidatos:** Madeira, terra e tecido candidatos.

**Paleta:** #5D5841 · #BA784F · #E2CB9A

**Programa de ambientes**

1. Soleira
2. Convivência
3. Repouso
4. Guarda pessoal
5. Reparo

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Soleira"]
  Z2["2. Convivência"]
  Z3["3. Repouso"]
  Z4["4. Guarda pessoal"]
  Z5["5. Reparo"]
  Z1 --- Z2
  Z2 --- Z3
  Z3 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Privacidade definida pelos ocupantes.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Anfitrião exige controlar pertences.

**Elemento descobrível condicional:** Painéis móveis na maquete permitem diferentes limites.

- Consultar moradores
- Separar guardas
- Rejeitar condição

## Cooperativa do Nó Desfeito

**Região:** Foz · **Povos propostos:** Artesãos goblins, humanos sujeitos a dívidas e antigos trabalhadores escravizados como possibilidade narrativa, sem evento histórico novo confirmado · [Fonte anterior](../data/propostas/o-que-o-povo-veste-ciclo90.json).

**Projetista candidato:** Jaro Trama-de-Viga (`pessoa:xci:no:1`) — Goblin, projetista coletivo (proposta). Maneirismo: Deixa lacunas nos modelos. Desejo: Criar oficinas sem apropriação do trabalho. Contradição: Promete usos simultâneos demais.

**Retomados:** Daro Nó-de-Bainha (`pessoa:xc:no:1`).


### Mercado das Pontas Livres

**ID:** `espaco:xci:no:1` · **Categoria:** mercado · **Inspiração:** Faixa das Pontas Livres (`traje:xc:no:1`).

**Silhueta:** Módulos desiguais e corredores sugeridos por tranças descontínuas.

**Materiais candidatos:** Madeira e cobertura têxtil candidatas.

**Paleta:** #51443B · #B8A37D · #577B80

**Programa de ambientes**

1. Entrada
2. Ofertas
3. Mostruário
4. Guarda de encomendas
5. Negociação

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Entrada"]
  Z2["2. Ofertas"]
  Z3["3. Mostruário"]
  Z4["4. Guarda de encomendas"]
  Z5["5. Negociação"]
  Z1 --- Z2
  Z2 --- Z3
  Z3 --- Z4
  Z2 --- Z5
  Z3 --- Z5
```

**Acesso candidato:** Uso negociado; nenhuma banca ou preço confirmado.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Credor quer cobrar pela circulação.

**Elemento descobrível condicional:** O modelo não possui barreiras de brasão.

- Consultar artesãos
- Separar circulação e cobrança
- Suspender proposta

### Oficina dos Nós Independentes

**ID:** `espaco:xci:no:2` · **Categoria:** oficina · **Inspiração:** Colete do Nó Aberto (`traje:xc:no:2`).

**Silhueta:** Painéis separados por juntas visualmente abertas.

**Materiais candidatos:** Madeira e fibras candidatas.

**Paleta:** #51443B · #B8A37D · #577B80

**Programa de ambientes**

1. Recepção
2. Bancada comum
3. Mesa individual
4. Guarda de materiais
5. Pausa

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Recepção"]
  Z2["2. Bancada comum"]
  Z3["3. Mesa individual"]
  Z4["4. Guarda de materiais"]
  Z5["5. Pausa"]
  Z1 --- Z2
  Z2 --- Z3
  Z2 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Materiais sob autorização; pausa sem favor obrigatório.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Fornecedor exige identificar trabalhadores por dívida.

**Elemento descobrível condicional:** Registro de materiais não exige genealogia.

- Separar registros
- Negociar acesso
- Recusar lista pública

## Cidadela das Gemas Silenciosas

**Região:** Thargrid · **Povos propostos:** Svirfneblin, morcegos cavernícolas e possíveis fungos sensíveis propostos · [Fonte anterior](../data/propostas/o-que-o-povo-veste-ciclo90.json).

**Projetista candidato:** Drel Faceta-de-Arco (`pessoa:xci:gemas:1`) — Svirfneblin, desenhista de câmaras (proposta). Maneirismo: Faz maquetes opacas. Desejo: Conciliar privacidade e convivência. Contradição: Confunde simetria com praticidade.

**Retomados:** Sira Faceta-de-Pano (`pessoa:xc:gemas:1`).

**Continuidade doméstica:** [comunidade:lxiv:gemas](../data/propostas/vida-domestica-cavernas-thargrid-ciclo64.json) — Pequenas câmaras svirfneblin podem acolher parentes, aprendizes e sobreviventes sem que o enclave tenha de divulgar a localização de seus acessos. Morar com sigilo não elimina disputas de espaço, privacidade e cuidado..

### Câmara das Facetas Veladas

**ID:** `espaco:xci:gemas:1` · **Categoria:** moradia · **Inspiração:** Casaco das Facetas Foscas (`traje:xc:gemas:1`).

**Silhueta:** Volumes poligonais compactos e nichos foscos.

**Materiais candidatos:** Rocha e divisórias candidatas.

**Paleta:** #222C3A · #716F8E · #C0B8AC

**Programa de ambientes**

1. Soleira abstrata
2. Câmara comum
3. Repouso reservado
4. Guarda pessoal
5. Aprendizagem

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Soleira abstrata"]
  Z2["2. Câmara comum"]
  Z3["3. Repouso reservado"]
  Z4["4. Guarda pessoal"]
  Z5["5. Aprendizagem"]
  Z1 --- Z2
  Z2 --- Z3
  Z3 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Sem divulgação de entrada real.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Visitante exige cópia da posição de quartos reais.

**Elemento descobrível condicional:** Módulo fictício não reproduz galeria.

- Mostrar modelo genérico
- Preservar sigilo
- Adaptar somente função

### Galeria dos Três Relevos

**ID:** `espaco:xci:gemas:2` · **Categoria:** cultural · **Inspiração:** Gola dos Três Relevos (`traje:xc:gemas:3`).

**Silhueta:** Três volumes angulares e superfícies sem brilho.

**Materiais candidatos:** Rocha e suportes inertes candidatos.

**Paleta:** #222C3A · #716F8E · #C0B8AC

**Programa de ambientes**

1. Limiar
2. Exposição
3. Mesa de criação
4. Guarda de obras
5. Observação

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Limiar"]
  Z2["2. Exposição"]
  Z3["3. Mesa de criação"]
  Z4["4. Guarda de obras"]
  Z5["5. Observação"]
  Z1 --- Z2
  Z2 --- Z3
  Z3 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Guarda não pública, exposição autorizada.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Patrono exige gemas preciosas.

**Elemento descobrível condicional:** Os relevos são motivos desenhados, não minério.

- Exibir desenhos
- Negociar suporte
- Recusar extração

## Oratório das Raízes Sem Nome

**Região:** Ironwood · **Povos propostos:** Elfos, fadas, gnomos e criaturas vegetais sapientes propostas · [Fonte anterior](../data/propostas/o-que-o-povo-veste-ciclo90.json).

**Projetista candidato:** Mira Raiz-de-Arco (`pessoa:xci:raizes:1`) — Elfa, projetista de recantos (proposta). Maneirismo: Desenha ao redor de vazios. Desejo: Preservar habitantes vegetais. Contradição: Prefere curvas desnecessárias.

**Retomados:** Elen Raiz-de-Costura (`pessoa:xc:raizes:1`).


### Casa do Tronco Não Ferido

**ID:** `espaco:xci:raizes:1` · **Categoria:** moradia · **Inspiração:** Veste das Raízes Interrompidas (`traje:xc:raizes:1`).

**Silhueta:** Volumes curvos ao redor de vazio preservado, sem incorporar árvore viva.

**Materiais candidatos:** Madeira de origem verificável e suportes independentes candidatos.

**Paleta:** #2E4339 · #8A7251 · #B8B9A1

**Programa de ambientes**

1. Limiar
2. Convivência
3. Recanto reservado
4. Área de objetos
5. Espaço preservado

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Limiar"]
  Z2["2. Convivência"]
  Z3["3. Recanto reservado"]
  Z4["4. Área de objetos"]
  Z5["5. Espaço preservado"]
  Z1 --- Z2
  Z2 --- Z3
  Z3 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** O espaço preservado é relação visual, não trânsito confirmado.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Patrono quer raiz viva na parede.

**Elemento descobrível condicional:** O vazio da maquete tem função sem ser matéria-prima.

- Mudar contorno
- Consultar habitantes
- Recusar incorporação

### Oratório do Arco Incompleto

**ID:** `espaco:xci:raizes:2` · **Categoria:** religioso · **Inspiração:** Manto do Retorno Aberto (`traje:xc:raizes:3`).

**Silhueta:** Arcos separados e contorno aberto, motivos foliares.

**Materiais candidatos:** Suportes inertes e tecido candidatos.

**Paleta:** #2E4339 · #8A7251 · #B8B9A1

**Programa de ambientes**

1. Limiar
2. Encontro
3. Contemplação
4. Mesa de motivos
5. Pausa

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Limiar"]
  Z2["2. Encontro"]
  Z3["3. Contemplação"]
  Z4["4. Mesa de motivos"]
  Z5["5. Pausa"]
  Z1 --- Z2
  Z2 --- Z3
  Z2 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Devoção voluntária.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Anfitrião exige crença para acessar melhor lugar.

**Elemento descobrível condicional:** Dois modelos permitem reunião sem altar.

- Propor outro encontro
- Discutir acesso
- Recusar exigência

## O Velório dos que Aprenderam a Falar

**Região:** Eldroth · **Povos propostos:** Mortos-vivos conscientes propostos, diferentes do exército de Damaris até decisão · [Fonte anterior](../data/propostas/o-que-o-povo-veste-ciclo90.json).

**Projetista candidato:** Vira Fivela-de-Arco (`pessoa:xci:velorio:1`) — Morta-viva consciente, desenhista de interiores (proposta). Maneirismo: Pergunta sobre projetos futuros. Desejo: Criar habitação além de túmulo. Contradição: Rejeita nostalgia cedo demais.

**Retomados:** Maren Botão-de-Aurora (`pessoa:xc:velorio:1`).


### Casa das Molduras Vazias

**ID:** `espaco:xci:velorio:1` · **Categoria:** moradia · **Inspiração:** Casaco do Amanhã Escolhido (`traje:xc:velorio:1`).

**Silhueta:** Fachada sóbria, molduras ornamentais e volumes desiguais.

**Materiais candidatos:** Pedra, madeira e tecido candidatos.

**Paleta:** #25252C · #8E9A9B · #B6A085

**Programa de ambientes**

1. Soleira
2. Sala de criação
3. Recanto reservado
4. Guarda pessoal
5. Galeria de projetos

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Soleira"]
  Z2["2. Sala de criação"]
  Z3["3. Recanto reservado"]
  Z4["4. Guarda pessoal"]
  Z5["5. Galeria de projetos"]
  Z1 --- Z2
  Z2 --- Z3
  Z3 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Projetos expostos por escolha; sem inspeção corporal.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Visitante pretende converter casa em memorial funerário.

**Elemento descobrível condicional:** Uma moldura vazia espera obra futura.

- Consultar gosto
- Oferecer outro motivo
- Limitar visita

### Salão dos Amanhãs

**ID:** `espaco:xci:velorio:2` · **Categoria:** cultural · **Inspiração:** Veste dos Botões Improváveis (`traje:xc:velorio:3`).

**Silhueta:** Nicho central vazio, painéis de carvão e bege.

**Materiais candidatos:** Suportes inertes candidatos.

**Paleta:** #25252C · #8E9A9B · #B6A085

**Programa de ambientes**

1. Entrada
2. Mostra
3. Mesa de projetos
4. Guarda privada
5. Pausa

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Entrada"]
  Z2["2. Mostra"]
  Z3["3. Mesa de projetos"]
  Z4["4. Guarda privada"]
  Z5["5. Pausa"]
  Z1 --- Z2
  Z2 --- Z3
  Z3 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Autores decidem versões expostas.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Colecionador exige biografia anterior dos artistas.

**Elemento descobrível condicional:** Etiqueta contém título, não identidade anterior.

- Expor sem biografia
- Consultar autor
- Retirar obra

## A Casa dos Dois Sobrenomes

**Região:** Costa Sul · **Povos propostos:** linhagens orcs e humanas de parentesco misto, com crianças de ambos os povos · [Fonte anterior](../data/propostas/o-que-o-povo-veste-ciclo90.json).

**Projetista candidato:** Dara Dois-Umbrais (`pessoa:xci:sobrenomes:1`) — Orc, desenhista doméstica (proposta). Maneirismo: Apresenta duas alternativas de entrada. Desejo: Conciliar uso comum e privacidade. Contradição: Confunde equilíbrio visual com acordo.

**Retomados:** Gora Bainha-de-Duas-Cores (`pessoa:xc:sobrenomes:1`).

**Continuidade doméstica:** [comunidade:lxvii:sobrenomes](../data/propostas/direito-de-ter-um-lar-pertencimento-ciclo67.json) — Pátio das duas linhagens (arranjo:lxvii:sobrenomes:1); Horta de fruto contestado (arranjo:lxvii:sobrenomes:2).

### Casa do Pátio Compartilhado

**ID:** `espaco:xci:sobrenomes:1` · **Categoria:** moradia · **Inspiração:** Casaco das Duas Bordas (`traje:xc:sobrenomes:1`).

**Silhueta:** Dois volumes desiguais voltados a um pátio, bordas rubras e azuis.

**Materiais candidatos:** Terra, pedra e madeira candidatas.

**Paleta:** #8F4E41 · #365D63 · #D2BB96

**Programa de ambientes**

1. Pátio
2. Sala A
3. Recanto reservado A
4. Sala B
5. Recanto reservado B

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Pátio"]
  Z2["2. Sala A"]
  Z3["3. Recanto reservado A"]
  Z4["4. Sala B"]
  Z5["5. Recanto reservado B"]
  Z1 --- Z2
  Z2 --- Z3
  Z1 --- Z4
  Z4 --- Z5
```

**Acesso candidato:** Cada núcleo decide acesso privado; pátio negociado.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Quem oferece ferramentas reivindica comando.

**Elemento descobrível condicional:** Duas plantas têm guardas privadas diferentes.

- Distinguir uso e contribuição
- Redesenhar
- Adiar acordo

### Casa de Reparos sem Brasão

**ID:** `espaco:xci:sobrenomes:2` · **Categoria:** oficina · **Inspiração:** Faixa sem Sobrenome (`traje:xc:sobrenomes:2`).

**Silhueta:** Dois frontões distintos, pórtico comum sem insígnia.

**Materiais candidatos:** Madeira e materiais inertes candidatos.

**Paleta:** #8F4E41 · #365D63 · #D2BB96

**Programa de ambientes**

1. Entrada
2. Mesa comum
3. Bancada A
4. Bancada B
5. Guarda comum

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Entrada"]
  Z2["2. Mesa comum"]
  Z3["3. Bancada A"]
  Z4["4. Bancada B"]
  Z5["5. Guarda comum"]
  Z1 --- Z2
  Z2 --- Z3
  Z2 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Uso negociado, sem título de terra.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Parente vincula ferramentas a sobrenome.

**Elemento descobrível condicional:** Registro de contribuição não decide herança.

- Mediar uso
- Separar guarda
- Manter disputa aberta

## Catedral do Limo Paciente

**Região:** Mar de Sangue · **Povos propostos:** Abissais marinhos e descendentes anfíbios em transformação · [Fonte anterior](../data/propostas/o-que-o-povo-veste-ciclo90.json).

**Projetista candidato:** Ulda Espiral-de-Arco (`pessoa:xci:limo:1`) — Abissal marinha, artista de volumes (proposta). Maneirismo: Desenha curvas abertas. Desejo: Criar espaço devocional sem voto obrigatório. Contradição: Desconfia de pedidos religiosos voluntários.

**Retomados:** Vorr Espiral-de-Pano (`pessoa:xc:limo:1`).


### Átrio das Volutas Imersas

**ID:** `espaco:xci:limo:1` · **Categoria:** religioso · **Inspiração:** Véu das Volutas Suspensas (`traje:xc:limo:1`).

**Silhueta:** Arcos espirais densos, abside irregular e fundo rubro sugerido.

**Materiais candidatos:** Rocha e suportes inertes; adequação ao meio desconhecida.

**Paleta:** #241F37 · #52646A · #9E5A58

**Programa de ambientes**

1. Limiar simbólico
2. Assembleia
3. Recanto devocional
4. Mesa de interpretações
5. Pausa

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Limiar simbólico"]
  Z2["2. Assembleia"]
  Z3["3. Recanto devocional"]
  Z4["4. Mesa de interpretações"]
  Z5["5. Pausa"]
  Z1 --- Z2
  Z2 --- Z3
  Z2 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Meio de acesso a verificar; devoção opcional.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Autoridade exige adesão religiosa para passagem.

**Elemento descobrível condicional:** Assembleia e devoção são funções distintas no esquema.

- Negociar acesso
- Representar encontro em outro meio
- Recusar voto

### Câmara das Duas Marés

**ID:** `espaco:xci:limo:2` · **Categoria:** moradia · **Inspiração:** Ornamento das Duas Marés (`traje:xc:limo:2`).

**Silhueta:** Volumes encaixados, face densa e face aberta.

**Materiais candidatos:** Rocha e divisórias candidatas, sem pressão ou vedação validadas.

**Paleta:** #241F37 · #52646A · #9E5A58

**Programa de ambientes**

1. Limiar
2. Área comum
3. Recanto privado
4. Guarda
5. Encontro em meio indefinido

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Limiar"]
  Z2["2. Área comum"]
  Z3["3. Recanto privado"]
  Z4["4. Guarda"]
  Z5["5. Encontro em meio indefinido"]
  Z1 --- Z2
  Z2 --- Z3
  Z3 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Não presume acesso anfíbio ou mudança entre ar e água.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Visitante exige escolher um habitat.

**Elemento descobrível condicional:** Duas versões do módulo não determinam meio.

- Consultar preferência
- Escolher representação
- Adiar encontro

## Conselho dos Corais Livres

**Região:** Águas Azuis · **Povos propostos:** Tritões e Sereias com autoridades separadas · [Fonte anterior](../data/propostas/o-que-o-povo-veste-ciclo90.json).

**Projetista candidato:** Tessa Ramo-de-Arco (`pessoa:xci:corais:1`) — Tritã, desenhista de espaços (proposta). Maneirismo: Traça ramos sem fechar o centro. Desejo: Criar recintos sem coral vivo. Contradição: Cautelosa até com matéria inerte.

**Retomados:** Lira Ramo-de-Veste (`pessoa:xc:corais:1`).


### Pavilhão dos Ramos Inertes

**ID:** `espaco:xci:corais:1` · **Categoria:** comunitario · **Inspiração:** Manto dos Ramos Livres (`traje:xc:corais:1`).

**Silhueta:** Volumes radiais interrompidos e centro aberto.

**Materiais candidatos:** Suportes minerais não vivos candidatos.

**Paleta:** #245C65 · #75B5AD · #E2A98A

**Programa de ambientes**

1. Limiar
2. Assembleia
3. Discussão
4. Apresentação
5. Espaço preservado

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Limiar"]
  Z2["2. Assembleia"]
  Z3["3. Discussão"]
  Z4["4. Apresentação"]
  Z5["5. Espaço preservado"]
  Z1 --- Z2
  Z2 --- Z3
  Z2 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Compatibilidade de meio a verificar.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Colecionador exige coral vivo no teto.

**Elemento descobrível condicional:** Modelo usa desenhos de ramos sem organismos.

- Substituir material
- Consultar afetados
- Abandonar intervenção

### Galeria da Roseta Aberta

**ID:** `espaco:xci:corais:2` · **Categoria:** cultural · **Inspiração:** Roseta dos Ramos Separados (`traje:xc:corais:3`).

**Silhueta:** Nove motivos em círculo descontínuo, sem recife construído.

**Materiais candidatos:** Representações inertes candidatas.

**Paleta:** #245C65 · #75B5AD · #E2A98A

**Programa de ambientes**

1. Limiar
2. Exposição
3. Mesa de composição
4. Guarda
5. Observação

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Limiar"]
  Z2["2. Exposição"]
  Z3["3. Mesa de composição"]
  Z4["4. Guarda"]
  Z5["5. Observação"]
  Z1 --- Z2
  Z2 --- Z3
  Z3 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Exposição por escolha do artista.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Organizador exige símbolo competitivo de todos.

**Elemento descobrível condicional:** Roseta independe de filiação.

- Oferecer variantes
- Separar mostra e torneio
- Recusar imposição

## O Ateliê das Máscaras Legíveis

**Região:** Shadar · **Povos propostos:** Costureiras subjugadas, figurinistas e especialistas em glamour · [Fonte anterior](../data/propostas/o-que-o-povo-veste-ciclo90.json).

**Projetista candidato:** Nira Avesso-de-Arco (`pessoa:xci:mascaras:1`) — Humana subjugada, desenhista de interiores (proposta). Maneirismo: Mostra o bastidor primeiro. Desejo: Criar lugar de trabalho fora da lógica da corte. Contradição: Subestima censura.

**Retomados:** Sena Avesso-de-Seda (`pessoa:xc:mascaras:1`).


### Solar da Lua de Veludo

**ID:** `espaco:xci:mascaras:1` · **Categoria:** prestigio · **Inspiração:** Traje da Lua de Veludo (`traje:xc:mascaras:1`).

**Silhueta:** Fachada alongada, arcos ogivais assimétricos, violeta e dourado.

**Materiais candidatos:** Pedra, tecido e revestimentos candidatos.

**Paleta:** #291F38 · #BDA36C · #9C445E

**Programa de ambientes**

1. Pórtico
2. Audiência
3. Galeria de aparato
4. Antecâmara de trabalho
5. Recanto reservado

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Pórtico"]
  Z2["2. Audiência"]
  Z3["3. Galeria de aparato"]
  Z4["4. Antecâmara de trabalho"]
  Z5["5. Recanto reservado"]
  Z1 --- Z2
  Z2 --- Z3
  Z2 --- Z4
  Z4 --- Z5
```

**Acesso candidato:** Acesso e autoridade não homologados.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Patrono quer relegar trabalhadores à entrada de serviço.

**Elemento descobrível condicional:** A planta evidencia contraste entre representação e bastidor.

- Discutir circulação digna
- Redesenhar separação
- Recusar protocolo

### Ateliê do Avesso Visível

**ID:** `espaco:xci:mascaras:2` · **Categoria:** oficina · **Inspiração:** Veste do Avesso Assinado (`traje:xc:mascaras:2`).

**Silhueta:** Volumes compactos, emendas aparentes e vitrine assimétrica.

**Materiais candidatos:** Madeira, pedra e tecido candidatos.

**Paleta:** #291F38 · #BDA36C · #9C445E

**Programa de ambientes**

1. Recepção
2. Mesa de desenho
3. Costura
4. Guarda de autoria
5. Pausa

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Recepção"]
  Z2["2. Mesa de desenho"]
  Z3["3. Costura"]
  Z4["4. Guarda de autoria"]
  Z5["5. Pausa"]
  Z1 --- Z2
  Z2 --- Z3
  Z3 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Autoria reservada, descanso não condicionado a favor.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Patrono quer controlar o recanto de pausa.

**Elemento descobrível condicional:** Pausa ligada à mesa comum, não ao gabinete.

- Separar descanso de autorização
- Proteger autoria
- Adiar proposta

## As Forjas de Cinza Fria

**Região:** Thargrid · **Povos propostos:** Gigantes do fogo e anões metalúrgicos propostos, trabalhadores de outras linhagens · [Fonte anterior](../data/propostas/servicos-invisiveis-infraestrutura-ciclo72.json).

**Projetista candidato:** Bera Cinza-de-Arco (`pessoa:xci:forjas:1`) — Anã, projetista de oficinas (proposta). Maneirismo: Marca necessidades antes de paredes. Desejo: Separar repouso de trabalho. Contradição: Quer resolver tudo numa planta.

**Retomados:** Dorma Cinza-da-Válvula (`pessoa:lxxii:forjas:1`); Havron Malha-Curta (`pessoa:lxxii:forjas:2`).

**Continuidade doméstica:** [comunidade:lxiv:forjas](../data/propostas/vida-domestica-cavernas-thargrid-ciclo64.json) — Oficinas de metalurgia têm trabalhadores e famílias de diferentes tamanhos; o lugar de trabalho não vira automaticamente dormitório de aprendizes. A distinção entre jornada, descanso e cuidado pode ser um direito disputado..

### Oficina do Ar Não Medido

**ID:** `espaco:xci:forjas:1` · **Categoria:** oficina · **Inspiração:** Marcação do Ar Disputado (`espaco:lxxii:forjas:1`).

**Silhueta:** Volumes pesados separados por área de inspeção abstrata, sem dutos.

**Materiais candidatos:** Pedra e metal candidatos, sem especificação térmica.

**Paleta:** A definir.

**Programa de ambientes**

1. Limiar
2. Planejamento
3. Trabalho condicional
4. Inspeção
5. Guarda de peças

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Limiar"]
  Z2["2. Planejamento"]
  Z3["3. Trabalho condicional"]
  Z4["4. Inspeção"]
  Z5["5. Guarda de peças"]
  Z1 --- Z2
  Z2 --- Z3
  Z2 --- Z4
  Z3 --- Z5
```

**Acesso candidato:** Trabalho depende de condições verificadas.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Mestre quer alojar aprendizes junto ao trabalho.

**Elemento descobrível condicional:** Repouso fica fora do módulo.

- Rever uso
- Exigir avaliação do meio
- Não instalar

### Casa do Turno Encerrado

**ID:** `espaco:xci:forjas:2` · **Categoria:** moradia · **Inspiração:** Banco da Escória com Origem (`espaco:lxxii:forjas:2`).

**Silhueta:** Volume doméstico compacto, recanto visualmente separado.

**Materiais candidatos:** Rocha e divisórias candidatas, sem isolamento validado.

**Paleta:** A definir.

**Programa de ambientes**

1. Soleira
2. Convivência
3. Repouso
4. Guarda pessoal
5. Mesa de cuidado

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Soleira"]
  Z2["2. Convivência"]
  Z3["3. Repouso"]
  Z4["4. Guarda pessoal"]
  Z5["5. Mesa de cuidado"]
  Z1 --- Z2
  Z2 --- Z3
  Z3 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Sem acesso real à forja definido.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Mestre transforma cama em favor condicionado à jornada.

**Elemento descobrível condicional:** Maquete distingue repouso e bancada.

- Separar moradia e serviço
- Negociar acesso
- Proteger recusa

## Pouso da Panela Retornada

**Região:** Grama-Cortada · **Povos propostos:** Hobbits anfitriões, cozinheiros e viajantes ocasionais · [Fonte anterior](../data/propostas/servicos-invisiveis-infraestrutura-ciclo72.json).

**Projetista candidato:** Bela Tacho-de-Viga (`pessoa:xci:panela:1`) — Hobbit, desenhista de pousos (proposta). Maneirismo: Começa pelo banco. Desejo: Criar hospedagem sem exaurir anfitriões. Contradição: Esquece guardas.

**Retomados:** Lina Cesto-Lavado (`pessoa:lxxii:panela:1`); Nebo Banco-Torto (`pessoa:lxxii:panela:2`).


### Pousada das Duas Soleiras

**ID:** `espaco:xci:panela:1` · **Categoria:** hospitalidade · **Inspiração:** Mesa do que Ainda Pode Ser Usado (`espaco:lxxii:panela:1`).

**Silhueta:** Fachada arredondada, dois volumes e motivos de panela.

**Materiais candidatos:** Madeira, argila e tecido candidatos.

**Paleta:** A definir.

**Programa de ambientes**

1. Entrada
2. Recepção
3. Convivência
4. Quarto de visitante
5. Guarda do anfitrião

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Entrada"]
  Z2["2. Recepção"]
  Z3["3. Convivência"]
  Z4["4. Quarto de visitante"]
  Z5["5. Guarda do anfitrião"]
  Z1 --- Z2
  Z2 --- Z3
  Z2 --- Z4
  Z3 --- Z5
```

**Acesso candidato:** Hospedagem por acordo, guarda privada.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Visitante exige acesso a pertences.

**Elemento descobrível condicional:** Quarto de visita separado da guarda pessoal.

- Consultar anfitrião
- Oferecer outro encontro
- Recusar acesso

### Salão da Panela em Repouso

**ID:** `espaco:xci:panela:2` · **Categoria:** hospitalidade · **Inspiração:** Pátio do Descanso dos Cozinheiros (`espaco:lxxii:panela:2`).

**Silhueta:** Beirais baixos, mesas e nichos laterais.

**Materiais candidatos:** Madeira e suportes inertes candidatos.

**Paleta:** A definir.

**Programa de ambientes**

1. Entrada
2. Encontro
3. Preparação condicional
4. Pausa de trabalhadores
5. Guarda de utensílios

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Entrada"]
  Z2["2. Encontro"]
  Z3["3. Preparação condicional"]
  Z4["4. Pausa de trabalhadores"]
  Z5["5. Guarda de utensílios"]
  Z1 --- Z2
  Z2 --- Z3
  Z3 --- Z5
  Z2 --- Z4
```

**Acesso candidato:** Alimentos, água e fogo não confirmados.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Freguês exige atendimento durante pausa.

**Elemento descobrível condicional:** Pausa é função própria.

- Negociar horários
- Oferecer encontro sem comida
- Encerrar atendimento

## Porto da Trégua Quebrada

**Região:** Ilhas da Costa Sul · **Povos propostos:** Tortles, Tabaxis e famílias de marinheiros sem lealdade única · [Fonte anterior](../data/propostas/servicos-invisiveis-infraestrutura-ciclo72.json).

**Projetista candidato:** Tora Casco-de-Viga (`pessoa:xci:porto:1`) — Tortle, desenhista marítimo (proposta). Maneirismo: Separa terra e água no papel. Desejo: Criar encontro sem prometer embarque. Contradição: Confunde vista imaginária e sítio.

**Retomados:** Nerka Vela-Curta (`pessoa:lxxii:porto:1`); Liri Areia-Marcada (`pessoa:lxxii:porto:2`).


### Casa do Banco de Retorno

**ID:** `espaco:xci:porto:1` · **Categoria:** hospitalidade · **Inspiração:** Bancada do Cabo que Ainda Serve (`espaco:lxxii:porto:1`).

**Silhueta:** Frontão irregular, pórtico amplo e velas de giz.

**Materiais candidatos:** Madeira e pedra candidatas.

**Paleta:** A definir.

**Programa de ambientes**

1. Limiar
2. Recepção
3. Sala de relatos
4. Quarto reservado
5. Guarda

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Limiar"]
  Z2["2. Recepção"]
  Z3["3. Sala de relatos"]
  Z4["4. Quarto reservado"]
  Z5["5. Guarda"]
  Z1 --- Z2
  Z2 --- Z3
  Z2 --- Z4
  Z4 --- Z5
```

**Acesso candidato:** Não indica porto operante ou rota.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Mercador exige depoimento em troca de abrigo.

**Elemento descobrível condicional:** Banco de relatos pode ficar vazio.

- Separar relato e abrigo
- Preservar privacidade
- Recusar troca

### Mercado das Velas Desenhadas

**ID:** `espaco:xci:porto:2` · **Categoria:** mercado · **Inspiração:** Praça do Detrito Não Reclamado (`espaco:lxxii:porto:2`).

**Silhueta:** Módulos em forma de velas, sem cais desenhado.

**Materiais candidatos:** Tecido e madeira candidatos.

**Paleta:** A definir.

**Programa de ambientes**

1. Limiar
2. Ofertas
3. Avaliação
4. Guarda condicional
5. Mesa de divergências

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Limiar"]
  Z2["2. Ofertas"]
  Z3["3. Avaliação"]
  Z4["4. Guarda condicional"]
  Z5["5. Mesa de divergências"]
  Z1 --- Z2
  Z2 --- Z3
  Z3 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Não presume venda ou mercadoria.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Vendedor alega licença marítima por desenho.

**Elemento descobrível condicional:** Maquete não contém canal ou cais.

- Distinguir símbolo de licença
- Verificar origem
- Suspender negociação

## O Tribunal das Pupilas Viradas

**Região:** Mar de Sangue · **Povos propostos:** Kuo-Toa com diferentes facções de fé · [Fonte anterior](../data/propostas/o-que-o-povo-le-ciclo87.json).

**Projetista candidato:** Kru Olho-de-Arco (`pessoa:xci:pupilas:1`) — Kuo-Toa, desenhista de salas (proposta). Maneirismo: Orienta olhos em direções distintas. Desejo: Criar reunião sem fé compulsória. Contradição: Transforma desacordo em debate.

**Retomados:** Grell Olho-de-Página (`pessoa:lxxxvii:pupilas:1`).


### Tribunal dos Reflexos Incompletos

**ID:** `espaco:xci:pupilas:1` · **Categoria:** administrativo · **Inspiração:** O Olho que Processou o Próprio Reflexo (`obra:lxxxvii:pupilas:1`).

**Silhueta:** Volumes concêntricos interrompidos e nichos de olhos.

**Materiais candidatos:** Rocha e suportes inertes candidatos.

**Paleta:** A definir.

**Programa de ambientes**

1. Limiar
2. Assembleia
3. Mesa de versões
4. Recanto reservado
5. Pausa

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Limiar"]
  Z2["2. Assembleia"]
  Z3["3. Mesa de versões"]
  Z4["4. Recanto reservado"]
  Z5["5. Pausa"]
  Z1 --- Z2
  Z2 --- Z3
  Z3 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Sem competência jurídica ou meio confirmado.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Facção quer usar posição como prova de fé.

**Elemento descobrível condicional:** Não há lugar de condenado no esquema.

- Oferecer disposição alternativa
- Separar fé e relato
- Adiar encontro

### Santuário do Olho sem Pupila

**ID:** `espaco:xci:pupilas:2` · **Categoria:** religioso · **Inspiração:** O Chapéu das Mil Respostas (`obra:lxxxvii:pupilas:2`).

**Silhueta:** Arco circular incompleto, cavidade escura pictórica.

**Materiais candidatos:** Rocha e ornamentos inertes candidatos.

**Paleta:** A definir.

**Programa de ambientes**

1. Limiar
2. Encontro
3. Recanto devocional
4. Mesa de imagens
5. Pausa

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Limiar"]
  Z2["2. Encontro"]
  Z3["3. Recanto devocional"]
  Z4["4. Mesa de imagens"]
  Z5["5. Pausa"]
  Z1 --- Z2
  Z2 --- Z3
  Z2 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Rito opcional, sem milagre confirmado.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Pregador alega que arquitetura comprova sua leitura.

**Elemento descobrível condicional:** Motivo é inspiração de fábula.

- Comparar leituras
- Separar arte e culto
- Recusar adesão

## O Conclave das Letras Rasuradas

**Região:** Garganta · **Povos propostos:** Gnomos arqueólogos, humanos copistas e guardiões espirituais propostos · [Fonte anterior](../data/propostas/o-que-o-povo-le-ciclo87.json).

**Projetista candidato:** Nela Margem-de-Viga (`pessoa:xci:rasuras:1`) — Gnoma, desenhista de arquivos (proposta). Maneirismo: Deixa lacunas nas maquetes. Desejo: Conciliar dúvida e consulta. Contradição: Cataloga até rascunhos privados.

**Retomados:** Vira Margem-de-Lua (`pessoa:lxxxvii:rasuras:1`).


### Biblioteca das Três Mãos

**ID:** `espaco:xci:rasuras:1` · **Categoria:** arquivo · **Inspiração:** O Manuscrito da Terceira Mão (`obra:lxxxvii:rasuras:1`).

**Silhueta:** Volumes paralelos, margens de pedra desenhadas.

**Materiais candidatos:** Madeira, pedra e suportes de registro candidatos.

**Paleta:** A definir.

**Programa de ambientes**

1. Limiar
2. Consulta
3. Comparação
4. Guarda autorizada
5. Discussão

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Limiar"]
  Z2["2. Consulta"]
  Z3["3. Comparação"]
  Z4["4. Guarda autorizada"]
  Z5["5. Discussão"]
  Z1 --- Z2
  Z2 --- Z3
  Z3 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Acervo e alfabetização não presumidos.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Patrono exige preencher lacunas como fato.

**Elemento descobrível condicional:** Excerto literário marcado como ficção.

- Preservar lacunas
- Comparar versões
- Retirar texto mal rotulado

### Casa das Margens Reservadas

**ID:** `espaco:xci:rasuras:2` · **Categoria:** arquivo · **Inspiração:** Pequeno Tratado da Palavra Ausente (`obra:lxxxvii:rasuras:2`).

**Silhueta:** Pequenas câmaras com linhas interrompidas.

**Materiais candidatos:** Pedra e divisórias candidatas.

**Paleta:** A definir.

**Programa de ambientes**

1. Limiar
2. Mesa de leitura
3. Guarda de versões
4. Recanto de cópia
5. Discussão

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Limiar"]
  Z2["2. Mesa de leitura"]
  Z3["3. Guarda de versões"]
  Z4["4. Recanto de cópia"]
  Z5["5. Discussão"]
  Z1 --- Z2
  Z2 --- Z3
  Z2 --- Z4
  Z4 --- Z5
```

**Acesso candidato:** Consulta e reprodução têm autorizações distintas.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Copista quer publicar identidades sem autorização.

**Elemento descobrível condicional:** Modelo separa guarda e cópia sem mecanismos confirmados.

- Consultar autores
- Propor variante anônima autorizada
- Não divulgar

## As Salas do Favor Não Pago

**Região:** Shadar · **Povos propostos:** Nobres shadow fey, servidores e requerentes · [Fonte anterior](../data/propostas/o-que-o-povo-le-ciclo87.json).

**Projetista candidato:** Arel Broche-de-Arco (`pessoa:xci:favor:1`) — Shadow fey, desenhista de residências (proposta). Maneirismo: Compara entradas comuns e solenes. Desejo: Reduzir humilhação de requerentes. Contradição: Ainda valoriza hierarquia estética.

**Retomados:** Ema Bainha-de-Letra (`pessoa:lxxxvii:favor:1`).


### Palacete das Reverências Longas

**ID:** `espaco:xci:favor:1` · **Categoria:** prestigio · **Inspiração:** Carta a um Senhor que Nunca Responde (`obra:lxxxvii:favor:1`).

**Silhueta:** Fachada alta, pórticos sucessivos e ornamentação alongada.

**Materiais candidatos:** Pedra, metal decorativo e tecido candidatos.

**Paleta:** A definir.

**Programa de ambientes**

1. Limiar
2. Espera
3. Audiência
4. Galeria de aparato
5. Antecâmara de servidores

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Limiar"]
  Z2["2. Espera"]
  Z3["3. Audiência"]
  Z4["4. Galeria de aparato"]
  Z5["5. Antecâmara de servidores"]
  Z1 --- Z2
  Z2 --- Z3
  Z3 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Sem protocolo jurídico confirmado.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Nobre quer transformar espera em reverência obrigatória.

**Elemento descobrível condicional:** Uma alternativa de disposição elimina eixo cerimonial compulsório.

- Propor acesso comum
- Separar audiência e favor
- Desistir da encomenda

### Casa do Favor Recusável

**ID:** `espaco:xci:favor:2` · **Categoria:** comunitario · **Inspiração:** A Aritmética da Gratidão (`obra:lxxxvii:favor:2`).

**Silhueta:** Duas salas visualmente equivalentes, pórtico sem brasão.

**Materiais candidatos:** Madeira e pedra candidatas.

**Paleta:** A definir.

**Programa de ambientes**

1. Limiar
2. Conversa comum
3. Recanto reservado
4. Mesa de propostas
5. Pausa

**Diagrama de adjacências (Mermaid, sem escala):**

```mermaid
graph TD
  Z1["1. Limiar"]
  Z2["2. Conversa comum"]
  Z3["3. Recanto reservado"]
  Z4["4. Mesa de propostas"]
  Z5["5. Pausa"]
  Z1 --- Z2
  Z2 --- Z3
  Z2 --- Z4
  Z2 --- Z5
```

**Acesso candidato:** Recusa possível; sem contrato estabelecido.

**Verificar antes de uso:** Disponibilidade e origem de materiais; Compatibilidade do ambiente, manutenção e acesso; Acordo entre usuários e trabalhadores.

**Gancho:** Patrono exige promessa escrita de visitante.

**Elemento descobrível condicional:** Maquete admite conversa sem mesa de propostas.

- Separar conversa e promessa
- Consultar participantes
- Encerrar

## Verificação estrutural

32 grafos conectados, cada qual com cinco zonas, sem arestas duplicadas ou referências a zonas inexistentes. 130 adjacências verificadas. Isso não comprova viabilidade, acessibilidade física ou segurança.

## Princípios

- Grafo funcional não é planta cartográfica ou projeto executivo.
- Adjacência não comprova passagem, porta, corredor ou rota externa.
- Distinguir fachada, função, acesso, trabalho e propriedade.
- Não inferir estabilidade, pressão, vedação, ventilação, incêndio, iluminação, água, energia ou acústica.
- Não presumir capacidade, dimensão, custo ou população.
- Não incorporar organismos vivos ou seres sapientes como materiais; preferir representação inerte.
- Não presumir anatomia, metabolismo, meio respiratório ou acesso entre ar e água.
- Separar descanso, cuidado e guarda privada de obrigação laboral ou religiosa.
- Preservar privacidade de refúgios e trabalhadores subjugados.
- Abissais marinhos distintos de demônios; mortos conscientes distintos do exército de Damaris até decisão.
- Não homologar instituição, mercado, templo, arquivo ou oficina operante.
- Não exportar mapas, tiles, assets ou efeitos automaticamente.

## Limites

- Não equiparar sistemas propostos a infraestrutura construída, funcional, segura, testada ou mantida.
- Nenhum dado quantitativo de volume, capacidade, temperatura, potabilidade, corrente, qualidade ou durabilidade foi inferido.
- Não criar dutos, redes de saneamento, energia, cais, cisternas, fontes, canais, galerias, rotas ou mercados por descrição.
- Não tratar água de irrigação purificada em Portomonte como água adequada ao consumo.
- Não atribuir efeitos de neutralização de contaminantes a fungos, água do mar, cinzas ou magia não documentada.
- Não definir metabolismo, comunicação universal ou extração consentida de corais, polvos, miconídeos e demais seres sapientes.
- Não confundir Abismo demoníaco com habitantes abissais marinhos ou outras cosmologias.
- Nenhum incêndio, desastre, despejo, colapso, contaminação ou resgate ocorreu retroativamente.
- Todas as comunidades e personagens continuam candidatos, sem alteração de mapa, cânone, criaturas ou campanhas.
- Não expor identidades, rotas de refugiados nem segredos de Gualápolis, Ulorian, Jorou, Lança e Arquivo.
- O Tarô temporal importado de Peren é interpretativo, não calendário de turnos, inspeções ou marés.
- A priorização por necessidade não elimina consulta a trabalhadores, moradores e pessoas afetadas.
- Nenhum tribunal ou lei de sucessão unificada para toda a Carcaça.
- Nenhum parentesco biológico entre novos personagens e retomados foi homologado.
- Não presumir criança órfã ou desaparecimento de parentes.
- Não definir idade de maturidade, calendário escolar, regime de guarda ou herança obrigatória por espécie.
- Direito de uso, propriedade e contribuição de trabalho são reivindicações diferentes, não resultados prévios.
- Nenhuma área, produção, rota, conexão física, fonte hídrica, população ou titularidade de terra comprovada.
- A Casa dos Dois Sobrenomes é proposta XLIX e LIV, não cidade consolidada.
- O Refúgio de Garganta não é dependência do templo corrompido.
- Os pactos feéricos podem importar, mas não receberam nova força mágica aqui.
- Não obrigar jovens a servir como pagamento por atos ancestrais.
- Conflitos não ocorreram e desfechos permanecem abertos.
- Não revelar cosmologia primordial ou segredos das campanhas.
- A existência canônica de galerias, cidades e clãs anões não comprova qualquer infraestrutura particular aqui descrita.
- Gigantes de pedra canônicos e elementais minerais propostos não são equivalentes.
- Necessidades biológicas de elementais minerais ainda não são conhecidas; necessidades de visitantes orgânicos não são assumidas como iguais.
- Não presumir que fonte de água é potável, que cavidade tem ventilação adequada ou que um fungo é comestível.
- Nenhum cômodo candidato representa bairro novo ou coordenada no atlas.
- Nenhum número de moradores, consumo, taxa de ar, incidência de doenças ou ciclo de vida foi inventado.
- Trabalho de cuidado não implica submissão a clã, gênero, espécie ou juramento; papéis sociais são passíveis de disputa.
- Nenhuma visita entre comunidades, transporte, passagem ou evento ocorreu.
- Não revelar a história de Kindau ou os segredos de Gualápolis, Jorou, Ulorian e a Lança.
- Grafos de cinco zonas são módulos conceituais para futuros mapas, não plantas dimensionadas, entradas reais ou instruções construtivas.
- Não estabelecer estruturas subaquáticas habitáveis, escavações, fundações, isolamento, saneamento, ventilação ou instalações operacionais.
- Nenhum acesso, propriedade, material, capacidade, construção, manutenção, evento ou asset confirmado.

## Próximo recorte

Ciclo XCII sugerido: O que o povo guarda — interiores e cultura material doméstica: móveis, recipientes, iluminação conceitual, objetos de trabalho, decoração, armazenamento e pertences pessoais, com arranjos de ambientes, relações de uso e ganchos de descoberta; sem homologar fabricação, estoques, recursos, propriedades ou mecanismos.
