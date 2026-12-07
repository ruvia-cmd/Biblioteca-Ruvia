### 10.1 Visão Geral

Este capítulo dá ao Narrador e aos jogadores as regras para pousar em mundos desconhecidos, atravessá-los, sobreviver a eles e voltar com algo que valha a viagem. O tom é **equilibrado**: os recursos importam e o ambiente cobra preço, mas a contabilidade fica em níveis simples, não em planilhas.

### Escalas

| Escala          | O que cobre                                                       | Regras                                             |
| --------------- | ----------------------------------------------------------------- | -------------------------------------------------- |
| Setor e sistema | Viagem entre estrelas e entre planetas                            | Capítulo 9 (dobra, combustível, faixas de alcance) |
| Corpo celeste   | Um planeta, lua, asteroide, estação ou megaestrutura              | Gerador da seção 10.2                              |
| Região          | A área explorada em um corpo celeste, dividida em hexágonos       | Seções 10.3 a 10.8                                 |
| Local           | Um ponto específico: uma caverna, uma sala de ruína, uma clareira | Regras normais de cena e de combate                |

### O mapa de hexágonos

A região explorada é representada por um mapa de hexágonos. **Cada hexágono tem 10 km de lado a lado.** O Narrador pode preparar o mapa com antecedência ou gerá-lo durante o jogo, hexágono a hexágono (seção 10.3).

Cada hexágono tem:

- **Bioma:** um dos 10 biomas da seção 10.2.
- **Terreno:** Aberto, Difícil ou Intransponível (sem veículo ou equipamento adequado).
- **Nível de perigo:** Seguro, Moderado, Hostil ou Letal. Ele define o tamanho do Relógio de Perigo enquanto o grupo estiver ali.
- **Conteúdo:** o que existe para ser encontrado (um depósito, uma ruína, um ninho, nada). O conteúdo só é revelado com a ação Explorar.

### Cenas de exploração

A unidade de tempo da exploração é a **cena de exploração**, que representa cerca de **4 horas** de atividade. Um dia planetário padrão tem **4 cenas de exploração** e um período de descanso. Mundos com dias muito longos ou muito curtos mudam a luz, não a quantidade de cenas: depois de 4 cenas sem acampar, o grupo está forçando o ritmo (seção 10.5, Exaustão).

Em cada cena de exploração, **cada personagem escolhe uma ação de exploração** (seção 10.3). Não há papéis fixos: cada um age livremente. Se o grupo se deslocar, todos os que viajam juntos gastam a cena viajando.

Quando algo acontece (um encontro, uma armadilha, uma ruína), o jogo sai da cena de exploração e entra em uma **cena comum**, com as regras normais de turnos e rodadas. Ao fim dela, a exploração continua de onde parou. Uma cena comum que dure mais de alguns minutos de jogo consome a cena de exploração em que aconteceu.

### Relógio de Perigo

O **Relógio de Perigo** mede a atenção que o grupo está atraindo do mundo ao redor. Ele é um contador com uma quantidade de segmentos que depende do nível de perigo do hexágono em que o grupo está:

| Nível de perigo | Segmentos |
| --------------- | --------- |
| Seguro          | 8         |
| Moderado        | 6         |
| Hostil          | 4         |
| Letal           | 3         |

**O que enche o relógio:**

| Evento                                                                                                                                           | Segmentos                  |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------- |
| Fim de cada cena de exploração                                                                                                                   | +1                         |
| Entrar em um hexágono de nível de perigo maior que o atual                                                                                       | +1                         |
| Ação barulhenta ou chamativa (combate, explosivos, voo de veículo em baixa altitude, coleta de recursos, Protocolo com a desvantagem Sinalizado) | +1 por cena em que ocorrer |
| 1 natural em um teste de ação de exploração                                                                                                      | +1                         |
| Sinal Fantasma (Sobrecarga, capítulo 8)                                                                                                          | +2                         |

**O que esvazia o relógio:**

| Evento                                                     | Segmentos |
| ---------------------------------------------------------- | --------- |
| Ação Ocultar Rastro bem-sucedida (seção 10.3)              | −1        |
| Acampar com sucesso em local escondido                     | −1        |
| Resolver o encontro disparado pelo relógio                 | volta a 0 |
| Entrar em um hexágono de nível de perigo menor que o atual | -1        |

O relógio nunca fica abaixo de 0, e cada fonte de redução só vale uma vez por cena de exploração.

**Quando o relógio enche,** o Narrador dispara um **encontro** imediatamente, rolando na tabela de encontros do bioma (seção 10.3) ou escolhendo um. Depois que o encontro for resolvido (vencido, evitado ou contornado), o relógio volta a 0. Se o grupo mudar para um hexágono com menos segmentos e o relógio já estiver acima do novo máximo, o encontro dispara assim que o grupo entrar.

**O relógio é público.** Os jogadores sempre sabem quantos segmentos estão preenchidos. A tensão vem de decidir se vale a pena coletar mais um depósito ou recuar.

### 10.2 Gerador de Corpos Celestes

O gerador cria um corpo celeste em 10 passos. Role na ordem: alguns resultados modificam os seguintes. Se uma combinação ficar incoerente, o Narrador ajusta o resultado mais recente; a seção "Regras de coerência" no fim lista os casos mais comuns.

As intensidades citadas (Leve, Moderada, Severa e Extrema) são as dos perigos ambientais da seção 10.5.

### Passo 1 — Tipo de corpo (d20)

| d20   | Tipo                                          | Observação                                                                                |
| ----- | --------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 1–10  | Planeta rochoso                               | Siga todos os passos.                                                                     |
| 11–14 | Lua de gigante gasoso                         | Siga todos os passos com −1 no Tamanho. O gigante gasoso em si tem regras na seção 10.10. |
| 15–16 | Asteroide ou cinturão                         | Use a seção 10.10. Atmosfera: Nenhuma.                                                    |
| 17–18 | Estação ou naufrágio                          | Use a seção 10.10. Pule os passos 2 a 8.                                                  |
| 19    | Planeta rochoso com ruína ancestral garantida | Siga todos os passos e gere uma ruína (seção 10.9) em um hexágono à escolha do Narrador.  |
| 20    | Megaestrutura                                 | Use a seção 10.10.                                                                        |

### Passo 2 — Tamanho (d6)

| d6  | Tamanho   | Região explorável típica | Modificador de Gravidade |
| --- | --------- | ------------------------ | ------------------------ |
| 1   | Minúsculo | 7 hexágonos              | −4                       |
| 2   | Pequeno   | 19 hexágonos             | −2                       |
| 3–4 | Médio     | 37 hexágonos             | 0                        |
| 5   | Grande    | 61 hexágonos             | +2                       |
| 6   | Gigante   | 91 hexágonos             | +4                       |

A região explorável é a área que o grupo realisticamente percorre em uma expedição, não o planeta inteiro. Um planeta pode ter várias regiões.

### Passo 3 — Gravidade (d20 + modificador de Tamanho)

| Resultado  | Gravidade   | Perigo                       |
| ---------- | ----------- | ---------------------------- |
| 3 ou menos | Muito baixa | Gravidade alterada, Moderada |
| 4–8        | Baixa       | Gravidade alterada, Leve     |
| 9–15       | Padrão      | Nenhum                       |
| 16–19      | Alta        | Gravidade alterada, Moderada |
| 20 ou mais | Muito alta  | Gravidade alterada, Severa   |

### Passo 4 — Atmosfera (d20)

| d20   | Atmosfera  | Perigo                                                  |
| ----- | ---------- | ------------------------------------------------------- |
| 1–3   | Nenhuma    | Vácuo, Severa                                           |
| 4–6   | Rarefeita  | Vácuo, Leve (ar insuficiente)                           |
| 7–12  | Respirável | Nenhum                                                  |
| 13–14 | Densa      | Gravidade alterada, Leve (pressão)                      |
| 15–17 | Tóxica     | Atmosfera tóxica, Moderada                              |
| 18–19 | Corrosiva  | Atmosfera corrosiva, Severa                             |
| 20    | Exótica    | Role de novo e acrescente Interferência ancestral, Leve |

### Passo 5 — Temperatura (d20)

Se a atmosfera for Nenhuma ou Rarefeita, role 2d20 e fique com o resultado mais distante de 10.

| d20   | Temperatura | Perigo         |
| ----- | ----------- | -------------- |
| 1–2   | Criogênica  | Frio, Extrema  |
| 3–5   | Congelante  | Frio, Severa   |
| 6–8   | Fria        | Frio, Leve     |
| 9–12  | Temperada   | Nenhum         |
| 13–15 | Quente      | Calor, Leve    |
| 16–18 | Escaldante  | Calor, Severa  |
| 19–20 | Infernal    | Calor, Extrema |

### Passo 6 — Clima (d20)

Atmosfera Nenhuma: o clima é sempre Estável.

| d20   | Clima                  | Efeito                                                                                                                                                                             |
| ----- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1–7   | Estável                | Nenhum                                                                                                                                                                             |
| 8–12  | Ventoso                | Veículos aéreos sofrem −2 em Pilotagem.                                                                                                                                            |
| 13–16 | Tempestades frequentes | No início de cada dia, role 1d6: com 1–2, há Tempestade Moderada nas 2 primeiras cenas.                                                                                            |
| 17–19 | Tempestades violentas  | No início de cada dia, role 1d6: com 1–3, há Tempestade Severa nas 2 primeiras cenas.                                                                                              |
| 20    | Clima anômalo          | Fenômenos sem explicação (chuva de vidro, nevoeiro magnético, relâmpagos sem nuvens). No início de cada dia, role 1d6: com 1, Interferência ancestral Moderada durante o dia todo. |

### Passo 7 — Hidrosfera (d6)

| d6  | Hidrosfera | Efeito                                                                                                                              |
| --- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Árida      | Sem água líquida. Suprimentos não podem ser reabastecidos localmente.                                                               |
| 2   | Escassa    | Água só em poços, cavernas ou gelo.                                                                                                 |
| 3–4 | Moderada   | Rios, lagos e mares.                                                                                                                |
| 5   | Oceânica   | 80% ou mais da superfície coberta. Metade dos hexágonos são do bioma Arquipélago.                                                   |
| 6   | Exótica    | Líquidos não aquosos (metano, metal fundido, ácido). Não podem ser bebidos e contam como terreno Intransponível sem veículo selado. |

### Passo 8 — Vida (d20)

Atmosfera Nenhuma ou Temperatura Criogênica ou Infernal: −5 no resultado.

| d20        | Vida                  | Efeito                                                                                           |
| ---------- | --------------------- | ------------------------------------------------------------------------------------------------ |
| 4 ou menos | Nenhuma               | Encontros só com máquinas, guardiões ancestrais ou outros visitantes.                            |
| 5–8        | Microbiana            | Esporos e Patógenos, Leve, em todo bioma com água.                                               |
| 9–12       | Flora simples         | Recursos orgânicos comuns. Pouca fauna.                                                          |
| 13–17      | Ecossistema completo  | Fauna e flora variadas. Use a tabela de encontros completa.                                      |
| 18–19      | Ecossistema agressivo | Como acima, e o nível de perigo de todos os hexágonos sobe um passo (máximo Letal).              |
| 20         | Vida inteligente      | Uma espécie nativa com cultura própria, em qualquer estágio tecnológico, definida pelo Narrador. |

### Passo 9 — Riqueza de recursos (d20)

| d20   | Riqueza     | Depósitos (seção 10.7)                                                     |
| ----- | ----------- | -------------------------------------------------------------------------- |
| 1–4   | Pobre       | 1 depósito a cada 5 hexágonos                                              |
| 5–14  | Comum       | 2 depósitos a cada 4 hexágonos                                             |
| 15–18 | Rica        | 3 depósitos a cada 3 hexágonos                                             |
| 19–20 | Excepcional | 4 depósitos a cada 2 hexágonos, e um deles é de recurso especial garantido |

### Passo 10 — Segredo (d20)

Todo corpo celeste esconde algo. O segredo não é revelado ao gerar: ele é descoberto em jogo e vale Pontos de Descoberta (seção 10.8).

| d20 | Segredo                                                                                     |
| --- | ------------------------------------------------------------------------------------------- |
| 1   | Nenhum segredo relevante: o mundo é exatamente o que parece.                                |
| 2   | Uma expedição anterior desapareceu aqui. O acampamento dela está em algum hexágono.         |
| 3   | Uma corporação está minerando ilegalmente e não quer testemunhas.                           |
| 4   | O planeta é artificial ou foi terraformado pelos Antigos.                                   |
| 5   | Uma ruína ancestral enterrada (seção 10.9).                                                 |
| 6   | Uma criatura Portadora de Snippet (capítulo 13) habita a região.                            |
| 7   | O núcleo do planeta emite um sinal regular, como um batimento.                              |
| 8   | Uma nave de facção caiu aqui com carga valiosa.                                             |
| 9   | A vida local é uma única consciência distribuída.                                           |
| 10  | Há um ponto de dobra natural estável na órbita, ainda não mapeado (uma Rota de Dobra nova). |
| 11  | Um grupo de refugiados ou fugitivos vive escondido aqui.                                    |
| 12  | O mundo está em quarentena não oficial: alguém sabe de algo.                                |
| 13  | Um Fragmento Ancestral aflorou em um hexágono, vigiado pela fauna.                          |
| 14  | Uma estação de pesquisa abandonada, com registros incompletos.                              |
| 15  | O planeta muda: a cada 1d6 dias, um hexágono troca de bioma.                                |
| 16  | Uma espécie local reage às Matrizes: ataca ou venera Portadores.                            |
| 17  | Um terminal ancestral ativo transmite coordenadas de outro sistema.                         |
| 18  | Uma faccão reivindica o mundo e mantém patrulhas na órbita.                                 |
| 19  | Uma pista do mistério central da campanha, definida pelo Narrador.                          |
| 20  | Role duas vezes e combine os resultados.                                                    |

### Regras de coerência

- Atmosfera Nenhuma: clima Estável; hidrosfera só Árida, Escassa (gelo) ou Exótica.
- Temperatura Criogênica ou Congelante: água só em forma de gelo; trate Moderada e Oceânica como mares congelados (bioma Glacial).
- Temperatura Infernal: hidrosfera só Árida ou Exótica.
- Vida Ecossistema completo ou superior exige água ou líquido exótico; se não houver, a vida é Microbiana, salvo se o Segredo explicar.

### Biomas

Depois dos 10 passos, defina os biomas da região. Role 1d10 para o **bioma dominante** (metade ou mais dos hexágonos) e 1d10 duas vezes para os **biomas secundários**. Rerrole resultados incoerentes com a temperatura e a hidrosfera.

| d10 | Bioma            | Terreno predominante            | Nível de perigo base | Perigo típico                             | Recursos típicos                 |
| --- | ---------------- | ------------------------------- | -------------------- | ----------------------------------------- | -------------------------------- |
| 1   | Deserto          | Aberto                          | Moderado             | Calor, Tempestade (areia)                 | Minério, cristais                |
| 2   | Glacial          | Difícil                         | Moderado             | Frio, Terreno instável (fendas)           | Água, gases congelados           |
| 3   | Selva alienígena | Difícil                         | Hostil               | Esporos e patógenos                       | Orgânicos, compostos raros       |
| 4   | Pantanal         | Difícil                         | Moderado             | Atmosfera tóxica (gases), Esporos         | Orgânicos, combustível           |
| 5   | Arquipélago      | Intransponível a pé entre ilhas | Moderado             | Tempestade                                | Água, orgânicos marinhos         |
| 6   | Vulcânico        | Difícil                         | Hostil               | Calor, Terreno instável, Atmosfera tóxica | Metais raros, energia geotérmica |
| 7   | Cristalino       | Difícil                         | Moderado             | Radiação, Interferência ancestral         | Cristais condutores              |
| 8   | Estéril          | Aberto                          | Seguro               | Vácuo ou ar rarefeito, Radiação           | Minério, regolito                |
| 9   | Fúngico          | Difícil                         | Hostil               | Esporos e patógenos                       | Orgânicos, compostos medicinais  |
| 10  | Devastado        | Aberto                          | Hostil               | Radiação, Atmosfera corrosiva             | Sucata, tecnologia perdida       |

O Devastado representa um mundo arruinado por guerra, catástrofe ou indústria, e é o bioma mais provável de esconder ruínas e naufrágios. O perigo típico de um bioma se soma aos perigos do planeta, nunca os substitui.

### 10.3 Pouso e Exploração Planetária

### Pouso e decolagem

Pousar e decolar são **automáticos** quando nenhuma condição adversa está presente. Se houver pelo menos uma, o piloto faz um teste de **Pilotagem** com CD 15, +3 para cada condição adversa além da primeira.

**Condições adversas:**

- Tempestade Severa ou Extrema no hexágono.
- Gravidade Muito alta.
- Atmosfera Densa ou Corrosiva.
- Hexágono sem área plana (terreno Difícil em Selva, Vulcânico ou Cristalino, ou qualquer ponto do Arquipélago fora de uma ilha).
- Nave com Avaria de motores ou com Casco a 25% ou menos (capítulo 9).
- Nave sob ataque.

**Resultados da falha:**

| Resultado           | Efeito                                                                                                |
| ------------------- | ----------------------------------------------------------------------------------------------------- |
| Falha               | Pouso ou decolagem bem-sucedido, mas a nave perde 10% do Casco máximo.                                |
| Falha por 5 ou mais | A nave perde 25% do Casco máximo e sofre uma avaria à escolha do Narrador (capítulo 9).               |
| 1 natural           | Como acima, e cada tripulante sofre 2d6 de dano concussivo. A nave não pode decolar até ser reparada. |

Uma nave pousada é um hexágono **Seguro** enquanto estiver inteira e com energia: dentro dela o grupo pode Acampar sem teste e sem gastar Suprimentos de ar ou temperatura.

### Revelando hexágonos

Quando o Narrador não preparou o mapa, cada hexágono é gerado quando o grupo entra nele ou o observa de um ponto alto.

**Bioma (d10):** 1–6, bioma dominante; 7–8, primeiro bioma secundário; 9–10, segundo bioma secundário.

**Nível de perigo (d6):** comece pelo nível base do bioma. Com 1, ele desce um passo; com 6, sobe um passo.

**Depósito:** role o dado indicado pela riqueza do planeta. Com 1, há um depósito no hexágono (seção 10.7). Pobre d6, Comum d4, Rica d3, Excepcional d2.

**Conteúdo (d20):**

| d20  | Conteúdo                                                                                                      |
| ---- | ------------------------------------------------------------------------------------------------------------- |
| 1–7  | Nada além da paisagem.                                                                                        |
| 8–10 | Ponto de interesse natural: cachoeira de metal, cratera, geiser, árvore colossal. Bom local para Mapear (+2). |
| 11   | Fonte de água ou abrigo natural: Acampar aqui recebe +2.                                                      |
| 12   | Ninho ou covil: o nível de perigo do hexágono sobe um passo, e há fauna para Estudar ou Domesticar.           |
| 13   | Vestígios de visitantes: um acampamento, destroços, pegadas recentes.                                         |
| 14   | Carcaça de uma criatura grande: 1d4 recursos orgânicos sem depósito.                                          |
| 15   | Fenômeno anômalo: luzes, sons, distorção. Valor científico (seção 10.8).                                      |
| 16   | Local adequado para posto avançado (seção 10.11).                                                             |
| 17   | Naufrágio pequeno (seção 10.10).                                                                              |
| 18   | Ruína menor: uma ruína de 1d4 salas (seção 10.9).                                                             |
| 19   | Perigo local: um perigo ambiental adicional de intensidade Moderada só neste hexágono.                        |
| 20   | O Segredo do planeta, se ainda não foi encontrado; se já foi, uma ruína completa.                             |

### Ações de exploração

Em cada cena de exploração, cada personagem realiza **uma** ação de exploração. Um personagem que viaja não pode fazer outra ação na mesma cena, exceto Vigiar se estiver em um veículo que outro personagem conduz. Nenhuma ação pode ser repetida pelo mesmo personagem no mesmo hexágono para obter o mesmo benefício, salvo indicação contrária.

| Ação                  | Perícia                                          | Efeito                                                                                                                                                                                                                                                                                                                                         |
| --------------------- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Viajar**            | Navegação (só um viajante testa, quando exigido) | O grupo se move de acordo com a tabela de deslocamento abaixo. Em terreno Difícil sem um mapa do hexágono, quem guia faz um teste de Navegação (CD 13). Em uma falha, o grupo chega a um hexágono adjacente aleatório.                                                                                                                         |
| **Explorar**          | Percepção ou Sobrevivência                       | Teste com CD 12 (Seguro), 14 (Moderado), 16 (Hostil) ou 18 (Letal). Em um sucesso, revela todo o conteúdo do hexágono, inclusive depósitos. Em uma falha, revela só o que estiver à vista e pode ser repetida em outra cena.                                                                                                                   |
| **Mapear**            | Navegação                                        | Teste (CD 13). Em um sucesso, o hexágono e os 6 adjacentes passam a ser conhecidos (bioma, terreno, nível de perigo) e geram dados de mapeamento (seção 10.8). Cada hexágono só gera dados uma vez.                                                                                                                                            |
| **Coletar**           | Varia (seção 10.7)                               | Extrai recursos de um depósito revelado.                                                                                                                                                                                                                                                                                                       |
| **Caçar e Forragear** | Sobrevivência                                    | Teste (CD 13, ou 16 em biomas Estéril e Devastado). Em um sucesso, os Suprimentos do grupo sobem um nível (seção 10.4). Impossível em mundos com Vida Nenhuma ou Microbiana. Alimento alienígena exige Estudar a espécie antes, ou um teste de Fortitude (CD 13) de quem come para evitar ficar Enjoado por uma cena.                          |
| **Estudar**           | Ciências ou Medicina                             | Teste (CD 15) para catalogar uma espécie, um fenômeno ou uma amostra. Em um sucesso, gera Pontos de Descoberta (seção 10.8) e revela fraquezas, comportamento e se a espécie é comestível.                                                                                                                                                     |
| **Vigiar**            | Percepção                                        | O grupo não pode ser surpreendido nesta cena. Se o Relógio de Perigo encher, o vigia faz um teste (CD 15): em um sucesso, o grupo sabe o que está vindo e pode tentar evitar o encontro.                                                                                                                                                       |
| **Ocultar Rastro**    | Furtividade ou Sobrevivência                     | Teste (CD 14). Em um sucesso, o Relógio de Perigo perde 1 segmento.                                                                                                                                                                                                                                                                            |
| **Manutenção**        | Tecnologia                                       | Teste (CD 13) para recuperar um nível de um recurso de Suporte de vida ligado a equipamento (seção 10.4), consumindo 1 recurso, ou para remover um efeito de Interferência ancestral de um item.                                                                                                                                               |
| **Tratar**            | Medicina                                         | Teste com a CD do perigo que causou a condição. Em um sucesso, um aliado remove uma condição de perigo ambiental (seção 10.5).                                                                                                                                                                                                                 |
| **Acampar**           | Sobrevivência (só um testa)                      | Todo o grupo descansa por 2 cenas (seção 10.4). Teste (CD 13, +2 em Hostil, +4 em Letal). Em um sucesso, o descanso funciona como o descanso do livro base e remove Exaustão; com sucesso por 5 ou mais em local escondido, o Relógio perde 1 segmento. Em uma falha, o descanso acontece, mas o Relógio ganha 1 segmento por cena descansada. |

### Deslocamento por cena de exploração

| Modo              | Terreno Aberto                  | Terreno Difícil                                          | Terreno Intransponível                              |
| ----------------- | ------------------------------- | -------------------------------------------------------- | --------------------------------------------------- |
| A pé              | 1 hexágono                      | 1 hexágono a cada 2 cenas                                | Impossível                                          |
| Veículo terrestre | Conforme o veículo (seção 10.6) | Metade, arredondada para baixo (mínimo 1 a cada 2 cenas) | Conforme o veículo                                  |
| Veículo aéreo     | Conforme o veículo              | Igual ao Aberto                                          | Igual ao Aberto, mas não pode pousar sem área plana |

Gravidade Alta reduz o deslocamento a pé à metade; Muito alta, a um quarto. Gravidade Baixa e Muito baixa não aumentam o deslocamento entre hexágonos, mas dão +2 em Atletismo para saltar e escalar.

### Encontros

Quando o Relógio de Perigo enche, role 1d20 na tabela abaixo para definir o **tipo** do encontro e escolha o que aparece com base no bioma. As estatísticas das criaturas ficam no capítulo 13.

| d20   | Tipo de encontro                                                                                                                                                               |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1–4   | Fauna predadora caçando o grupo.                                                                                                                                               |
| 5–6   | Fauna territorial: defende a área, mas recua se o grupo sair dela.                                                                                                             |
| 7–8   | Bando migratório ou manada: perigo de atropelamento, sem hostilidade.                                                                                                          |
| 9–10  | Fenômeno ambiental súbito: o pior perigo do hexágono sobe uma intensidade por 2 cenas.                                                                                         |
| 11–12 | Outros exploradores: rivais, mineradores, cientistas. Atitude d6: 1–2 hostis, 3–4 desconfiados, 5–6 amistosos.                                                                 |
| 13    | Piratas ou saqueadores, atraídos pela nave do grupo.                                                                                                                           |
| 14    | Patrulha de faccão que reivindica o mundo.                                                                                                                                     |
| 15    | Guardião ancestral: uma máquina dos Antigos desperta.                                                                                                                          |
| 16    | Nativos inteligentes (se houver Vida inteligente; se não, Fauna predadora).                                                                                                    |
| 17    | Armadilha natural: areia movediça, desabamento, planta carnívora. Teste de Reflexos (CD 15) ou 3d6 de dano e o personagem fica preso até alguém gastar uma ação para soltá-lo. |
| 18    | Criatura Portadora de Snippet (capítulo 13).                                                                                                                                   |
| 19    | Sinal de socorro: alguém ou algo pede ajuda em um hexágono próximo.                                                                                                            |
| 20    | Role duas vezes: os dois encontros acontecem juntos ou um interrompe o outro.                                                                                                  |

Um encontro **não precisa ser um combate**. Criaturas têm motivos, outros exploradores podem negociar e um vigia atento dá ao grupo a chance de evitar o encontro com um teste de Furtividade de grupo (metade ou mais dos personagens precisa passar, CD igual à Percepção passiva da ameaça). Um encontro evitado ainda zera o Relógio.

### 10.4 Suporte de Vida

O que precisa ser contabilizado **depende do mundo**. Num planeta temperado e respirável, só a comida importa; num mundo congelado sem ar, cada hora fora da nave conta. O Narrador anuncia, ao gerar ou apresentar o corpo celeste, quais **reservas** estão ativas.

### Reservas

| Reserva         | Fica ativa quando há...                                                               | De quem é                     |
| --------------- | ------------------------------------------------------------------------------------- | ----------------------------- |
| **Ar**          | Vácuo (qualquer intensidade), Atmosfera tóxica ou corrosiva, ou o grupo está submerso | De cada personagem (no traje) |
| **Térmica**     | Frio ou Calor de intensidade Moderada ou maior                                        | De cada personagem (no traje) |
| **Blindagem**   | Radiação de intensidade Moderada ou maior                                             | De cada personagem (no traje) |
| **Suprimentos** | Qualquer expedição que passe mais de 1 dia longe da nave ou de um posto avançado      | Do grupo                      |

Uma reserva inativa não é gasta e não precisa ser anotada.

### Níveis

Toda reserva tem quatro níveis: **Cheio → Metade → Crítico → Esgotado**.

**Consumo:**

- **Ar, Térmica e Blindagem** descem um nível a cada quantidade de cenas de exploração igual à **Autonomia** do traje (seção 10.6), contadas apenas enquanto a reserva estiver ativa e o personagem estiver fora de um ambiente protegido.
- **Suprimentos** descem um nível no fim de cada dia (4 cenas de exploração e um Acampar) longe da nave ou de um posto avançado. Um grupo de 7 ou mais personagens desce um nível a cada 2 cenas de exploração em vez disso.
- Um perigo de intensidade **Extrema** dobra o consumo da reserva ligada a ele: ela desce um nível a cada metade da Autonomia, arredondada para cima.

**Ambientes protegidos:** a nave pousada e com energia, um posto avançado com o módulo adequado (seção 10.11) e o interior de um veículo selado. Dentro deles as reservas não são gastas.

### Efeitos de cada nível

| Nível    | Ar, Térmica e Blindagem                                                                                                                              | Suprimentos                                                                                              |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Cheio    | Nenhum efeito.                                                                                                                                       | Nenhum efeito.                                                                                           |
| Metade   | Nenhum efeito. O traje emite um aviso.                                                                                                               | Nenhum efeito.                                                                                           |
| Crítico  | O personagem sofre −2 em testes de perícia (racionamento, alarmes, desconforto).                                                                     | Acampar não recupera PE.                                                                                 |
| Esgotado | A proteção falha: o personagem fica exposto ao perigo ligado à reserva como se não tivesse traje (seção 10.5). Para o Ar, veja "Sufocamento" abaixo. | Todo o grupo fica Exausto e não pode remover a Exaustão até os Suprimentos subirem para Crítico ou mais. |

### Sufocamento

Quando o Ar de um personagem chega a Esgotado, a **reserva de emergência** do traje dá a ele 10 minutos (o suficiente para uma cena comum curta ou para correr até um abrigo próximo). Depois disso, no início de cada rodada, ele faz um teste de Fortitude (CD 10, +2 por teste anterior). Na primeira falha, fica inconsciente; na segunda, começa a morrer, seguindo as regras de morte do livro base. Receber 1 nível de Ar encerra o sufocamento imediatamente.

### Recuperando reservas

| Como                                                              | Efeito                                                                                                                                         |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Acampar dentro da nave ou de um posto com o módulo adequado       | Todas as reservas de quem acampou voltam a Cheio. Os Suprimentos voltam a Cheio se a nave ou o posto tiver estoque (capítulo 9 e seção 10.11). |
| Ação Manutenção (seção 10.3)                                      | +1 nível em uma reserva de equipamento de um personagem, gastando 1 recurso.                                                                   |
| Ação Caçar e Forragear (seção 10.3)                               | +1 nível de Suprimentos.                                                                                                                       |
| Cápsula de reserva (item, seção 10.6)                             | +1 nível em uma reserva específica, como uma Ação Secundária.                                                                                  |
| Hexágono com água potável e Vida Ecossistema completo ou superior | Acampar ali impede que os Suprimentos desçam naquele dia.                                                                                      |

Nenhuma reserva passa de Cheio, e nenhum efeito pode subir mais de um nível da mesma reserva do mesmo personagem por cena de exploração, exceto acampar em um ambiente protegido.

### 10.5 Perigos Ambientais

### Intensidade

Todo perigo tem uma intensidade, que define a CD do teste e se ele causa dano.

| Intensidade | CD  | Dano em cada falha    |
| ----------- | --- | --------------------- |
| Leve        | 13  | Nenhum                |
| Moderada    | 17  | Nenhum                |
| Severa      | 21  | 2d6 do tipo do perigo |
| Extrema     | 25  | 4d6 do tipo do perigo |

### Proteção

Trajes, veículos, módulos e algumas habilidades dão **Proteção** contra perigos específicos (seção 10.6). **Cada ponto de Proteção reduz a intensidade do perigo em um passo** para aquele personagem. Um perigo reduzido abaixo de Leve não exige teste. A Proteção de um traje só funciona enquanto a reserva ligada ao perigo (seção 10.4) não estiver Esgotada. Proteções de fontes diferentes contra o mesmo perigo não se somam: vale a maior.

### O teste

No **fim de cada cena de exploração**, cada personagem exposto a um perigo faz um teste de resistência contra a CD da intensidade efetiva (depois da Proteção). Se houver vários perigos, ele faz um teste para cada um. Em uma cena comum longa dentro do perigo, o Narrador pode pedir um teste extra, mas nunca mais de um por perigo a cada hora de jogo.

**Uma falha acumula uma condição:**

| Falha                                             | Efeito                                                                                                                                      |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 1ª falha                                          | O personagem recebe a **condição do perigo** (tabela abaixo).                                                                               |
| 2ª falha, já com a condição daquele perigo        | O personagem fica **Exausto**.                                                                                                              |
| 3ª falha ou seguinte, já Exausto e com a condição | **Colapso:** o personagem perde PV igual a 25% do PV máximo, arredondado para baixo, a cada falha. Esse valor não pode ser reduzido por RD. |

O dano das intensidades Severa e Extrema é sofrido em toda falha, além da condição.

**Removendo condições de perigo:** cada condição acaba quando o personagem passa uma cena de exploração inteira fora do perigo e Acampa com sucesso, ou com a ação Tratar (seção 10.3), salvo exceções na tabela.

### Exaustão

**Exausto** é uma condição simples: o personagem está ou não está Exausto. Ela não se acumula.

- −2 em todos os testes.
- Deslocamento reduzido à metade, em combate e na exploração.
- Não recupera PE ao descansar.

**Fontes de Exaustão:** a 2ª falha contra um perigo; Suprimentos Esgotados; e passar uma 5ª cena de exploração no mesmo dia sem Acampar (cada cena extra depois disso exige um teste de Fortitude, CD 15, para evitar 1d6 de dano por cansaço, que não pode ser reduzido).

**Removendo:** Acampar com sucesso, desde que a fonte da Exaustão tenha acabado (o personagem não tem mais condições de perigo, os Suprimentos não estão Esgotados).

### Lista de perigos

| Perigo                          | Teste                                | Tipo de dano           | Condição do perigo                                                                                                                                                                                                                   |
| ------------------------------- | ------------------------------------ | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Vácuo** (inclui ar rarefeito) | Fortitude                            | Frio                   | **Hipóxia:** −2 em testes de perícia e deslocamento −3 m.                                                                                                                                                                            |
| **Atmosfera tóxica**            | Fortitude                            | Veneno                 | **Intoxicado:** −2 em Fortitude e perde 1d4 PV no início de cada cena comum.                                                                                                                                                         |
| **Atmosfera corrosiva**         | Fortitude                            | Ácido                  | **Corroído:** a armadura usada perde 1 de RD e o traje perde 1 de Autonomia a cada falha, até o mínimo de 0 RD e 1 de Autonomia. A RD e a Autonomia perdidas só voltam com Refinar Equipamentos ou reparo na nave.                   |
| **Frio**                        | Fortitude                            | Frio                   | **Hipotermia:** −2 em testes de acerto e em perícias de Destreza, e deslocamento −3 m.                                                                                                                                               |
| **Calor**                       | Fortitude                            | Fogo                   | **Insolação:** −2 em testes de perícia e não recupera PE ao descansar.                                                                                                                                                               |
| **Gravidade alterada**          | Fortitude (alta) ou Reflexos (baixa) | Concussivo             | **Desgaste gravitacional:** −2 em testes de acerto, Atletismo e Acrobácia.                                                                                                                                                           |
| **Radiação**                    | Fortitude                            | Radioativo             | **Irradiado:** o PV máximo diminui 10% (arredondado para baixo) a cada falha. A redução só acaba com a ação Tratar com medicamento antirradiação (seção 10.6) ou com um descanso na enfermaria da nave.                              |
| **Tempestade**                  | Reflexos                             | Concussivo ou cortante | **Fustigado:** −2 em Percepção e o grupo inteiro viaja com metade do deslocamento enquanto um membro estiver Fustigado.                                                                                                              |
| **Terreno instável**            | Reflexos                             | Concussivo             | **Machucado:** deslocamento −3 m e −2 em Atletismo. O teste só é feito em cenas em que o personagem Viajou, Explorou ou Coletou.                                                                                                     |
| **Esporos e patógenos**         | Fortitude                            | Veneno                 | **Infectado:** sem efeito imediato. Depois do próximo Acampar, vira **Doente**: −2 em Fortitude e em todos os testes, e o personagem não recupera PV ao descansar. Acampar não remove Doente: só Tratar (CD do perigo +2).           |
| **Interferência ancestral**     | Vontade                              | Psíquico               | **Interferido:** Protocolos custam +1 PE e cada uso de implante, traje ou eletrônico pessoal exige um teste de Tecnologia (CD 12) para funcionar. Em intensidade Severa ou Extrema, Protocolos causam Sobrecarga com 1 ou 2 natural. |

### Exposição sem traje

Um personagem sem traje adequado num perigo que exija um sofre o perigo com a intensidade cheia. Além disso:

- **Vácuo Severo ou Extremo sem traje:** o sufocamento (seção 10.4) começa imediatamente, sem reserva de emergência, e o personagem sofre 1d6 de dano de frio no início de cada rodada.
- **Atmosfera corrosiva ou Calor e Frio Extremos sem traje:** o teste é feito no início de cada **rodada**, e não no fim de cada cena de exploração.

Essas regras existem para que o grupo sempre saiba que sair da nave sem traje é uma decisão fatal, não uma surpresa.

### 10.6 Trajes e Veículos

Os preços desta seção são provisórios e serão ajustados no capítulo 12 junto com o resto da economia.

### Trajes

Um personagem só pode usar um traje por vez. Vestir ou tirar um traje leva 10 minutos (uma cena comum curta), ou 1 minuto com a ajuda de outro personagem. Trajes leves podem ser usados sob uma armadura leve; o Traje Pesado de Prospecção substitui a armadura.

A **Autonomia** é a quantidade de cenas de exploração que cada nível das reservas do traje dura (seção 10.4). A **Proteção** reduz a intensidade dos perigos listados (seção 10.5).

| Traje                      | Autonomia | Proteção                                                                                                | RD  | Espaços de módulo | Observações                                          | Preço |
| -------------------------- | --------- | ------------------------------------------------------------------------------------------------------- | --- | ----------------- | ---------------------------------------------------- | ----- |
| Traje de Bordo             | 2         | Vácuo 1, Frio 1, Calor 1                                                                                | 0   | 1                 | Feito para emergências e reparos externos curtos.    | 150   |
| Traje Ambiental            | 3         | Vácuo 2, Frio 2, Calor 2, Atmosfera tóxica 2, Esporos 1                                                 | 0   | 2                 | O traje padrão de exploradores.                      | 600   |
| Traje Pesado de Prospecção | 3         | Vácuo 2, Frio 2, Calor 2, Radiação 2, Atmosfera corrosiva 1, Gravidade 1, Terreno instável 1            | 3   | 3                 | −2 em Furtividade e Acrobácia. Substitui a armadura. | 1.800 |
| Exotraje Selado            | 4         | Vácuo 3, Frio 3, Calor 3, Atmosfera tóxica 3, Atmosfera corrosiva 2, Radiação 2, Esporos 3, Gravidade 1 | 1   | 2                 | Topo de linha civil.                                 | 3.500 |

### Módulos de traje

Cada módulo ocupa um espaço e só pode ser instalado uma vez por traje. Instalar ou trocar módulos exige uma ação de interlúdio Refinar Equipamentos ou 1 hora em uma oficina.

| Módulo                      | Efeito                                                                                                                                                                                   | Preço |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- |
| Tanque Estendido            | +1 de Autonomia, só para a reserva de Ar.                                                                                                                                                | 300   |
| Camada Antirradiação        | +1 de Proteção contra Radiação (máximo 3).                                                                                                                                               | 400   |
| Filtro Biológico            | +1 de Proteção contra Esporos e patógenos e contra Atmosfera tóxica (máximo 3).                                                                                                          | 350   |
| Gaiola de Faraday Ancestral | Proteção 1 contra Interferência ancestral.                                                                                                                                               | 800   |
| Propulsores de Manobra      | Em gravidade Baixa, Muito baixa ou no vácuo, o personagem pode voar com 6 m de deslocamento. Gasta um nível de Ar a cada cena de exploração em que for usado por mais de alguns minutos. | 600   |
| Botas Magnéticas            | +1 de Proteção contra Gravidade alterada (máximo 3) e permite andar em superfícies metálicas em qualquer ângulo.                                                                         | 250   |
| Suíte de Sensores           | +2 nos testes da ação Explorar e visão no escuro até 18 m.                                                                                                                               | 450   |
| Selo Hidrostático           | O traje funciona submerso até 500 m de profundidade. A reserva de Ar fica ativa enquanto submerso.                                                                                       | 300   |

### Equipamento de expedição

| Item                                          | Efeito                                                                                                                                                                                                           | Preço |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- |
| Cápsula de Reserva (Ar, Térmica ou Blindagem) | +1 nível na reserva indicada, como uma Ação Secundária. Uso único.                                                                                                                                               | 50    |
| Ração de Expedição                            | +1 nível de Suprimentos para um grupo de até 6 personagens. Uso único.                                                                                                                                           | 80    |
| Medicamento Antirradiação                     | Permite que Tratar remova Irradiado. Uso único.                                                                                                                                                                  | 120   |
| Antídoto de Amplo Espectro                    | +2 em Tratar contra Intoxicado, Infectado e Doente. Uso único.                                                                                                                                                   | 100   |
| Kit de Sobrevivência                          | +2 em Acampar e em Caçar e Forragear.                                                                                                                                                                            | 150   |
| Abrigo Inflável                               | Monta em 10 minutos um abrigo para 4 personagens que conta como ambiente protegido durante um Acampar. Proteção 2 contra Vácuo, Frio, Calor e Atmosfera tóxica. 3 usos; repor um uso custa 2 recursos.           | 900   |
| Drone de Mapeamento                           | Uma vez por cena de exploração, faz a ação Mapear com o bônus de Navegação do operador, sem gastar a ação dele. Não funciona sob Tempestade Severa ou Extrema nem com Interferência ancestral Moderada ou maior. | 1.200 |
| Sinalizador Orbital                           | Chama a nave em órbita para um hexágono. Uso único.                                                                                                                                                              | 60    |

### Veículos

**Deslocamento** é em hexágonos por cena de exploração em terreno Aberto (seção 10.3). **Combustível** usa os mesmos quatro níveis das reservas e desce um nível a cada quantidade de cenas de viagem indicada. Um veículo **selado** é um ambiente protegido (seção 10.4) e dá a Proteção indicada aos ocupantes.

| Veículo                | Deslocamento              | Ocupantes | Carga (recursos) | PV  | Defesa | RD  | Selado                                             | Combustível            | Preço  |
| ---------------------- | ------------------------- | --------- | ---------------- | --- | ------ | --- | -------------------------------------------------- | ---------------------- | ------ |
| Moto Antigravitacional | 3                         | 2         | 4                | 40  | 14     | 2   | Não                                                | 1 nível a cada 3 cenas | 3.000  |
| Rover de Expedição     | 2                         | 6         | 20               | 120 | 11     | 6   | Sim (Proteção 2 contra tudo, exceto Interferência) | 1 nível a cada 4 cenas | 9.000  |
| Andarilho              | 1                         | 2         | 10               | 150 | 10     | 8   | Sim (Proteção 2 contra tudo, exceto Interferência) | 1 nível a cada 4 cenas | 14.000 |
| Submersível            | 2 (só em água ou líquido) | 4         | 10               | 90  | 12     | 5   | Sim (Proteção 3 contra Vácuo e pressão)            | 1 nível a cada 3 cenas | 12.000 |
| Lançadeira Atmosférica | 5 (aéreo)                 | 6         | 15               | 100 | 13     | 4   | Sim (Proteção 2 contra tudo, exceto Interferência) | 1 nível a cada 2 cenas | 25.000 |

**Características especiais:**

- **Moto Antigravitacional:** flutua; trata água e terreno Difícil plano (pântano, gelo) como Aberto. Não sobe paredes nem atravessa terreno Intransponível.
- **Rover de Expedição:** tem beliches; o grupo pode Acampar dentro dele como se estivesse na nave, mas os Suprimentos só voltam a Cheio se houver estoque a bordo (cada 4 recursos de carga guardados como estoque equivalem a 1 nível).
- **Andarilho:** um chassi de pernas articuladas. Trata terreno Difícil como Aberto e pode atravessar terreno Intransponível de montanha e fendas com metade do deslocamento.
- **Submersível:** é a única forma de explorar hexágonos submersos. Opera até 3.000 m de profundidade.
- **Lançadeira Atmosférica:** segue as regras de pouso da seção 10.3. Pode ir e voltar da órbita uma vez por nível de Combustível. Voar em baixa altitude enche o Relógio de Perigo (seção 10.1).

**Conduzindo:** quem conduz faz os testes de Navegação da ação Viajar e, em situações de risco, testes de Pilotagem com CD definida pelo Narrador (13 para terreno ruim, 15 para perseguição ou fuga, 18 para manobras imprudentes).

**Combate com veículos:** um veículo usa PV, Defesa e RD próprios. Ataques contra ocupantes de um veículo selado atingem o veículo, até ele chegar a 0 PV. Um veículo a 0 PV para de funcionar e deixa de ser selado; ele só é destruído se sofrer dano adicional igual à metade do seu PV máximo. Reparar um veículo exige um teste de Tecnologia (CD 15) e 1 recurso para cada 20 PV recuperados, uma vez por cena de exploração.

**Reabastecendo:** dentro da nave, um veículo volta a Cheio durante um Acampar. Em campo, 2 recursos de origem energética (seção 10.7) restauram 1 nível de Combustível com a ação Manutenção.

A nave transporta veículos de acordo com o espaço de carga definido no capítulo 9: uma Moto ocupa o mesmo espaço de 5 recursos; um Rover, um Andarilho ou um Submersível, 20; uma Lançadeira, 40.

### 10.7 Coleta de Recursos

Ad Astra usa o **recurso** do livro base: uma unidade abstrata de material útil, gasta nas ações de interlúdio, na fabricação e nos reparos. Na exploração, todo recurso tem uma **origem**, que importa para alguns usos (combustível de veículo, módulos de posto, habilidades):

| Origem      | Exemplos                                                              |
| ----------- | --------------------------------------------------------------------- |
| Mineral     | Metais, rochas raras, cristais comuns                                 |
| Orgânica    | Madeira, fibras, carne, seiva, fungos                                 |
| Energética  | Combustíveis fósseis, gases inflamáveis, isótopos, células de energia |
| Tecnológica | Sucata, componentes eletrônicos, ligas industriais                    |

Fora da exploração, a origem só importa quando uma regra disser. Quem preferir pode ignorá-la e anotar apenas a quantidade.

### Depósitos

Recursos vêm de **depósitos**, revelados pela ação Explorar (seção 10.3). Cada depósito tem origem, tamanho e CD de extração, e **se esgota**: quando a quantidade restante chega a 0, ele acaba.

**Origem (d6):** 1–2 Mineral, 3–4 Orgânica, 5 Energética, 6 Tecnológica. Em mundos com Vida Nenhuma, trate Orgânica como Mineral. Tecnológica só aparece no bioma Devastado, em naufrágios, estações e ruínas; nos demais casos, trate como Energética.

**Tamanho (d6):**

| d6  | Tamanho   | Quantidade                           |
| --- | --------- | ------------------------------------ |
| 1–2 | Pequeno   | 4 recursos                           |
| 3–4 | Médio     | 8 recursos                           |
| 5   | Grande    | 12 recursos                          |
| 6   | Veio rico | 16 recursos, mais 1 recurso especial |

**CD de extração:** 12 em hexágonos Seguros, 14 em Moderados, 16 em Hostis e 18 em Letais.

### A ação Coletar

O personagem escolhe um depósito revelado no hexágono e faz um teste da perícia da origem contra a CD de extração:

| Origem      | Perícia                 | Ferramenta necessária          |
| ----------- | ----------------------- | ------------------------------ |
| Mineral     | Atletismo ou Tecnologia | Kit de Extração ou Perfuratriz |
| Orgânica    | Sobrevivência           | Nenhuma                        |
| Energética  | Tecnologia              | Coletor de Campo               |
| Tecnológica | Tecnologia              | Nenhuma (desmontar à mão)      |

Sem a ferramenta necessária, o teste sofre −5.

| Resultado           | Recursos extraídos                                                                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sucesso             | 1 + 1 a cada 3 pontos acima da CD (arredondado para baixo), até o máximo de 4 por ação.                                                           |
| Falha               | Nenhum.                                                                                                                                           |
| Falha por 5 ou mais | Nenhum, e o depósito perde 1 recurso (desperdício).                                                                                               |
| 20 natural          | Como um sucesso, +1 recurso, e role 1d6: com 6, o personagem também encontra 1 recurso especial ligado à origem.                                  |
| 1 natural           | Acidente: o personagem faz um teste de Reflexos (CD igual à de extração) ou sofre 2d6 de dano concussivo, e o Relógio de Perigo ganha 1 segmento. |

Vários personagens podem Coletar o mesmo depósito na mesma cena; cada um faz o próprio teste. A extração nunca passa da quantidade restante do depósito.

### Ferramentas de coleta

| Ferramenta           | Efeito                                                                                                                   | Preço |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------ | ----- |
| Kit de Extração      | Permite coletar recursos minerais sem penalidade.                                                                        | 300   |
| Perfuratriz Portátil | Como o Kit de Extração, com +2 no teste e máximo de 5 recursos por ação. Conta como ação barulhenta (Relógio de Perigo). | 1.200 |
| Coletor de Campo     | Permite coletar recursos energéticos (gases, líquidos, isótopos) sem penalidade.                                         | 500   |

### Carga

Cada recurso ocupa 1 de carga. Um personagem a pé carrega até **5 recursos** sem penalidade, mais 1 por ponto de Força acima de 0. Acima disso, fica com deslocamento reduzido à metade e não pode carregar mais que o dobro desse limite. Recursos especiais ocupam carga normalmente. Veículos têm carga própria (seção 10.6), e a nave usa o espaço de carga do capítulo 9.

### Recursos especiais

Recursos especiais seguem a regra do capítulo 6 (Rastreador): **um recurso especial vale 1 recurso comum em qualquer uso, ou 3 recursos quando gasto na sua finalidade**. Além dos seis listados no Rastreador, a exploração pode render três novos.

| Recurso especial      | Origem      | Finalidade (vale 3)                                                                |
| --------------------- | ----------- | ---------------------------------------------------------------------------------- |
| Seiva Viva            | Orgânica    | Conforme o capítulo 6                                                              |
| Glândula Tóxica       | Orgânica    | Conforme o capítulo 6                                                              |
| Couro e Carapaça      | Orgânica    | Conforme o capítulo 6                                                              |
| Minério Denso         | Mineral     | Conforme o capítulo 6                                                              |
| Cristal Condutor      | Mineral     | Conforme o capítulo 6                                                              |
| Fragmento Ancestral   | Tecnológica | Conforme os capítulos 6 e 8 (Compilar Protocolo, Decodificar Fragmento)            |
| **Núcleo Geotérmico** | Energética  | Reabastecer Combustível de veículos e de postos avançados.                         |
| **Esporo Luminoso**   | Orgânica    | Fabricar medicamentos e antídotos, e a ação Tratar (cada um gasto dá +3 no teste). |
| **Liga Ancestral**    | Tecnológica | Refinar Equipamentos, reparos de nave e construção de módulos de posto avançado.   |

**Recurso especial ligado à origem (d6):** Mineral: 1–4 Minério Denso, 5–6 Cristal Condutor. Orgânica: 1–2 Seiva Viva, 3–4 Couro e Carapaça, 5 Glândula Tóxica, 6 Esporo Luminoso. Energética: 1–5 Núcleo Geotérmico, 6 Cristal Condutor. Tecnológica: 1–4 Liga Ancestral, 5–6 Fragmento Ancestral.

### Coletar no interlúdio

A ação de interlúdio **Coletar Recursos** do livro base continua existindo. Quando o grupo passa o interlúdio em um planeta com depósitos já revelados, o personagem pode, em vez da regra do livro base, usar a ação Coletar desta seção em um desses depósitos, sem precisar estar no hexágono e sem encher o Relógio de Perigo.

### 10.8 Descobertas e Pontos de Descoberta

Explorar o desconhecido tem valor por si só. Mapas, catálogos de espécies, coordenadas de dobra e registros de ruínas são comprados por faccões, institutos, guildas e colecionadores. Em Ad Astra, esse valor é medido em **Pontos de Descoberta (PD)**.

### O Registro de Descobertas

Os PD pertencem ao **grupo**, não a cada personagem. Eles ficam no **Registro de Descobertas**, um banco de dados mantido pela IA de bordo da nave (capítulo 9). Se a nave for destruída, os PD não gastos se perdem, a menos que tenham sido transmitidos para um posto avançado com o módulo Torre de Comunicações (seção 10.11).

### Ganhando PD

| Descoberta                           | PD  | Condição                                                                                                |
| ------------------------------------ | --- | ------------------------------------------------------------------------------------------------------- |
| Mapear com sucesso                   | 1   | Por ação Mapear bem-sucedida que revele pelo menos 3 hexágonos ainda desconhecidos.                     |
| Região completamente mapeada         | 5   | Todos os hexágonos de uma região mapeados. Uma vez por região.                                          |
| Espécie ou fenômeno catalogado       | 1   | Ação Estudar bem-sucedida em uma espécie ou fenômeno ainda não catalogado pelo grupo.                   |
| Espécie inteligente contatada        | 4   | Primeiro contato pacífico com uma espécie de Vida inteligente.                                          |
| Local para posto avançado registrado | 2   | Conteúdo "Local adequado para posto" revelado e registrado com Explorar.                                |
| Artefato ancestral recuperado        | 3   | Por artefato entregue à IA para registro (os Fragmentos Ancestrais contam). O artefato não é consumido. |
| Ruína explorada até o fim            | 3   | Todas as salas de uma ruína visitadas (seção 10.9).                                                     |
| Rota de dobra nova                   | 5   | Coordenadas de um ponto ou rota de dobra que não constam nos mapas públicos.                            |
| Segredo do corpo celeste             | 5   | O Segredo gerado no passo 10 da seção 10.2, revelado e compreendido.                                    |
| Pista do mistério central            | 3   | Definida pelo Narrador, que decide quando uma informação conta como pista.                              |

**Regras contra repetição:**

- Cada descoberta gera PD **uma única vez para o grupo**, não importa quantos personagens participaram, quantas vezes ela foi repetida ou para quantos compradores os dados foram mostrados.
- O Narrador decide o que é uma espécie ou fenômeno distinto. Variações da mesma espécie (filhotes, machos e fêmeas, cores diferentes) não contam.
- Dados inventados, adulterados ou copiados de outra fonte não geram PD. Quem tentar vendê-los e for descoberto perde o acesso ao comprador e ganha um inimigo.
- Descobertas que outra tripulação já registrou publicamente valem metade dos PD (arredondado para baixo).

### Gastando PD

PD só podem ser gastos com uma ação de interlúdio em um lugar com alguém interessado em dados: uma estação, uma colônia, um posto de faccão, um instituto ou um posto avançado do grupo com Torre de Comunicações. PD gastos saem do Registro.

| Benefício                  | Custo | Efeito                                                                                                                                                                                                               |
| -------------------------- | ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Venda de dados             | 1 PD  | 150 créditos (valor provisório, ajustado no capítulo 12).                                                                                                                                                            |
| Material de troca          | 2 PD  | 3 recursos comuns, de origem à escolha do grupo.                                                                                                                                                                     |
| Favor de faccão            | 4 PD  | A faccão que comprou os dados faz um favor razoável: acesso a um porto restrito, uma informação, um salvo-conduto, um reparo gratuito de até 25% do Casco da nave. O Narrador pode recusar favores desproporcionais. |
| Bolsa de pesquisa          | 6 PD  | Um personagem ganha 1 ação de interlúdio adicional no próximo interlúdio. Máximo de 1 por personagem por interlúdio.                                                                                                 |
| Pista paga                 | 6 PD  | O Narrador revela uma informação verdadeira e útil sobre um objetivo do grupo (a localização de uma ruína, a rota de um inimigo, o segredo de um planeta conhecido).                                                 |
| Cartografia estelar        | 8 PD  | O grupo recebe +2 permanente nos testes de dobra e navegação espacial (capítulo 9) dentro de um setor escolhido. Uma vez por setor.                                                                                  |
| Acesso a arquivo ancestral | 10 PD | Role 1d20 na tabela de Snippets (capítulo 8) e receba o Snippet. Uma vez por interlúdio para o grupo.                                                                                                                |
| Arquivo ancestral restrito | 15 PD | Escolha um Snippet de 1 a 14 na tabela, ou role 1d6 + 14 para um Snippet raro. Uma vez por interlúdio para o grupo.                                                                                                  |

Os PD também podem ser usados como **moeda de enredo**: um instituto pode financiar uma expedição em troca de PD futuros, ou uma faccão pode exigir que dados específicos não sejam vendidos a rivais.

### 10.9 Gerador de Ruínas Ancestrais

As ruínas dos Antigos são o coração do mistério de Ad Astra: o lugar onde se encontram Fragmentos, terminais com Snippets e respostas que ninguém deveria ter. Este gerador monta uma ruína em 7 passos.

### Grau da ruína

O **Grau** escala os testes e o dano da ruína ao poder do grupo. Use o nível médio dos personagens.

| Nível médio | Grau | CD dos testes | Dano de armadilhas |
| ----------- | ---- | ------------- | ------------------ |
| 1–5         | I    | 13            | 2d6                |
| 6–10        | II   | 15            | 4d6                |
| 11–15       | III  | 17            | 6d6                |
| 16–20       | IV   | 19            | 8d6                |

### Explorando uma ruína

Dentro de uma ruína, o tempo passa em salas: **cada 4 salas atravessadas consomem 1 cena de exploração** (com as reservas, o Relógio de Perigo e os testes de perigo de sempre). O nível de perigo de uma ruína é **Hostil**, salvo resultado diferente no Estado. Salas com armadilhas, guardiões ou enigmas viram cenas comuns quando o grupo interage com elas.

### Passo 1 — Tamanho (d6)

| d6  | Tamanho   | Salas                    |
| --- | --------- | ------------------------ |
| 1–2 | Posto     | 1d4                      |
| 3–4 | Complexo  | 2d4 + 2                  |
| 5   | Santuário | 3d4 + 3                  |
| 6   | Arcologia | 4d6, em 2 ou mais níveis |

A "ruína menor" do conteúdo de hexágono (seção 10.3) é sempre um Posto.

### Passo 2 — Propósito original (d12)

| d12 | Propósito             | O que costuma ter                                      |
| --- | --------------------- | ------------------------------------------------------ |
| 1   | Observatório          | Terminais de dados estelares; rotas de dobra perdidas. |
| 2   | Forja                 | Ligas Ancestrais, construtos guardiões inacabados.     |
| 3   | Arquivo               | Terminais, murais, enigmas de linguagem.               |
| 4   | Laboratório biológico | Espécies alteradas, Esporos e patógenos.               |
| 5   | Usina                 | Radiação, Núcleos Geotérmicos, maquinário perigoso.    |
| 6   | Templo ou santuário   | Enigmas de Sintonia, Interferência ancestral.          |
| 7   | Prisão ou contêineres | Algo foi trancado aqui de propósito.                   |
| 8   | Hangar                | Naufrágios de naves ancestrais, peças de motor.        |
| 9   | Tumba                 | Guardiões, armadilhas, um Fragmento no coração.        |
| 10  | Habitação             | Objetos cotidianos dos Antigos, murais, pistas.        |
| 11  | Portal                | Um mecanismo de transporte que talvez ainda funcione.  |
| 12  | Desconhecido          | Nada nela faz sentido. Role duas vezes e misture.      |

### Passo 3 — Estado atual (d8)

| d8  | Estado                | Efeito                                                                                                |
| --- | --------------------- | ----------------------------------------------------------------------------------------------------- |
| 1   | Ativa                 | Sistemas ligados: guardiões despertos, terminais funcionais. Nível de perigo Letal.                   |
| 2   | Dormente              | Guardiões só acordam se um alarme for disparado (falha em armadilha ou enigma).                       |
| 3   | Danificada            | Metade das salas tem Terreno instável Moderado.                                                       |
| 4   | Soterrada ou inundada | A entrada exige escavação (3 ações Coletar bem-sucedidas, sem extrair recursos) ou Selo Hidrostático. |
| 5   | Saqueada              | O coração está vazio, mas os saqueadores deixaram pistas e talvez ainda estejam por perto.            |
| 6   | Tomada pela fauna     | Uma criatura fez ninho aqui. Nível de perigo Letal no ninho.                                          |
| 7   | Ocupada               | Uma faccão, piratas ou um culto montaram base nela.                                                   |
| 8   | Corrompida            | Interferência ancestral Moderada em toda a ruína; Severa no coração.                                  |

### Passo 4 — Salas (d20 por sala)

A última sala é sempre o **Coração** (passo 7). Role as demais.

| d20   | Sala                                                                                                                                                                             |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1–4   | Passagem: corredor, escadaria ou poço, sem nada de especial.                                                                                                                     |
| 5–7   | Armadilha (passo 5).                                                                                                                                                             |
| 8–9   | Guardião: um construto ou criatura vigia a sala (capítulo 13).                                                                                                                   |
| 10–11 | Enigma (passo 6). Uma porta, um mecanismo ou um campo bloqueia o caminho.                                                                                                        |
| 12    | Terminal: conectar-se exige Sintonia ou Tecnologia contra a CD do Grau. Em um sucesso, o grupo obtém dados (1 PD) ou abre uma sala trancada. Veja "Terminais e Snippets" abaixo. |
| 13    | Depósito: um depósito de origem Tecnológica (seção 10.7), com CD de extração igual à do Grau.                                                                                    |
| 14    | Mural ou registro: estudá-lo (Estudar ou Investigação) revela parte da história dos Antigos e pode ser uma pista do mistério (seção 10.8).                                       |
| 15    | Sala de controle: abre, fecha ou desliga outras salas. Quem a controla pode desativar uma armadilha ou um guardião da ruína com um teste de Tecnologia contra a CD do Grau.      |
| 16    | Câmara colapsada: Terreno instável Severo para atravessá-la.                                                                                                                     |
| 17    | Cápsula de estase: algo ou alguém dorme aqui. O Narrador decide o quê.                                                                                                           |
| 18    | Fenômeno: gravidade invertida, tempo lento, ecos de vozes. Valor científico (1 PD com Estudar).                                                                                  |
| 19    | Sala de passagem secreta: só é encontrada com Explorar ou Percepção contra a CD do Grau + 2. Leva a uma sala extra, rolada de novo.                                              |
| 20    | Restos de outra expedição: equipamento (1d4 itens comuns de expedição) e um registro do que aconteceu com ela.                                                                   |

### Passo 5 — Armadilhas (d8)

Toda armadilha pode ser **percebida** (Percepção contra a CD do Grau) e, depois de percebida, **desarmada** (Tecnologia ou Sintonia contra a CD do Grau) ou **contornada** com uma solução criativa aprovada pelo Narrador. Uma armadilha não percebida é disparada pelo primeiro personagem que entrar na sala. Uma falha por 5 ou mais ao desarmar também dispara a armadilha.

| d8  | Armadilha          | Teste para evitar | Efeito ao disparar                                                                                                                 |
| --- | ------------------ | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Lanças de luz      | Reflexos          | Dano do Grau (luminoso).                                                                                                           |
| 2   | Pulso de gravidade | Fortitude         | Dano do Grau (concussivo) e Derrubado.                                                                                             |
| 3   | Selamento          | Reflexos          | A sala se fecha. Abrir exige desarmar ou 3 sucessos de Atletismo contra a CD do Grau; enquanto isso, o ar da sala acaba em 1 cena. |
| 4   | Névoa de esporos   | Fortitude         | Esporos e patógenos de intensidade Severa, uma vez.                                                                                |
| 5   | Descarga de Matriz | Vontade           | Portadores sofrem dano do Grau (psíquico) e ficam com Bloquear Matriz por 2 rodadas. Não-Portadores são imunes.                    |
| 6   | Piso falso         | Reflexos          | Queda: metade do dano do Grau (concussivo) e o personagem fica separado do grupo em uma sala inferior.                             |
| 7   | Alarme             | Nenhum            | Guardiões dormentes despertam e o Relógio de Perigo enche completamente.                                                           |
| 8   | Reconfiguração     | Nenhum            | As salas mudam de lugar: a saída agora é a sala mais distante do coração.                                                          |

Uma armadilha desarmada ou disparada não volta a funcionar, salvo se a ruína estiver Ativa (nesse caso, ela se rearma em 1 dia).

### Passo 6 — Enigmas (d8)

Enigmas exigem **3 sucessos antes de 3 falhas**, cada um com um teste contra a CD do Grau. Cada personagem pode contribuir com um teste por rodada, usando qualquer perícia da lista do enigma, desde que descreva como ela ajuda. Uma boa ideia dos jogadores pode valer um sucesso automático, a critério do Narrador. Com 3 falhas, ocorre a consequência e o enigma só pode ser tentado de novo no dia seguinte.

| d8  | Enigma                                                | Perícias úteis                   | Consequência das 3 falhas                          |
| --- | ----------------------------------------------------- | -------------------------------- | -------------------------------------------------- |
| 1   | Sequência de símbolos                                 | Investigação, Ciências, Sintonia | Dispara uma armadilha (passo 5).                   |
| 2   | Ressonância: a porta responde a uma frequência        | Sintonia, Tecnologia, Percepção  | Interferência ancestral Severa na sala por 1 cena. |
| 3   | Fluxo de energia a ser redirecionado                  | Tecnologia, Ciências             | Dano do Grau (elétrico) em quem estiver na sala.   |
| 4   | Mural incompleto que precisa ser restaurado           | Investigação, História, Teologia | A sala se sela (como a armadilha Selamento).       |
| 5   | Balança de massas                                     | Atletismo, Ciências              | Piso falso.                                        |
| 6   | Pergunta de uma IA ancestral                          | Carisma, Diplomacia, Intelecto   | A IA ativa os guardiões.                           |
| 7   | Labirinto de luz                                      | Acrobácia, Percepção, Navegação  | Lanças de luz em todos.                            |
| 8   | Prova de vontade: a ruína testa a mente de quem passa | Vontade, Sintonia                | Quem falhou fica Abalado até Acampar.              |

Os nomes de perícias seguem o capítulo 5; quando uma lista citar uma perícia que a sua mesa não usa, troque pela mais próxima.

### Passo 7 — O Coração (d12)

O Coração costuma ter um guardião ou um enigma final à escolha do Narrador. A recompensa:

| d12 | Recompensa                                                                 |
| --- | -------------------------------------------------------------------------- |
| 1–2 | 1d4 Ligas Ancestrais.                                                      |
| 3–4 | 1 Fragmento Ancestral.                                                     |
| 5   | Um terminal com Snippet garantido (veja abaixo).                           |
| 6   | Um artefato ancestral de uso único, definido pelo Narrador (capítulo 12).  |
| 7   | Coordenadas de uma Rota de Dobra nova.                                     |
| 8   | Um módulo de nave ancestral, que exige reparo para funcionar (capítulo 9). |
| 9   | Uma pista do mistério central (seção 10.8).                                |
| 10  | Uma cápsula de estase com um ser vivo dos tempos dos Antigos.              |
| 11  | Um implante ancestral (capítulo 12).                                       |
| 12  | Role duas vezes.                                                           |

Se a ruína estiver **Saqueada**, role a recompensa, mas ela está com os saqueadores, não no Coração.

### Terminais e Snippets

Um terminal fornece um **Snippet** (capítulo 8) só nestes casos: a sala de Terminal de uma ruína do tamanho Complexo ou maior (apenas o primeiro terminal da ruína), ou o resultado 5 do Coração. O teste usa Sintonia ou Tecnologia contra a CD do Grau + 2, e o Snippet é escolhido pelo Narrador. Cada terminal funciona uma vez, e copiar o conteúdo para outro dispositivo não gera um segundo Snippet.

### 10.10 Outros Locais

### Gigantes gasosos

Não há onde pousar em um gigante gasoso. Ele é explorado da órbita ou mergulhando na atmosfera superior.

- **Coleta de combustível:** a nave pode raspar a atmosfera superior para reabastecer. O piloto faz um teste de Pilotagem (CD 15). Em um sucesso, a nave recupera Combustível como se tivesse reabastecido em um porto (capítulo 9), gastando 1 cena de exploração. Em uma falha, a nave perde 10% do Casco máximo e não recupera nada. Com 1 natural, a nave sofre uma avaria. Só uma tentativa por dia.
- **Mergulho profundo:** descer abaixo das nuvens expõe a nave a Gravidade alterada e Tempestade de intensidade Extrema. Cada cena de exploração abaixo das nuvens custa 10% do Casco máximo, exceto para naves com o módulo adequado de blindagem atmosférica (capítulo 9). É ali que ficam estações flutuantes, criaturas colossais e ruínas suspensas.
- **Luas:** use o gerador da seção 10.2 normalmente (passo 1, resultado Lua). Role 1d6 para o número de luas relevantes.

### Asteroides e cinturões

**Na escala de nave,** atravessar um cinturão segue as regras de navegação perigosa do capítulo 9.

**Na escala de exploração,** um asteroide é uma região pequena com hexágonos de **1 km** em vez de 10 km (1 a 7 hexágonos). Todo asteroide tem Atmosfera Nenhuma, Gravidade Muito baixa (Desgaste gravitacional só para quem não tem Botas Magnéticas ou Propulsores de Manobra) e Temperatura rolada normalmente com a regra do vácuo. Mover-se a pé sem ancoragem exige um teste de Acrobácia (CD 12) por cena; em uma falha, o personagem se desprende e precisa ser resgatado ou usar propulsores.

**Riqueza:** asteroides são ricos em minério. Todo asteroide tem pelo menos um depósito Mineral; role a riqueza (passo 9 da seção 10.2) com +4.

### Estações e naufrágios

Estações abandonadas e naves naufragadas são exploradas como as ruínas (seção 10.9), com **setores** no lugar de salas: cada 4 setores atravessados consomem 1 cena de exploração. Use o Grau, as armadilhas (trocando o tema ancestral por falhas mecânicas, sistemas de defesa e vácuo) e os enigmas (como sistemas a reativar) da seção 10.9.

**Tamanho (d6):** 1–2 Nave pequena (1d4 setores), 3–4 Nave grande ou estação pequena (2d4 + 2), 5 Estação (3d4 + 3), 6 Complexo orbital (4d6).

**Origem (d8):**

| d8  | Origem                                   |
| --- | ---------------------------------------- |
| 1   | Cargueiro civil                          |
| 2   | Nave militar de uma faccão               |
| 3   | Estação de mineração                     |
| 4   | Laboratório de pesquisa                  |
| 5   | Nave de colonos                          |
| 6   | Nave pirata                              |
| 7   | Nave de origem desconhecida              |
| 8   | Nave ancestral (use as tabelas de ruína) |

**O que aconteceu (d8):**

| d8  | Causa              | Efeito                                                                          |
| --- | ------------------ | ------------------------------------------------------------------------------- |
| 1   | Falha de reator    | Radiação Moderada em metade dos setores; Severa perto do reator.                |
| 2   | Ataque             | Rombos no casco: Vácuo Severo em metade dos setores. Os atacantes podem voltar. |
| 3   | Infestação         | Fauna alienígena ou patógeno a bordo.                                           |
| 4   | Motím              | Defesas internas ativas e registros apagados.                                   |
| 5   | Abandono planejado | Sistemas desligados, pouco perigo, pouco valor, mas registros intactos.         |
| 6   | IA rebelde         | Os sistemas reagem ao grupo; a IA pode negociar ou atacar.                      |
| 7   | Fenômeno ancestral | Interferência ancestral Moderada em todos os setores.                           |
| 8   | Desconhecida       | Não há corpos, nem danos, nem explicação.                                       |

**Atmosfera interna (d6):** 1–2 Vácuo (Severo), 3–4 Ar rarefeito ou viciado (Vácuo Leve), 5 Ar respirável, 6 Atmosfera tóxica Moderada.

**Recompensa principal (d8):** 1–2 depósito Tecnológico Grande, 3 carga comercial (1d6 × 500 créditos em mercadorias, que ocupam 10 de carga), 4 módulo de nave recuperável, 5 registros (2 PD), 6 sobrevivente, 7 coordenadas de dobra, 8 algo que alguém quer de volta.

**Salvamento:** uma nave naufragada de origem conhecida pode ter dono. Recuperar carga ou módulos dela é legal em alguns setores e roubo em outros (capítulo 2). O Narrador deve deixar claro, antes do saque, se há alguém com direito sobre o naufrágio.

### Megaestruturas

Megaestruturas são construções dos Antigos em escala planetária ou maior: o lugar mais perigoso e mais valioso da galáxia. Cada uma é uma região de hexágonos de 10 km com biomas artificiais.

| d6  | Megaestrutura       | Característica                                                                                                 |
| --- | ------------------- | -------------------------------------------------------------------------------------------------------------- |
| 1   | Anel orbital        | Uma faixa habitável ao redor de um planeta; gravidade artificial que falha em alguns hexágonos.                |
| 2   | Fragmento de esfera | Um pedaço de uma casca que um dia envolveu uma estrela; Calor Severo no lado da estrela, Frio Severo no outro. |
| 3   | Nave-mundo          | Uma nave do tamanho de uma lua, ainda em movimento.                                                            |
| 4   | Arquivo planetário  | Um planeta inteiro escavado em corredores e câmaras de dados.                                                  |
| 5   | Motor estelar       | Uma máquina presa a uma estrela; Radiação Severa em toda parte.                                                |
| 6   | Portão              | Uma estrutura que talvez leve a outro lugar, ou a outro tempo.                                                 |

**Regras para megaestruturas:**

- Todos os hexágonos têm nível de perigo Hostil ou Letal.
- Interferência ancestral Leve em toda a megaestrutura, além dos perigos locais.
- Cada hexágono tem 1 chance em 3 de conter uma ruína completa (seção 10.9) em vez de rolar o conteúdo.
- Descobrir a função de uma megaestrutura vale 10 PD e deve sempre estar ligado ao mistério central da campanha.
- Megaestruturas devem ser raras: no máximo uma por setor, e nunca geradas por acaso sem a aprovação do Narrador (mesmo que o passo 1 da seção 10.2 role 20).

## 10.11 Postos Avançados

Um posto avançado é uma base que o grupo constrói em um corpo celeste: um refúgio seguro, um ponto de reabastecimento e, com o tempo, uma fonte de recursos e de influência. Os custos em créditos são provisórios (capítulo 12).

### Fundando um posto

- Um posto pode ser fundado em qualquer hexágono **que não seja Letal**. Em um hexágono revelado como **Local adequado para posto** (seção 10.3), todos os custos em recursos do Núcleo e do primeiro módulo caem pela metade (arredondado para cima).
- Fundar exige construir o **Núcleo** (tabela de módulos). Ele inclui um gerador e um abrigo mínimo.
- O grupo só pode manter **um posto por corpo celeste**, e no máximo **um posto para cada 4 níveis da média do grupo** (arredondado para cima) no total.

### Construindo

Construir um módulo exige pagar os recursos e os créditos e gastar a quantidade indicada de **ações de construção**. Uma ação de construção é uma **ação de interlúdio** (Construir) gasta por qualquer personagem presente no posto, ou **2 cenas de exploração** de um personagem trabalhando no local. Vários personagens podem dividir as ações de construção de um mesmo módulo. Qualquer personagem pode fazer um teste de Tecnologia (CD 15) ao gastar sua ação: com sucesso por 5 ou mais, ela conta como 2 ações de construção.

Os recursos e os créditos são pagos quando a construção começa. Um módulo só funciona depois de todas as ações de construção serem feitas.

### Níveis do posto

| Nível | Nome        | Espaços de módulo (sem contar o Núcleo) | Custo para alcançar                                                               |
| ----- | ----------- | --------------------------------------- | --------------------------------------------------------------------------------- |
| 1     | Acampamento | 3                                       | Construir o Núcleo                                                                |
| 2     | Base        | 6                                       | 15 recursos, 4.000 créditos, 4 ações de construção                                |
| 3     | Colônia     | 10                                      | 30 recursos, 12.000 créditos, 8 ações de construção; exige Habitação e Hidroponia |

### Energia

O Núcleo fornece energia para **4 módulos**. Cada Gerador adicional fornece mais 4. Um módulo sem energia não funciona. Os módulos marcados com "0" na coluna de energia não consomem.

### Módulos

| Módulo                   | Recursos | Créditos | Ações | Energia | Efeito                                                                                                                                                                                                                   |
| ------------------------ | -------- | -------- | ----- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Núcleo**               | 10       | 2.000    | 2     | 0       | Abrigo para 4 personagens que conta como ambiente protegido contra perigos de até intensidade Moderada. Fornece energia para 4 módulos.                                                                                  |
| Gerador                  | 6        | 1.500    | 2     | 0       | +4 de energia. Em um hexágono com depósito Energético ou Núcleo Geotérmico instalado, +6.                                                                                                                                |
| Habitação                | 6        | 1.000    | 2     | 1       | Abrigo para mais 8 pessoas. Acampar aqui recebe +2.                                                                                                                                                                      |
| Suporte de Vida Avançado | 8        | 3.000    | 3     | 1       | O posto inteiro conta como ambiente protegido contra perigos de até intensidade Extrema. Acampar aqui restaura todas as reservas dos personagens (seção 10.4).                                                           |
| Depósito                 | 4        | 500      | 1     | 0       | Guarda até 50 de carga. Pode manter até 4 níveis de estoque de Suprimentos (cada nível custa 4 recursos orgânicos ou 2 Rações de Expedição).                                                                             |
| Hidroponia               | 6        | 2.000    | 2     | 1       | Produz 1 nível de estoque de Suprimentos por interlúdio, até o limite do Depósito. Exige água no hexágono ou 2 recursos por interlúdio.                                                                                  |
| Extrator                 | 8        | 2.500    | 3     | 1       | Instalado sobre um depósito revelado no hexágono: extrai 2 recursos dele por interlúdio, sem ação de ninguém, até o depósito se esgotar. Pode ser movido para outro depósito do hexágono com 1 ação de construção.       |
| Oficina                  | 6        | 2.000    | 2     | 1       | +2 em Refinar Equipamentos feito no posto. Repara veículos (20 PV por cena de exploração, sem teste e sem gastar recursos). Permite instalar módulos de traje sem custo de interlúdio.                                   |
| Enfermaria               | 6        | 2.500    | 2     | 1       | +2 em Tratar. Um descanso aqui remove Irradiado e Doente, como a enfermaria da nave.                                                                                                                                     |
| Laboratório              | 8        | 3.000    | 3     | 1       | +2 em Estudar. Uma vez por interlúdio, um personagem pode analisar amostras trazidas pelo grupo e gerar 1 PD, até o máximo de 5 PD por corpo celeste para o laboratório.                                                 |
| Torre de Comunicações    | 6        | 2.500    | 2     | 1       | Guarda uma cópia do Registro de Descobertas (seção 10.8), permite gastar PD no posto e comunicar-se com a nave em qualquer ponto do sistema.                                                                             |
| Plataforma de Pouso      | 6        | 1.500    | 2     | 0       | Pousar e decolar no posto nunca exige teste. Veículos são reabastecidos aqui durante um Acampar se houver Gerador.                                                                                                       |
| Sensor de Superfície     | 4        | 2.000    | 1     | 1       | A cada interlúdio, revela bioma, terreno e nível de perigo de todos os hexágonos a até 2 hexágonos do posto (sem gerar dados de mapeamento nem PD).                                                                      |
| Defesas                  | 8        | 3.000    | 2     | 1       | Torres automatizadas. O posto ganha um Valor de Defesa de 15 e faz um ataque por rodada (+8 no acerto, 3d10 de dano) contra invasores. Pode ser construído até 3 vezes; cada cópia dá +2 no Valor de Defesa e +1 ataque. |
| Câmara de Sintonia       | 8        | 4.000    | 3     | 2       | Um ambiente blindado para Portadores. Treinar Matriz e Compilar Protocolo feitos aqui custam 1 recurso a menos (mínimo 1). Exige um Fragmento Ancestral na construção, além dos recursos.                                |

**Regras de limite:**

- Cada módulo só pode ser construído **uma vez por posto**, exceto Gerador, Habitação, Extrator, Depósito e Defesas.
- Os bônus de módulos iguais em postos diferentes não se somam: um personagem só recebe o bônus do posto onde está.
- Produção por interlúdio (Extrator, Hidroponia, Laboratório) só acontece em interlúdios em que pelo menos um personagem do grupo esteja no mesmo sistema estelar que o posto, ou se o posto tiver Torre de Comunicações e uma equipe contratada (veja Manutenção).

### Manutenção

No início de cada interlúdio, o posto consome **1 recurso para cada 3 módulos** (arredondado para cima, sem contar o Núcleo). Se o grupo não pagar, um módulo à escolha do Narrador fica desligado até o pagamento. Recursos guardados no Depósito ou produzidos pelo Extrator podem pagar a manutenção automaticamente.

**Equipe contratada:** por 500 créditos por interlúdio, o posto fica com uma equipe que mantém a produção funcionando na ausência do grupo e defende o posto (1 aliado iniciante por nível do posto). O Intendente e o Diplomata (capítulo 7) podem ter habilidades que alteram esse custo.

### Ameaças ao posto

Um posto pode ser alvo de fauna, piratas, faccões ou fenômenos. Uma vez por interlúdio em que o grupo estiver longe, o Narrador pode rolar 1d6 (1d4 em hexágonos Hostis): com 1, algo ameaça o posto. Se o grupo não estiver presente, compare o Valor de Defesa do posto (10 sem Defesas) com uma CD de 12 a 20, definida pelo Narrador. Em uma falha, um módulo à escolha do Narrador é danificado e precisa de 1 ação de construção e metade dos recursos originais para voltar a funcionar. Se o grupo estiver presente, a ameaça vira uma cena normal.

## 10.12 Fauna Alienígena e Domesticação

A vida alienígena pode ser ameaça, alimento, objeto de estudo ou companheira de viagem. As estatísticas das criaturas ficam no capítulo 13; esta seção adapta a ação **Domesticar Criatura** do livro base.

### Capturar

Só uma criatura **capturada viva** pode ser domesticada. Uma criatura está capturada quando está:

- reduzida a 0 PV por dano não letal (o atacante declara antes de rolar o dano que vai poupar a criatura) e contida; ou
- presa por Agarrado, rede, armadilha ou Protocolo até ser colocada em uma contenção; ou
- filhote, ovo ou larva recolhido do ninho (conteúdo Ninho ou covil da seção 10.3).

**Contenção:** uma criatura capturada foge na primeira oportunidade, a menos que esteja em uma **Jaula de Contenção** (item, até tamanho Médio, 800 créditos), em um compartimento de carga reforçado da nave ou em uma Habitação de posto avançado adaptada. Criaturas Grandes ou maiores só podem ser contidas na nave ou em um posto.

**Ambiente:** uma criatura retirada do seu planeta continua sujeita aos perigos do ambiente novo. Se o ar, a temperatura ou a gravidade forem diferentes dos do mundo de origem, ela precisa de contenção ambiental (um compartimento ou módulo ajustado com 2 recursos por interlúdio), ou faz os testes de perigo como um personagem sem traje.

### A ação de interlúdio Domesticar

O personagem faz um teste de **Adestramento** e a criatura faz um teste de **Vontade**. Se o resultado do personagem superar o da criatura **por 5 ou mais**, a criatura é domesticada.

**Modificadores no teste da criatura:**

| Situação                                                           | Modificador                                                                        |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| Bem tratada durante o cativeiro (alimentada, sem ferimentos novos) | −2 a −5                                                                            |
| Maltratada (ferida, privada de alimento, exposta a perigos)        | +2 a +10                                                                           |
| A espécie foi catalogada com Estudar pelo grupo                    | −2                                                                                 |
| Criada desde filhote, ovo ou larva                                 | −5                                                                                 |
| Predador de topo da cadeia alimentar                               | +5                                                                                 |
| Construto ou máquina                                               | Não pode ser domesticada (use Tecnologia para reprogramar, se o Narrador permitir) |
| Espécie inteligente                                                | Não pode ser domesticada: só negociação                                            |

O total de modificadores por tratamento fica entre −10 e +10, como no livro base.

**Vantagem:** gastando **3 recursos orgânicos** antes do teste (alimento e estímulos adequados à espécie), o personagem rola com vantagem. Se a espécie não foi catalogada com Estudar, o grupo não sabe qual alimento serve, e gastar os recursos não dá vantagem.

**Falhas:** uma criatura só pode ser alvo de Domesticar **uma vez por interlúdio**. Se o personagem perder por 10 ou mais, a criatura fica hostil e recebe +5 nas tentativas seguintes. Depois de 3 falhas, ela não pode mais ser domesticada por ninguém do grupo.

### Companheiros

Uma criatura domesticada vira um **companheiro**, um aliado iniciante (livro base) com uma das funções abaixo, escolhida pelo Narrador de acordo com a anatomia e o comportamento da espécie. O dono pode tentar ensinar uma segunda função gastando uma ação de interlúdio e passando num teste de Adestramento (CD 18). Um companheiro tem no máximo 2 funções.

| Função     | Exigência                     | Efeito                                                                                                                                                                                                                                             |
| ---------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Montaria   | Tamanho Grande ou maior       | Na exploração, funciona como veículo de 2 hexágonos por cena em terreno Aberto para até 2 cavaleiros (Pilotagem ou Adestramento para conduzir). Se a espécie for nativa do bioma, trata o terreno Difícil daquele bioma como Aberto. Não é selada. |
| Farejador  | Sentidos aguçados             | +2 nas ações Explorar e Caçar e Forragear do dono.                                                                                                                                                                                                 |
| Sentinela  | Qualquer                      | Conta como um personagem fazendo a ação Vigiar em toda cena de exploração, com Percepção igual à da criatura.                                                                                                                                      |
| Carga      | Tamanho Médio ou maior        | Carrega 10 recursos (Médio) ou 20 (Grande ou maior).                                                                                                                                                                                               |
| Combatente | Qualquer criatura com ataques | Luta ao lado do dono como aliado iniciante, seguindo as regras de aliados do livro base.                                                                                                                                                           |

**Limites:**

- Cada personagem pode ter **1 companheiro + 1 a cada 3 níveis**. Além disso, criaturas domesticadas precisam ficar em um posto avançado ou na nave, sem acompanhar a expedição.
- Na exploração, cada companheiro conta como um personagem para o consumo de Suprimentos (seção 10.4).
- Um companheiro que seja uma criatura Portadora de Snippet (capítulo 13) mantém o Snippet. Ele só pode ser extraído da criatura morta, seguindo as regras do capítulo 8.
- Se o dono maltratar o companheiro (o abandonar em perigo, usar como escudo, o deixar sem alimento), o Narrador pode exigir um novo teste de Domesticar; em uma falha, a criatura foge ou se torna hostil.
