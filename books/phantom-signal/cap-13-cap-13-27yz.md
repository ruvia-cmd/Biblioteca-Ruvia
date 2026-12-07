New Meridian se atravessa a toda velocidade. Este capítulo adapta o sistema de veículos de Infames Condutores, com três mudanças principais: a customização não usa mais bônus multiplicativos (usa Categorias de 1 a 5, como os implantes), entram veículos voadores com faixas de altitude, e entram drones, torres e hacks de veículo.

## 13.1 Categorias e status

Todo veículo pertence a uma categoria, que define seus status de partida:

- **PV:** os pontos de vida do veículo.
- **Defesa:** a Defesa usada quando um ataque mira o veículo.
- **Deslocamento:** quantos metros o veículo anda por turno em combate.
- **Blindagem:** funciona como redução de dano contra qualquer dano que o veículo sofre, antes de qualquer outra redução.
- **Assentos:** quantos ocupantes cabem (seção 13.3).
- **Slots:** quantas modificações cabem (seção 13.7).

|Categoria|PV|Defesa|Deslocamento|Blindagem|Assentos|Slots|Meio|
|---|---|---|---|---|---|---|---|
|Moto|15|14|24 m|10|2|3|Terra|
|Carro|25|12|18 m|17|5|4|Terra|
|Utilitário (van, SUV)|35|11|15 m|24|6|5|Terra|
|Caminhão|50|9|12 m|34|2 + carroceria|5|Terra|
|Blindado militar|95|5|10 m|80|4|6|Terra|
|Barco|25|11|18 m|15|6|4|Água|
|Drone tripulado|12|15|24 m|6|1|2|Ar (só faixas Chão e Baixa)|
|Veículo voador leve|30|12|24 m|20|4|4|Ar|
|Veículo voador pesado|60|9|18 m|40|8|6|Ar|

Os veículos voadores (os "AVs" da gíria da cidade) e o drone tripulado seguem também as regras de altitude (seção 13.5).

## 13.2 Direção e o bônus do motorista

Todos os veículos usam a perícia **Direção**, inclusive os voadores e os barcos. Direção é uma perícia que exige treinamento (Capítulo 4): um personagem não treinado pode dirigir em situações comuns, mas faz todo teste de Direção em perseguição, combate ou perigo com 2 Desvantagens.

**Bônus do motorista.** Um motorista treinado em Direção soma ao veículo que conduz:

- **+metade do valor de Direção**, arredondada para cima, na Defesa do veículo.
- **+1 metro por ponto de Direção** no Deslocamento do veículo.

**Exemplo.** Um motorista com Direção 5 num Carro: Defesa 12 + 3 = 15, Deslocamento 18 + 5 = 23 metros.

## 13.3 Assentos, ações e ataques

### Assentos

Cada assento dá um modificador de ataque e de Defesa a quem o ocupa. O motorista não pode atacar nem usar hacks de combate enquanto dirige, a menos que uma Habilidade, Vantagem, Talento ou implante diga o contrário, ou que o veículo tenha Piloto Automático (seção 13.7). Hacks rápidos são permitidos ao motorista, com 1 Desvantagem.

|Veículo|Assento|Ataque|Defesa|
|---|---|---|---|
|Moto|Motorista|Não ataca|+0|
|Moto|Garupa|+0|−2|
|Carro|Motorista|Não ataca|+1|
|Carro|Carona|+1|−1|
|Carro|Passageiro esquerdo ou direito|+0 (só para o lado da janela)|+1|
|Carro|Passageiro do meio|−2|+2|
|Utilitário|Motorista|Não ataca|+1|
|Utilitário|Carona|+1|−1|
|Utilitário|Passageiro traseiro (4)|+0|+1|
|Caminhão|Motorista|Não ataca|+2|
|Caminhão|Carona|+1|+0|
|Caminhão|Carroceria (qualquer ocupante)|+1 (arco de 360°)|−2|
|Blindado militar|Motorista|Não ataca|+4|
|Blindado militar|Atirador da torre|+1 (só com a arma montada)|+2|
|Blindado militar|Passageiro (2)|Não ataca (sem seteira)|+4|
|Barco|Motorista|Não ataca|+0|
|Barco|Convés (5)|+0|−1|
|Drone tripulado|Motorista|Não ataca|−1|
|Voador leve|Motorista|Não ataca|+1|
|Voador leve|Passageiro (3)|+0 (pela porta lateral aberta)|+0|
|Voador pesado|Motorista e copiloto|Não atacam|+2|
|Voador pesado|Passageiro (6)|+0 (pela porta lateral aberta)|+1|

### Ações do motorista

|Ação|Tipo|Efeito|
|---|---|---|
|Mover o veículo|Movimentação|Move o veículo até o Deslocamento dele. Todos os ocupantes vão junto.|
|Acelerar|Primária|Move o veículo mais uma vez o Deslocamento dele neste turno.|
|Manobra evasiva|Secundária|O veículo recebe +2 de Defesa até o início do próximo turno do motorista. Os atacantes de dentro do veículo sofrem 1 Desvantagem nesse período.|
|Guinada ofensiva|Primária|Uma colisão deliberada (seção 13.6) contra um veículo, obstáculo ou criatura ao alcance do Deslocamento. Teste de Direção contra a Defesa do alvo.|
|Mudar a distância|Primária|Numa perseguição, o teste oposto para mudar a zona (seção 13.4).|
|Mudar de altitude|Secundária|Num veículo voador, sobe ou desce uma faixa (seção 13.5).|
|Manter o controle|Reação|Quando um efeito faria o veículo perder o controle (pneu estourado, hack, colisão), teste de Direção contra a CD do efeito. Se falhar, o veículo bate (colisão contra um obstáculo próximo, sofrendo metade do dano normal).|

### Atacar quem está dentro

Um ocupante ataca normalmente, somando o modificador de ataque do assento. Quando alguém ataca um ocupante:

1. Compare o resultado com a Defesa do ocupante somada ao modificador de Defesa do assento.
2. Se o ataque acertar, o ocupante sofre o dano.
3. Se errar, compare com a Defesa do veículo. Se passar dela, o ataque atinge o veículo (que reduz pela Blindagem). Se não passar, o ataque erra.

Efeitos de área (granadas, fogo automático) atingem o veículo, e só atingem os ocupantes de assentos com Defesa negativa (garupa, carroceria, convés) ou de veículos sem teto.

## 13.4 Perseguição

Perseguições usam **zonas de distância**, não metros:

**Colado → Próximo → Distante → Fora de Alcance**

No início da perseguição, o Narrador define a zona inicial, normalmente Próximo. A cada rodada, um motorista que quer mudar a distância usa a ação Mudar a Distância e faz um **teste oposto de Direção** contra o motorista do outro veículo. Quem vencer move a zona um passo na direção que quer. Empates mantêm a zona.

|Zona|Efeitos|
|---|---|
|**Colado**|Os veículos estão lado a lado. Permite colisões diretas, ataques corpo a corpo entre ocupantes e pular de um veículo para o outro (Acrobacia contra CD 15). Todas as Defesas, de veículos e ocupantes, sofrem −3.|
|**Próximo**|Distância normal de combate. Ataques à distância funcionam sem penalidade; ataques corpo a corpo não são possíveis.|
|**Distante**|Só armas com alcance longo de 30 metros ou mais atacam, e com 1 Desvantagem. Hacks sem fio só funcionam se a Interface Neural do hacker alcançar 30 metros ou mais. Todas as Defesas recebem +3.|
|**Fora de Alcance**|A perseguição termina. O fugitivo escapou, a menos que algo narrativo retome a cena.|

Com mais de dois veículos, cada par de veículos tem a própria zona.

**Perseguição a pé.** As mesmas zonas valem a pé, com teste oposto de Atletismo (ou Acrobacia, em telhados e obstáculos) no lugar de Direção. Um veículo perseguindo alguém a pé em rua aberta vence automaticamente; num beco, numa escada ou dentro de um prédio, o veículo não pode seguir.

## 13.5 Altitude

Veículos voadores e drones tripulados usam três **faixas de altitude**:

|Faixa|O que é|Quem ataca quem|
|---|---|---|
|**Chão**|Pousado ou rente ao chão, até 3 metros.|O voador é tratado como um veículo terrestre.|
|**Baixa**|Entre os prédios, de 3 a 60 metros.|Criaturas e veículos no chão atacam com 1 Desvantagem. Voadores na faixa Baixa atacam o chão normalmente.|
|**Alta**|Acima dos prédios, nos corredores aéreos.|Do chão, só armas com alcance longo de 90 metros ou mais atacam, com 2 Desvantagens. Voadores na faixa Alta atacam o chão com 2 Desvantagens. Entre voadores na mesma faixa, sem penalidade.|

- Subir ou descer uma faixa é uma ação secundária do motorista.
- Numa perseguição, um veículo terrestre não pode alcançar um voador na faixa Alta: se o voador subir para a Alta, a zona passa automaticamente para Distante, e na rodada seguinte para Fora de Alcance, a menos que o perseguidor também voe.
- Voar na faixa Alta sem licença de voo dispara os sensores da Égide: em 1d4 rodadas, uma viatura voadora da Égide aparece para interceptar.
- O drone tripulado não sobe para a faixa Alta.

## 13.6 Colisões e destruição

### Colisões

Numa colisão deliberada (Guinada Ofensiva), se o teste de Direção acertar:

- O alvo sofre dano igual à **metade dos PV máximos** do veículo que colidiu, arredondada para cima.
- O veículo que colidiu sofre **metade desse dano**, arredondada para cima, como impacto, a menos que tenha Reforço Frontal (seção 13.7).
- Os dois aplicam a própria Blindagem.
- Uma criatura atropelada sofre o dano inteiro e faz Reflexos contra CD 12 + Direção do motorista para sofrer metade.

**Exemplo.** Um Caminhão (50 PV) atinge um Carro. O Carro sofre 25 de dano, menos 17 de Blindagem: 8 de dano. O Caminhão sofre 13, menos 34 de Blindagem: nenhum dano.

Uma colisão sem querer (por perder o controle) causa metade desses valores nos dois.

### Destruição

Um veículo reduzido a 0 PV está **destruído**: para, pega fogo ou se desmancha. O **dano excedente**, que passou dos PV restantes no golpe final, atinge **todos os ocupantes ao mesmo tempo**, sem redução pela Blindagem (a armadura e os implantes dos ocupantes reduzem normalmente).

**Exemplo.** Um Carro com 4 PV sofre 32 de dano. A Blindagem absorve 17, 4 pontos destroem o carro, e os 11 restantes atingem cada ocupante.

Um veículo voador destruído na faixa Baixa cai: os ocupantes sofrem também 3d6 de dano de queda. Na faixa Alta, 6d6. Reflexos contra CD 15 para pular antes e sofrer só o dano de queda da faixa de baixo (Baixa: 1d6).

## 13.7 Customização

Cada veículo tem um número de **slots** (tabela da seção 13.1). Cada modificação ocupa 1 slot e tem uma **Categoria de 1 a 5**. Todos os bônus são somados; nenhum multiplica os status do veículo.

### Regras

- O mesmo tipo de modificação só pode ser instalado uma vez em cada veículo.
- O preço de uma modificação segue a tabela dos implantes: 500, 1.500, 3.500, 7.500 e 15.500 eddies nas Categorias 1 a 5.
- **Instalar** uma modificação comprada custa 1 ação de interlúdio de Fabricação e exige treinamento em Mecânica e um kit de mecânica de Categoria igual ou maior. Uma oficina instala por 10% do preço, ainda gastando a ação de interlúdio de compra.
- **Fabricar** uma modificação segue a regra da seção 12.1 (2 recursos mais 2 por Categoria acima da primeira) e já a instala na mesma ação.
- **Melhorar** uma modificação para a Categoria seguinte custa a diferença de preço mais os recursos da tabela da seção 12.1, numa ação de Fabricação.
- Um veículo civil com **duas ou mais modificações** é um **veículo modificado**. Só blindados militares, veículos voadores pesados e veículos modificados podem receber Arma Montada.

### Modificações

|Modificação|Efeito|Cat. 1|Cat. 2|Cat. 3|Cat. 4|Cat. 5|
|---|---|---|---|---|---|---|
|**Motor**|Deslocamento aumenta em **X** metros.|3|6|9|12|15|
|**Blindagem**|Blindagem aumenta em **X**.|2|4|6|8|10|
|**Reforço Estrutural**|PV máximos aumentam em **X**.|5|10|15|20|25|
|**Suspensão e Pneus**|+**X** nos testes de Direção com este veículo.|1|1|2|2|3|
|**Reforço Frontal**|O veículo não sofre dano de impacto ao colidir de propósito, e a colisão causa +**X** de dano.|2|4|6|8|10|
|**Bancos Reforçados**|Os ocupantes reduzem em **X** o dano excedente da destruição do veículo.|2|4|6|8|10|
|**Firewall Veicular**|A Segurança do veículo contra hacks aumenta em **X**.|2|4|6|8|10|
|**Blindagem Anti-PEM**|Os primeiros **X** efeitos por cena que desligariam o veículo (PEM, Desligar Motor, Descarga em Massa) não funcionam.|1|1|2|2|3|
|**Piloto Automático**|O veículo dirige sozinho com Direção **X** (sem a penalidade de não treinado). Enquanto ele dirige, o motorista pode atacar e usar hacks normalmente, mas o veículo não recebe o bônus do motorista.|2|4|6|8|10|
|**Sistema de Fuga**|Ação secundária do motorista, **X** vezes por cena: fumaça e óleo na pista. Perseguidores em Colado ou Próximo atacam com 2 Desvantagens até o fim do próximo turno deles, e o motorista recebe 1 Vantagem no próximo teste de Mudar a Distância.|1|1|2|2|3|
|**Nitro**|Uma vez por cena, o motorista recebe **X** Vantagens num teste de Mudar a Distância.|1|1|2|2|3|
|**Compartimento Oculto**|Esconde carga do tamanho de uma mala grande. Encontrá-la exige Percepção contra CD **X**.|17|19|21|23|25|
|**Arma Montada**|Instala uma arma Montada ou pesada (Capítulo 12) de Categoria até **X**, operada por um assento escolhido na instalação. Quem a opera ignora o modificador de ataque do assento.|1|2|3|4|5|

Quando uma linha repete o mesmo valor em duas Categorias, a Categoria mais alta também dá +2 de PV ao veículo por Categoria (+2 na Categoria 2, +4 na 4), para que toda melhoria mude algo.

**Exemplo.** Um Carro com Motor 3, Blindagem 2 e Suspensão e Pneus 2 tem Deslocamento 27 m, Blindagem 21, +1 nos testes de Direção e 2 PV a mais. Como tem duas ou mais modificações, é um veículo modificado e pode receber uma Arma Montada no slot que sobra.

## 13.8 Drones e torres

### Quem controla drones

Drones são itens comprados. Eles só agem sob o controle de alguém:

- **Com o Cyberdeck Comando de Drones** (seção 9.7): você controla 1 drone sem precisar de hack, mais os drones extras do passivo do Cyberdeck.
- **Sem esse Cyberdeck:** você só controla um drone usando o hack de invasão Assumir Drone ou Veículo (seção 10.7), que conta como hack sustentado.

No seu turno, você gasta uma **ação secundária** para comandar todos os seus drones. Logo depois do seu turno, cada drone faz uma Movimentação e uma ação primária. Se você não comandar, os drones repetem a última ordem (atacar o mesmo alvo, seguir você, ficar parado).

### Status dos drones

Drones têm Categoria de 1 a 5, com o preço da tabela dos implantes. A Categoria define o ataque e a Defesa; o dano recebe o bônus de Categoria das armas (+0 a +4).

|Categoria|1|2|3|4|5|
|---|---|---|---|---|---|
|Ataque|+3|+4|+5|+6|+8|
|Defesa|13|14|15|16|17|
|PV extras|+0|+3|+6|+9|+12|

|Drone|PV|Blindagem|Deslocamento|Ação|Legalidade|
|---|---|---|---|---|---|
|**Batedor**|6|0|18 m (voo)|Sem ataque. Você vê por ele; ele serve como ponto de conexão para hacks e escaneia como uma Óptica Básica.|Livre|
|**Vespa**|10|1|15 m (voo)|Ataque à distância, 1d8, alcance 15 / 45.|Licença|
|**Cão de Guarda**|20|3|12 m (terra)|Ataque corpo a corpo, 1d10. Se acertar, o alvo faz Fortitude contra CD 12 + Categoria ou fica Derrubado.|Licença|
|**Martelo**|35|6|9 m (terra)|Ataque à distância, 2d8, alcance 30 / 90, Automática.|Ilegal|
|**Socorrista**|8|0|15 m (voo)|Cura 1d6 + Categoria PV numa criatura adjacente, ou estabiliza quem está Morrendo. Uma vez por rodada.|Livre|
|**Ruído**|8|0|15 m (voo)|Inimigos a até 6 metros dele têm −2 de Defesa de Rede enquanto ele estiver funcionando. Sem ataque.|Ilegal|
|**Kamikaze**|4|0|18 m (voo)|Explode: 3d6 + Categoria de dano explosivo num raio de 3 m (Reflexos contra CD 10 + Categoria × 2 para metade). O drone é destruído.|Ilegal|

Drones destruídos podem ser reparados no interlúdio como veículos (seção 13.10). O Kamikaze não pode ser reparado.

### Torres portáteis

Uma torre portátil é instalada com uma ação primária num ponto adjacente e começa a funcionar no seu próximo turno. Ela ataca sozinha o inimigo mais próximo que puder ver, uma vez por rodada, logo depois do seu turno, sem precisar de comando. Recolher a torre custa uma ação primária adjacente. Torres usam a mesma tabela de Categoria dos drones e podem ser tomadas com o hack Assumir Torre.

|Torre|PV|Blindagem|Ataque|Legalidade|
|---|---|---|---|---|
|**Torre Leve**|15|4|1d8, alcance 20 / 60, Automática (6).|Licença|
|**Torre Pesada**|30|8|2d8, alcance 30 / 90.|Ilegal|
|**Torre de Choque**|20|4|1d6 elétrico, alcance 10 / 30. Se acertar, o alvo faz Fortitude contra CD 12 + Categoria ou fica Atordoado.|Licença|

## 13.9 Hacks de veículo

Veículos sem motorista são tomados com o hack de invasão Assumir Drone ou Veículo (seção 10.7). Os hacks abaixo são para veículos **com motorista**: são hacks rápidos ou de combate, exigem o Cyberdeck de Netrunner, ocupam slots e seguem todas as regras do Capítulo 10.

- O teste de hack é contra a **Segurança do veículo**: 14 para veículos civis, 18 para veículos corporativos e da Égide, 22 para militares, mais o Firewall Veicular.
- O veículo precisa estar no alcance da sua Interface Neural. Numa perseguição, isso vale nas zonas Colado e Próximo, e na Distante só se o alcance chegar a 30 metros.
- **C** é a Categoria do seu Cyberdeck de Netrunner. **CD** é a CD do hack.
- O preço segue a Categoria mínima (seção 12.9).

|Hack|Tipo|Categoria mínima|Ação e RAM|Efeito|
|---|---|---|---|---|
|**Destravar Portas**|Rápido|1|Secundária, 1 RAM|Abre as portas e solta os cintos. Com o veículo em movimento, cada ocupante de assento com Defesa negativa faz Reflexos contra CD ou cai (dano de queda de 2d6).|
|**Cegar Sensores**|Rápido|1|Secundária, 1 RAM|Por 1 rodada, o Piloto Automático para de funcionar e o motorista sofre 1 Desvantagem em Direção.|
|**Travar Freios**|Rápido|2|Secundária, 2 RAM|No próximo turno, o veículo não se move. Se estava em movimento, o motorista faz Manter o Controle contra CD; se falhar, o veículo bate.|
|**Acelerador Fantasma**|Rápido|2|Secundária, 2 RAM|O veículo anda o Deslocamento inteiro em linha reta, na direção em que estava indo. O motorista faz Manter o Controle contra CD; se falhar, bate no que estiver no caminho.|
|**Volante Morto**|Rápido|3|Secundária, 3 RAM|Até o fim do próximo turno do motorista, ele sofre 2 Desvantagens em todos os testes de Direção.|
|**Desligar Motor**|Rápido|3|Secundária, 3 RAM|O motor para por 1 rodada (2 rodadas nas Categorias 4 e 5). Numa perseguição, a zona muda um passo a favor de quem está do outro lado, sem teste. Um voador cai uma faixa de altitude.|
|**Sobrecarga de Bateria**|Combate|3|Primária, 4 RAM|O veículo sofre 3d6 + (C × 2) de dano elétrico, ignorando metade da Blindagem, arredondada para baixo.|
|**Sequestro de Rota**|Rápido|4|Secundária, 5 RAM, sustentado|Você disputa o controle: no início de cada turno do motorista, faça um teste oposto de Hacking contra a Direção dele. Se vencer, você decide o movimento do veículo naquele turno, e ele não pode usar ações de motorista.|

## 13.10 Aquisição, licenças, reparo e modelos-base

### Preços e legalidade

|Categoria|Preço base|Legalidade|
|---|---|---|
|Moto|4.000 eddies|Livre|
|Carro|10.000 eddies|Livre|
|Utilitário|17.500 eddies|Livre|
|Caminhão|25.000 eddies|Livre|
|Barco|12.000 eddies|Livre|
|Drone tripulado|8.000 eddies|Licença|
|Veículo voador leve|60.000 eddies|Licença|
|Veículo voador pesado|120.000 eddies|Licença (civil) ou Ilegal (militar)|
|Blindado militar|150.000 eddies, só no mercado negro|Ilegal|

- Comprar um veículo segue as regras de compra da seção 12.1 (1 ação de interlúdio).
- **Licença de voo:** custa 5.000 eddies e uma ação de interlúdio, exige treinamento em Direção e uma identidade registrada (sem recompensa ativa pela cabeça). Sem licença, um voador só pode ser comprado no mercado negro e não pode usar a faixa Alta sem chamar a Égide (seção 13.5).
- **Na criação:** qualquer Origem pode comprar um veículo com os pontos de Origem da lista de compras comum (Capítulo 5), na proporção de 1 ponto para cada 2.000 eddies do preço, arredondada para cima (Moto 2 pontos, Carro 5, Utilitário 9). Veículos de Licença e Ilegais não podem ser comprados na criação.
- **Roubo de veículos** é resolvido de forma narrativa. O Narrador decide se o veículo roubado está rastreado, quem vai procurá-lo e o que acontece se o grupo for pego com ele.

### Reparo

Não existe garagem com regras próprias: o reparo é feito com ações de interlúdio.

|Reparo|Custo|Efeito|
|---|---|---|
|No interlúdio, pelo personagem|1 ação de interlúdio, treinamento em Mecânica e kit de mecânica|Gastando 1 recurso, recupera 50% dos PV máximos do veículo; gastando 2 recursos, recupera 100%.|
|Numa oficina|1 ação de interlúdio de compra|10% do preço base do veículo para cada 50% dos PV máximos recuperados.|
|Em campo|Ação primária adjacente ao veículo, com kit de mecânica|Mecânica contra CD 15: recupera 1d6 + Mecânica PV. Uma vez por cena por veículo.|
|Veículo destruído|50% do preço base e 1 ação de interlúdio de compra|O veículo volta com metade dos PV, e as modificações de Categoria 3 ou maior perdem 1 Categoria. Veículos que caíram da faixa Alta ou explodiram são perda total (decisão do Narrador).|

### Modelos-base

Os modelos-base são variações das categorias. Cada um muda poucos status em relação à categoria; todo o resto vem da customização.

|Modelo|Fabricante|Categoria|Diferença|Preço|
|---|---|---|---|---|
|Faísca Urbana|Strada Motorworks|Moto|+3 m de Deslocamento.|4.500 eddies|
|Lobo de Aço|Varga & Filhos|Moto|+2 de Blindagem, −3 m de Deslocamento.|5.000 eddies|
|Carcará|Oficina nômade|Moto|Ignora terreno difícil fora de estrada.|4.000 eddies|
|Meridiano|Strada Motorworks|Carro|Nenhuma: o carro-padrão da cidade.|10.000 eddies|
|Bólido|Strada Motorworks|Carro|+6 m de Deslocamento, −5 PV.|14.000 eddies|
|Executivo Blindado|Halvorsen-Kade|Carro|+6 de Blindagem; Licença.|22.000 eddies|
|Remendado|Oficina de rua|Carro|−5 PV e −3 de Blindagem.|4.000 eddies|
|Carga-Leve|Strada Motorworks|Utilitário|+1 slot.|19.000 eddies|
|Ambulância|Lázaro Resgate|Utilitário|Dois assentos traseiros viram macas: quem está nelas recebe 1 Vantagem nos testes de Fortitude para não morrer.|20.000 eddies|
|Patrulha|Halvorsen-Kade|Utilitário|+4 de Blindagem; Licença.|24.000 eddies|
|Titã|Strada Motorworks|Caminhão|Nenhuma.|25.000 eddies|
|Rebocador|Caravana do Sal|Caminhão|Placas improvisadas: a carroceria tem Defesa +0 em vez de −2.|27.000 eddies|
|Paladino|Halvorsen-Kade|Blindado militar|Vem com Arma Montada Categoria 2 (Tribuno).|150.000 eddies|
|Lancha da Doca|Oficina de rua|Barco|Nenhuma.|12.000 eddies|
|Contrabandista|Oficina de rua|Barco|Vem com Compartimento Oculto Categoria 2.|14.000 eddies|
|Libélula|Strada Motorworks|Drone tripulado|Nenhuma.|8.000 eddies|
|Gaivota|Strada Motorworks|Voador leve|Nenhuma.|60.000 eddies|
|Socorro Aéreo|Lázaro Resgate|Voador pesado|Duas macas, como a Ambulância; Licença.|125.000 eddies|
|Condor|Halvorsen-Kade|Voador pesado|+10 de Blindagem; vem com Arma Montada Categoria 2; Ilegal.|160.000 eddies|
