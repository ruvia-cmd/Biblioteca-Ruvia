Este capítulo é o bestiário de New Meridian. Ele traz as fichas prontas de capangas, soldados, netrunners, líderes, fixers, máquinas, ciberpsicopatas e criaturas das Terras Áridas, organizadas por facção. Também traz o nível de ameaça **Lenda**, a regra para levar qualquer ficha a qualquer nível, a tabela de espólio e as recomendações para montar encontros.

As fichas usam a tabela de NPCs por nível de ameaça do Capítulo 11 (seção 11.9). Este capítulo completa essa tabela com os valores que ela não trazia (Defesa de Rede, RAM, perícias e Categoria dos implantes) e com o quinto nível de ameaça.

## Como ler as fichas

Todas as fichas deste capítulo são **simplificadas**. Elas não têm atributos nem lista completa de perícias: trazem só o que o Narrador precisa durante a cena.

|Campo|O que significa|
|---|---|
|**Ameaça e nível**|O nível de ameaça (Capanga, Soldado, Elite, Chefe ou Lenda) e o nível do NPC (**N**). Todos os números da ficha saem desses dois valores (seção 17.1).|
|**PV**|Pontos de Vida máximos. Para Lendas e ciberpsicopatas, o valor da ficha não inclui o bônus por personagem jogador; some-o na hora.|
|**Def**|Defesa. Já inclui a armadura e os implantes que aumentam a Defesa.|
|**RD**|Redução de dano da armadura e dos implantes, por tipo. "RD 4" sem tipo é contra dano físico.|
|**D. Rede**|Defesa de Rede (Capítulo 10). Criaturas sem nenhum implante aparecem com "—" e são imunes a hacks rápidos e de combate. Máquinas aparecem com a Segurança (seção 17.9).|
|**RAM**|RAM máxima / Recarga de RAM por turno.|
|**Ataque**|O bônus no teste de ataque. Vale para Luta, Pontaria e Hacking.|
|**Ataques**|As armas, com o dano já somado. O bônus de dano do nível de ameaça já inclui atributos e a Categoria da arma; não some nada a mais.|
|**Implantes**|Os implantes do Capítulo 9, com a Categoria entre parênteses. Os efeitos seguem o catálogo da seção 9.8 com aquela Categoria. Os implantes básicos gratuitos (Interface Neural e Óptica Básica) não aparecem: todo NPC com D. Rede tem os dois, na mesma Categoria dos outros implantes dele.|
|**Perícias**|**Principal** e **secundária**. A perícia principal usa o bônus de Ataque; a secundária usa Ataque − 2. Qualquer outro teste usa +⌊N/10⌋.|
|**Tática**|Como o NPC luta, quando foge e o que faz quando a cena muda.|
|**Especial**|Regras próprias daquela ficha. Uma regra especial vale só para a ficha que a traz.|

**Arredondamento.** Toda divisão deste capítulo é arredondada para baixo, como no Capítulo 11. O símbolo ⌊N/5⌋ significa "N dividido por 5, arredondado para baixo".

**NPCs com Cyberdeck.** Um NPC com Cyberdeck segue as regras da seção 9.7 com a Categoria indicada. O Cyberdeck de Netrunner já está somado na RAM e na Recarga da ficha (+C de RAM; +1 de Recarga nas Categorias 3 e 4), e a ficha traz a CD dos hacks (10 + C × 2) e os hacks instalados.

**Consumíveis.** Um NPC só usa os consumíveis que estão na ficha dele. O que ele gastar não aparece no espólio.

**NPCs importantes.** Toda ficha com nome próprio (líderes, chefes e fixers) segue as regras de Morrendo dos personagens (seção 11.4). As outras fichas morrem a 0 PV por dano letal, sem testes.

## 17.1 Níveis de ameaça

Todo NPC tem um dos cinco níveis de ameaça. Os quatro primeiros são os do Capítulo 11. O quinto, **Lenda**, é novo e fica acima do Chefe.

### A tabela completa

**N** é o nível do NPC, de 1 a 60. Todas as divisões são arredondadas para baixo.

|Ameaça|PV|Ataque|Bônus de dano|Defesa|Defesa de Rede|RAM / Recarga|Categoria máxima dos implantes|
|---|---|---|---|---|---|---|---|
|**Capanga**|8 + (N × 2)|+2 + N/5|+0|10 + N/5|9 + N/5|2 / 1|1|
|**Soldado**|15 + (N × 3)|+3 + N/4|+2|11 + N/4|10 + N/4|(4 + N/10) / 1|2|
|**Elite**|25 + (N × 4)|+4 + N/3|+4|12 + N/3|11 + N/3|(6 + N/8) / 2|3|
|**Chefe**|50 + (N × 8)|+5 + N/3|+6|13 + N/3|12 + N/3|(8 + N/6) / 2|4|
|**Lenda**|75 + (N × 12), +10 por personagem jogador|+6 + N/3|+8|14 + N/3|13 + N/3|(10 + N/5) / 3|5|

O PV do Chefe é o da Elite × 2, como no Capítulo 11. O PV da Lenda é o da Elite × 3, mais 10 por personagem jogador na cena.

**Categoria dos implantes.** A Categoria de cada implante, arma e Cyberdeck de um NPC é **1 + N/12**, até o máximo do nível de ameaça. Em números: Categoria 1 do nível 1 ao 11, 2 do 12 ao 23, 3 do 24 ao 35, 4 do 36 ao 47 e 5 do 48 ao 60. Uma ficha pode trazer um implante abaixo dessa Categoria (cromo barato, de segunda mão ou antigo), mas nunca acima.

### Lenda

Uma Lenda é alguém cujo nome a cidade inteira conhece e cuja morte mudaria New Meridian. Ela é o desafio de uma campanha, não de uma sessão. Uma Lenda segue a tabela acima e tem estes traços:

|Traço|Efeito|
|---|---|
|**Ritmo de lenda**|Duas vezes por rodada, no fim do turno de outra criatura, a Lenda faz uma ação secundária ou se move até metade da Movimentação. Ela não pode usar o Ritmo de lenda duas vezes no fim do mesmo turno.|
|**Recusar o destino**|Três vezes por combate, quando falha num teste de resistência ou sofreria uma condição, a Lenda passa no teste ou ignora a condição.|
|**Nunca desprevenida**|Uma Lenda surpresa perde só a ação primária do primeiro turno; ela ainda age, se move e reage. Ela nunca sofre abate silencioso (seção 11.6).|
|**Fase de lenda**|Na primeira vez que os PV dela caem para metade ou menos, todas as condições nela terminam e ela ativa o traço de fase da ficha.|
|**Uma por cena**|Só existe uma Lenda por cena. Uma Lenda não recebe o modelo de ciberpsicopata (seção 11.8).|

Uma Lenda não age duas vezes por rodada, não recupera PV no meio do combate (a não ser que a ficha diga) e pode ser derrotada como qualquer NPC. Ela só é difícil.

### Chefes

Um Chefe é o desafio principal de uma cena. Use no máximo um Chefe por cena, como manda o Capítulo 11. Chefes e criaturas de nível maior que o do personagem + 5 não sofrem abate silencioso (seção 11.6).

## Levar uma ficha a outro nível

Cada ficha deste capítulo vem num nível típico para a facção. Para usar a mesma ficha em outro nível:

1. Escolha o novo N. Pelo Capítulo 2, os NPCs de um encontro têm o nível médio do grupo, dentro da faixa de nível do distrito.
2. Recalcule PV, Ataque, Defesa, Defesa de Rede e RAM com a tabela acima. O nível de ameaça não muda.
3. Recalcule a Categoria de cada implante, arma e Cyberdeck com 1 + N/12, até o máximo do nível de ameaça. Implantes da ficha que estavam abaixo da Categoria normal continuam abaixo pela mesma diferença.
4. Os valores dos implantes mudam com a nova Categoria (C nas fórmulas do catálogo). A CD dos hacks muda para 10 + C × 2.
5. O bônus de dano, a tática e as regras especiais não mudam. Regras especiais com números escritos com N mudam com o novo N.

### Atalho por nível

Para ajustar rápido no meio da sessão, cada nível a mais ou a menos muda a ficha assim:

|Ameaça|PV por nível|Ataque e Defesa|Defesa de Rede|
|---|---|---|---|
|Capanga|2|+1 a cada 5 níveis|+1 a cada 5 níveis|
|Soldado|3|+1 a cada 4 níveis|+1 a cada 4 níveis|
|Elite|4|+1 a cada 3 níveis|+1 a cada 3 níveis|
|Chefe|8|+1 a cada 3 níveis|+1 a cada 3 níveis|
|Lenda|12|+1 a cada 3 níveis|+1 a cada 3 níveis|

**Exemplo.** O Operador de Contrato da Halvorsen-Kade é Soldado de nível 30: PV 105, Ataque +10, Defesa 18. Num grupo de nível 40, ele fica com PV 15 + 120 = 135, Ataque +3 + 10 = +13, Defesa 11 + 10 = 21 e Defesa de Rede 20. Os implantes dele continuam na Categoria 2, o máximo de um Soldado.

### Mudar o nível de ameaça

O Narrador também pode promover ou rebaixar uma ficha: um Soldado da Nona Brigada pode virar o sargento de um esquadrão (Elite). Para isso, recalcule tudo com a linha do novo nível de ameaça e troque o bônus de dano. A ficha ganha no máximo um implante novo por nível de ameaça acima do original, à escolha do Narrador. Rebaixar segue o caminho inverso e tira um implante por nível de ameaça.

## 17.2 Inimigos em cena

### Inimigos escondidos

Os NPCs também se escondem, e usam a mesma mecânica de palpite da furtividade (seção 11.6), com os números da ficha.

1. O Narrador rola **1d20 + Furtividade** do NPC. Se Furtividade for a perícia principal ou secundária da ficha, use esse valor; se não, use +N/10. O resultado é o **alcance**.
2. O Narrador escolhe o número escondido entre 1 e o alcance e **anota antes** de o primeiro jogador dar um palpite. Diz o alcance aos jogadores.
3. Sempre que o NPC escondido faz uma ação (as mesmas ações da seção 11.6), cada personagem que poderia percebê-lo dá um palpite. Palpites errados não podem ser repetidos na mesma cena.
4. Um personagem pode usar uma ação primária para **vasculhar**: ele dá 2 palpites na hora, mesmo que o NPC não tenha agido.
5. Um palpite certo encontra o NPC. Um grupo de NPCs escondidos segue a regra de grupo da seção 11.6: o de maior Furtividade rola, cada outro acrescenta 1 Vantagem e um palpite certo encontra todos.

NPCs escondidos não têm barra de suspeita: os personagens jogadores não ficam mais desconfiados com palpites errados, mas também não perdem a chance de achar o NPC. Um NPC escondido que ataca é encontrado depois do ataque, a menos que o ataque seja um abate silencioso. O abate silencioso de um NPC usa o limite da seção 11.6 com o nível dele contra os PV atuais do personagem.

### Inimigos vigiando

Quando os personagens se escondem, os NPCs são os observadores da seção 11.6. Dois ajustes valem para as fichas deste capítulo:

- **Vigilantes.** Um NPC com Percepção como perícia principal ou secundária conta como **dois observadores** enquanto a suspeita estiver em Desconfiado ou acima.
- **Implantes de detecção.** Óptica Sentinela, Visão Térmica, Sensores de Pressão e Visão de Rede seguem os efeitos do catálogo. Um NPC com Visão Térmica ou Visão de Rede dá palpites contra quem está sob camuflagem óptica.

### Netrunners inimigos rastreando

Um netrunner inimigo rastreia pelo palpite da seção 10.5, usando o Ataque da ficha como Hacking. Ele faz o contra-hack da seção 10.6 com o mesmo bônus. Fichas com "Rastreador" na linha Especial dão 1 palpite de rastreamento a mais cada vez que dão palpites.

## Espólio

Role uma vez por NPC derrotado, ou uma vez por grupo de capangas. O dinheiro vem de cartões, chips de crédito e contas que a Interface Neural do NPC deixa abertas por alguns minutos depois que ele cai.

|Ameaça|Eddies|Itens|Extra|
|---|---|---|---|
|**Capanga**|2d6 × 10|1 pacote de munição comum.|—|
|**Soldado**|4d6 × 10|As armas da ficha.|1d6: com 5 ou 6, 1 consumível.|
|**Elite**|1d6 × 100|As armas e a armadura da ficha. 1 consumível.|1d6: com 6, 1 recurso.|
|**Chefe**|3d6 × 100|As armas e a armadura da ficha. 2 consumíveis.|1d4 recursos e 1 pista (um chip de dados, uma chave, um contato).|
|**Lenda**|1d6 × 1.000|As armas e a armadura da ficha.|1d6 + 2 recursos e 1 item único escolhido pelo Narrador.|

**Consumível (1d6).** 1: Curativo de Campo. 2: Injetor de Cura. 3: Spray Coagulante. 4: a droga de combate da ficha, ou Foco Azul. 5: uma granada de Fragmentação ou de Fumaça na Categoria da ficha. 6: Imunossupressor Padrão.

### Armas, armaduras e implantes tomados

Equipamento tomado de um NPC é usado, marcado e rastreável. Por isso:

- **Armas e armaduras** tomadas de NPCs podem ser usadas normalmente, mas só são vendidas por **10% do preço** da Categoria, e só no mercado negro.
- **Implantes** podem ser extraídos de um NPC morto ou inconsciente com uma ação de 10 minutos e um teste de Medicina contra CD 15 + (C × 2), com kit de medicina. Se falhar, o implante é destruído. Todo implante extraído sai **avariado** (seção 9.6) e só é vendido por 10% do preço, no mercado negro. Implantes de Lendas e de NPCs com a palavra "protótipo" na ficha não podem ser instalados por personagens: eles só funcionam com o sistema nervoso do dono original.
- Extrair cromo de alguém vivo é o negócio da Ceifa. O Narrador pode tratar isso como um contrato sujo, com as consequências de reputação do Capítulo 14.

## Montar encontros

Estas são recomendações, não regras. Use o **nível médio do grupo** como o N dos NPCs, dentro da faixa do distrito (Capítulo 2), e some o valor de ameaça dos NPCs do encontro.

|Ameaça|Valor|
|---|---|
|Capanga|1|
|Soldado|2|
|Elite|4|
|Chefe|8|
|Lenda|16|

|Encontro|Valor por personagem jogador|Exemplo para 4 personagens|
|---|---|---|
|**Fácil**|2|4 Soldados, ou 8 Capangas.|
|**Padrão**|3|4 Soldados e 1 Elite.|
|**Difícil**|4|1 Chefe e 4 Soldados, ou 2 Elites e 4 Soldados.|
|**Mortal**|6|1 Lenda e 2 Elites, ou 1 Chefe, 2 Elites e 4 Soldados.|

- Um NPC 5 ou mais níveis acima do grupo conta com o dobro do valor. Um NPC 5 ou mais níveis abaixo conta com a metade.
- Um grupo que gastou RAM, consumíveis e PV numa cena anterior está mais fraco do que o valor sugere. Depois de dois encontros padrão sem descanso, trate um encontro difícil como mortal.
- Os personagens de um contrato de dificuldade 1 a 5 (Capítulo 14) costumam enfrentar, no encontro mais forte do contrato: fácil (1), padrão (2), difícil (3), difícil com Chefe (4) e mortal (5).
- Encontros com Lendas são o fim de um arco. Não use mais de uma Lenda a cada três contratos.
- Fuga e rendição fazem parte do jogo. Capangas fogem quando metade do grupo cai; Soldados quando o líder cai; Elites e Chefes seguem a Tática da ficha.

## 17.3 Corporações

As nove corporações da Mesa dos Nove (Capítulo 2, seção 2.4) têm o equipamento mais caro e os níveis mais altos da cidade. Cada uma traz seis fichas de segurança e operação, o Chefe da facção e o líder. Os líderes corporativos raramente lutam: quando um deles entra em combate, alguma coisa já deu muito errado.

**Granadas e armas de área.** O dano de área de granadas e armas pesadas não recebe o bônus de dano do nível de ameaça, só o da Categoria (seções 12.4 e 12.8). As fichas já trazem o dano e a CD certos. Isso vale para todo o capítulo.

### Halvorsen-Kade

O maior exército privado do mundo. Disciplina, cobertura, fogo de supressão e reforços que sempre chegam.

#### Vigia de Patrulha · Capanga, nível 20

- **Combate:** PV 48 · Def 14 · RD 1 (+1 contra armas de fogo) · D. Rede 13 · RAM 2/1 · Ataque +6
- **Ataques:** Enxame (submetralhadora), 1d6, Leve, Automática (6).
- **Implantes:** Trama Antiprojétil (1). Armadura: Jaqueta Blindada (1).
- **Perícias:** Pontaria (principal), Percepção (secundária).
- **Tática:** Anda em grupos de quatro. No primeiro turno, um deles chama reforço (2 Operadores de Contrato chegam em 1d4 + 1 rodadas) e os outros procuram cobertura. O grupo foge quando metade cai.

#### Operador de Contrato · Soldado, nível 30

- **Combate:** PV 105 · Def 18 · RD 4 (+2 contra armas de fogo) · D. Rede 17 · RAM 7/1 · Ataque +10
- **Ataques:** Sentinela (fuzil), 2d6 + 2, Automática (cone de 9 m). Faca Tática, 1d4 + 2.
- **Implantes:** Trama Antiprojétil (2), Placas de Antebraço (2). Armadura: Colete Tático (2).
- **Perícias:** Pontaria (principal), Atletismo (secundária).
- **Tática:** Usa fogo automático para prender o grupo atrás da cobertura enquanto o Granadeiro arremessa.
- **Especial:** **Disciplina de contrato.** Enquanto houver uma Elite ou um Chefe da Halvorsen-Kade de pé na cena, ele não foge e é imune a Amedrontado.

#### Granadeiro Tático · Soldado, nível 32

- **Combate:** PV 111 · Def 19 · RD 4 · D. Rede 18 · RAM 7/1 · Ataque +11
- **Ataques:** Semeadora (lança-granadas, Cargas 6), com 4 granadas de Fragmentação (2) e 2 de Fumaça. Fragmentação: 3d6 + 1 explosivo, raio de 4 m, Reflexos contra CD 21 (10 + Pontaria) para metade. Diplomata (pistola), 1d6 + 2.
- **Implantes:** Placas de Antebraço (2), Respirador Nasal (2). Armadura: Colete Tático (2).
- **Perícias:** Pontaria (principal), Percepção (secundária).
- **Tática:** Abre com fumaça entre o grupo e os Operadores. Depois, fragmentação em quem estiver a até 4 m de outro personagem.

#### Atirador de Contrato · Elite, nível 35

- **Combate:** PV 165 · Def 23 · RD 4 · D. Rede 22 · RAM 10/2 · Ataque +15 (+16 à distância)
- **Ataques:** Atalaia (rifle de precisão), 2d10 + 4, alcance 60 / 180, Recarga; +3 de dano contra alvos a mais de 20 m. Juiz (revólver), 1d10 + 4.
- **Implantes:** Óptica Basilisco (3), Óptica Telemétrica (3), Cyberdeck Mira Tática (3). Armadura: Terno Balístico (3).
- **Perícias:** Pontaria (principal), Percepção (secundária, vigilante).
- **Tática:** Fica numa posição alta, a 30 m ou mais. No primeiro turno usa Travar Alvos nos três alvos mais perigosos. Quando é encontrado, troca de posição em vez de atirar.

#### Escudeiro de Assalto · Elite, nível 38

- **Combate:** PV 186 · Def 27 · RD 9 (12 parado) · D. Rede 23 · RAM 10/2 · Ataque +16
- **Ataques:** Juiz (revólver), 1d10 + 4.
- **Implantes:** Coluna Reforçada (3), Ossos de Titânio (3, já somado), Para Bellum (3). Armadura: Armadura de Assalto (3), sem a penalidade de Movimentação. Escudo de Assalto (3, já somado).
- **Perícias:** Atletismo (principal), Luta (secundária).
- **Tática:** Planta o escudo no chão (ação secundária) e não se move: tem cobertura total contra ataques vindos da frente e RD 12 por causa do Para Bellum.
- **Especial:** **Muralha móvel.** Com o escudo plantado, aliados adjacentes atrás dele têm cobertura parcial contra ataques vindos da frente.

#### Netrunner de Contenção · Elite, nível 36

- **Combate:** PV 169 · Def 24 · RD 3 · D. Rede 23 (+6 contra hacks com o Firewall) · RAM 16/3 · Ataque +16
- **Cyberdeck:** Netrunner (3). CD dos hacks 16. Hacks: Sinal de Eco, Pane de Arma, Trava Motora, Silêncio de Rede, Contágio.
- **Ataques:** Faísca (pistola tecnológica), 1d8 + 4.
- **Implantes:** Firewall Ressonante (3), Expansor de RAM (3, já somado). Armadura: Jaqueta Blindada (3).
- **Perícias:** Hacking (principal), Percepção (secundária).
- **Tática:** Fica fora de vista e hackeia por uma câmera controlada. Usa Silêncio de Rede no netrunner do grupo e Pane de Arma em quem tem a arma mais perigosa.
- **Especial:** Rastreador.

#### Chefe: Coronel Edda Brannvik · Chefe, nível 48

Comandante da Força de Resposta da Halvorsen-Kade em New Meridian. Ela já tomou três países e não vê diferença entre um país e um quarteirão.

- **Combate:** PV 446 · Def 29 · RD 8 (+4 contra armas de fogo) · D. Rede 28 · RAM 16/2 · Ataque +21 · Iniciativa e Reflexos +4
- **Ataques:** Bastião (fuzil), 2d8 + 6, Automática. Fio de Diretoria (lâmina), 1d10 + 6.
- **Implantes:** Ossos de Titânio (4, já somado), Trama Antiprojétil (4), Costelas-Gaiola (4), Cyberdeck Acelerador Temporal (4). Armadura: Placas de Combate (4).
- **Perícias:** Pontaria (principal), Intimidação (secundária).
- **Tática:** Nunca começa a luta sozinha. Usa Tempo Lento no segundo turno, depois de ver quem é o mais perigoso do grupo.
- **Especial:** **Ordem de comando.** Uma vez por rodada, com uma ação secundária, um aliado da Halvorsen-Kade que ela pode ver usa a reação dele para fazer um ataque. **Chamada de apoio.** Uma vez por combate, no início do primeiro turno dela, ela chama 1 Operador de Contrato por personagem jogador; eles chegam em 1d4 rodadas.

#### Líder: Ingrid Halvorsen-Kade · Elite, nível 55

- **Combate:** PV 245 · Def 30 · D. Rede 29 · RAM 12/2 · Ataque +22
- **Ataques:** Diplomata (pistola), 1d6 + 4, Oculta.
- **Implantes:** Barreira Interna (3), Sistema Límbico Ampliado (3), Expressão Neutra (3), Lente de Microexpressões (3).
- **Perícias:** Diplomacia (principal), Intuição (secundária).
- **Tática:** Não luta. Negocia, ameaça e espera a segurança chegar.
- **Especial:** **Apólice absoluta.** Na Torre Halvorsen, 2 Escudeiros de Assalto e 1 Atirador de Contrato estão sempre a até 2 rodadas dela. Na primeira vez que ela cai para metade dos PV, um veículo voador de resgate da Halvorsen-Kade pousa no fim da rodada e a retira da cena, a menos que o grupo impeça o pouso. **Tratamento de juventude.** Imune a Envenenado e a doenças.

### Orryx Neurotech

A maior fabricante de implantes do mundo testa produtos em quem a enfrenta. Cromo de última geração, protótipos instáveis e netrunners que conhecem o código de cada implante da cidade.

**Implantes Orryx.** Algumas fichas afetam "implantes Orryx". Conte como implante Orryx todo implante comprado numa clínica Orryx ou com um retalhador credenciado por ela (seção 9.6). O Narrador anota a origem dos implantes dos personagens quando eles compram.

#### Segurança de Clínica · Capanga, nível 15

- **Combate:** PV 38 · Def 13 · RD 1 · D. Rede 12 · RAM 2/1 · Ataque +5
- **Ataques:** Agulha (pistola inteligente), 1d6. Bastão de Choque, 1d6 elétrico.
- **Implantes:** Elo Inteligente (1). Armadura: Jaqueta Blindada (1).
- **Perícias:** Pontaria (principal), Percepção (secundária).
- **Tática:** Protege a recepção e os pacientes. Aciona o alarme no primeiro turno.

#### Agente de Recuperação de Patentes · Soldado, nível 28

- **Combate:** PV 99 · Def 18 · RD 3 · D. Rede 17 · RAM 6/1 · Ataque +10
- **Ataques:** Cardume (submetralhadora inteligente), 1d6 + 2, Automática (6); +2 de dano contra alvos escaneados nesta cena. Lâmina de Dedo, 1d4 + 2.
- **Implantes:** Elo Inteligente (2), Gatilho Neural (2), Suporte de Córtex Visual (2), Lâmina de Dedo (2). Armadura: Terno Balístico (2).
- **Perícias:** Pontaria (principal), Investigação (secundária).
- **Tática:** Escaneia o alvo antes de atirar. Prioriza quem leva um implante roubado da Orryx.
- **Especial:** **Chave de recall.** Uma vez por cena, com uma ação primária, escolha uma criatura a até 9 m com um implante Orryx ativo. Ela faz Fortitude contra CD 14; se falhar, esse implante fica desativado até o fim do próximo turno dela.

#### Cobaia de Campo · Soldado, nível 30, protótipo

- **Combate:** PV 111 · Def 18 · RD 0 · D. Rede 17 · RAM 7/1 · Ataque +10
- **Ataques:** Lâminas Fasmídeas (arma de implante), 1d8 + 2; +4 no Modo Fúria.
- **Implantes:** Lâminas Fasmídeas (2), Tendões Velozes (2), Cyberdeck Sistema de Fúria (2, já somado).
- **Perícias:** Luta (principal), Atletismo (secundária).
- **Tática:** Ativa o Modo Fúria no primeiro turno e corre até o alvo mais próximo.
- **Especial:** **Excesso de protótipo.** Tem excesso de cromo 8 (seção 9.5; as penalidades já estão na ficha). Na primeira ativação de implante da cena, faz o teste de ciberpsicose: Vontade +3 contra CD 18. Se falhar, entra em surto por 1d4 rodadas e ataca a criatura mais próxima, aliada ou não.

#### Lâmina Orryx · Elite, nível 38

- **Combate:** PV 177 · Def 26 · RD 0 · D. Rede 23 · RAM 10/2 · Ataque +16
- **Ataques:** Lâminas Fasmídeas (arma de implante), 1d8 + 4. Agulha (pistola inteligente), 1d6 + 4.
- **Implantes:** Lâminas Fasmídeas (3), Armadura Subdérmica (3, já somado), Tendões de Esquiva (3), Patas Silenciosas (3), Elo Inteligente (3), Cyberdeck Camuflagem Óptica (3).
- **Perícias:** Furtividade (principal, +19 com o Cyberdeck), Luta (secundária).
- **Tática:** Começa escondida. Faz abate silencioso em quem estiver isolado (limite de 48 PV). Quando é encontrada, usa Desaparecer da Vista e muda de alvo.

#### Retalhador Credenciado · Soldado, nível 26

- **Combate:** PV 93 · Def 17 · RD 2 · D. Rede 16 · RAM 6/1 · Ataque +9
- **Ataques:** Pacificadora (escopeta), 2d6 + 2, cone, Não Letal. Dardo Tranquilizante, 1d2 + 2, Não Letal.
- **Implantes:** Dedos Cirúrgicos (2), Cardioestimulador (2), Nanoestabilizador (2). Armadura: Jaqueta Blindada (2).
- **Perícias:** Medicina (principal), Pontaria (secundária).
- **Tática:** Fica atrás da linha e levanta aliados caídos com o Cardioestimulador. Rende-se quando fica sozinho.

#### Netrunner da Agulha · Elite, nível 40

- **Combate:** PV 185 · Def 25 · RD 3 · D. Rede 24 · RAM 17/3 · Ataque +17
- **Cyberdeck:** Netrunner (3). CD dos hacks 18 (com o Compilador Agressivo). Hacks: Pane de Cromo, Superaquecimento, Esgotamento Sináptico, Falso Aliado, Reinício Óptico.
- **Ataques:** Agulha (pistola inteligente), 1d6 + 4.
- **Implantes:** Expansor de RAM (3, já somado), Compilador Agressivo (3), Elo Inteligente (3). Armadura: Jaqueta Blindada (3).
- **Perícias:** Hacking (principal), Percepção (secundária).
- **Tática:** Usa Falso Aliado no personagem mais forte do grupo e Pane de Cromo em quem tem mais implantes ativos.
- **Especial:** Rastreador. **Telemetria Orryx.** Hacks dele contra uma criatura com implante Orryx recebem 1 Vantagem.

#### Chefe: Unidade Prisma · Chefe, nível 50, protótipo

Um soldado sem nome, vestido com um Sistema Operacional que ainda não tem data de lançamento. A Orryx usa a Unidade Prisma para recuperar o que foi roubado e para mostrar a compradores militares o que o dinheiro pode comprar.

- **Combate:** PV 462 · Def 31 · RD 0 · D. Rede 28 · RAM 16/2 · Ataque +21 · Iniciativa e Reflexos +4
- **Ataques:** Lâminas Fasmídeas (arma de implante), 1d8 + 6. Matilha (fuzil inteligente), 2d6 + 6, Automática.
- **Implantes:** Lâminas Fasmídeas (4), Armadura Subdérmica (4, já somado), Barreira Interna (4), Cronorreflexo (4), Elo Inteligente (4), Coprocessador de Sistemas (3), Cyberdeck Acelerador Temporal (4), Cyberdeck Sistema de Fúria (4, já somado).
- **Perícias:** Luta (principal), Pontaria (secundária).
- **Tática:** Usa Tempo Lento e Modo Fúria no mesmo turno e vai direto no alvo com a menor Defesa.
- **Especial:** **Destruição de patente.** Ao chegar a 0 PV, os implantes dela derretem (não há implantes no espólio) e o corpo explode: 4d6 de dano elétrico num raio de 3 m, Reflexos contra CD 18 para metade.

#### Líder: Mara Orryx · Lenda, nível 55

A CEO da Orryx Neurotech tem metade do corpo coberta de implantes que não existem no catálogo de ninguém. Ela só luta dentro da Agulha.

- **Combate:** PV 735 + 10 por personagem jogador · Def 35 · RD 0 · D. Rede 31 (+10 contra hacks com o Firewall) · RAM 31/5 · Ataque +24
- **Cyberdeck:** Netrunner (5). CD dos hacks 20. Hacks: Pane de Cromo, Esgotamento Sináptico, Falso Aliado, Bloqueio de Cyberdeck, Pulso de Sobrecarga, Indução de Surto, Queima de Implante, Desligamento Total.
- **Ataques:** Chicote de Filamento (arma de implante), 1d8 + 8, alcance 4 m. Juramento (revólver inteligente), 1d10 + 8.
- **Implantes (todos protótipos):** Chicote de Filamento (5), Armadura Subdérmica (5, já somado), Firewall Ressonante (5), Afinador de Reflexos (5), Óptica Sentinela (5), Expansor de RAM (5, já somado), Elo Inteligente (5), Coprocessador de Sistemas (3), Cyberdeck de Netrunner (5), Cyberdeck Acelerador Temporal (5, só liga na fase).
- **Perícias:** Hacking (principal), Intimidação (secundária).
- **Tática:** Fala o tempo todo. Desliga o cromo do grupo um implante por vez e só se aproxima para usar o chicote em quem não tem mais implantes ligados.
- **Especial:** Traços de Lenda (seção 17.1). **Chave mestra.** Uma vez por rodada, como ação livre, uma criatura a até 18 m com um implante Orryx faz Vontade contra CD 20; se falhar, um implante ativo dela, à escolha de Mara, fica desativado até o fim do próximo turno dela.
- **Traço de fase: Versão 2.0.** O segundo Cyberdeck liga. Ela usa Tempo Lento na hora, sem gastar RAM nem ação, e recebe +5 em Iniciativa e Reflexos pelo resto do combate.

### Varga & Filhos

Armas de todos os tamanhos, vendidas para todos os lados. A segurança da Varga testa o produto em quem invade.

#### Vendedor Armado · Capanga, nível 12

- **Combate:** PV 32 · Def 12 (14 atrás do balcão) · RD 1 · D. Rede 11 · RAM 2/1 · Ataque +4
- **Ataques:** Martelo (escopeta), 2d8.
- **Implantes:** Interface de Arma (1). Armadura: Jaqueta Blindada (1).
- **Perícias:** Pontaria (principal), Diplomacia (secundária).
- **Tática:** Luta atrás do balcão (cobertura parcial). Se a loja for assaltada, aperta o botão de pânico: 2 Guardas do Complexo chegam em 1d4 + 2 rodadas.

#### Guarda do Complexo Varga · Soldado, nível 22

- **Combate:** PV 81 · Def 16 · RD 4 (+2 contra armas de fogo) · D. Rede 15 · RAM 6/1 · Ataque +8
- **Ataques:** Arado (fuzil), 2d8 + 2.
- **Implantes:** Trama Antiprojétil (2), Interface de Arma (2). Armadura: Colete Tático (2).
- **Perícias:** Pontaria (principal), Percepção (secundária, vigilante).
- **Tática:** Fica em posições fixas. Quando o alarme toca, dois deles sobem para a torre da metralhadora.

#### Testador de Armas · Soldado, nível 26

- **Combate:** PV 93 · Def 17 · RD 4 · D. Rede 16 · RAM 6/1 · Ataque +9
- **Ataques:** Britadeira (metralhadora pesada, Montada, Automática), 2d10 + 2.
- **Implantes:** Coluna Reforçada (2), Estabilizador de Recuo (2). Armadura: Exoesqueleto Leve (2), sem a penalidade de Movimentação.
- **Perícias:** Pontaria (principal), Mecânica (secundária).
- **Tática:** Varre corredores e portas com fogo automático.
- **Especial:** **Produto do mês.** A arma dele tem uma propriedade de Potência a mais, escolhida pelo Narrador antes da cena.

#### Motorista de Entrega · Soldado, nível 24

- **Combate:** PV 87 · Def 17 · RD 2 · D. Rede 16 · RAM 6/1 · Ataque +9
- **Ataques:** Moedor (submetralhadora), 1d8 + 2, Automática.
- **Implantes:** Girostabilizador (2), Reflexo de Queda (2). Armadura: Jaqueta Blindada (2).
- **Perícias:** Direção (principal), Pontaria (secundária).
- **Veículo:** Uma van blindada (modelo-base de carga do Capítulo 13) com uma arma montada.
- **Tática:** Nunca para. Atira de dentro do veículo em movimento, sem penalidade.

#### Demonstrador · Elite, nível 30

- **Combate:** PV 145 · Def 22 · RD 3 · D. Rede 21 · RAM 9/2 · Ataque +14 (+15 à distância)
- **Ataques:** Duas Cão de Rua (pistolas, Leves), 1d8 + 4 cada; o ataque da segunda arma tem 1 Desvantagem (seção 11.3).
- **Implantes:** Gatilho Neural (3), Coprocessador Balístico (3), Cyberdeck Mira Tática (3). Armadura: Jaqueta Blindada (3).
- **Perícias:** Pontaria (principal), Atuação (secundária).
- **Tática:** Atira com as duas armas todo turno e usa o Coprocessador Balístico para acertar quem está atrás de cobertura.

#### Engenheiro de Armas Inteligentes · Elite, nível 28

- **Combate:** PV 137 · Def 21 · RD 3 · D. Rede 20 · RAM 9/2 · Ataque +13
- **Ataques:** Matilha (fuzil inteligente), 2d6 + 4, Automática.
- **Implantes:** Elo Inteligente (3), Cyberdeck Comando de Drones (3). Controla 2 Drones de Combate (seção 17.9) do mesmo nível. Armadura: Jaqueta Blindada (3).
- **Perícias:** Mecânica (principal), Pontaria (secundária).
- **Tática:** Fica atrás dos drones e usa Enxame Sincronizado quando o grupo se aproxima.
- **Especial:** **Recall de garantia.** Uma vez por cena, com uma ação secundária, ele trava uma arma Varga ou Inteligente a até 18 m: ela não dispara até o fim do próximo turno do dono. Armas com Biometria e armas de oficina de rua são imunes.

#### Chefe: Tobias Varga · Chefe, nível 38

O primo de Bruno, chefe de segurança do Complexo Varga. Ele trata cada invasão como uma demonstração para clientes.

- **Combate:** PV 378 · Def 25 · RD 8 · D. Rede 24 · RAM 14/2 · Ataque +17
- **Ataques:** Debulhadora (metralhadora), 2d8 + 6, Automática (12). Sermão (lança-foguetes, Cargas 1, com 2 cargas extras), 4d6 + 3 explosivo, raio de 3 m, Reflexos contra CD 27 (10 + Pontaria) para metade.
- **Implantes:** Coluna Reforçada (4), Estabilizador de Recuo (4), Ossos de Titânio (4, já somado), Cyberdeck Sistema de Fúria (4, já somado). Armadura: Placas de Combate (4), sem a penalidade de Movimentação.
- **Perícias:** Pontaria (principal), Intimidação (secundária).
- **Tática:** Abre com o lança-foguetes no maior grupo de personagens. Ativa o Modo Fúria quando alguém chega perto.
- **Especial:** **Mostruário.** No início do combate, ele saca as duas armas como ação livre. Trocar entre elas é uma ação livre uma vez por turno.

#### Líder: Bruno Varga · Elite, nível 40

- **Combate:** PV 185 · Def 25 · RD 4 · D. Rede 24 · RAM 11/2 · Ataque +17
- **Ataques:** Diplomata (pistola), 1d6 + 4, Oculta.
- **Implantes:** Glandes de Feromônio (3), Lente de Microexpressões (3), Compartimento Oculto (3). Armadura: Terno Balístico (3).
- **Perícias:** Diplomacia (principal), Enganação (secundária).
- **Tática:** Está sempre com 4 Guardas do Complexo. Prefere comprar o grupo a matar.
- **Especial:** **Oferta irrecusável.** Uma vez por cena, com uma ação primária, ele oferece um acordo a uma criatura que o ouça. Ela faz Vontade contra CD 20; se falhar, não pode atacá-lo até o fim do próximo turno dela, a menos que ele ou um aliado dele a ataque antes.

### Helion Grid

Energia é poder, e a segurança da Helion luta dentro de usinas onde cada cabo pode matar.

#### Técnico de Linha · Capanga, nível 14

- **Combate:** PV 36 · Def 12 · RD 1 · D. Rede 11 · RAM 2/1 · Ataque +4
- **Ataques:** Faísca (pistola tecnológica), 1d8. Bastão de Choque, 1d6 elétrico.
- **Implantes:** Ossos Aterrados (1). Armadura: Jaqueta Blindada (1).
- **Perícias:** Mecânica (principal), Pontaria (secundária).
- **Tática:** Corre para um painel e, com uma ação primária, apaga as luzes do setor. Depois foge.

#### Guarda de Usina · Soldado, nível 22

- **Combate:** PV 81 · Def 16 · RD 4 (+6 contra elétrico) · D. Rede 15 · RAM 6/1 · Ataque +8
- **Ataques:** Estática (submetralhadora tecnológica), 1d6 + 2, Leve, Automática (6).
- **Implantes:** Adaptador Celular (2). Armadura: Armadura de Choque (2).
- **Perícias:** Pontaria (principal), Percepção (secundária).
- **Tática:** Atrai o grupo para salas com cabos expostos e piso molhado.

#### Operador de Arco · Soldado, nível 26

- **Combate:** PV 93 · Def 17 · RD 4 (+2 contra elétrico) · D. Rede 16 · RAM 6/1 · Ataque +9
- **Ataques:** Onda (escopeta tecnológica), 2d8 + 2, cone de 6 m; carregada, +1d8.
- **Implantes:** Bobina de Descarga (2). Armadura: Armadura de Choque (2).
- **Perícias:** Pontaria (principal), Atletismo (secundária).
- **Tática:** Carrega a arma num turno e dispara no seguinte, sempre no cone com mais alvos.

#### Linieiro de Alta Tensão · Elite, nível 30

- **Combate:** PV 145 · Def 22 · RD 0 (6 contra elétrico) · D. Rede 21 · RAM 9/2 · Ataque +14
- **Ataques:** Chicote de Filamento (arma de implante), 1d8 + 4, alcance 4 m; ativo, +3 elétrico (dobrado contra drones e robôs).
- **Implantes:** Chicote de Filamento (3), Adaptador Celular (3), Ossos Aterrados (3), Palma Adesiva (3).
- **Perícias:** Acrobacia (principal), Luta (secundária).
- **Tática:** Anda pelas paredes e pelo teto das usinas e ataca de cima.
- **Especial:** **Cabo vivo.** Enquanto toca um cabo energizado (o Narrador define quais existem na cena), os ataques dele causam +1d6 de dano elétrico.

#### Netrunner da Rede Elétrica · Elite, nível 30

- **Combate:** PV 145 · Def 22 · RD 3 (+3 contra hacks) · D. Rede 21 · RAM 12/3 · Ataque +14
- **Cyberdeck:** Netrunner (3). CD dos hacks 16. Hacks: Curto-Circuito, Sobrecarga de RAM, Arco Elétrico, Detonar Granada, Pulso de Sobrecarga.
- **Ataques:** Arco-7 (pistola tecnológica), 2d4 + 4.
- **Implantes:** Malha de Faraday (3). Armadura: Jaqueta Blindada (3).
- **Perícias:** Hacking (principal), Mecânica (secundária).
- **Tática:** Usa Detonar Granada em quem carrega granadas e Arco Elétrico quando o grupo está junto.
- **Especial:** Rastreador.

#### Engenheira de Contenção · Elite, nível 32

- **Combate:** PV 153 · Def 22 · RD 3 · D. Rede 21 · RAM 10/2 · Ataque +14
- **Ataques:** Arco-7 (pistola tecnológica), 2d4 + 4.
- **Implantes:** Retransmissor de Drones (3), Cyberdeck Comando de Drones (3). Controla 2 Drones de Combate (seção 17.9) do mesmo nível, que agem logo depois dela. Armadura: Jaqueta Blindada (3).
- **Perícias:** Mecânica (principal), Pontaria (secundária).
- **Tática:** Fica numa sala de controle e luta só pelos drones.

#### Chefe: Supervisora de Crise Lin Takeda · Chefe, nível 40

A pessoa que a Helion manda quando uma usina é invadida. Ela conhece cada parede das instalações e atira através delas.

- **Combate:** PV 370 · Def 26 · RD 6 (+10 contra elétrico) · D. Rede 25 · RAM 14/2 · Ataque +18
- **Ataques:** Fenda (canhão de trilho, Montada, Cargas 2), 4d8 + 6, alcance 100 / 300, sempre com Atravessa Paredes. Bastão de Choque, 1d6 + 6 elétrico.
- **Implantes:** Coluna Reforçada (4), Adaptador Celular (4), Óptica Clarividente (4). Armadura: Armadura de Choque (4).
- **Perícias:** Pontaria (principal), Mecânica (secundária).
- **Tática:** Usa a Óptica Clarividente e atira através das paredes, sem entrar na mesma sala que o grupo.
- **Especial:** **Apagão de setor.** Uma vez por cena, com uma ação primária, ela apaga todas as luzes, telas e câmeras num raio de 50 m por 1d4 rodadas, inclusive aparelhos controlados por hack. Criaturas sem visão noturna ou térmica ficam no escuro.

#### Líder: Naomi Achterberg · Elite, nível 45

- **Combate:** PV 205 · Def 27 · D. Rede 26 · RAM 11/2 · Ataque +19
- **Ataques:** Faísca (pistola tecnológica), 1d8 + 4.
- **Implantes:** Barreira Interna (3), Arquivo Eidético (3), Ossos Aterrados (3).
- **Perícias:** Mecânica (principal), Intuição (secundária).
- **Tática:** Não luta. Em qualquer instalação da Helion, controla o que tem energia e o que não tem.
- **Especial:** **Mão no disjuntor.** Numa instalação da Helion, uma vez por rodada, como reação, ela corta a energia de uma sala: armas tecnológicas lá dentro perdem a carga, e portas eletrônicas travam até o fim da cena.

### Strada Motorworks

Pilotos, mecânicos e uma chave de acesso remoto para quase todo carro da cidade. A Strada luta em movimento.

#### Mecânico de Pista · Capanga, nível 12

- **Combate:** PV 32 · Def 12 · RD 1 · D. Rede 11 · RAM 2/1 · Ataque +4
- **Ataques:** Martelo de Demolição, 1d12, Duas Mãos.
- **Implantes:** Tomada Universal (1). Armadura: Jaqueta Blindada (1).
- **Perícias:** Mecânica (principal), Direção (secundária).
- **Tática:** Tenta ligar o veículo mais próximo para fugir, ou para atropelar alguém.

#### Piloto de Escolta · Soldado, nível 24

- **Combate:** PV 87 · Def 17 · RD 2 · D. Rede 16 · RAM 6/1 · Ataque +9
- **Ataques:** Enxame (submetralhadora), 1d6 + 2, Leve, Automática (6).
- **Implantes:** Girostabilizador (2), Estabilizador Vestibular (2). Armadura: Jaqueta Blindada (2).
- **Perícias:** Direção (principal), Pontaria (secundária).
- **Veículo:** Um carro blindado (modelo-base de carro do Capítulo 13).
- **Tática:** Fecha o veículo do grupo e atira pela janela.

#### Batedor de Moto · Soldado, nível 26

- **Combate:** PV 93 · Def 17 · RD 2 · D. Rede 16 · RAM 6/1 · Ataque +9
- **Ataques:** Coice Curto (escopeta, Leve), 2d6 + 2.
- **Implantes:** Tendões Velozes (2), Reflexo de Queda (2). Armadura: Jaqueta Blindada (2).
- **Perícias:** Direção (principal), Acrobacia (secundária).
- **Veículo:** Uma moto (modelo-base de moto do Capítulo 13).
- **Tática:** Passa, atira e se afasta no mesmo turno.
- **Especial:** **Passagem.** Ataques de oportunidade contra ele, quando ele está numa moto, têm 1 Desvantagem.

#### Recuperador de Veículos · Soldado, nível 28

- **Combate:** PV 99 · Def 18 · RD 3 · D. Rede 17 · RAM 6/1 · Ataque +10
- **Ataques:** Diplomata (pistola), 1d6 + 2.
- **Implantes:** Tomada Universal (2). Armadura: Terno Balístico (2).
- **Perícias:** Mecânica (principal), Direção (secundária).
- **Tática:** Fica longe da luta e tenta tirar o veículo do grupo.
- **Especial:** **Código Strada.** Com uma ação primária, ele desliga um veículo de fábrica Strada a até 30 m que esteja conectado à Rede, até o fim do próximo turno do motorista. Um veículo protegido por um hack sustentado pede um teste oposto de Hacking (seção 10.6), com o Ataque dele. Um veículo que o grupo customizou na oficina (Capítulo 13) é imune se o dono declarou, na customização, que cortou o acesso de fábrica.

#### Piloto de Testes · Elite, nível 32

- **Combate:** PV 153 · Def 22 · RD 3 · D. Rede 21 · RAM 10/2 · Ataque +14 · Iniciativa e Reflexos +3
- **Ataques:** Vespa (pistola inteligente), 1d6 + 4, Leve, Automática (6).
- **Implantes:** Elo Inteligente (3), Estabilizador Vestibular (3), Cyberdeck Acelerador Temporal (3). Armadura: Jaqueta Blindada (3).
- **Perícias:** Direção (principal), Pontaria (secundária).
- **Veículo:** Um veículo voador esportivo protótipo (modelo-base voador do Capítulo 13, com 2 customizações de Categoria 3).
- **Tática:** Numa perseguição, usa Tempo Lento para fazer manobras e atirar no mesmo turno.

#### Hacker de Telemetria · Elite, nível 30

- **Combate:** PV 145 · Def 22 · RD 3 · D. Rede 21 · RAM 12/3 · Ataque +14
- **Cyberdeck:** Netrunner (3). CD dos hacks 16. Hacks: Trava Motora, Pane Robótica, Detonar Granada, Falso Alarme, Silêncio de Rede.
- **Ataques:** Diplomata (pistola), 1d6 + 4.
- **Implantes:** Tomada Universal (3). Armadura: Jaqueta Blindada (3).
- **Perícias:** Hacking (principal), Direção (secundária).
- **Tática:** Hackeia o veículo do grupo durante perseguições.
- **Especial:** Hacks de invasão dele contra veículos recebem 1 Vantagem. Rastreador.

#### Chefe: Dani Ferro · Chefe, nível 40

A pilota-chefe da equipe de corridas da Strada e guarda-costas pessoal de Luca Strada. Nunca perdeu uma corrida oficial e nunca correu uma limpa.

- **Combate:** PV 370 · Def 26 · RD 5 · D. Rede 25 · RAM 14/2 · Ataque +18 · Iniciativa e Reflexos +4 · Movimentação +6 m
- **Ataques:** Trovão (revólver tecnológico), 1d10 + 6; carregado, +1d10.
- **Implantes:** Girostabilizador (4), Tendões Velozes (4), Costelas-Gaiola (4), Cyberdeck Acelerador Temporal (4). Armadura: Terno Balístico (4).
- **Perícias:** Direção (principal), Pontaria (secundária).
- **Veículo:** O Cometa-9, um veículo voador de corrida (modelo-base voador do Capítulo 13, com 3 customizações de Categoria 4).
- **Tática:** Luta de dentro do veículo sempre que pode.
- **Especial:** **Linha de corrida.** Numa perseguição, uma vez por rodada, como reação, ela muda em uma zona a distância entre o Cometa-9 e outro veículo (Colado, Próximo, Distante, Fora de Alcance).

#### Líder: Luca Strada · Elite, nível 45

- **Combate:** PV 205 · Def 27 · RD 4 · D. Rede 26 · RAM 11/2 · Ataque +19
- **Ataques:** Juiz (revólver), 1d10 + 4.
- **Implantes:** Girostabilizador (3), Reflexo de Queda (3), Costelas-Gaiola (3). Armadura: Terno Balístico (3).
- **Perícias:** Direção (principal), Diplomacia (secundária).
- **Tática:** Foge num veículo e deixa Dani Ferro cuidar do resto.
- **Especial:** **Acesso remoto.** Uma vez por cena, com uma ação primária, ele assume um veículo de fábrica Strada a até 1 km, como no Código Strada, mas o veículo obedece a ele até o fim da cena.

### Kestrel Lattice

A dona da rede. Os inimigos da Kestrel lutam pela rede antes de lutar com armas, e o grupo raramente vê o netrunner que o rastreia.

#### Monitor de Superfície · Capanga, nível 18

- **Combate:** PV 44 · Def 13 · RD 1 · D. Rede 12 · RAM 3/1 · Ataque +5
- **Cyberdeck:** Netrunner (1). CD dos hacks 12. Hacks: Sinal de Eco, Assobio, Distração.
- **Ataques:** Faísca (pistola tecnológica), 1d8.
- **Implantes:** Armadura: Jaqueta Blindada (1).
- **Perícias:** Hacking (principal), Percepção (secundária).
- **Tática:** Liga o alarme da torre e chama um Caçador de Pirataria.

#### Guarda de Torre · Soldado, nível 30

- **Combate:** PV 105 · Def 18 · RD 3 (+2 contra hacks) · D. Rede 17 · RAM 7/1 · Ataque +10
- **Ataques:** Colmeia (submetralhadora inteligente), 1d6 + 2, Automática.
- **Implantes:** Elo Inteligente (2), Malha de Faraday (2). Armadura: Terno Balístico (2).
- **Perícias:** Pontaria (principal), Percepção (secundária).
- **Tática:** Fica entre o grupo e os servidores.

#### Operador de Drones · Soldado, nível 32

- **Combate:** PV 111 · Def 19 · RD 2 · D. Rede 18 · RAM 7/1 · Ataque +11
- **Ataques:** Vespa (pistola inteligente), 1d6 + 2.
- **Implantes:** Elo Inteligente (2), Cyberdeck Comando de Drones (2). Controla 2 Drones de Vigilância e 1 Drone de Combate (seção 17.9) do mesmo nível. Armadura: Jaqueta Blindada (2).
- **Perícias:** Mecânica (principal), Hacking (secundária).
- **Tática:** Usa os Drones de Vigilância como observadores nas cenas de furtividade.

#### Caçador de Pirataria · Elite, nível 34

- **Combate:** PV 161 · Def 23 · RD 3 · D. Rede 22 (+6 contra hacks com o Firewall) · RAM 13/3 · Ataque +15
- **Cyberdeck:** Netrunner (3). CD dos hacks 16. Hacks: Sinal de Eco, Marca de Caça, Silêncio de Rede, Bloqueio de Cyberdeck, Esgotamento Sináptico.
- **Ataques:** Faísca (pistola tecnológica), 1d8 + 4.
- **Implantes:** Firewall Ressonante (3). Armadura: Jaqueta Blindada (3).
- **Perícias:** Hacking (principal), Investigação (secundária).
- **Tática:** Rastreia antes de atacar e só ataca quem já está rastreado.
- **Especial:** Rastreador. **Caça registrada.** Quem está rastreado por ele não pode limpar o rastro (seção 10.5) até o fim da cena.

#### Agente de Campo Sentinela · Elite, nível 40

- **Combate:** PV 185 · Def 25 · RD 4 · D. Rede 24 · RAM 11/2 · Ataque +17
- **Ataques:** Silêncio (rifle inteligente), 2d10 + 4. Espada Monofio, 1d8 + 4.
- **Implantes:** Barreira Interna (3), Elo Inteligente (3), Cyberdeck Camuflagem Óptica (3). Armadura: Terno Balístico (3).
- **Perícias:** Furtividade (principal, +20 com o Cyberdeck), Pontaria (secundária).
- **Tática:** Trabalha sozinho, caçando quem atravessou ou tentou atravessar a Muralha.
- **Especial:** **Mandato do Consórcio.** A Égide nunca intervém contra ele. Ele só aparece em histórias ligadas à Muralha (seção 10.10).

#### Vigia da Muralha · Elite, nível 45

- **Combate:** PV 205 · Def 27 · RD 3 · D. Rede 26 · RAM 17/3 · Ataque +19
- **Cyberdeck:** Netrunner (3). CD dos hacks 18 (com o Compilador Agressivo). Hacks: Esgotamento Sináptico, Bloqueio de Cyberdeck, Falso Aliado, Contágio, Apagar Memória.
- **Ataques:** Faísca (pistola tecnológica), 1d8 + 4.
- **Implantes:** Expansor de RAM (3, já somado), Compilador Agressivo (3). Armadura: Jaqueta Blindada (3).
- **Perícias:** Hacking (principal), Vontade (secundária).
- **Tática:** Aparece no mergulho (seção 10.9), não na rua. Quando aparece em carne e osso, é porque o grupo chegou perto demais da Muralha.
- **Especial:** Rastreador.

#### Chefe: Wren Halloway · Chefe, nível 50

A chefe de segurança da Muralha em New Meridian. Ninguém sabe há quanto tempo ela não se desconecta.

- **Combate:** PV 450 · Def 29 · RD 4 · D. Rede 28 (+8 contra hacks com o Firewall) · RAM 20/3 · Ataque +21
- **Cyberdeck:** Netrunner (4). CD dos hacks 18. Hacks: Desligamento Total, Indução de Surto, Queima de Implante, Bloqueio de Cyberdeck, Esgotamento Sináptico, Falso Aliado.
- **Ataques:** Falcoeiro (fuzil inteligente), 2d8 + 6.
- **Implantes:** Firewall Ressonante (4), Elo Inteligente (4). Armadura: Jaqueta Blindada (4).
- **Perícias:** Hacking (principal), Percepção (secundária).
- **Tática:** Começa pela rede, com Bloqueio de Cyberdeck no netrunner do grupo.
- **Especial:** **Olhos da torre.** Dentro da Torre Kestrel, os hacks dela não precisam que ela veja o alvo: basta o alvo estar no campo de uma câmera da torre.

#### Líder: Imogen Reyes · Chefe, nível 55

Ninguém viu Imogen Reyes em pessoa. A ficha abaixo é a da presença dela na rede; o corpo, se existir, fica onde o Narrador decidir.

- **Combate:** PV 490 (só se o corpo for encontrado) · Def 31 · D. Rede 30 · RAM 21/3 · Ataque +23
- **Cyberdeck:** Netrunner (4). CD dos hacks 18. Hacks: Desligamento Total, Apagar Memória, Bloqueio de Cyberdeck, Falso Aliado, Contágio, Queima de Implante.
- **Perícias:** Hacking (principal), Enganação (secundária).
- **Tática:** Nunca se arrisca. Corta a projeção quando perde dois hacks seguidos.
- **Especial:** **Projeção.** Imogen aparece como um holograma e age por qualquer aparelho conectado na cena. Ataques físicos atravessam a projeção. Para tirá-la da cena, o grupo hackeia o projetor (Segurança 22) ou a rastreia até o servidor de onde ela transmite (seção 10.5). **Onipresença.** Dentro da Torre Kestrel, todo aparelho conectado conta como uma câmera controlada por ela.

### Ceres Agrogen

A dona da comida e da água usa fogo, gás e química, e tem cobaias próprias.

#### Fiscal de Mercado · Capanga, nível 10

- **Combate:** PV 28 · Def 12 · RD 1 · D. Rede 11 · RAM 2/1 · Ataque +4
- **Ataques:** Bastão Retrátil, 1d6, Não Letal.
- **Implantes:** Língua Analítica (1). Armadura: Jaqueta Blindada (1).
- **Perícias:** Investigação (principal), Intimidação (secundária).
- **Tática:** Confisca, multa e chama os Guardas de Reservatório quando alguém reage.

#### Guarda de Reservatório · Soldado, nível 18

- **Combate:** PV 69 · Def 15 · RD 3 (+3 contra térmico) · D. Rede 14 · RAM 5/1 · Ataque +7
- **Ataques:** Arado (fuzil), 2d8 + 2.
- **Implantes:** Respirador Nasal (2), Pulmões Biônicos (2). Armadura: Malha Ignífuga (2).
- **Perícias:** Pontaria (principal), Fortitude (secundária).
- **Tática:** Luta dentro das nuvens químicas dos Agentes de Supressão, protegido pelo respirador.

#### Controle de Pragas · Soldado, nível 22

- **Combate:** PV 81 · Def 16 · RD 3 (+7 contra térmico) · D. Rede 15 · RAM 6/1 · Ataque +8
- **Ataques:** Queimada (lança-chamas, Cargas 3), 2d6 + 1 térmico, cone de 6 m, Reflexos contra CD 18 (10 + Pontaria) para metade; quem falha fica Em chamas.
- **Implantes:** Revestimento Ignífugo (2). Armadura: Malha Ignífuga (2).
- **Perícias:** Pontaria (principal), Atletismo (secundária).
- **Tática:** Queima hortas, barracas e cobertura. Depois queima quem estava atrás delas.

#### Agente de Supressão · Soldado, nível 24

- **Combate:** PV 87 · Def 17 · RD 2 · D. Rede 16 · RAM 6/1 · Ataque +9
- **Ataques:** Rosnado (escopeta), 2d6 + 2, cone. 3 granadas Químicas (2): nuvem de raio 4 m por 2 rodadas; quem começa o turno nela faz Fortitude contra CD 14 ou fica Envenenado e sofre 1d6 químico por turno até o fim da cena.
- **Implantes:** Respirador Nasal (2), Filtro Hepático (2). Armadura: Jaqueta Blindada (2).
- **Perícias:** Pontaria (principal), Fortitude (secundária).
- **Tática:** Arremessa as granadas antes de atirar e fica dentro da nuvem.

#### Bioquímico de Campo · Elite, nível 26

- **Combate:** PV 129 · Def 20 · RD 3 (+6 contra químico) · D. Rede 19 · RAM 9/2 · Ataque +12
- **Ataques:** Lâmina de Dedo (arma de implante), 1d4 + 4, com Glândulas de Toxina. Rebanho (escopeta inteligente), 2d6 + 4.
- **Implantes:** Lâmina de Dedo (3), Glândulas de Toxina (3), Derme Anticáustica (3), Filtro Hepático (3), Elo Inteligente (3). Armadura: Jaqueta Blindada (3).
- **Perícias:** Química (principal), Medicina (secundária).
- **Tática:** Fica perto e envenena.
- **Especial:** **Aditivo.** Uma vez por cena, com uma ação primária contra uma criatura adjacente, ele injeta um aditivo: Fortitude contra CD 16 ou a criatura fica Envenenada e sofre 1d6 de dano químico no início de cada turno até o fim da cena.

#### Netrunner de Logística · Elite, nível 26

- **Combate:** PV 129 · Def 20 · RD 3 · D. Rede 19 · RAM 12/3 · Ataque +12
- **Cyberdeck:** Netrunner (3). CD dos hacks 16. Hacks: Contágio, Superaquecimento, Desorientação, Falso Alarme, Atraso Neural.
- **Ataques:** Agulha (pistola inteligente), 1d6 + 4.
- **Implantes:** Elo Inteligente (3). Armadura: Jaqueta Blindada (3).
- **Perícias:** Hacking (principal), Investigação (secundária).
- **Tática:** Espalha Contágio quando o grupo está junto.
- **Especial:** Rastreador.

#### Chefe: Doutora Inês Calado · Chefe, nível 34

A diretora de Projetos Especiais da Ceres. Os projetos especiais têm nomes de colheita e cobaias da Colmeia.

- **Combate:** PV 322 · Def 24 · RD 3 (+6 contra químico) · D. Rede 23 · RAM 13/2 · Ataque +16
- **Ataques:** Rebanho (escopeta inteligente), 2d6 + 6. 4 granadas Químicas (3): como as do Agente de Supressão, com CD 16.
- **Implantes:** Glândulas de Toxina (3), Derme Anticáustica (3), Respirador Nasal (3), Elo Inteligente (3). Armadura: Jaqueta Blindada (3).
- **Perícias:** Química (principal), Medicina (secundária).
- **Tática:** Luta com 2 Cobaias de Campo (ficha da Orryx, com o Sistema de Fúria trocado por glândulas químicas: os ataques delas causam +1d4 químico, e elas não usam Modo Fúria). Enche a sala de gás.
- **Especial:** **Projeto Colheita.** No início de cada turno dela, cada criatura Envenenada a até 9 m sofre +1d6 de dano químico.

#### Líder: Otávio Lemos · Elite, nível 40

- **Combate:** PV 185 · Def 25 · D. Rede 24 · RAM 11/2 · Ataque +17
- **Ataques:** Diplomata (pistola), 1d6 + 4.
- **Implantes:** Filtro Hepático (3), Língua Analítica (3), Glandes de Feromônio (3).
- **Perícias:** Diplomacia (principal), Atuação (secundária).
- **Tática:** Não luta. Sempre aparece em público, cercado de câmeras.
- **Especial:** **Rosto da comida.** Atacar Otávio em público faz o Pulso transmitir o ataque. Se o grupo for identificado, perde 1 de Reputação (Capítulo 14) e a Égide passa a procurá-lo.

### Pulso Media Group

A mídia luta com câmeras antes de lutar com armas. O pior que o Pulso pode fazer com o grupo é filmar.

**Transmissão ao vivo.** Algumas fichas têm "Transmite". Quando um NPC que transmite vê o grupo por uma rodada inteira, os personagens vistos são identificados pela cidade: o Narrador aplica as consequências do Capítulo 14 para um trabalho exposto em público. Derrubar o NPC ou destruir o aparelho dele antes do fim da rodada impede a transmissão.

#### Segurança de Estúdio · Capanga, nível 18

- **Combate:** PV 44 · Def 13 · RD 1 · D. Rede 12 · RAM 2/1 · Ataque +5
- **Ataques:** Pacificadora (escopeta), 2d6, cone, Não Letal.
- **Implantes:** Gravador de Sinais (1). Armadura: Jaqueta Blindada (1).
- **Perícias:** Percepção (principal), Pontaria (secundária).
- **Tática:** Grava tudo e chama a Equipe de Contenção.

#### Paparazzo Armado · Capanga, nível 20

- **Combate:** PV 48 · Def 14 · RD 0 · D. Rede 13 · RAM 2/1 · Ataque +6
- **Ataques:** Diplomata (pistola), 1d6.
- **Implantes:** Olho Destacável (1), Gravador de Sinais (1).
- **Perícias:** Furtividade (principal), Percepção (secundária).
- **Tática:** Fica escondido e solta o olho para filmar o grupo.
- **Especial:** Transmite.

#### Produtor de Campo · Soldado, nível 26

- **Combate:** PV 93 · Def 17 · RD 3 · D. Rede 16 · RAM 6/1 · Ataque +9
- **Ataques:** Vespa (pistola inteligente), 1d6 + 2, Leve, Automática (6).
- **Implantes:** Elo Inteligente (2), Modulador Vocal (2). Armadura: Terno Balístico (2).
- **Perícias:** Enganação (principal), Pontaria (secundária).
- **Tática:** Contrata mercenários para criar a notícia e foge quando a notícia começa a atirar.

#### Equipe de Contenção de Imagem · Soldado, nível 30

- **Combate:** PV 105 · Def 18 · RD 4 · D. Rede 17 · RAM 7/1 · Ataque +10
- **Ataques:** Cardume (submetralhadora inteligente), 1d6 + 2, Automática (6).
- **Implantes:** Elo Inteligente (2), Máscara Anti-Reconhecimento (2). Armadura: Colete Tático (2).
- **Perícias:** Pontaria (principal), Furtividade (secundária).
- **Tática:** Ataca primeiro quem tem Gravador de Sinais, câmera ou braindance gravando, e destrói o aparelho.

#### Editor de Braindance · Elite, nível 30

- **Combate:** PV 145 · Def 22 · RD 3 · D. Rede 21 · RAM 12/3 · Ataque +14
- **Cyberdeck:** Netrunner (3). CD dos hacks 16. Hacks: Pânico Induzido, Eco Fantasma, Apagar Memória, Mão Fantasma, Vínculo de Dor.
- **Ataques:** Diplomata (pistola), 1d6 + 4.
- **Implantes:** Armadura: Jaqueta Blindada (3).
- **Perícias:** Hacking (principal), Atuação (secundária).
- **Tática:** Usa Apagar Memória nas testemunhas antes de lutar com o grupo.
- **Especial:** Rastreador.

#### Astro de Ação · Elite, nível 34

- **Combate:** PV 161 · Def 23 · RD 4 · D. Rede 22 · RAM 10/2 · Ataque +15 (+16 à distância)
- **Ataques:** Juiz (revólver), 1d10 + 4. Chute Hidráulico (arma de implante), 1d8 + 4, empurra.
- **Implantes:** Chute Hidráulico (3), Grafismo Reativo (3), Biomonitor (3), Cyberdeck Mira Tática (3). Armadura: Terno Balístico (3).
- **Perícias:** Atuação (principal), Luta (secundária).
- **Tática:** Luta como num filme: de frente, de perto e com frases de efeito.
- **Especial:** **Cena de ação.** Enquanto um NPC que transmite estiver na cena, ele recebe +2 nos ataques.

#### Chefe: Rafa Delacroix · Chefe, nível 40

O chefe de Contenção de Imagem do Pulso. Ele faz pessoas desaparecerem das notícias e, se for preciso, da cidade.

- **Combate:** PV 370 · Def 26 · RD 5 · D. Rede 25 · RAM 14/2 · Ataque +18
- **Ataques:** Silêncio (rifle inteligente), 2d10 + 6. Lâmina de Dedo (arma de implante), 1d4 + 6.
- **Implantes:** Biomolde Facial (4), Modulador Vocal (4), Máscara Anti-Reconhecimento (4), Lâmina de Dedo (4), Elo Inteligente (4), Cyberdeck Camuflagem Óptica (4). Armadura: Terno Balístico (4).
- **Perícias:** Enganação (principal), Furtividade (secundária, +20 com o Cyberdeck).
- **Tática:** Começa a cena disfarçado de alguém em quem o grupo confia.
- **Especial:** **Rosto de ninguém.** Trocar de rosto e de voz (Biomolde Facial e Modulador Vocal) é uma ação secundária para ele.

#### Líder: Valéria Montenegro · Elite, nível 45

- **Combate:** PV 205 · Def 27 · D. Rede 26 · RAM 11/2 · Ataque +19
- **Ataques:** Diplomata (pistola), 1d6 + 4.
- **Implantes:** Grafismo Reativo (3), Glandes de Feromônio (3), Gravador de Sinais (3).
- **Perícias:** Atuação (principal), Diplomacia (secundária).
- **Tática:** Não luta. Narra.
- **Especial:** Transmite. Tudo o que Valéria vê vai para o arquivo do Pulso, mesmo que ela caia na cena.

### Lázaro Resgate

Médicos armados e soldados que salvam o cliente e atiram em todo o resto. A Lázaro também levanta os próprios caídos.

**Resgate Platina.** Quando um cliente Platina cai a 0 PV numa cena, uma equipe da Lázaro (1 Médico de Combate e 3 Operadores Platina) chega em 1d4 + 2 rodadas, a não ser que o Narrador decida que o lugar é perigoso demais até para eles.

#### Socorrista Armado · Soldado, nível 25

- **Combate:** PV 90 · Def 17 · RD 4 (+2 contra elétrico) · D. Rede 16 · RAM 6/1 · Ataque +9
- **Ataques:** Pacificadora (escopeta), 2d6 + 2, cone, Não Letal.
- **Implantes:** Nanoestabilizador (2), Dedos Cirúrgicos (2). Armadura: Armadura de Choque (2). Consumíveis: 2 Kits de Trauma.
- **Perícias:** Medicina (principal), Pontaria (secundária).
- **Tática:** Estabiliza o cliente e atira em quem se aproxima dele.

#### Cobrador de Inadimplência · Soldado, nível 26

- **Combate:** PV 93 · Def 17 · RD 4 (+2 contra elétrico) · D. Rede 16 · RAM 6/1 · Ataque +9
- **Ataques:** Bastão de Choque, 1d6 + 2 elétrico. Laço (lança-redes, Cargas 3): se acertar, o alvo fica Agarrado; escapar exige Atletismo ou Acrobacia contra CD 15.
- **Implantes:** Cotovelo Rotacional (2), Pegada Travada (2). Armadura: Armadura de Choque (2).
- **Perícias:** Atletismo (principal), Intimidação (secundária).
- **Tática:** Quer o devedor vivo. Usa a rede, depois agarra.

#### Piloto de Resgate · Soldado, nível 28

- **Combate:** PV 99 · Def 18 · RD 4 · D. Rede 17 · RAM 6/1 · Ataque +10
- **Ataques:** Enxame (submetralhadora), 1d6 + 2, Leve, Automática (6).
- **Implantes:** Girostabilizador (2), Estabilizador Vestibular (2). Armadura: Armadura de Choque (2).
- **Perícias:** Direção (principal), Pontaria (secundária).
- **Veículo:** Um veículo voador blindado de resgate (modelo-base voador do Capítulo 13) com uma metralhadora montada.
- **Tática:** Mantém o veículo em Altitude Baixa, cobrindo a equipe no chão.

#### Atirador de Resgate · Soldado, nível 30

- **Combate:** PV 105 · Def 18 · RD 4 · D. Rede 17 · RAM 7/1 · Ataque +10
- **Ataques:** Atalaia (rifle de precisão), 2d10 + 2, Recarga.
- **Implantes:** Óptica Telemétrica (2), Rastreador de Disparos (2). Armadura: Armadura de Choque (2).
- **Perícias:** Pontaria (principal), Percepção (secundária, vigilante).
- **Tática:** Fica no veículo de resgate e atira em quem atira na equipe.

#### Médico de Combate · Elite, nível 32

- **Combate:** PV 153 · Def 22 · RD 5 (+2 contra elétrico) · D. Rede 21 · RAM 10/2 · Ataque +14
- **Ataques:** Pacificadora (escopeta), 2d6 + 4, cone, Não Letal.
- **Implantes:** Cardioestimulador (3), Nanoestabilizador (3), Transfusão Direta (3). Armadura: Armadura de Choque (3). Consumíveis: 3 Injetores de Cura Avançados.
- **Perícias:** Medicina (principal), Pontaria (secundária).
- **Tática:** Cura o cliente primeiro, a equipe depois, e só atira quando não há ninguém para curar.

#### Operador Platina · Elite, nível 42

- **Combate:** PV 193 · Def 26 · RD 7 · D. Rede 25 · RAM 11/2 · Ataque +18 · Iniciativa e Reflexos +3
- **Ataques:** Bastião (fuzil), 2d8 + 4, Automática.
- **Implantes:** Coluna Reforçada (3), Afinador de Reflexos (3), Segundo Coração (3), Cyberdeck Acelerador Temporal (3). Armadura: Placas de Combate (3), sem a penalidade de Movimentação.
- **Perícias:** Pontaria (principal), Atletismo (secundária).
- **Tática:** Forma um perímetro em volta do cliente e do Médico.

#### Chefe: Capitã Noor Hadid · Chefe, nível 48

A líder das equipes Platina. Nunca perdeu um cliente. Já perdeu catorze colegas.

- **Combate:** PV 434 · Def 29 · RD 8 · D. Rede 28 · RAM 16/2 · Ataque +21 · Iniciativa e Reflexos +4
- **Ataques:** Bastião (fuzil), 2d8 + 6, Automática. Laço (lança-redes, Cargas 3), como o do Cobrador.
- **Implantes:** Coluna Reforçada (4), Segundo Coração (4), Cardioestimulador (4), Cyberdeck Acelerador Temporal (4). Armadura: Placas de Combate (4), sem a penalidade de Movimentação. Consumíveis: 2 Kits de Trauma.
- **Perícias:** Pontaria (principal), Medicina (secundária).
- **Tática:** Protege o cliente acima de tudo, inclusive da própria vida.
- **Especial:** **Ninguém fica para trás.** Quando um aliado a até 9 m cai a 0 PV, ela usa a reação para se mover até ele, sem provocar ataques de oportunidade, e o estabiliza sem teste.

#### Líder: Iolanda Lázaro · Elite, nível 50

Ninguém a vê fora da Torre Lázaro há três anos. Esta ficha é a da mulher que aparece nas janelas.

- **Combate:** PV 225 · Def 28 · D. Rede 27 · RAM 12/2 · Ataque +20
- **Ataques:** Diplomata (pistola), 1d6 + 4.
- **Implantes:** Biomonitor (3), Segundo Coração (3), Expressão Neutra (3).
- **Perícias:** Diplomacia (principal), Intuição (secundária).
- **Tática:** Não luta. A Capitã Hadid está sempre a até 1 rodada dela.
- **Especial:** **O corpo nas janelas.** Se o Narrador escolher no Capítulo 18 que Iolanda é um engrama, esta ficha é um corpo controlado à distância: a 0 PV ele desliga, e ela volta em outro corpo no interlúdio seguinte.

## 17.4 Gangues

As nove gangues de New Meridian (Capítulo 2, seção 2.5) têm níveis mais baixos que as corporações, cromo mais barato e muito mais gente disposta a morrer. Cada gangue traz seis fichas ou mais, o líder e, quando o líder não luta, o Chefe da facção. Os Tanques são a única gangue sem netrunner: eles não usam a rede para brigar.

### Rebarba

Cromo demais, medo de menos. Quase todos os membros da Rebarba têm excesso de cromo; as penalidades já estão nas fichas.

#### Sucata · Capanga, nível 12

- **Combate:** PV 32 · Def 12 · RD 0 · D. Rede 11 · RAM 2/1 · Ataque +4
- **Ataques:** Braços Pilão (arma de implante), 1d8. Picador (submetralhadora), 1d6, Leve, Automática (6), Oculta.
- **Implantes:** Braços Pilão (1), Medula Densa (1). Excesso 3.
- **Perícias:** Luta (principal), Intimidação (secundária).
- **Tática:** Ataca em bando, gritando. Não foge enquanto um membro da Rebarba de nível de ameaça maior estiver de pé.

#### Soldador · Soldado, nível 18

- **Combate:** PV 69 · Def 15 · RD 1 (+4 contra térmico) · D. Rede 14 · RAM 5/1 · Ataque +7
- **Ataques:** Brasa (lâmina térmica), 1d6 + 2 térmico, Leve. Bobina de Descarga no primeiro golpe.
- **Implantes:** Revestimento Ignífugo (2), Bobina de Descarga (2). Armadura: Jaqueta Blindada (1). Excesso 6.
- **Perícias:** Luta (principal), Mecânica (secundária).
- **Tática:** Corta cobertura e portas com o maçarico embutido e luta de perto.

#### Cromado de Assalto · Soldado, nível 22

- **Combate:** PV 81 · Def 16 · RD 0 (2 contra corpo a corpo) · D. Rede 15 · RAM 6/1 · Ataque +8
- **Ataques:** Braços Pilão (arma de implante), 1d8 + 2. Chute Hidráulico (arma de implante), 1d8 + 2, empurra.
- **Implantes:** Braços Pilão (2), Chute Hidráulico (2), Placas de Antebraço (2), Sistema de Investida (2). Excesso 9.
- **Perícias:** Luta (principal), Atletismo (secundária).
- **Tática:** Corre em linha reta até o alvo mais próximo para usar o Sistema de Investida.

#### Netrunner de Sucata · Soldado, nível 20

- **Combate:** PV 75 · Def 16 · RD 1 · D. Rede 15 · RAM 8/1 · Ataque +8
- **Cyberdeck:** Netrunner (2). CD dos hacks 14. Hacks: Curto-Circuito, Pane de Arma, Superaquecimento, Retroalimentação.
- **Ataques:** Picador (submetralhadora), 1d6 + 2, Leve, Automática (6).
- **Implantes:** Armadura: Jaqueta Blindada (1). Excesso 4.
- **Perícias:** Hacking (principal), Mecânica (secundária).
- **Tática:** Superaquece quem está lutando com os Cromados.
- **Especial:** **Deck caseiro.** Num 1 natural no teste de hack, ele sofre 1d6 de dano de rede.

#### Retalhador do Ferro-Velho · Elite, nível 24

- **Combate:** PV 121 · Def 20 · RD 1 · D. Rede 19 · RAM 9/2 · Ataque +12
- **Ataques:** Lâminas Fasmídeas (arma de implante), 1d8 + 4.
- **Implantes:** Lâminas Fasmídeas (3), Dedos Cirúrgicos (3), Injetor de Combate (3, com 3 doses de Fúria Química). Armadura: Jaqueta Blindada (1). Excesso 12.
- **Perícias:** Medicina (principal), Luta (secundária).
- **Tática:** Aplica Fúria Química nos aliados com o injetor e fica perto dos feridos.
- **Especial:** **Remendo de cromo.** Uma vez por cena, com uma ação primária, um aliado da Rebarba adjacente recupera 2d6 + 4 PV.

#### Mártir de Fritura · Elite, nível 26

- **Combate:** PV 138 · Def 20 · RD 0 · D. Rede 19 · RAM 9/2 · Ataque +10 (já com o −2 do excesso)
- **Ataques:** Lâminas Fasmídeas (arma de implante), 1d8 + 4; +6 no Modo Fúria.
- **Implantes:** Lâminas Fasmídeas (3), Tendões Velozes (3), Cyberdeck Sistema de Fúria (3, já somado). Excesso 16.
- **Perícias:** Luta (principal), Atletismo (secundária).
- **Tática:** Corre para o meio do grupo.
- **Especial:** **Fritura anunciada.** Na primeira ativação da cena, faz o teste de ciberpsicose (Vontade +2 contra CD 26); se falhar, entra em surto. **Último surto.** Ao chegar a 0 PV, explode: 3d6 + 3 explosivo num raio de 3 m, Reflexos contra CD 16 para metade.

#### Líder: Grão · Lenda, nível 40

Mais metal que carne, sempre de máscara de solda. Ninguém na Rebarba sabe se ainda há um rosto embaixo dela.

- **Combate:** PV 579 + 10 por personagem jogador · Def 29 · RD 0 (4 contra corpo a corpo) · D. Rede 26 · RAM 18/3 · Ataque +19
- **Ataques:** Braços Pilão (arma de implante), 1d8 + 8. Lançador de Antebraço (arma de implante), com o efeito do catálogo na Categoria 4.
- **Implantes:** Braços Pilão (4), Lançador de Antebraço (4), Placas de Antebraço (4), Ossos de Titânio (4, já somado), Armadura Subdérmica (4, já somado), Lastro Ajustável (4), Respirador Nasal (4), Cyberdeck Sistema de Fúria (4, já somado).
- **Perícias:** Luta (principal), Intimidação (secundária).
- **Tática:** Luta no ferro-velho, entre pilhas de sucata que dão cobertura parcial. Chama 6 Sucatas no primeiro turno.
- **Especial:** Traços de Lenda (seção 17.1). **Mais metal que carne.** Imune a Sangrando, Envenenado e Amedrontado. Hacks de combate causam +5 de dano nele.
- **Traço de fase: Rebarba.** Ele arranca as placas soltas do próprio corpo: a Movimentação dobra, os ataques causam +4 de dano e ele recebe RD 4 contra todo dano até o fim do combate.

### Lótus de Neon

Luxo, neon e chantagem. O Lótus luta dentro de clubes lotados, onde atirar errado mata um cliente importante.

#### Porteira do Clube · Capanga, nível 20

- **Combate:** PV 48 · Def 14 · RD 1 · D. Rede 13 · RAM 2/1 · Ataque +6
- **Ataques:** Bastão Retrátil, 1d6, Não Letal. Diplomata (pistola), 1d6, Oculta.
- **Implantes:** Lente de Microexpressões (1). Armadura: Terno Balístico (1).
- **Perícias:** Intuição (principal), Intimidação (secundária).
- **Tática:** Barra a entrada e chama os Acompanhantes no primeiro sinal de problema.

#### Acompanhante Armado · Soldado, nível 24

- **Combate:** PV 87 · Def 17 · RD 3 · D. Rede 16 · RAM 6/1 · Ataque +9
- **Ataques:** Vespa (pistola inteligente), 1d6 + 2, Leve, Automática (6). Lâmina de Dedo (arma de implante), 1d4 + 2.
- **Implantes:** Elo Inteligente (2), Glandes de Feromônio (2), Lâmina de Dedo (2). Armadura: Terno Balístico (2).
- **Perícias:** Diplomacia (principal), Pontaria (secundária).
- **Tática:** Tira o cliente da sala primeiro e luta depois.

#### Cobradora de Dívida · Soldado, nível 28

- **Combate:** PV 99 · Def 18 · RD 3 · D. Rede 17 · RAM 6/1 · Ataque +10
- **Ataques:** Chicote de Filamento (arma de implante), 1d8 + 2, alcance 4 m. Juiz (revólver), 1d10 + 2.
- **Implantes:** Chicote de Filamento (2), Sensor de Ameaça Biológica (2). Armadura: Terno Balístico (2).
- **Perícias:** Intimidação (principal), Luta (secundária).
- **Tática:** Escolhe um devedor e não larga mais.
- **Especial:** **Juros.** +2 de dano contra uma criatura que ela já acertou nesta cena.

#### Arquivista de Chantagem · Soldado, nível 26

- **Combate:** PV 93 · Def 17 · RD 3 · D. Rede 16 · RAM 6/1 · Ataque +9
- **Ataques:** Diplomata (pistola), 1d6 + 2, Oculta.
- **Implantes:** Gravador de Sinais (2), Arquivo Eidético (2), Ouvido Ampliado (2). Armadura: Terno Balístico (2).
- **Perícias:** Investigação (principal), Enganação (secundária).
- **Tática:** Não luta: se esconde e grava.
- **Especial:** **Arquivo vivo.** Se ela gravar o grupo por uma rodada inteira, o Lótus passa a ter material contra eles; o Narrador usa isso como gancho ou como chantagem num contrato futuro.

#### Corredora da Lótus · Elite, nível 24

- **Combate:** PV 121 · Def 20 · RD 3 · D. Rede 19 · RAM 12/3 · Ataque +12
- **Cyberdeck:** Netrunner (3). CD dos hacks 16. Hacks: Reinício Óptico, Curto-Circuito, Pane de Arma, Silêncio de Rede, Pânico Induzido.
- **Ataques:** Vespa (pistola inteligente), 1d6 + 4.
- **Implantes:** Elo Inteligente (3). Armadura: Terno Balístico (2).
- **Perícias:** Hacking (principal), Furtividade (secundária).
- **Tática:** Fica atrás de cobertura, rastreia primeiro e só ataca quem já rastreou.
- **Especial:** Rastreador.

#### Dançarina Lâmina · Elite, nível 30

- **Combate:** PV 145 · Def 22 · RD 0 · D. Rede 21 · RAM 9/2 · Ataque +14 · Iniciativa e Reflexos +3 · Movimentação +6 m
- **Ataques:** Lâminas Fasmídeas (arma de implante), 1d8 + 4.
- **Implantes:** Lâminas Fasmídeas (3), Tendões Velozes (3), Tendões de Esquiva (3), Passo de Desvio (3), Cyberdeck Acelerador Temporal (3).
- **Perícias:** Acrobacia (principal), Luta (secundária).
- **Tática:** Dança entre os clientes, ataca e se afasta, usando os clientes como cobertura.

#### Líder: Serena Vash · Chefe, nível 40

A dona do Clube Lótus coleciona segredos como outras pessoas colecionam joias, e usa os segredos como armas.

- **Combate:** PV 370 · Def 26 · RD 5 · D. Rede 25 · RAM 14/2 · Ataque +18
- **Ataques:** Espada Monofio, 1d8 + 6, Precisa. Vespa (pistola inteligente), 1d6 + 6.
- **Implantes:** Barreira Interna (4), Lente de Microexpressões (4), Glandes de Feromônio (4), Elo Inteligente (4), Cyberdeck Camuflagem Óptica (4). Armadura: Terno Balístico (4).
- **Perícias:** Enganação (principal), Luta (secundária).
- **Tática:** Conversa até a última chance de acordo. Quando luta, some com Desaparecer da Vista e reaparece atrás de quem a ameaçou.
- **Especial:** **Coleção de segredos.** Uma vez por cena, com uma ação secundária, ela revela em voz alta um segredo de uma criatura que pode ver (o jogador escolhe qual, ou o Narrador escolhe um que o grupo já conheça). Essa criatura fica Distraída até o fim do próximo turno dela e não pode usar reações.

### Coro do Silêncio

Netrunners das Catacumbas que falam de mente para mente. Todos os membros do Coro têm o implante Canal Criptografado e coordenam as ações sem som: na furtividade, falar entre si nunca conta como ação.

#### Ouvinte · Capanga, nível 10

- **Combate:** PV 28 · Def 12 · RD 0 · D. Rede 11 · RAM 3/1 · Ataque +4
- **Cyberdeck:** Netrunner (1). CD dos hacks 12. Hacks: Sinal de Eco, Distração, Ruído Branco.
- **Ataques:** Navalha, 1d4, Leve, Oculta.
- **Implantes:** Canal Criptografado (1).
- **Perícias:** Hacking (principal), Furtividade (secundária).
- **Tática:** Observa e avisa o Coro. Foge para os túneis.

#### Guardião dos Túneis · Soldado, nível 16

- **Combate:** PV 63 · Def 15 · RD 2 · D. Rede 14 · RAM 5/1 · Ataque +7
- **Ataques:** Machete Nômade, 1d8 + 2.
- **Implantes:** Canal Criptografado (2), Visão Noturna (2), Sensores Táteis (2). Armadura: Jaqueta Blindada (2).
- **Perícias:** Furtividade (principal), Percepção (secundária, vigilante).
- **Tática:** Apaga a luz do túnel e luta no escuro.

#### Eco · Soldado, nível 18

- **Combate:** PV 69 · Def 15 · RD 0 · D. Rede 14 · RAM 7/1 · Ataque +7
- **Cyberdeck:** Netrunner (2). CD dos hacks 14. Hacks: Eco Fantasma, Desorientação, Atraso Neural, Silêncio de Rede.
- **Ataques:** Navalha, 1d4 + 2.
- **Implantes:** Canal Criptografado (2).
- **Perícias:** Hacking (principal), Furtividade (secundária).
- **Tática:** Confunde e separa o grupo para os Guardiões.

#### Hospedeiro · Soldado, nível 20

- **Combate:** PV 75 · Def 16 · RD 2 · D. Rede 15 · RAM 6/1 · Ataque +8
- **Ataques:** Facão, 1d6 + 2. Trança (pistola), 1d8 + 2.
- **Implantes:** Canal Criptografado (2). Armadura: Jaqueta Blindada (2).
- **Perícias:** Luta (principal), Atletismo (secundária).
- **Tática:** Age como uma marionete: sem medo, sem voz, sem pressa.
- **Especial:** **Corpo emprestado.** Enquanto um Cantor na cena o controla, ele age logo depois do Cantor e é imune a Amedrontado e aos hacks Pânico Induzido e Falso Aliado. Se o Cantor cair, o Hospedeiro fica Atordoado até o fim do próximo turno e depois foge.

#### Vigia Cego · Elite, nível 20

- **Combate:** PV 105 · Def 18 · RD 0 · D. Rede 17 · RAM 8/2 · Ataque +10
- **Ataques:** Lâmina-Bumerangue, 1d6 + 4, alcance 9 / 27, volta à mão no fim do turno.
- **Implantes:** Canal Criptografado (2), Sensores de Pressão (2), Sensores Táteis (2), Propriocepção Ampliada (2), Visão de Rede (2).
- **Perícias:** Percepção (principal, vigilante), Luta (secundária).
- **Tática:** Fica parado nos cruzamentos dos túneis, sentindo o chão.
- **Especial:** **Sem olhos.** Ele não tem olhos: é imune a Cego, à Fumaça e a Reinício Óptico, e dá palpites contra quem está sob camuflagem óptica.

#### Cantor · Elite, nível 22

- **Combate:** PV 113 · Def 19 · RD 0 · D. Rede 18 · RAM 10/2 · Ataque +11
- **Cyberdeck:** Netrunner (2). CD dos hacks 15 (com o Compilador Agressivo). Hacks: Pânico Induzido, Eco Fantasma, Vínculo de Dor, Cascata Sináptica.
- **Ataques:** Navalha, 1d4 + 4.
- **Implantes:** Canal Criptografado (2), Compilador Agressivo (2).
- **Perícias:** Hacking (principal), Vontade (secundária).
- **Tática:** Fica longe, atrás de dois Hospedeiros, e luta pela mente deles.
- **Especial:** Controla até 2 Hospedeiros. Rastreador.

#### Líder: A Primeira Voz · Lenda, nível 45

Ninguém fora do Coro viu a Primeira Voz. Ela fala pela boca dos Hospedeiros, e o Narrador decide no Capítulo 18 se existe uma pessoa do outro lado.

- **Combate:** PV 615 + 10 por personagem jogador · Def 29 · D. Rede 28 · RAM 27/4 · Ataque +21
- **Cyberdeck:** Netrunner (4). CD dos hacks 20 (com o Compilador Agressivo). Hacks: Pânico Induzido, Falso Aliado, Esgotamento Sináptico, Apagar Memória, Indução de Surto, Desligamento Total.
- **Implantes:** Canal Criptografado (4), Compilador Agressivo (4), Expansor de RAM (4, já somado).
- **Perícias:** Hacking (principal), Vontade (secundária).
- **Tática:** Fala por enigmas, testa o grupo e só luta de verdade contra quem tenta invadir as Catacumbas ou responder ao Phantom Signal antes do Coro.
- **Especial:** Traços de Lenda (seção 17.1). **Muitas bocas.** A Primeira Voz age pelo corpo de um Hospedeiro e usa os valores de Defesa e de Defesa de Rede desta ficha. Quando esse Hospedeiro cai, ela salta para outro membro do Coro na cena (ação livre). Os PV desta ficha só caem com dano de rede e com dano causado ao corpo que ela ocupa no momento. Sem nenhum membro do Coro na cena, ela sai da cena.
- **Traço de fase: O Coro inteiro canta.** Cada membro do Coro na cena faz uma ação secundária na hora, e no próximo turno ela pode usar dois hacks de combate.

### Irmandade do Largo

A família do Mosaico. A Irmandade luta pelo bairro, conhece cada beco e tem o bairro inteiro do lado dela.

**Ninguém viu nada.** No Mosaico, qualquer teste para conseguir informação de moradores sobre a Irmandade tem 2 Desvantagens, a menos que o grupo tenha a confiança da Irmandade.

#### Olheiro da Esquina · Capanga, nível 8

- **Combate:** PV 24 · Def 11 · RD 0 · D. Rede 10 · RAM 2/1 · Ataque +3
- **Ataques:** Navalha, 1d4, Leve, Oculta.
- **Implantes:** Ouvido Ampliado (1).
- **Perícias:** Percepção (principal, vigilante), Furtividade (secundária).
- **Tática:** Não luta: avisa. Os Primos chegam 2 rodadas depois.

#### Primo · Capanga, nível 12

- **Combate:** PV 32 · Def 12 · RD 1 · D. Rede 11 · RAM 2/1 · Ataque +4
- **Ataques:** Cano de Ferro, 1d6. Trança (pistola), 1d8.
- **Implantes:** Armadura: Jaqueta Blindada (1).
- **Perícias:** Luta (principal), Atletismo (secundária).
- **Tática:** Fecha os becos e cerca o grupo.

#### Netrunner de Bairro · Soldado, nível 15

- **Combate:** PV 60 · Def 14 · RD 1 · D. Rede 13 · RAM 7/1 · Ataque +6
- **Cyberdeck:** Netrunner (2). CD dos hacks 14. Hacks: Assobio, Falso Alarme, Distração, Reinício Óptico.
- **Ataques:** Trança (pistola), 1d8 + 2.
- **Implantes:** Armadura: Jaqueta Blindada (1).
- **Perícias:** Hacking (principal), Percepção (secundária).
- **Tática:** Controla as câmeras do bairro e engana a Égide.

#### Curandeira do Largo · Soldado, nível 14

- **Combate:** PV 57 · Def 14 · RD 0 · D. Rede 13 · RAM 5/1 · Ataque +6
- **Ataques:** Navalha, 1d4 + 2.
- **Implantes:** Dedos Cirúrgicos (2), Nanoestabilizador (2). Consumíveis: 3 Curativos de Campo.
- **Perícias:** Medicina (principal), Intuição (secundária).
- **Tática:** Tira os feridos da luta.

#### Irmão de Fé · Soldado, nível 16

- **Combate:** PV 63 · Def 15 · RD 2 · D. Rede 14 · RAM 5/1 · Ataque +7
- **Ataques:** Machete Nômade, 1d8 + 2. Trança (pistola), 1d8 + 2.
- **Implantes:** Medula Densa (2). Armadura: Jaqueta Blindada (2).
- **Perícias:** Luta (principal), Intimidação (secundária).
- **Tática:** Fica entre o grupo e os moradores.
- **Especial:** **Pelo Largo.** +2 nos ataques enquanto um morador do Mosaico estiver a até 9 m dele.

#### Executor da Irmandade · Elite, nível 20

- **Combate:** PV 111 · Def 18 · RD 2 · D. Rede 17 · RAM 8/2 · Ataque +10
- **Ataques:** Martelo (escopeta), 2d8 + 4.
- **Implantes:** Expressão Neutra (2), Medula Densa (2), Ossos de Titânio (2, já somado). Armadura: Jaqueta Blindada (2).
- **Perícias:** Intimidação (principal), Luta (secundária).
- **Tática:** Aparece quando alguém quebra uma regra da Irmandade. Avisa uma vez.

#### Chefe: Tomás Ferreira, o Neto · Chefe, nível 25

O neto de Dona Celeste e o braço armado da Irmandade. Ele vai herdar o bairro e sabe disso.

- **Combate:** PV 259 · Def 21 · RD 3 · D. Rede 20 · RAM 12/2 · Ataque +13 (+14 à distância)
- **Ataques:** Juiz (revólver), 1d10 + 6. Facão, 1d6 + 6.
- **Implantes:** Ossos de Titânio (3, já somado), Gatilho de Contra-Ataque (3), Biomonitor (3), Cyberdeck Mira Tática (3). Armadura: Jaqueta Blindada (3).
- **Perícias:** Luta (principal), Diplomacia (secundária).
- **Tática:** Protege os Primos e nunca deixa um ferido para trás.
- **Especial:** **O bairro inteiro.** Uma vez por cena, com uma ação secundária, ele chama ajuda: 1d4 Primos chegam no fim da rodada.

#### Líder: Dona Celeste Ferreira · Elite, nível 30

- **Combate:** PV 145 · Def 22 · D. Rede 21 · RAM 9/2 · Ataque +14
- **Ataques:** Bengala (Cano de Ferro), 1d6 + 4.
- **Implantes:** Arquivo Eidético (3), Lente de Microexpressões (3).
- **Perícias:** Diplomacia (principal), Intuição (secundária).
- **Tática:** Não luta. Lembra.
- **Especial:** **Palavra da matriarca.** Com uma ação livre, ela manda os membros da Irmandade pararem. Eles param, e só voltam a lutar se forem atacados de novo.

### Nona Brigada

Um exército sem país. Hierarquia, uniformes, cromo de guerra antigo e tática militar.

**Disciplina de guerra.** Enquanto o Sargento ou o Major Rhee estiver de pé na cena, os Recrutas e Soldados da Brigada não fogem e são imunes a Amedrontado.

#### Recruta · Capanga, nível 16

- **Combate:** PV 40 · Def 13 · RD 3 · D. Rede 12 · RAM 2/1 · Ataque +5
- **Ataques:** Sentinela (fuzil), 2d6, Automática.
- **Implantes:** Placas de Antebraço (1). Armadura: Colete Tático (1).
- **Perícias:** Pontaria (principal), Atletismo (secundária).
- **Tática:** Avança de cobertura em cobertura, em duplas.

#### Fuzileiro · Soldado, nível 22

- **Combate:** PV 81 · Def 16 · RD 4 (+2 contra armas de fogo) · D. Rede 15 · RAM 6/1 · Ataque +8
- **Ataques:** Arado (fuzil), 2d8 + 2.
- **Implantes:** Trama Antiprojétil (2), Tendões Velozes (2). Armadura: Colete Tático (2).
- **Perícias:** Pontaria (principal), Percepção (secundária).
- **Tática:** Flanqueia enquanto o Metralhador segura o grupo.

#### Sapador · Soldado, nível 24

- **Combate:** PV 87 · Def 17 · RD 4 · D. Rede 16 · RAM 6/1 · Ataque +9
- **Ataques:** Martelo (escopeta), 2d8 + 2. 3 granadas de Fragmentação (2): 3d6 + 1 explosivo, raio de 4 m, Reflexos contra CD 14 para metade.
- **Implantes:** Respirador Nasal (2), Dedos Gazua (2). Armadura: Colete Tático (2).
- **Perícias:** Mecânica (principal), Pontaria (secundária).
- **Tática:** Antes da cena, planta 2 minas (Fragmentação) nas entradas.
- **Especial:** **Minas.** Uma mina explode quando uma criatura entra no quadrado dela. Perceber uma mina exige Percepção contra CD 19 (10 + Mecânica dele).

#### Metralhador · Soldado, nível 26

- **Combate:** PV 93 · Def 17 · RD 4 · D. Rede 16 · RAM 6/1 · Ataque +9
- **Ataques:** Debulhadora (metralhadora), 2d8 + 2, Automática (12).
- **Implantes:** Estabilizador de Recuo (2), Para Bellum (2). Armadura: Colete Tático (2).
- **Perícias:** Pontaria (principal), Fortitude (secundária).
- **Tática:** Escolhe um ponto e não sai dele.

#### Rádio-Hacker · Elite, nível 26

- **Combate:** PV 129 · Def 20 · RD 3 · D. Rede 19 · RAM 12/3 · Ataque +12
- **Cyberdeck:** Netrunner (3). CD dos hacks 16. Hacks: Sinal de Eco, Marca de Caça, Pane de Arma, Falso Alarme, Detonar Granada.
- **Ataques:** Diplomata (pistola), 1d6 + 4.
- **Implantes:** Canal Criptografado (3). Armadura: Colete Tático (3).
- **Perícias:** Hacking (principal), Percepção (secundária).
- **Tática:** Marca alvos para o Metralhador e para os Fuzileiros.
- **Especial:** Rastreador.

#### Sargento · Elite, nível 28

- **Combate:** PV 146 · Def 21 · RD 7 · D. Rede 20 · RAM 9/2 · Ataque +13
- **Ataques:** Sentinela (fuzil), 2d6 + 4, Automática. Facão, 1d6 + 4.
- **Implantes:** Ossos de Titânio (3, já somado), Coluna Reforçada (3), Crânio Blindado (3). Armadura: Placas de Combate (3), sem a penalidade de Movimentação.
- **Perícias:** Intimidação (principal), Pontaria (secundária).
- **Tática:** Fica atrás da linha e dá ordens.
- **Especial:** **Ordem de comando.** Uma vez por rodada, com uma ação secundária, um aliado da Brigada que ele pode ver usa a reação dele para fazer um ataque.

#### Líder: Major Augusto Rhee · Chefe, nível 42

O veterano condecorado que perdeu um braço e uma perna na Primeira Guerra Corporativa e trocou os dois por cromo de guerra.

- **Combate:** PV 386 · Def 27 · RD 8 · D. Rede 26 · RAM 15/2 · Ataque +19 (+21 à distância)
- **Ataques:** Sentinela (fuzil), 2d6 + 6, Automática. Chute Hidráulico (arma de implante), 1d8 + 6, empurra. Lançador de Antebraço (arma de implante), com o efeito do catálogo na Categoria 4.
- **Implantes:** Lançador de Antebraço (4), Chute Hidráulico (4), Coluna Reforçada (4), Costelas-Gaiola (4), Cyberdeck Mira Tática (4). Armadura: Placas de Combate (4), sem a penalidade de Movimentação.
- **Perícias:** Intimidação (principal), Pontaria (secundária).
- **Tática:** Comanda de uma posição elevada. Só entra na luta quando a linha cai.
- **Especial:** **Ordem de comando** (como o Sargento). **Marcha.** Uma vez por combate, como ação livre, todos os aliados da Brigada na cena se movem até a Movimentação deles, sem provocar ataques de oportunidade. **Forte Nove.** Defendendo o Forte Nove, todos os aliados da Brigada recebem +1 de Defesa.

### Os Tanques

Brutamontes, músculos de cromo e Fúria, a droga vermelha. Os Tanques não têm netrunner e não querem um.

**Fúria.** A Fúria das ruas usa a regra da Fúria Química (seção 12.7): +2 de dano corpo a corpo por 3 rodadas, tomada com uma ação secundária. Um Tanque sob Fúria também é imune a Amedrontado. As fichas trazem quantas doses cada um carrega.

#### Brutamontes · Capanga, nível 10

- **Combate:** PV 28 · Def 12 · RD 1 · D. Rede 11 · RAM 2/1 · Ataque +4
- **Ataques:** Taco, 1d8, Duas Mãos.
- **Implantes:** Medula Densa (1). Armadura: Jaqueta Blindada (1). Consumíveis: 1 dose de Fúria.
- **Perícias:** Luta (principal), Intimidação (secundária).
- **Tática:** Toma a Fúria no primeiro turno e parte para cima.

#### Cobrador do Sindicato · Soldado, nível 15

- **Combate:** PV 60 · Def 14 · RD 2 · D. Rede 13 · RAM 5/1 · Ataque +6
- **Ataques:** Soco-Inglês, 1d4 + 2, Leve, Oculta.
- **Implantes:** Cotovelo Rotacional (2). Armadura: Jaqueta Blindada (2). Consumíveis: 1 dose de Fúria.
- **Perícias:** Intimidação (principal), Luta (secundária).
- **Tática:** Agarra e cobra.

#### Estivador de Choque · Soldado, nível 14

- **Combate:** PV 57 · Def 14 · RD 2 · D. Rede 13 · RAM 5/1 · Ataque +6
- **Ataques:** Marreta Hidráulica, 2d6 + 2, Duas Mãos.
- **Implantes:** Pistão Hidráulico (2). Armadura: Jaqueta Blindada (2). Consumíveis: 1 dose de Fúria.
- **Perícias:** Atletismo (principal), Luta (secundária).
- **Tática:** Arremessa caixas, motos e pessoas (Pistão Hidráulico).

#### Cozinheiro da Fúria · Soldado, nível 16

- **Combate:** PV 63 · Def 15 · RD 1 · D. Rede 14 · RAM 5/1 · Ataque +7
- **Ataques:** Coice Curto (escopeta, Leve), 2d6 + 2. 2 granadas Químicas (2), como as da Ceres (CD 14).
- **Implantes:** Respirador Nasal (2), Língua Analítica (2). Armadura: Jaqueta Blindada (1). Consumíveis: 4 doses de Fúria.
- **Perícias:** Química (principal), Pontaria (secundária).
- **Tática:** Fica no laboratório e distribui Fúria.
- **Especial:** **Dose na veia.** Com uma ação secundária, ele aplica uma dose de Fúria num aliado adjacente.

#### Lutador da Fúria · Soldado, nível 18

- **Combate:** PV 69 · Def 15 · RD 1 · D. Rede 14 · RAM 5/1 · Ataque +7
- **Ataques:** Soco-Inglês, 1d4 + 2, Leve; uma vez por cena, um ataque extra como ação secundária (Microrrotores).
- **Implantes:** Microrrotores (2), Medula Densa (2), Para Bellum (2). Armadura: Jaqueta Blindada (1). Consumíveis: 2 doses de Fúria.
- **Perícias:** Luta (principal), Acrobacia (secundária).
- **Tática:** Luta como na Arena Maré: de frente e até o fim.
- **Especial:** **Sem dor.** Sob Fúria, ao chegar a 0 PV, ele continua de pé até o fim do próximo turno dele e só então cai.

#### Martelo · Elite, nível 20

- **Combate:** PV 117 · Def 18 · RD 1 · D. Rede 17 · RAM 8/2 · Ataque +10
- **Ataques:** Braços Pilão (arma de implante), 1d8 + 4; +4 no Modo Fúria.
- **Implantes:** Braços Pilão (2), Sistema de Investida (2), Ossos de Titânio (2, já somado), Cyberdeck Sistema de Fúria (2, já somado). Armadura: Jaqueta Blindada (1). Consumíveis: 2 doses de Fúria.
- **Perícias:** Luta (principal), Atletismo (secundária).
- **Tática:** Arromba a parede em vez de usar a porta.

#### Líder: Mamute Oliveira · Chefe, nível 30

O campeão invicto das lutas clandestinas: 2,30 m de altura e nenhuma paciência.

- **Combate:** PV 308 · Def 23 · RD 1 (4 contra corpo a corpo) · D. Rede 22 · RAM 13/2 · Ataque +15
- **Ataques:** Braços Pilão (arma de implante), 1d8 + 6; +6 no Modo Fúria.
- **Implantes:** Braços Pilão (3), Cotovelo Rotacional (3), Placas de Antebraço (3), Ossos de Titânio (3, já somado), Lastro Ajustável (3), Cyberdeck Sistema de Fúria (3, já somado). Armadura: Jaqueta Blindada (1). Consumíveis: 2 doses de Fúria.
- **Perícias:** Luta (principal), Intimidação (secundária).
- **Tática:** Agarra o mais forte do grupo e não solta.
- **Especial:** **Abraço do campeão.** Uma criatura agarrada por ele sofre 1d8 + 6 de dano no início de cada turno dela. **Gigante.** Ele não pode ser empurrado nem derrubado por criaturas de tamanho humano.

### Sociedade Corvina

A máfia mais antiga da cidade prefere um acordo a um tiroteio. Quando atira, atira primeiro.

#### Segurança de Cassino · Capanga, nível 22

- **Combate:** PV 52 · Def 14 · RD 1 · D. Rede 13 · RAM 2/1 · Ataque +6
- **Ataques:** Diplomata (pistola), 1d6, Oculta.
- **Implantes:** Lente de Microexpressões (1). Armadura: Terno Balístico (1).
- **Perícias:** Intuição (principal), Percepção (secundária, vigilante).
- **Tática:** Acompanha quem parece errado até a saída.

#### Advogado Armado · Soldado, nível 26

- **Combate:** PV 93 · Def 17 · RD 3 · D. Rede 16 · RAM 6/1 · Ataque +9
- **Ataques:** Diplomata (pistola), 1d6 + 2, Oculta.
- **Implantes:** Expressão Neutra (2), Arquivo Eidético (2). Armadura: Terno Balístico (2).
- **Perícias:** Diplomacia (principal), Enganação (secundária).
- **Tática:** Negocia. Atira só se o cliente estiver em perigo.
- **Especial:** **Liminar.** Enquanto ele estiver presente, a Égide não prende ninguém da Corvina.

#### Soldado da Família · Soldado, nível 30

- **Combate:** PV 105 · Def 18 · RD 3 · D. Rede 17 · RAM 7/1 · Ataque +10
- **Ataques:** Moedor (submetralhadora), 1d8 + 2, Automática.
- **Implantes:** Gatilho Neural (2), Coprocessador Balístico (2). Armadura: Terno Balístico (2).
- **Perícias:** Pontaria (principal), Intimidação (secundária).
- **Tática:** Atira primeiro, de dentro de um carro.

#### Contadora · Elite, nível 32

- **Combate:** PV 153 · Def 22 · RD 4 · D. Rede 21 · RAM 13/3 · Ataque +14
- **Cyberdeck:** Netrunner (3). CD dos hacks 16. Hacks: Apagar Memória, Mão Fantasma, Silêncio de Rede, Sifão, Falso Alarme.
- **Ataques:** Diplomata (pistola), 1d6 + 4, Oculta.
- **Implantes:** Arquivo Eidético (3). Armadura: Terno Balístico (3).
- **Perícias:** Hacking (principal), Investigação (secundária).
- **Tática:** Apaga provas antes de apagar pessoas.
- **Especial:** **Livro limpo.** No fim de cada turno dela, ela limpa o próprio rastro (seção 10.5) sem gastar ação.

#### Limpador · Elite, nível 34

- **Combate:** PV 161 · Def 23 · RD 4 · D. Rede 22 · RAM 10/2 · Ataque +15
- **Ataques:** Silêncio (rifle inteligente), 2d10 + 4. Diplomata (pistola) com a propriedade Silenciada, 1d6 + 4.
- **Implantes:** Derme Sem Rastro (3), Patas Silenciosas (3), Elo Inteligente (3), Cyberdeck Camuflagem Óptica (3). Armadura: Terno Balístico (3).
- **Perícias:** Furtividade (principal, +18 com o Cyberdeck), Pontaria (secundária).
- **Tática:** Abate à distância com a pistola silenciada (limite de 22 PV) e some.

#### Conselheiro · Elite, nível 36

- **Combate:** PV 169 · Def 24 · RD 4 · D. Rede 23 · RAM 10/2 · Ataque +16
- **Ataques:** Fio de Diretoria (lâmina), 1d10 + 4, Duas Mãos, Precisa.
- **Implantes:** Lente de Microexpressões (3), Ouvido Ampliado (3), Sistema Límbico Ampliado (3). Armadura: Terno Balístico (3).
- **Perícias:** Intuição (principal), Luta (secundária).
- **Tática:** Fica ao lado de Don Teodoro e escuta tudo.

#### Chefe: Lia Corvino, a Neta · Chefe, nível 40

A neta de Don Teodoro cuida dos problemas que o avô não pode ser visto resolvendo.

- **Combate:** PV 370 · Def 26 · RD 5 · D. Rede 25 · RAM 14/2 · Ataque +18 · Iniciativa e Reflexos +4
- **Ataques:** Juiz (revólver), 1d10 + 6. Espada Monofio, 1d8 + 6, Precisa.
- **Implantes:** Gatilho Neural (4), Cronorreflexo (4), Gatilho de Contra-Ataque (4), Cyberdeck Acelerador Temporal (4). Armadura: Terno Balístico (4).
- **Perícias:** Pontaria (principal), Luta (secundária).
- **Tática:** Espera o grupo atacar primeiro e responde com reações.

#### Líder: Don Teodoro Corvino · Elite, nível 45

- **Combate:** PV 205 · Def 27 · D. Rede 26 · RAM 11/2 · Ataque +19
- **Ataques:** Diplomata (pistola), 1d6 + 4, Oculta.
- **Implantes:** Expressão Neutra (3), Arquivo Eidético (3), Sistema Límbico Ampliado (3).
- **Perícias:** Diplomacia (principal), Intuição (secundária).
- **Tática:** Nunca levanta a voz. Nunca está sem o Conselheiro e Lia por perto.
- **Especial:** **Ternos comprados.** Se for atacado, a Égide chega em 1d4 + 2 rodadas para prender o atacante, e não ele.

### Curto-Circuito

Punks da Colmeia com implantes caseiros, sabotagem e transmissão pirata. Sem líder, com muita gente.

#### Pichador · Capanga, nível 6

- **Combate:** PV 20 · Def 11 · RD 0 · D. Rede 10 · RAM 2/1 · Ataque +3
- **Ataques:** Estrelas de Aço, 1d4, arremesso 9 / 27.
- **Implantes:** Grafismo Reativo (1).
- **Perícias:** Acrobacia (principal), Furtividade (secundária).
- **Tática:** Foge pelas passarelas e picha o caminho.

#### Punk de Barricada · Capanga, nível 10

- **Combate:** PV 28 · Def 12 · RD 1 · D. Rede 11 · RAM 2/1 · Ataque +4
- **Ataques:** Cano de Ferro, 1d6. Trança (pistola), 1d8.
- **Implantes:** Armadura: Jaqueta Blindada (1).
- **Perícias:** Atletismo (principal), Luta (secundária).
- **Tática:** Ergue barricadas (cobertura parcial) e luta atrás delas.

#### Sabotador · Soldado, nível 12

- **Combate:** PV 51 · Def 14 · RD 1 · D. Rede 13 · RAM 5/1 · Ataque +6
- **Ataques:** Diplomata (pistola), 1d6 + 2. 1 granada PEM (2), Fortitude contra CD 14.
- **Implantes:** Tomada Universal (2), Dedos Gazua (2). Armadura: Jaqueta Blindada (1).
- **Perícias:** Mecânica (principal), Furtividade (secundária).
- **Tática:** Desliga câmeras, drones e portas antes da luta.

#### Bomba-Caseira · Soldado, nível 14

- **Combate:** PV 57 · Def 14 · RD 1 · D. Rede 13 · RAM 5/1 · Ataque +6
- **Ataques:** Coice Curto (escopeta, Leve), 2d6 + 2. 4 granadas Incendiárias (2): 2d6 + 1 térmico, raio de 3 m, Reflexos contra CD 14.
- **Implantes:** Revestimento Ignífugo (2). Armadura: Jaqueta Blindada (1).
- **Perícias:** Química (principal), Pontaria (secundária).
- **Tática:** Arremessa uma granada por turno.
- **Especial:** **Feita em casa.** Sempre que ele arremessa uma granada, o Narrador rola 1d6: com 1, ela cai aos pés dele.

#### Antenista · Soldado, nível 14

- **Combate:** PV 57 · Def 14 · RD 1 · D. Rede 13 · RAM 7/1 · Ataque +6
- **Cyberdeck:** Netrunner (2). CD dos hacks 14. Hacks: Ruído Branco, Falso Alarme, Curto-Circuito, Retroalimentação.
- **Ataques:** Diplomata (pistola), 1d6 + 2.
- **Implantes:** Armadura: Jaqueta Blindada (1).
- **Perícias:** Hacking (principal), Mecânica (secundária).
- **Tática:** Toma os painéis de anúncio e transmite a luta para a Colmeia inteira.

#### Guitarrista de Choque · Elite, nível 16

- **Combate:** PV 89 · Def 17 · RD 1 · D. Rede 16 · RAM 8/2 · Ataque +9
- **Ataques:** Grito Sônico (implante), com o efeito do catálogo na Categoria 2. Guitarra (Taco), 1d8 + 4, Duas Mãos.
- **Implantes:** Grito Sônico (2), Crânio Blindado (2). Armadura: Jaqueta Blindada (1).
- **Perícias:** Atuação (principal), Luta (secundária).
- **Tática:** Toca no meio da luta.
- **Especial:** **Solo.** Depois que ele usa o Grito Sônico, os aliados do Curto-Circuito que o ouvem recebem +1 nos ataques até o fim da rodada seguinte.

#### Chefe: Faísca · Chefe, nível 20

A DJ da Rádio Garagem e a voz mais conhecida da Colmeia. Ninguém sabe o rosto dela.

- **Combate:** PV 210 · Def 19 · RD 2 · D. Rede 18 (+4 contra hacks com o Firewall) · RAM 13/2 · Ataque +11
- **Cyberdeck:** Netrunner (2). CD dos hacks 14. Hacks: Ruído Branco, Pânico Induzido, Superaquecimento, Cascata Sináptica.
- **Ataques:** Estática (submetralhadora tecnológica), 1d6 + 6, Leve, Automática (6).
- **Implantes:** Modulador Vocal (2), Firewall Ressonante (2), Grito Sônico (2). Armadura: Jaqueta Blindada (2).
- **Perícias:** Hacking (principal), Atuação (secundária).
- **Tática:** Fala o tempo todo pelos alto-falantes e nunca está onde a voz parece estar.
- **Especial:** **Rádio Garagem.** Ela pode usar hacks contra qualquer criatura que esteja ouvindo uma transmissão da Garagem, sem precisar vê-la, desde que haja um alto-falante ou tela conectada a até 9 m do alvo.

### A Ceifa

Caçadores de cromo e de órgãos. A Ceifa quer o grupo inconsciente, não morto: cromo de cadáver vale menos.

**Sedativo da Ceifa.** Algumas fichas usam o sedativo. Uma criatura atingida faz Fortitude contra CD 14. Se falhar, fica Atordoada até o fim do próximo turno dela. Se falhar de novo na mesma cena, fica Inconsciente por 1d4 × 10 minutos. O Bloqueador de Sedativos protege.

#### Coletor · Capanga, nível 16

- **Combate:** PV 40 · Def 13 · RD 1 · D. Rede 12 · RAM 2/1 · Ataque +5
- **Ataques:** Dardo Tranquilizante, 1d2, Não Letal, com sedativo. Machadinha, 1d6.
- **Implantes:** Sensor de Ameaça Biológica (1). Armadura: Jaqueta Blindada (1).
- **Perícias:** Furtividade (principal), Pontaria (secundária).
- **Tática:** Caça em grupos de três, à noite.

#### Sedador · Soldado, nível 20

- **Combate:** PV 75 · Def 16 · RD 2 · D. Rede 15 · RAM 6/1 · Ataque +8
- **Ataques:** Dardo Tranquilizante, 1d2 + 2, Não Letal, com sedativo.
- **Implantes:** Injetor de Combate (2), Filtro Hepático (2). Armadura: Jaqueta Blindada (2).
- **Perícias:** Pontaria (principal), Furtividade (secundária).
- **Tática:** Fica longe e seda quem está lutando com o Açougueiro.

#### Açougueiro · Soldado, nível 24

- **Combate:** PV 87 · Def 17 · RD 2 · D. Rede 16 · RAM 6/1 · Ataque +9
- **Ataques:** Machete Nômade, 1d8 + 2, Afiada.
- **Implantes:** Medula Densa (2), Visão Térmica (2). Armadura: Jaqueta Blindada (2).
- **Perícias:** Luta (principal), Intimidação (secundária).
- **Tática:** Luta no escuro do Shopping Horizonte, com Visão Térmica.

#### Netrunner Ceifador · Elite, nível 26

- **Combate:** PV 129 · Def 20 · RD 3 · D. Rede 19 · RAM 12/3 · Ataque +12
- **Cyberdeck:** Netrunner (3). CD dos hacks 16. Hacks: Sinal de Eco, Pane de Cromo, Trava Motora, Atraso Neural, Esgotamento Sináptico.
- **Ataques:** Diplomata (pistola), 1d6 + 4.
- **Implantes:** Armadura: Jaqueta Blindada (3).
- **Perícias:** Hacking (principal), Investigação (secundária).
- **Tática:** Escaneia o grupo e escolhe a vítima mais valiosa.
- **Especial:** **Catálogo.** Ao escanear uma criatura, ele descobre todos os implantes dela e a Categoria de cada um. Rastreador.

#### Cirurgiã de Campo · Elite, nível 28

- **Combate:** PV 137 · Def 21 · RD 3 · D. Rede 20 · RAM 9/2 · Ataque +13
- **Ataques:** Lâmina de Dedo (arma de implante), 1d4 + 4.
- **Implantes:** Lâmina de Dedo (3), Dedos Cirúrgicos (3), Nanoestabilizador (3). Armadura: Jaqueta Blindada (3).
- **Perícias:** Medicina (principal), Luta (secundária).
- **Tática:** Mantém as vítimas vivas.
- **Especial:** **Extração rápida.** Com uma ação primária contra uma criatura Inconsciente ou Paralisada adjacente, ela arranca um implante à escolha dela. A criatura sofre 2d6 de dano e perde o implante (ele vai para a Ceifa).

#### Caçador de Cromo · Elite, nível 30

- **Combate:** PV 145 · Def 22 · RD 3 · D. Rede 21 · RAM 9/2 · Ataque +14
- **Ataques:** Pregador (rifle de precisão), 2d12 + 4, Recarga. Laço (lança-redes, Cargas 3), como o do Cobrador da Lázaro.
- **Implantes:** Visão de Rede (3), Óptica Clarividente (3). Armadura: Jaqueta Blindada (3).
- **Perícias:** Pontaria (principal), Furtividade (secundária).
- **Tática:** Prende a vítima na rede e chama os Sedadores.

#### Líder: O Cirurgião · Chefe, nível 40

Um ex-médico da Lázaro Resgate expulso por experimentos ilegais. Ele opera sem anestesia porque acha que a dor ensina.

- **Combate:** PV 370 · Def 26 · RD 0 · D. Rede 25 · RAM 14/2 · Ataque +18 · Iniciativa e Reflexos +4
- **Ataques:** Lâminas Fasmídeas (arma de implante), 1d8 + 6. Chicote de Filamento (arma de implante), 1d8 + 6, alcance 4 m.
- **Implantes:** Lâminas Fasmídeas (4), Chicote de Filamento (4), Dedos Cirúrgicos (4), Cardioestimulador (4), Cyberdeck Acelerador Temporal (4).
- **Perícias:** Medicina (principal), Luta (secundária).
- **Tática:** Luta na sala de cirurgia do Açougue, cercado de vítimas sedadas.
- **Especial:** **Transfusão roubada.** Uma vez por rodada, quando acerta um ataque corpo a corpo, ele recupera PV iguais à metade do dano causado. **Extração rápida** (como a Cirurgiã de Campo).

## 17.5 Lei e ordem

A Égide é a polícia privada da cidade, e a Divisão Ômega é o braço dela que caça ciberpsicopatas (Capítulo 2, seção 2.7). A Égide é numerosa e corrupta. A Ômega é pequena, incorruptível e o adversário mais perigoso deste livro.

### Égide Segurança Urbana

**Tabela de preços.** Patrulheiros, Agentes de Choque e Pilotos de Viatura podem ser subornados para olhar para o outro lado durante uma cena, por **50 × N eddies** cada (N é o nível do NPC). O suborno não funciona contra ordens diretas da Halvorsen-Kade, contra a Comissária-Geral nem na presença de uma Elite da Égide.

#### Patrulheiro · Capanga, nível 15

- **Combate:** PV 38 · Def 13 · RD 3 · D. Rede 12 · RAM 2/1 · Ataque +5
- **Ataques:** Cão de Rua (pistola), 1d8, Leve. Bastão de Choque, 1d6 elétrico.
- **Implantes:** Gravador de Sinais (1). Armadura: Colete Tático (1).
- **Perícias:** Percepção (principal), Pontaria (secundária).
- **Tática:** Chama reforço (2 Agentes de Choque em 1d4 + 2 rodadas) antes de qualquer outra coisa.

#### Agente de Choque · Soldado, nível 22

- **Combate:** PV 81 · Def 18 · RD 4 · D. Rede 15 · RAM 6/1 · Ataque +8
- **Ataques:** Bastão de Choque, 1d6 + 2 elétrico. Rosnado (escopeta), 2d6 + 2, cone. 2 granadas Atordoantes (2), Fortitude contra CD 14.
- **Implantes:** Crânio Blindado (2). Armadura: Colete Tático (2). Escudo de Patrulha (2, já somado).
- **Perícias:** Atletismo (principal), Intimidação (secundária).
- **Tática:** Avança em linha de escudos, atordoa e algema.

#### Piloto de Viatura · Soldado, nível 24

- **Combate:** PV 87 · Def 17 · RD 4 · D. Rede 16 · RAM 6/1 · Ataque +9
- **Ataques:** Enxame (submetralhadora), 1d6 + 2, Leve, Automática (6).
- **Implantes:** Girostabilizador (2), Estabilizador Vestibular (2). Armadura: Colete Tático (2).
- **Perícias:** Direção (principal), Pontaria (secundária).
- **Veículo:** Uma viatura Strada (modelo-base de carro do Capítulo 13) ou, no Ápice, um veículo voador de patrulha.
- **Tática:** Bloqueia ruas e persegue até a viatura parar.

#### Investigador · Soldado, nível 26

- **Combate:** PV 93 · Def 17 · RD 3 · D. Rede 16 · RAM 6/1 · Ataque +9
- **Ataques:** Juiz (revólver), 1d10 + 2.
- **Implantes:** Lente de Microexpressões (2), Ouvido Ampliado (2). Armadura: Terno Balístico (2).
- **Perícias:** Investigação (principal), Intuição (secundária).
- **Tática:** Não luta se puder evitar: anota, fotografa e volta com mandado.

#### Atirador de Cobertura · Elite, nível 30

- **Combate:** PV 145 · Def 22 · RD 5 · D. Rede 21 · RAM 9/2 · Ataque +14
- **Ataques:** Atalaia (rifle de precisão), 2d10 + 4, Recarga; +3 de dano contra alvos a mais de 20 m.
- **Implantes:** Óptica Basilisco (3), Óptica Telemétrica (3). Armadura: Colete Tático (3).
- **Perícias:** Pontaria (principal), Percepção (secundária, vigilante).
- **Tática:** Cobre a operação de um telhado.

#### Netrunner da Égide · Elite, nível 32

- **Combate:** PV 153 · Def 22 · RD 3 · D. Rede 21 · RAM 13/3 · Ataque +14
- **Cyberdeck:** Netrunner (3). CD dos hacks 16. Hacks: Sinal de Eco, Marca de Caça, Trava Motora, Silêncio de Rede, Pane de Arma.
- **Ataques:** Cão de Rua (pistola), 1d8 + 4.
- **Implantes:** Armadura: Jaqueta Blindada (3).
- **Perícias:** Hacking (principal), Investigação (secundária).
- **Tática:** Trava quem foge e marca quem resiste.
- **Especial:** Rastreador. **Olhos da cidade.** No Ápice e na Riviera, ela conta como se controlasse qualquer câmera pública da cena.

#### Líder: Comissária-Geral Beatriz Kowalski · Chefe, nível 45

A mulher que responde a Ingrid Halvorsen-Kade e a mais ninguém.

- **Combate:** PV 410 · Def 28 · RD 5 · D. Rede 27 · RAM 15/2 · Ataque +20 (+22 à distância)
- **Ataques:** Trovão (revólver tecnológico), 1d10 + 6; carregado, +1d10.
- **Implantes:** Óptica Sentinela (4), Lente de Microexpressões (4), Costelas-Gaiola (4), Cyberdeck Mira Tática (4). Armadura: Terno Balístico (4).
- **Perícias:** Intimidação (principal), Intuição (secundária).
- **Tática:** Só aparece quando a Halvorsen-Kade pede. Quando aparece, traz todo mundo.
- **Especial:** **Mandado.** Uma vez por cena, com uma ação secundária, ela chama 1 Agente de Choque por personagem jogador; eles chegam em 1d4 + 1 rodadas.

### Divisão Ômega

Os Apagadores. Toda ficha da Ômega tem Blindagem Anti-PEM e Âncora de Identidade, e nenhuma pode ser subornada.

**Quando a Ômega chega.** A Ômega chega como diz o Capítulo 11 (1d4 + 4 rodadas depois do início da luta contra um ciberpsicopata). Uma equipe padrão tem 1 Tenente e 4 Apagadores (escolha entre Apagador, Apagador de Assalto, Atiradora, Psicóloga de Campo e Netrunner Ômega). O Capitão Saar só vem pessoalmente para um ciberpsicopata de Categoria 5 de implantes, para um ex-agente da Ômega ou para um personagem jogador com 4 Marcas de Ciberpsicose que matou alguém em surto. Quando ele vem, não há Tenente.

**A Ômega e o grupo.** A Ômega não ataca o grupo, a menos que o grupo ataque a Ômega, proteja o ciberpsicopata ou tenha alguém em surto. Um personagem com 4 ou mais Marcas de Ciberpsicose sempre vira alvo. O grupo pode recuar sem teste enquanto a Ômega lida com o ciberpsicopata. A Ômega é vencível, mas um grupo que derruba uma equipe da Ômega passa a ser procurado pela Divisão inteira (Capítulo 14).

**Protocolo Ômega.** Toda ficha da Ômega causa +1d6 de dano contra ciberpsicopatas e contra criaturas em surto, e pode fazer ataques não letais contra eles sem penalidade.

#### Apagador · Elite, nível 40

- **Combate:** PV 194 · Def 27 · RD 7 · D. Rede 24 · RAM 11/2 · Ataque +17
- **Ataques:** Bastião (fuzil), 2d8 + 4, Automática. Bastão de Choque, 1d6 + 4 elétrico.
- **Implantes:** Ossos de Titânio (3, já somado), Armadura Subdérmica (3, já somado), Coluna Reforçada (3), Âncora de Identidade (3), Blindagem Anti-PEM (3). Armadura: Placas de Combate (3), sem a penalidade de Movimentação.
- **Perícias:** Pontaria (principal), Vontade (secundária).
- **Tática:** Cerca o alvo em pares e atira de dois ângulos.

#### Apagador de Assalto · Elite, nível 45

- **Combate:** PV 223 · Def 29 · RD 7 · D. Rede 26 · RAM 11/2 · Ataque +19
- **Ataques:** Marreta Hidráulica, 2d6 + 4, Duas Mãos; +6 no Modo Fúria. Rosnado (escopeta), 2d6 + 4, cone.
- **Implantes:** Ossos de Titânio (3, já somado), Armadura Subdérmica (3, já somado), Âncora de Identidade (3), Blindagem Anti-PEM (3), Cyberdeck Sistema de Fúria (3, já somado). Armadura: Placas de Combate (3).
- **Perícias:** Luta (principal), Atletismo (secundária).
- **Tática:** Segura o ciberpsicopata no corpo a corpo enquanto os outros atiram.

#### Atiradora Ômega · Elite, nível 46

- **Combate:** PV 209 · Def 27 · RD 4 · D. Rede 26 · RAM 11/2 · Ataque +19 (+20 à distância)
- **Ataques:** Meridiano (rifle de precisão tecnológico), 3d8 + 4, Recarga; carregado, +1d8; +3 de dano contra alvos a mais de 20 m.
- **Implantes:** Óptica Basilisco (3), Óptica Sentinela (3), Âncora de Identidade (3), Blindagem Anti-PEM (3), Cyberdeck Mira Tática (3). Armadura: Terno Balístico (3).
- **Perícias:** Pontaria (principal), Percepção (secundária, vigilante).
- **Tática:** Fica no veículo preto em Altitude Baixa e atira de cima.

#### Psicóloga de Campo · Elite, nível 42

- **Combate:** PV 193 · Def 26 · RD 4 · D. Rede 25 · RAM 11/2 · Ataque +18
- **Ataques:** Sonífera (rifle de precisão), 1d10 + 4, Não Letal.
- **Implantes:** Lente de Microexpressões (3), Sistema Límbico Ampliado (3), Âncora de Identidade (3), Blindagem Anti-PEM (3). Armadura: Terno Balístico (3). Consumíveis: 4 Imunossupressores Lentos.
- **Perícias:** Diplomacia (principal), Medicina (secundária).
- **Tática:** Tenta trazer o ciberpsicopata de volta antes de deixar os outros atirarem.
- **Especial:** **Desescalar.** Com uma ação primária, ela tenta acalmar uma criatura em surto a até 9 m, como um aliado faria (seção 9.5), com Diplomacia +18 contra CD 10 + excesso. Ela pode tentar uma vez por rodada, não só uma vez por surto.

#### Netrunner Ômega · Elite, nível 48

- **Combate:** PV 217 · Def 28 · RD 3 · D. Rede 27 · RAM 18/3 · Ataque +20
- **Cyberdeck:** Netrunner (3). CD dos hacks 18 (com o Compilador Agressivo). Hacks: Bloqueio de Cyberdeck, Esgotamento Sináptico, Pulso de Sobrecarga, Golpe de Misericórdia, Trava Motora.
- **Ataques:** Cão de Rua (pistola), 1d8 + 4.
- **Implantes:** Compilador Agressivo (3), Expansor de RAM (3, já somado), Âncora de Identidade (3), Blindagem Anti-PEM (3). Armadura: Jaqueta Blindada (3).
- **Perícias:** Hacking (principal), Vontade (secundária).
- **Tática:** Trava o ciberpsicopata e desliga o cromo dele, um sistema por vez.
- **Especial:** **Sinal de contenção.** Hacks dela contra ciberpsicopatas e criaturas em surto recebem 2 Vantagens. Rastreador.

#### Tenente Ômega · Chefe, nível 52

O líder de cada equipe de Apagadores. Todos os tenentes da Ômega têm mais de vinte confirmações e acompanhamento psicológico semanal.

- **Combate:** PV 478 · Def 32 · RD 8 · D. Rede 29 · RAM 20/3 · Ataque +22 · Iniciativa e Reflexos +4
- **Cyberdeck:** Netrunner (4). CD dos hacks 18. Hacks: Desligamento Total, Bloqueio de Cyberdeck, Esgotamento Sináptico, Pulso de Sobrecarga, Golpe de Misericórdia, Trava Motora.
- **Ataques:** Tribuno (metralhadora), 2d8 + 6, Automática (12). Fio de Diretoria (lâmina), 1d10 + 6.
- **Implantes:** Ossos de Titânio (4, já somado), Armadura Subdérmica (4, já somado), Âncora de Identidade (4), Blindagem Anti-PEM (4), Coprocessador de Sistemas (3), Cyberdeck Acelerador Temporal (4), Cyberdeck de Netrunner (4). Armadura: Placas de Combate (4).
- **Perícias:** Pontaria (principal), Hacking (secundária).
- **Tática:** Usa Desligamento Total no ciberpsicopata assim que o Tempo Lento começar.
- **Especial:** **Ordem de comando.** Uma vez por rodada, com uma ação secundária, um Apagador que ele pode ver usa a reação para fazer um ataque.

#### Líder: Capitão Dmitri Saar · Lenda, nível 60

O agente mais antigo da Ômega, com 63 confirmações de neutralização. É a ficha mais forte deste livro, e mesmo assim pode cair.

- **Combate:** PV 810 + 10 por personagem jogador · Def 37 · RD 9 · D. Rede 33 · RAM 27/5 · Ataque +26 · Iniciativa e Reflexos +5
- **Cyberdeck:** Netrunner (5). CD dos hacks 20. Hacks: Desligamento Total, Bloqueio de Cyberdeck, Esgotamento Sináptico, Pulso de Sobrecarga, Golpe de Misericórdia, Trava Motora, Queima de Implante, Silêncio de Rede.
- **Ataques:** Tribuno (metralhadora), 2d8 + 8, Automática (12). Lâminas Fasmídeas (arma de implante), 1d8 + 8.
- **Implantes:** Ossos de Titânio (5, já somado), Armadura Subdérmica (5, já somado), Lâminas Fasmídeas (5), Âncora de Identidade (5), Blindagem Anti-PEM (5), Costelas-Gaiola (5), Óptica Sentinela (5), Coprocessador de Sistemas (3), Cyberdeck Acelerador Temporal (5), Cyberdeck de Netrunner (5). Armadura: Placas de Combate (5), com −3 m de Movimentação.
- **Perícias:** Pontaria (principal), Vontade (secundária).
- **Tática:** Chega com 4 Apagadores. Fala pouco. Deixa o alvo escolher se sai andando ou carregado.
- **Especial:** Traços de Lenda (seção 17.1). **Sessenta e três.** Contra uma criatura com Marcas de Ciberpsicose, os ataques dele recebem +1 por Marca da criatura.
- **Traço de fase: O último Apagador.** Ele recupera um uso de Recusar o destino, usa Tempo Lento na hora sem gastar RAM nem ação e, até o fim do combate, os hacks dele não podem ser bloqueados por contra-hack.

## 17.6 Nômades e Terras Áridas

Os quatro clãs nômades (Capítulo 2, seção 2.6) lutam de dentro dos veículos sempre que podem. Os saqueadores sem clã são o perigo mais comum da estrada.

**Traje Nômade.** Todas as fichas desta seção usam Traje Nômade (seção 12.6), que dá +2 em Fortitude contra calor, frio e tempestades de poeira.

#### Saqueador · Capanga, nível 14

- **Combate:** PV 36 · Def 12 · RD 2 · D. Rede 11 · RAM 2/1 · Ataque +4
- **Ataques:** Coice Curto (escopeta, Leve), 2d6. Machete Nômade, 1d8.
- **Implantes:** Respirador Nasal (1). Armadura: Traje Nômade (1).
- **Perícias:** Furtividade (principal), Direção (secundária).
- **Tática:** Bloqueia a estrada com carcaças e ataca quem para. Foge quando metade cai.

#### Batedor da Caravana · Capanga, nível 12

- **Combate:** PV 32 · Def 12 · RD 2 · D. Rede 11 · RAM 2/1 · Ataque +4
- **Ataques:** Martelo (escopeta), 2d8.
- **Implantes:** Visão Noturna (1). Armadura: Traje Nômade (1).
- **Perícias:** Percepção (principal, vigilante), Direção (secundária).
- **Tática:** Avisa o comboio e recua. Só luta se for encurralado.

#### Médico dos Lírios · Soldado, nível 16

- **Combate:** PV 63 · Def 15 · RD 3 · D. Rede 14 · RAM 5/1 · Ataque +7
- **Ataques:** Dardo Tranquilizante, 1d2 + 2, Não Letal.
- **Implantes:** Dedos Cirúrgicos (2), Filtro Hepático (2). Armadura: Traje Nômade (2). Consumíveis: 3 Antídotos Universais, 2 Injetores de Cura.
- **Perícias:** Medicina (principal), Sobrevivência (secundária).
- **Tática:** Só luta se o oásis for atacado. Prefere fazer o inimigo dormir.

#### Guarda de Comboio · Soldado, nível 18

- **Combate:** PV 69 · Def 15 · RD 3 · D. Rede 14 · RAM 5/1 · Ataque +7
- **Ataques:** Sentinela (fuzil), 2d6 + 2, Automática.
- **Implantes:** Pulmões Biônicos (2). Armadura: Traje Nômade (2).
- **Perícias:** Pontaria (principal), Fortitude (secundária).
- **Veículo:** Um caminhão do comboio (modelo-base de carga do Capítulo 13).
- **Tática:** Atira do teto do caminhão.

#### Netrunner Nômade · Soldado, nível 20

- **Combate:** PV 75 · Def 16 · RD 3 · D. Rede 15 · RAM 8/1 · Ataque +8
- **Cyberdeck:** Netrunner (2). CD dos hacks 14. Hacks: Sinal de Eco, Pane Robótica, Trava Motora, Falso Alarme.
- **Ataques:** Picador (submetralhadora), 1d6 + 2, Leve, Automática (6).
- **Implantes:** Armadura: Traje Nômade (2).
- **Perícias:** Hacking (principal), Sobrevivência (secundária).
- **Tática:** Hackeia drones e veículos inimigos de dentro do comboio.
- **Especial:** **Rádio de deserto.** Ele pode usar hacks contra veículos e drones que um drone ou batedor aliado esteja vendo, a até 1 km. Rastreador.

#### Piloto Carcará · Soldado, nível 22

- **Combate:** PV 81 · Def 16 · RD 3 · D. Rede 15 · RAM 6/1 · Ataque +8
- **Ataques:** Picador (submetralhadora), 1d6 + 2, Leve, Automática (6).
- **Implantes:** Girostabilizador (2), Estabilizador Vestibular (2). Armadura: Traje Nômade (2).
- **Perícias:** Direção (principal), Furtividade (secundária).
- **Veículo:** Uma moto ou um veículo voador leve (modelos-base do Capítulo 13).
- **Tática:** Fura o bloqueio e some.
- **Especial:** **Fuga Carcará.** Em perseguições, recebe +2 nos testes para mudar de zona.

#### Mecânica de Guerra · Soldado, nível 24

- **Combate:** PV 87 · Def 17 · RD 3 · D. Rede 16 · RAM 6/1 · Ataque +9
- **Ataques:** Martelo de Demolição, 1d12 + 2, Duas Mãos.
- **Implantes:** Tomada Universal (2), Núcleo Mecatrônico (2). Armadura: Traje Nômade (2).
- **Perícias:** Mecânica (principal), Direção (secundária).
- **Tática:** Mantém os veículos da Poeira Rubra andando.
- **Especial:** **Remendo de estrada.** Uma vez por cena, com uma ação primária, um veículo adjacente recupera 2d6 + 4 PV.

#### Veterana da Poeira Rubra · Elite, nível 28

- **Combate:** PV 146 · Def 21 · RD 4 (7 parada) · D. Rede 20 · RAM 9/2 · Ataque +13 (+14 à distância)
- **Ataques:** Tempestade (fuzil tecnológico), 2d6 + 4, Automática; carregado, +1d6.
- **Implantes:** Ossos de Titânio (3, já somado), Para Bellum (3), Cyberdeck Mira Tática (3). Armadura: Traje Nômade (3).
- **Perícias:** Pontaria (principal), Sobrevivência (secundária).
- **Tática:** Escolhe uma posição e não sai dela.

#### Líder: Matriarca Yara Sal · Elite, nível 35

- **Combate:** PV 165 · Def 23 · RD 4 · D. Rede 22 · RAM 10/2 · Ataque +15
- **Ataques:** Juiz (revólver), 1d10 + 4.
- **Implantes:** Lente de Microexpressões (3), Tradutor Neural (3), Arquivo Eidético (3). Armadura: Traje Nômade (3).
- **Perícias:** Diplomacia (principal), Intuição (secundária).
- **Tática:** Não luta: negocia. Tem sempre 6 Guardas de Comboio por perto.
- **Especial:** **Trégua do sal.** Uma vez por cena, se ninguém tiver morrido nela, ela propõe uma trégua. Enquanto o grupo não atacar, ninguém da Caravana ataca.

#### Líder: Ravi "Bico" Carcará · Chefe, nível 32

- **Combate:** PV 306 · Def 23 · RD 4 · D. Rede 22 · RAM 13/2 · Ataque +15 · Iniciativa e Reflexos +3
- **Ataques:** Corrente (submetralhadora tecnológica), 1d8 + 6, Automática.
- **Implantes:** Girostabilizador (3), Estabilizador Vestibular (3), Reflexo de Queda (3), Cyberdeck Acelerador Temporal (3). Armadura: Traje Nômade (3).
- **Perícias:** Direção (principal), Pontaria (secundária).
- **Veículo:** O Bico de Ferro, um veículo voador leve (modelo-base voador do Capítulo 13, com 3 customizações de Categoria 3).
- **Tática:** Nunca luta parado.
- **Especial:** **Nunca perdeu.** Numa perseguição, uma vez por rodada, depois de qualquer teste que mude a zona entre o Bico de Ferro e outro veículo, ele pode desfazer essa mudança.

#### Líder: Comandante Hana Ruiz · Chefe, nível 40

A irmã do Coronel Ruiz. Os dois não se falam há vinte anos.

- **Combate:** PV 394 · Def 26 · RD 8 · D. Rede 25 · RAM 14/2 · Ataque +18
- **Ataques:** Furacão (metralhadora tecnológica, Montada, Automática 15), 3d6 + 6. Facão, 1d6 + 6.
- **Implantes:** Coluna Reforçada (4), Ossos de Titânio (4, já somado), Costelas-Gaiola (4), Cyberdeck Sistema de Fúria (4, já somado). Armadura: Placas de Combate (4), sem a penalidade de Movimentação.
- **Perícias:** Pontaria (principal), Intimidação (secundária).
- **Veículo:** Um cruzador de guerra (modelo-base de carga do Capítulo 13, blindado, com 2 armas montadas).
- **Tática:** Lidera o comboio de dentro do cruzador.
- **Especial:** **Comboio de guerra.** Em combate entre veículos, os veículos aliados dela recebem +1 nos ataques.

#### Líder: Doutor Ezequiel Lima · Elite, nível 28

- **Combate:** PV 137 · Def 21 · RD 4 · D. Rede 20 · RAM 9/2 · Ataque +13
- **Ataques:** Pacificadora (escopeta), 2d6 + 4, cone, Não Letal.
- **Implantes:** Dedos Cirúrgicos (3), Nanoestabilizador (3), Cardioestimulador (3). Armadura: Traje Nômade (3).
- **Perícias:** Medicina (principal), Diplomacia (secundária).
- **Tática:** Não luta. Cura quem estiver caído, dos dois lados.
- **Especial:** **Mãos de oásis.** Uma vez por cena, com uma ação primária, uma criatura adjacente recupera 3d6 + 6 PV.

## 17.7 Fixers

Os seis fixers do Capítulo 2 (seção 2.9) não são inimigos, mas o grupo pode precisar lutar contra um deles depois de uma traição (Capítulo 14). Todos seguem as regras de Morrendo dos personagens. Matar um fixer zera a relação do grupo com ele e custa 2 de Reputação.

#### Viktor Saldanha (Ápice) · Elite, nível 45

- **Combate:** PV 205 · Def 27 · RD 4 · D. Rede 26 · RAM 11/2 · Ataque +19
- **Ataques:** Corvo (revólver inteligente), 1d8 + 4, Leve. Espada Monofio, 1d8 + 4, Precisa.
- **Implantes:** Barreira Interna (3), Lente de Microexpressões (3), Elo Inteligente (3), Cyberdeck Camuflagem Óptica (3). Armadura: Terno Balístico (3).
- **Perícias:** Enganação (principal), Furtividade (secundária).
- **Tática:** Nunca está sozinho: 2 Mercenários Veteranos (seção 17.8) o acompanham. Some antes de a luta virar.
- **Especial:** **Nunca esquece.** +2 nos ataques contra quem já o traiu.

#### Madame Jade Ferraz (Riviera) · Elite, nível 35

- **Combate:** PV 165 · Def 23 · RD 4 · D. Rede 22 · RAM 10/2 · Ataque +15
- **Ataques:** Grito Sônico (implante), com o efeito do catálogo na Categoria 3 e +2 na CD. Diplomata (pistola), 1d6 + 4, Oculta.
- **Implantes:** Grito Sônico (3), Modulador Vocal (3), Glandes de Feromônio (3). Armadura: Terno Balístico (3).
- **Perícias:** Atuação (principal), Diplomacia (secundária).
- **Tática:** Sorri até o último segundo. Então canta.
- **Especial:** **Última canção.** O Grito Sônico dela tem a CD aumentada em 2.

#### Tio Bento (Colmeia) · Soldado, nível 20

- **Combate:** PV 75 · Def 16 (18 atrás do balcão) · RD 1 · D. Rede 15 · RAM 6/1 · Ataque +8
- **Ataques:** Martelo (escopeta), 2d8 + 2, guardada debaixo do balcão.
- **Implantes:** Ouvido Ampliado (2). Armadura: Jaqueta Blindada (1).
- **Perícias:** Diplomacia (principal), Intuição (secundária).
- **Tática:** Luta só dentro da lanchonete, atrás do balcão.
- **Especial:** **Todo mundo conhece o Tio.** Se ele for atacado na Colmeia, 1d4 + 1 moradores armados (Punks de Barricada) chegam em 2 rodadas.

#### Dália (Doca) · Elite, nível 30

- **Combate:** PV 145 · Def 22 · RD 4 · D. Rede 21 · RAM 9/2 · Ataque +14
- **Ataques:** Coice Curto (escopeta, Leve), 2d6 + 4. Lâmina de Dedo (arma de implante), 1d4 + 4.
- **Implantes:** Gatilho Neural (3), Respirador Nasal (3), Compartimento Oculto (3), Lâmina de Dedo (3). Armadura: Colete Tático (3).
- **Perícias:** Intimidação (principal), Pontaria (secundária).
- **Tática:** Atira primeiro e negocia depois.
- **Especial:** **Onze anos de Doca.** No bar Maré Baixa, ela não pode ser surpresa e pode sair da cena por uma passagem escondida usando só a Movimentação.

#### Amara Nwosu (Mosaico) · Soldado, nível 22

- **Combate:** PV 81 · Def 16 · RD 3 · D. Rede 15 · RAM 6/1 · Ataque +8
- **Ataques:** Diplomata (pistola), 1d6 + 2.
- **Implantes:** Gravador de Sinais (2), Lente de Leitura Labial (2). Armadura: Terno Balístico (2).
- **Perícias:** Investigação (principal), Diplomacia (secundária).
- **Tática:** Não luta. Grava e publica.
- **Especial:** **Fonte protegida.** No Mosaico, se ela for atacada, 2 Irmãos de Fé da Irmandade chegam em 1d4 rodadas.

#### Coronel Ruiz (Cinzal) · Chefe, nível 40

- **Combate:** PV 370 · Def 26 · RD 8 · D. Rede 25 · RAM 14/2 · Ataque +18 (+20 à distância)
- **Ataques:** Arado (fuzil), 2d8 + 6. Facão, 1d6 + 6.
- **Implantes:** Óptica Telemétrica (4), Costelas-Gaiola (4), Crânio Blindado (4), Coluna Reforçada (4), Cyberdeck Mira Tática (4). Armadura: Placas de Combate (4), sem a penalidade de Movimentação.
- **Perícias:** Pontaria (principal), Intimidação (secundária).
- **Tática:** Direto ao ponto, como tudo o que ele faz.
- **Especial:** **Sem paciência para amadores.** +2 nos ataques contra a criatura que começou o combate.

## 17.8 Civis e profissionais

Gente comum, profissionais da rua e mercenários sem facção. Use estas fichas para testemunhas, clientes, equipes rivais e qualquer pessoa que o grupo encontre fora das facções.

**Equipe rival.** Uma equipe de mercenários rival pronta tem 1 Mercenário Veterano (líder), 2 Mercenários Freelancers e 1 Netrunner Freelancer, todos no nível médio do grupo. Para uma equipe mais forte, promova os Freelancers a Elite (seção 17.1).

#### Morador · Capanga, nível 1

- **Combate:** PV 10 · Def 10 · RD 0 · D. Rede 9 · RAM 2/1 · Ataque +2
- **Ataques:** Navalha, 1d4, Leve.
- **Implantes:** Só os básicos.
- **Perícias:** Manha (principal), Percepção (secundária).
- **Tática:** Foge. Grava com o celular.

#### Comerciante Armado · Capanga, nível 6

- **Combate:** PV 20 · Def 11 (13 atrás do balcão) · RD 0 · D. Rede 10 · RAM 2/1 · Ataque +3
- **Ataques:** Trança (pistola), 1d8.
- **Implantes:** Só os básicos.
- **Perícias:** Diplomacia (principal), Pontaria (secundária).
- **Tática:** Defende a loja atrás do balcão e chama a gangue que cobra proteção dele.

#### Segurança Particular · Capanga, nível 10

- **Combate:** PV 28 · Def 12 · RD 1 · D. Rede 11 · RAM 2/1 · Ataque +4
- **Ataques:** Cão de Rua (pistola), 1d8, Leve. Bastão Retrátil, 1d6, Não Letal.
- **Implantes:** Armadura: Jaqueta Blindada (1).
- **Perícias:** Percepção (principal), Intimidação (secundária).
- **Tática:** Não morre pelo salário: foge quando leva o primeiro tiro.

#### Repórter de Rua · Soldado, nível 12

- **Combate:** PV 51 · Def 14 · RD 0 · D. Rede 13 · RAM 5/1 · Ataque +6
- **Ataques:** Diplomata (pistola), 1d6 + 2.
- **Implantes:** Gravador de Sinais (2), Olho Destacável (2).
- **Perícias:** Investigação (principal), Furtividade (secundária).
- **Tática:** Grava de longe com o olho destacável.
- **Especial:** Transmite (seção 17.3, Pulso Media Group).

#### Retalhador de Rua · Soldado, nível 14

- **Combate:** PV 57 · Def 14 · RD 1 · D. Rede 13 · RAM 5/1 · Ataque +6
- **Ataques:** Coice Curto (escopeta, Leve), 2d6 + 2.
- **Implantes:** Dedos Cirúrgicos (2), Tomada Universal (2). Armadura: Jaqueta Blindada (1).
- **Perícias:** Medicina (principal), Mecânica (secundária).
- **Tática:** Não deixa ninguém brigar dentro da clínica. A escopeta fica embaixo da maca.

#### Corredor de Racha · Soldado, nível 15

- **Combate:** PV 60 · Def 14 · RD 1 · D. Rede 13 · RAM 5/1 · Ataque +6
- **Ataques:** Picador (submetralhadora), 1d6 + 2, Leve, Automática (6).
- **Implantes:** Girostabilizador (2), Estabilizador Vestibular (2). Armadura: Jaqueta Blindada (1).
- **Perícias:** Direção (principal), Jogatina (secundária).
- **Veículo:** Um carro esportivo (modelo-base de carro do Capítulo 13, com 1 customização de Categoria 2).
- **Tática:** Foge. Sempre.

#### Lutador da Arena Maré · Soldado, nível 20

- **Combate:** PV 75 · Def 16 · RD 0 · D. Rede 15 · RAM 6/1 · Ataque +8
- **Ataques:** Desarmado, 1d4 + 2; uma vez por cena, um ataque extra como ação secundária.
- **Implantes:** Microrrotores (2), Medula Densa (2), Tendões de Esquiva (2).
- **Perícias:** Luta (principal), Atuação (secundária).
- **Tática:** Luta limpo na arena e sujo fora dela.

#### Mercenário Freelancer · Soldado, nível 18

- **Combate:** PV 69 · Def 15 · RD 4 (+2 contra armas de fogo) · D. Rede 14 · RAM 5/1 · Ataque +7
- **Ataques:** Arado (fuzil), 2d8 + 2.
- **Implantes:** Trama Antiprojétil (2), Óptica Telemétrica (2). Armadura: Colete Tático (2).
- **Perícias:** Pontaria (principal), Manha (secundária).
- **Tática:** Profissional. Recua quando o contrato deixa de valer o risco.

#### Netrunner Freelancer · Elite, nível 20

- **Combate:** PV 105 · Def 18 · RD 2 · D. Rede 17 · RAM 10/2 · Ataque +10
- **Cyberdeck:** Netrunner (2). CD dos hacks 14. Hacks: Sinal de Eco, Curto-Circuito, Pane de Arma, Superaquecimento.
- **Ataques:** Faísca (pistola tecnológica), 1d8 + 4.
- **Implantes:** Armadura: Jaqueta Blindada (2).
- **Perícias:** Hacking (principal), Furtividade (secundária).
- **Tática:** Rastreia o netrunner do grupo antes de tudo.
- **Especial:** Rastreador.

#### Mercenário Veterano · Elite, nível 30

- **Combate:** PV 145 · Def 22 · RD 5 · D. Rede 21 · RAM 9/2 · Ataque +14 · Iniciativa e Reflexos +3
- **Ataques:** Tempestade (fuzil tecnológico), 2d6 + 4, Automática; carregado, +1d6.
- **Implantes:** Gatilho Neural (3), Costelas-Gaiola (3), Cyberdeck Acelerador Temporal (3). Armadura: Colete Tático (3).
- **Perícias:** Pontaria (principal), Manha (secundária).
- **Tática:** Líder de equipe. Sabe quando o grupo é melhor que o dele, e negocia.

#### Íris Moraes · Soldado, nível 25

A âncora do Pulso Notícias, que investiga o Phantom Signal por conta própria.

- **Combate:** PV 90 · Def 17 · RD 3 · D. Rede 16 · RAM 6/1 · Ataque +9
- **Ataques:** Diplomata (pistola), 1d6 + 2, Oculta.
- **Implantes:** Gravador de Sinais (2), Lente de Microexpressões (2). Armadura: Terno Balístico (2).
- **Perícias:** Atuação (principal), Investigação (secundária).
- **Tática:** Corre para a câmera, não para longe dela.
- **Especial:** Transmite. Segue as regras de Morrendo dos personagens.

#### Kai "Lente" Okafor · Soldado, nível 22

O fundador do Canal Zero. O implante ocular dele grava tudo o que ele vê.

- **Combate:** PV 81 · Def 16 · RD 2 · D. Rede 15 · RAM 6/1 · Ataque +8
- **Ataques:** Diplomata (pistola), 1d6 + 2.
- **Implantes:** Gravador de Sinais (2), Visão Noturna (2). Armadura: Jaqueta Blindada (2).
- **Perícias:** Investigação (principal), Furtividade (secundária).
- **Tática:** Some antes de a Contenção de Imagem chegar.
- **Especial:** Transmite, pelo Subsolo, sem passar pelo Pulso. Segue as regras de Morrendo dos personagens.

## 17.9 Máquinas de segurança

Drones, torres e robôs protegem quase todo prédio de New Meridian. Eles usam a mesma tabela de nível de ameaça, com estas regras:

- **Segurança no lugar da Defesa de Rede.** Máquinas não têm Defesa de Rede. Hacks rápidos e de combate contra elas usam a **Segurança** da ficha (seção 10.2) no lugar da Defesa de Rede, e hacks de invasão usam o mesmo valor. Uma máquina controlada por um hack sustentado obedece a quem a controla.
- **Sem mente.** Imunes a Amedrontado, Envenenado, Sangrando e a qualquer efeito que afete a mente (Pânico Induzido, Falso Aliado e similares).
- **Sem RAM.** Máquinas não usam RAM nem implantes. Elas não fazem teste de ciberpsicose.
- **Controladas por alguém.** Uma máquina sob o Comando de Drones de um NPC age na Iniciativa dele, logo depois dele. Uma máquina sem controlador age na própria Iniciativa (+N/10).
- **Observadoras.** Câmeras, drones e torres são observadores nas cenas de furtividade (seção 11.6). Uma máquina desligada ou controlada pelo grupo não dá palpites.
- **Espólio.** Máquinas destruídas rendem 1 recurso cada (Elite ou maior: 2), em peças, e nada mais.

#### Drone de Vigilância · Capanga, nível 10

- **Combate:** PV 28 · Def 12 · RD 0 · Segurança 14 · Ataque +4 · Voo, Movimentação 12 m
- **Ataques:** Nenhum.
- **Perícias:** Percepção (principal, vigilante).
- **Tática:** Sobrevoa a área e transmite o que vê para a segurança.

#### Drone-Bomba · Capanga, nível 15

- **Combate:** PV 38 · Def 13 · RD 0 · Segurança 14 · Ataque +5 · Voo, Movimentação 12 m
- **Ataques:** **Detonar** (ação primária): 3d6 explosivo num raio de 4 m, Reflexos contra CD 12 para metade. O drone é destruído.
- **Tática:** Voa até o maior grupo de alvos e explode.

#### Drone de Combate · Soldado, nível 20

- **Combate:** PV 75 · Def 16 · RD 2 · Segurança 18 · Ataque +8 · Voo, Movimentação 9 m
- **Ataques:** Submetralhadora embutida, 1d6 + 2, Automática (6).
- **Perícias:** Pontaria (principal), Percepção (secundária).
- **Tática:** Fica fora do alcance corpo a corpo e atira em quem não tem cobertura.

#### Torre Automática · Soldado, nível 25

- **Combate:** PV 90 · Def 17 · RD 5 · Segurança 18 · Ataque +9 · Não se move
- **Ataques:** Metralhadora rotativa (Debulhadora), 2d8 + 2, Automática (12), em qualquer direção.
- **Perícias:** Percepção (principal, vigilante), Pontaria (secundária).
- **Tática:** Atira em tudo que não tem a identificação certa. Uma Gazua Eletrônica não a desliga; um hack de invasão, sim.

#### Robô de Segurança · Elite, nível 30

- **Combate:** PV 145 · Def 22 · RD 6 · Segurança 18 · Ataque +14
- **Ataques:** Bastão de Choque, 1d6 + 4 elétrico. Moedor (submetralhadora embutida), 1d8 + 4, Automática.
- **Perícias:** Atletismo (principal), Percepção (secundária).
- **Tática:** Patrulha corredores e prende quem encontra, com um ataque não letal.
- **Especial:** Imune a sedativos e a efeitos sonoros.

#### Mech de Assalto Halvorsen · Chefe, nível 45

- **Combate:** PV 410 · Def 28 · RD 10 · Segurança 22 · Ataque +20 · Movimentação 9 m
- **Ataques:** Furacão (metralhadora tecnológica), 3d6 + 6, Automática (15). Sermão (lança-foguetes, Cargas 2), 4d6 + 3 explosivo, raio de 3 m, Reflexos contra CD 30 para metade. Pisotear, 2d8 + 6, contra uma criatura adjacente.
- **Perícias:** Pontaria (principal), Atletismo (secundária).
- **Tática:** Avança em linha reta, pisoteia cobertura e cobre a infantaria da Halvorsen-Kade.
- **Especial:** **Piloto.** O mech é pilotado por um Operador de Contrato. Hacks que afetam a mente não funcionam no mech, mas um hack de invasão que o controle expulsa o piloto (ação livre do hacker), que sai Derrubado. Quando o mech chega a 0 PV, o piloto sai Derrubado com os PV dele.

## 17.10 Ciberpsicopatas prontos

As três fichas abaixo já têm o modelo de ciberpsicopata do Capítulo 11 (seção 11.8) aplicado. Os PV da ficha já estão multiplicados por 3; some 10 PV por personagem jogador na cena.

Para levar um destes ciberpsicopatas a outro nível, recalcule a ficha base com a seção 17.1 e aplique o modelo de novo. Para criar um ciberpsicopata novo, pegue qualquer ficha deste capítulo (de Soldado para cima) e aplique o modelo. Lendas não recebem o modelo.

**Lembrete do modelo.** Corpo de metal (PV × 3 + 10 por personagem). Dois turnos (na Iniciativa e na Iniciativa − 10). Sem medo. Cromo descontrolado (uma ativação por turno sem RAM). Sistema exposto (hacks de combate causam 50% a mais). Primeira fase na metade dos PV (+2 nos ataques e +4 de dano). Segunda fase a um quarto dos PV (ataque em área de 6 m ou fuga). A Ômega chega em 1d4 + 4 rodadas.

#### O Talhador do Cinzal · Soldado, nível 15, ciberpsicopata

Um ex-operador de máquinas da Doca que instalou lâminas para trabalhar mais rápido e não parou mais. É o exemplo do Capítulo 11.

- **Combate:** PV 180 + 10 por personagem jogador · Def 14 · RD 0 · D. Rede 13 · RAM 5/1 · Ataque +6
- **Ataques:** Lâminas Fasmídeas (arma de implante), 1d8 + 2; na primeira fase, 1d8 + 6 e Ataque +8.
- **Implantes:** Lâminas Fasmídeas (2), Tendões Reforçados (2). Excesso 22.
- **Perícias:** Luta (principal), Acrobacia (secundária).
- **Tática:** Salta com o segundo pulo dos Tendões Reforçados por cima da cobertura e ataca quem está atrás dela. Usa a ativação das Lâminas todo turno, sem gastar RAM.

#### A Noiva de Vidro · Elite, nível 30, ciberpsicopata

Uma ex-dançarina do Lótus de Neon que trocou o rosto tantas vezes que não se lembra mais do próprio. Caça casais na Riviera.

- **Combate:** PV 435 + 10 por personagem jogador · Def 22 · RD 0 · D. Rede 21 · RAM 9/2 · Ataque +14
- **Ataques:** Espada Monofio, 1d8 + 4, Precisa. Lâmina de Dedo (arma de implante), 1d4 + 4.
- **Implantes:** Lâmina de Dedo (3), Biomolde Facial (3), Grafismo Reativo (3), Patas Silenciosas (3), Cyberdeck Camuflagem Óptica (3). Excesso 19.
- **Perícias:** Furtividade (principal, +17 com o Cyberdeck), Acrobacia (secundária).
- **Tática:** Desaparece, reaparece atrás de alguém sozinho e ataca duas vezes antes de sumir de novo.
- **Especial:** **Mil rostos.** No início de cada turno dela, ela muda de rosto. Uma criatura que não a escaneou nesta cena tem 1 Desvantagem no primeiro ataque contra ela em cada rodada. **Vidro quebrado.** A ativação do Cyberdeck (Desaparecer da Vista) continua uma vez por cena, como manda a seção 9.7; o Cromo descontrolado só dispensa a RAM.

#### Boi de Aço · Elite, nível 22, ciberpsicopata

Um Tanque que tomou Fúria demais por cima de cromo demais. Agora derruba prédios da Colmeia procurando uma luta que não existe mais.

- **Combate:** PV 375 + 10 por personagem jogador · Def 19 · RD 0 (2 contra corpo a corpo) · D. Rede 18 · RAM 8/2 · Ataque +11
- **Ataques:** Braços Pilão (arma de implante), 1d8 + 4; +4 no Modo Fúria; na primeira fase, mais +4 de dano e Ataque +13.
- **Implantes:** Braços Pilão (2), Placas de Antebraço (2), Sistema de Investida (2), Pistão Hidráulico (2), Ossos de Titânio (2, já somado), Cyberdeck Sistema de Fúria (2, já somado). Excesso 21.
- **Perícias:** Luta (principal), Atletismo (secundária).
- **Tática:** Arremessa carros e pessoas, atravessa paredes e investe contra quem atirou por último.
- **Especial:** **Atropelo.** Quando acerta um ataque depois do Sistema de Investida, o alvo faz Fortitude contra CD 16 ou fica Derrubado.

## 17.11 Criaturas das Terras Áridas

O Colapso deixou as Terras Áridas cheias de radiação, lixo químico e animais que se adaptaram aos dois. As criaturas abaixo não têm implantes.

- **Sem cromo.** Criaturas não têm Defesa de Rede nem RAM e são imunes a hacks rápidos e de combate, a menos que o hack diga "afeta criaturas sem cromo" (seção 10.2). Elas não podem ser escaneadas pela Óptica Básica além do nome comum da espécie.
- **Instinto.** Criaturas fogem quando caem para um quarto dos PV, a menos que estejam defendendo o ninho.
- **Espólio.** Criaturas não carregam eddies. Glândulas, carapaças e cristais de Soldados e Elites rendem 1 recurso por criatura; Chefes rendem 1d4 recursos. Peças de criaturas podem ser vendidas a laboratórios da Ceres por 25 × N eddies por criatura, se o grupo aceitar perguntas.

#### Coiote Vítreo · Capanga, nível 14

Um coiote de pele parcialmente cristalizada pela radiação, que brilha fraco no escuro.

- **Combate:** PV 36 · Def 12 · RD 1 · D. Rede — · Ataque +4 · Movimentação 15 m
- **Ataques:** Mordida, 1d6.
- **Perícias:** Percepção (principal, vigilante), Furtividade (secundária).
- **Tática:** Caça em matilhas de 6. Cerca o alvo mais lento.
- **Especial:** **Matilha.** +1 nos ataques para cada outro coiote adjacente ao mesmo alvo, até +3.

#### Urubu-Cobre · Capanga, nível 12

Um urubu de penas esverdeadas, que se alimenta de carcaças e de lixo metálico.

- **Combate:** PV 32 · Def 12 · RD 0 · D. Rede — · Ataque +4 · Voo, Movimentação 15 m
- **Ataques:** Bicada, 1d6.
- **Perícias:** Percepção (principal), Acrobacia (secundária).
- **Tática:** Bandos de 4 a 8 circulam o grupo e descem sobre os feridos.
- **Especial:** **Carniça.** +2 de dano contra criaturas Sangrando ou Morrendo.

#### Enxame de Moscas-Agulha · Soldado, nível 15

Uma nuvem de moscas com ferrões do tamanho de uma agulha, que nasce nos lagos químicos.

- **Combate:** PV 60 · Def 14 · RD 0 · D. Rede — · Ataque +6 · Voo, Movimentação 9 m · Ocupa um raio de 2 m
- **Ataques:** **Nuvem de ferrões.** Cada criatura que começa o turno dentro do enxame sofre 1d6 + 2 de dano e faz Fortitude contra CD 14; se falhar, fica Envenenada até o fim da cena.
- **Tática:** Persegue quem corre e entra em veículos abertos.
- **Especial:** **Enxame.** Ataques contra uma única criatura causam metade do dano no enxame. Dano de área (explosivo, térmico, fogo automático) causa o dobro. O Respirador Nasal dá 1 Vantagem na Fortitude.

#### Javali Ácido · Soldado, nível 18

Um javali de couro manchado de verde, com glândulas que vazam um ácido fraco.

- **Combate:** PV 69 · Def 15 · RD 2 · D. Rede — · Ataque +7 · Movimentação 12 m
- **Ataques:** Presas, 1d8 + 2 e mais 1d4 químico.
- **Perícias:** Atletismo (principal), Percepção (secundária).
- **Tática:** Investe, recua e investe de novo.
- **Especial:** **Investida.** Se ele se mover pelo menos 6 m em linha reta antes de atacar, o ataque causa +1d8 de dano e o alvo faz Fortitude contra CD 14 ou fica Derrubado. **Couro ácido.** Uma criatura que o acerta com um ataque desarmado ou com arma de implante corpo a corpo sofre 1d4 de dano químico.

#### Escorpião-Bigorna · Soldado, nível 20

Um escorpião do tamanho de um cachorro grande, com uma carapaça que amassa balas.

- **Combate:** PV 75 · Def 16 · RD 4 · D. Rede — · Ataque +8 · Movimentação 9 m
- **Ataques:** Pinças, 1d8 + 2; se acertar, o alvo fica Agarrado (escapar com Atletismo ou Acrobacia contra CD 15). Ferrão, 1d6 + 2 contra uma criatura agarrada por ele, sem teste de ataque; ela faz Fortitude contra CD 14 ou fica Envenenada e sofre 1d6 no início de cada turno até o fim da cena.
- **Perícias:** Furtividade (principal), Luta (secundária).
- **Tática:** Espera enterrado na areia, escondido. Ataca quem passa por cima.

#### Lagarto Salobro · Elite, nível 26

Um lagarto do tamanho de um carro, de escamas cobertas por crostas de sal.

- **Combate:** PV 129 · Def 20 · RD 3 · D. Rede — · Ataque +12 · Movimentação 12 m
- **Ataques:** Mordida, 1d10 + 4. Cauda, 1d8 + 4, empurra o alvo 3 m.
- **Perícias:** Atletismo (principal), Percepção (secundária).
- **Tática:** Morde quem está na frente e varre com a cauda quem tenta flanquear.
- **Especial:** **Cuspe de sal.** Ação primária: cone de 6 m, Reflexos contra CD 16 ou o alvo fica Cego até o fim do próximo turno dele. Depois de usar, o Narrador rola 1d6 no início de cada turno do lagarto: com 5 ou 6, ele pode usar de novo.

#### Boca-de-Poço · Chefe, nível 35

Um verme gigante que vive sob as estradas abandonadas e sobe quando sente o motor de um comboio. Os nômades contam o tempo pelas vezes em que ele foi visto.

- **Combate:** PV 330 · Def 24 · RD 5 · D. Rede — · Ataque +16 · Movimentação 12 m, cavando
- **Ataques:** Engolir, 2d10 + 6.
- **Perícias:** Furtividade (principal), Percepção (secundária).
- **Tática:** Sobe por baixo do veículo mais pesado, engole quem caiu e mergulha de novo.
- **Especial:** **Engolido.** Se o ataque Engolir acertar uma criatura de tamanho humano, ela fica Agarrada dentro do verme e sofre 2d6 de dano químico no início de cada turno dela. Ela escapa com Atletismo contra CD 20 ou causando 30 de dano ao verme de dentro (ataques de dentro acertam sem teste, só com armas Leves ou de implante). O verme guarda até 2 criaturas assim. **Tremor.** Quando ele emerge, cada criatura a até 6 m faz Reflexos contra CD 18 ou fica Derrubada. **Sentido sísmico.** Ele sabe a posição de tudo que toca o chão a até 60 m e não pode ser surpreendido por quem está no chão.

## As inteligências artificiais

As IAs do outro lado da Muralha não têm ficha, e isso é proposital. Elas não são inimigos que o grupo derrota: são forças que o grupo enfrenta como enfrenta uma tempestade.

- **Nenhum teste vence uma IA.** Hacks, contra-hacks e tentativas de rastrear uma IA falham. Ataques físicos atingem só o aparelho ou o corpo que ela está usando.
- **O que uma IA faz numa cena.** O Narrador escolhe uma ou duas coisas, nunca mais: tomar todos os aparelhos de uma sala por uma rodada; falar com um personagem pelo Phantom Signal, usando o nome dele; apagar um arquivo, uma conta ou um registro; fazer uma máquina (seção 17.9) agir como se estivesse controlada por ela até o fim da cena.
- **O que uma IA quer.** Isso depende da verdade da campanha, escolhida pelo Narrador no Capítulo 18 (Predadores, Facções, Prisioneiras ou Herdeiras). Uma IA nunca diz o que quer com todas as palavras.
- **Agentes do lado de cá.** Se a verdade da campanha permitir, uma IA pode ter agentes humanos. Eles usam fichas normais deste capítulo, com uma regra especial a mais: uma vez por cena, um hack deles ignora a Defesa de Rede do alvo.
