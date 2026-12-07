## 7.1 Visão geral

Nova Rúvia é um mundo de estradas, metrôs, portos e aeroportos. Este capítulo traz as regras de veículos, adaptadas do sistema de Infames Condutores e expandidas para o mundo inteiro. Quem já conhece aquele sistema vai encontrar as mesmas bases: categorias com PV, Defesa, Deslocamento e Blindagem; assentos com modificadores; perseguições por zonas; colisões e destruição. As principais mudanças são:

- A perícia Pilotagem dá lugar a **Direção** (capítulo 4).
- O bônus do Piloto vira um **bônus de condutor** para quem é treinado em Direção.
- As Peças Conduzidas dão lugar a **Peças Encantadas**, criadas por Artesãos e Ferreiros.
- A customização passa a usar **valores fixos por refino**, com limite pelo nível de quem refina.
- Entram novas categorias (bicicleta, ônibus, embarcações e aeronaves), armas montadas, aluguel, táxi, transporte público e roubo de veículos.

Os Talentos de veículo do capítulo 5 usam os termos deste capítulo.

## 7.2 Categorias de veículo

Todo veículo pertence a uma categoria, que define seus valores iniciais. A Blindagem funciona como Redução de Dano e é aplicada a todo dano que o veículo recebe, antes de qualquer outra redução.

| Categoria             | PV  | Defesa | Deslocamento | Blindagem | Assentos       | Preço base                |
| --------------------- | --- | ------ | ------------ | --------- | -------------- | ------------------------- |
| Bicicleta ou patinete | 6   | 15     | 12m          | 0         | 1              | 80 rúbios                 |
| Moto                  | 15  | 14     | 24m          | 10        | 2              | 800 rúbios                |
| Carro                 | 25  | 12     | 18m          | 17        | 5              | 2.000 rúbios              |
| Utilitário (van, SUV) | 35  | 11     | 15m          | 24        | 6              | 3.500 rúbios              |
| Caminhão              | 50  | 9      | 12m          | 34        | 2 + carroceria | 5.000 rúbios              |
| Ônibus                | 60  | 7      | 12m          | 28        | 1 + 40         | 9.000 rúbios              |
| Tanque                | 95  | 5      | 10m          | 80        | 4              | Não à venda (uso militar) |

Uma bicicleta ou patinete não tem motor: seu Deslocamento é 12m, ou o Deslocamento do próprio condutor, o que for maior. Ela não recebe refinos de Motor nem de Eletrônica e segurança.

### Embarcações e aeronaves

Embarcações e aeronaves usam os valores de Carro ou de Utilitário, como indicado abaixo, trocando apenas o meio de locomoção. Aeronaves só podem ser alcançadas por ataques corpo a corpo de criaturas que também estejam no ar, ou quando estiverem pousadas.

| Veículo       | Usa os valores de | Assentos | Preço base    |
| ------------- | ----------------- | -------- | ------------- |
| Lancha        | Carro             | 5        | 2.500 rúbios  |
| Barco         | Utilitário        | 6        | 4.000 rúbios  |
| Helicóptero   | Utilitário        | 6        | 25.000 rúbios |
| Avião pequeno | Utilitário        | 6        | 30.000 rúbios |

O Narrador pode ajustar o preço conforme a qualidade, o estado de conservação e a procedência (legal ou não) do veículo.

## 7.3 Direção e bônus de condutor

Todo teste de manobra, perseguição, desvio ou controle de veículo em situação de risco usa a perícia **Direção**. Quem conduz o veículo é chamado de **condutor**.

**Bônus de condutor.** Um condutor treinado em Direção soma um terço do seu nível (arredondado para cima) à Defesa do veículo que conduz, e soma 1,5m ao Deslocamento do veículo para cada ponto desse mesmo bônus. Um condutor não treinado não recebe esse bônus.

| Nível do condutor treinado | Bônus de Defesa | Bônus de Deslocamento |
| -------------------------- | --------------- | --------------------- |
| 1–3                        | +1              | +1,5m                 |
| 4–6                        | +2              | +3m                   |
| 7–9                        | +3              | +4,5m                 |
| 10–12                      | +4              | +6m                   |
| 13–15                      | +5              | +7,5m                 |
| 16–18                      | +6              | +9m                   |
| 19–20                      | +7              | +10,5m                |

Por padrão, o condutor não pode atacar enquanto conduz: suas ações em combate são dedicadas a manobrar, perseguir ou fugir, salvo quando um Talento ou habilidade disser o contrário.

## 7.4 Assentos

Cada assento concede um modificador fixo ao ataque e à Defesa de quem o ocupa, refletindo o ângulo de visão, a cobertura e a mobilidade daquela posição. Veículos específicos podem alterar esses valores.

| Veículo               | Assento                          | Ataque                    | Defesa                  |
| --------------------- | -------------------------------- | ------------------------- | ----------------------- |
| Bicicleta ou patinete | Condutor                         | Não pode atacar           | −2 (totalmente exposto) |
| Moto                  | Condutor                         | Não pode atacar           | +0                      |
| Moto                  | Carona                           | +0                        | −2 (totalmente exposto) |
| Carro                 | Condutor                         | Não pode atacar           | +1                      |
| Carro                 | Carona                           | +1                        | −1                      |
| Carro                 | Passageiro esquerdo ou direito   | +0 (só pelo próprio lado) | +1                      |
| Carro                 | Passageiro central               | −2                        | +2                      |
| Utilitário            | Condutor                         | Não pode atacar           | +1                      |
| Utilitário            | Carona                           | +1                        | −1                      |
| Utilitário            | Passageiro traseiro (4)          | +0                        | +1                      |
| Caminhão              | Condutor                         | Não pode atacar           | +2                      |
| Caminhão              | Carona                           | +1                        | +0                      |
| Caminhão              | Carroceria (capacidade variável) | +1 (360°)                 | −2                      |
| Ônibus                | Condutor                         | Não pode atacar           | +2                      |
| Ônibus                | Passageiro junto à janela        | +0 (só pelo próprio lado) | +1                      |
| Ônibus                | Passageiro no corredor           | −2                        | +2                      |
| Tanque                | Condutor                         | Não pode atacar           | +4                      |
| Tanque                | Atirador da torre                | +2 (360°)                 | +3                      |
| Tanque                | Tripulantes (2)                  | Não podem atacar          | +4                      |

Embarcações e aeronaves usam a tabela de Carro ou de Utilitário, conforme a categoria cujos valores usam. Numa aeronave, os assentos do condutor e do carona são chamados de piloto e copiloto.

## 7.5 Combate com veículos

**Atacando de dentro de um veículo.** Um ocupante ataca normalmente, com suas próprias habilidades, perícias e armas, somando o modificador de ataque do seu assento ao teste de acerto. Quando ele é alvo de um ataque, o modificador de Defesa do assento se soma à Defesa dele.

**Atacando um ocupante.** Primeiro, verifique se o ataque acerta o ocupante, considerando a Defesa dele com o modificador do assento. Se não acertar, verifique se o mesmo resultado supera a Defesa do veículo: se superar, o ataque atinge o veículo no lugar do ocupante; se não, apenas erra.

**Atacando o veículo.** Um ataque pode mirar o próprio veículo, usando a Defesa dele. O dano é reduzido pela Blindagem.

**Hacking.** Veículos modernos têm sistemas eletrônicos e podem ser alvo de Invasão, conforme a regra de hacking do capítulo 5. Carros, utilitários, caminhões, ônibus, embarcações e aeronaves têm Segurança Comercial (15); veículos blindados e militares, Corporativa (18) ou maior. Bicicletas e motos simples não têm sistema.

## 7.6 Perseguição

Perseguições são resolvidas por zonas abstratas de distância, não por metragem. Existem quatro zonas, da mais próxima à mais distante: **Colado → Próximo → Distante → Fora de Alcance**.

No início da perseguição, o Narrador define a zona inicial entre os veículos, normalmente Próximo. A cada rodada, o condutor que quiser alterar a distância faz um teste de Direção oposto ao do condutor adversário. Quem vencer desloca a zona um passo na direção que deseja; empates mantêm a zona.

| Zona            | Efeitos                                                                                                                                                                             |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Colado          | Os veículos estão lado a lado. Permite embarque e desembarque entre veículos, colisões e ataques corpo a corpo entre ocupantes de veículos diferentes. Todas as Defesas recebem −3. |
| Próximo         | Distância normal de combate. Ataques à distância funcionam sem penalidade; ataques corpo a corpo entre veículos são impossíveis.                                                    |
| Distante        | Apenas ataques com alcance de pelo menos 12m atingem sem penalidade; os demais sofrem 1 Desvantagem. Todas as Defesas recebem +3.                                                   |
| Fora de Alcance | A perseguição termina: o fugitivo escapou, salvo circunstância narrativa que reative a cena.                                                                                        |

Quando houver mais de dois veículos, cada par perseguidor e perseguido tem sua própria zona, e cada condutor faz um único teste de Direção por rodada, comparado com o de cada adversário que quiser afetar.

## 7.7 Colisões e destruição

**Colisão.** Quando um veículo colide deliberadamente contra outro veículo, um obstáculo ou uma criatura, ele causa ao alvo dano igual à metade do seu PV máximo (arredondado para cima). O próprio veículo sofre metade desse dano (arredondado para cima) como dano de impacto. O Talento Batida Calculada (capítulo 5) reduz esse impacto.

> Exemplo: um Caminhão (PV máximo 50) colide contra um Carro. O Carro sofre 25 de dano, reduzido em 17 pela Blindagem: perde 8 PV. O Caminhão sofre 13 de dano de impacto, totalmente absorvido pela sua Blindagem de 34.

**Destruição.** Um veículo reduzido a 0 PV está destruído: imobilizado, incendiado ou desmontado, conforme a cena. Todo dano que ultrapassar o PV restante no golpe final vaza para dentro do veículo e é aplicado integralmente a cada um dos ocupantes.

> Exemplo: um Carro com 4 PV restantes sofre 32 de dano. A Blindagem absorve 17, 4 pontos destroem o Carro, e os 11 restantes atingem cada ocupante.

## 7.8 Customização

Veículos são aprimorados com a ação de interlúdio Refinar Equipamentos. Em vez de um bônus único, cada veículo é dividido em partes, e cada parte é refinada separadamente. Cada refino custa 1 recurso, exceto quando indicado, e concede um valor fixo, sempre somado aos valores base da categoria.

| Parte                  | Efeito de cada refino                                                                                                                                              |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Motor                  | +3m de Deslocamento                                                                                                                                                |
| Blindagem              | +2 de Blindagem                                                                                                                                                    |
| Pneus e rodas          | +1 em testes de Direção feitos com esse veículo                                                                                                                    |
| Reforço estrutural     | +5 PV máximos                                                                                                                                                      |
| Eletrônica e segurança | +2 de Segurança contra Invasões                                                                                                                                    |
| Isolamento antimágico  | Custa 3 recursos e só pode ser feito uma vez. Com portas e janelas fechadas, nenhum efeito mágico atravessa a cabine, de fora para dentro nem de dentro para fora. |

**Limite de refinos.** Cada parte de um veículo pode ter, no máximo, um número de refinos igual a um quarto do nível do personagem que realiza o refino (arredondado para cima). Um personagem nunca pode refinar uma parte que já tenha atingido o limite dele, mesmo que outro personagem de nível mais alto a tenha refinado antes.

| Nível de quem refina | Refinos máximos por parte |
| -------------------- | ------------------------- |
| 1–4                  | 1                         |
| 5–8                  | 2                         |
| 9–12                 | 3                         |
| 13–16                | 4                         |
| 17–20                | 5                         |

Os refinos ficam no veículo: se ele for vendido, roubado ou emprestado, quem o conduzir aproveita os bônus. Um veículo destruído perde todos os refinos.

### Peças Encantadas

Artesãos e Ferreiros podem encantar uma parte do veículo usando a ação de interlúdio Criar Arte, seguindo as regras de Encantamentos do Livro do Jogador. A parte se torna uma **Peça Encantada**: uma obra encantada fixa no veículo, cujos efeitos se aplicam ao veículo ou aos seus ocupantes. Cada parte pode ter apenas uma Peça Encantada. Uma Peça Encantada é destruída junto com o veículo. Se o veículo tiver isolamento antimágico, Peças Encantadas no lado de fora da cabine não afetam quem está dentro, e vice-versa.

## 7.9 Armas montadas

Uma arma montada é instalada no veículo e operada por um ocupante de um assento capaz de alcançá-la (nunca pelo condutor, salvo Talento ou habilidade que diga o contrário). Armas montadas não sofrem as penalidades de ataque do assento, mas recebem os bônus dele. O teste de acerto usa Pontaria. Instalar ou remover uma arma montada é uma ação de interlúdio que custa 1 recurso, feita numa oficina.

| Arma montada        | Efeito                                                                                                                                                                                                                                | Alcance | Categoria mínima | Preço        |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ---------------- | ------------ |
| Metralhadora leve   | 2d8 de dano perfurante                                                                                                                                                                                                                | 60m     | Moto             | 1.500 rúbios |
| Metralhadora pesada | 3d10 de dano perfurante                                                                                                                                                                                                               | 90m     | Utilitário       | 4.000 rúbios |
| Lança-redes         | Se acertar um veículo, o Deslocamento dele cai à metade até o fim da próxima rodada; se acertar uma criatura, ela fica com Deslocamento 0 até gastar uma ação primária para se soltar                                                 | 18m     | Carro            | 900 rúbios   |
| Arpão com cabo      | Se acertar um veículo na zona Próximo, os dois veículos passam para Colado, e o veículo atingido não pode se afastar para além de Próximo enquanto o cabo existir (PV 10, Defesa 12)                                                  | 18m     | Utilitário       | 1.200 rúbios |
| Lançador de fumaça  | Sem teste de acerto: cria uma nuvem com 9m de raio atrás do veículo, até o fim da próxima rodada; ataques que atravessem a nuvem sofrem 2 Desvantagens. Três usos por interlúdio                                                      | —       | Carro            | 600 rúbios   |
| Derramador de óleo  | Sem teste de acerto: o condutor de cada veículo perseguidor na zona Colado ou Próximo faz um teste de Direção CD 15; quem falhar perde a vez de alterar a zona nesta rodada e sofre 1d10 de dano no veículo. Três usos por interlúdio | —       | Carro            | 700 rúbios   |
| Canhão de água      | Se acertar uma criatura, ela é empurrada 6m e fica Caída; sem dano                                                                                                                                                                    | 24m     | Caminhão         | 3.000 rúbios |
| Canhão de torre     | 6d10 de dano concussivo num raio de 3m do ponto atingido; um teste de acerto comparado com a Defesa de cada alvo na área                                                                                                              | 300m    | Tanque           | Não à venda  |

Um veículo pode ter armas montadas em número igual à metade dos seus assentos (arredondada para baixo), com mínimo de 1.

## 7.10 Outras formas de se locomover

Nem todo personagem tem um veículo, e nem todo veículo precisa ser comprado.

### Aluguel

Locadoras existem em todas as cidades de nível tecnológico 2 ou maior (capítulo 2). Alugar exige documento de identidade válido e um cartão ou depósito.

- **Preço:** 5% do preço base do veículo por interlúdio, ou 2% por cena (mínimo de 5 rúbios).
- **Danos:** ao devolver, o locatário paga 10% do preço base para cada 25% do PV máximo perdido (arredondado para cima). Um veículo destruído custa o preço base inteiro.
- **Restrições:** veículos alugados não podem receber refinos, Peças Encantadas nem armas montadas. Aeronaves só são alugadas com piloto da locadora, que conduz como um condutor não treinado em perseguições.

### Táxi e transporte por aplicativo

Uma corrida dentro de uma mesma cidade custa entre 5 e 30 rúbios, conforme a distância. O motorista é um personagem do Narrador e conduz como condutor não treinado. Os Talentos de condutor dos personagens não se aplicam, e o motorista não aceita entrar numa perseguição: se uma começar, ele para o carro na primeira oportunidade, a menos que seja convencido (Diplomacia, Intimidação ou uma boa quantia em rúbios, a critério do Narrador).

### Transporte público

Metrô, ônibus, trens e balsas custam entre 1 e 5 rúbios por trajeto e seguem rotas e horários fixos. Num veículo de transporte público, os personagens são passageiros: usam a tabela de assentos do Ônibus (os trens e o metrô usam a mesma tabela) e não controlam o trajeto. Viagens entre continentes são feitas por avião comercial ou navio, com preços definidos pelo Narrador.

### Roubo de veículos

Para roubar um veículo, é preciso entrar e ligá-lo sem a chave. Veículos com sistema eletrônico exigem uma Invasão contra a Segurança dele (capítulo 5), ou o Talento Ligação Direta. Bicicletas e motos simples exigem um teste de Ladinagem CD 12 para soltar a trava.

Um veículo roubado é registrado como tal até o fim do próximo interlúdio. Enquanto o registro durar, qualquer sistema de câmeras de trânsito ou de segurança que o observe alerta as autoridades, a menos que o registro seja apagado com uma Invasão contra Segurança Governamental (22). O Narrador decide as consequências: uma blitz, uma perseguição policial ou um dono furioso batendo na porta.

## 7.11 Veículos prontos

Os modelos abaixo são fabricados pelas empresas e pelos continentes descritos no capítulo 2. Cada um usa os valores da sua categoria, com as diferenças indicadas na coluna "Característica". Esses valores já vêm de fábrica e não contam como refinos.

| Modelo           | Fabricante e origem                     | Categoria   | Característica                                                                           | Preço         |
| ---------------- | --------------------------------------- | ----------- | ---------------------------------------------------------------------------------------- | ------------- |
| Dobrável de Rota | Oficinas de Tinkuy, Akaruná             | Bicicleta   | Dobrada, é carregada como um item comum. Dobrar ou desdobrar custa uma ação de movimento | 120 rúbios    |
| Shen-Kau Brisa   | Grupo Lianhe, Chian-Thei                | Moto        | Scooter elétrica: PV 12, Defesa 15, Deslocamento 21m                                     | 600 rúbios    |
| Fenrir           | Filhos de Bjorn, Draugh                 | Moto        | PV 18, Deslocamento 27m                                                                  | 1.100 rúbios  |
| Lianhe Andorinha | Grupo Lianhe, Chian-Thei                | Carro       | Elétrico e silencioso: perceber o carro em movimento exige Percepção CD 15. Segurança 17 | 2.400 rúbios  |
| Mirage           | Ateliê Automotivo de Sahl-Dura, Zaha'ar | Carro       | Esportivo: PV 20, Deslocamento 24m                                                       | 4.500 rúbios  |
| Paladino         | Armaduria Real, Valdória                | Carro       | Blindado: Blindagem 24, Deslocamento 15m, Segurança 18. Venda licenciada                 | 6.000 rúbios  |
| Baluarte         | Theron Aço & Forja, Tahlor              | Utilitário  | Blindagem 28                                                                             | 4.200 rúbios  |
| Nômade           | Transportadora Caminho Longo, Akaruná   | Utilitário  | Motor-casa com bancada: permite usar a ação de interlúdio Fabricar a bordo               | 4.000 rúbios  |
| Isbjørn          | Dinastia Hrafnsson, Draugh              | Caminhão    | PV 55; não sofre redução de Deslocamento por neve ou gelo                                | 5.500 rúbios  |
| Onda             | Estaleiro de Hekawai, Hekhayi           | Lancha      | +2 em testes de Direção feitos na água                                                   | 3.000 rúbios  |
| Falcão           | Agência Astral, Zaha'ar                 | Helicóptero | Segurança 22. Venda restrita a instituições                                              | 32.000 rúbios |

## 7.12 Referência rápida

| Situação                                         | Regra                                                                                                                        |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Teste de condução                                | Direção                                                                                                                      |
| Bônus de condutor                                | Treinado em Direção: +1/3 do nível na Defesa do veículo e +1,5m de Deslocamento por ponto desse bônus                        |
| Condutor atacando                                | Não pode, salvo Talento ou habilidade                                                                                        |
| Atacar ocupante                                  | Contra Defesa do ocupante + assento; se errar mas superar a Defesa do veículo, atinge o veículo                              |
| Blindagem                                        | Reduz todo dano sofrido pelo veículo                                                                                         |
| Alterar zona                                     | Teste de Direção oposto; vencedor move um passo; empate mantém                                                               |
| Colado                                           | Embarque, colisão e corpo a corpo entre veículos; Defesas −3                                                                 |
| Próximo                                          | Combate normal; sem corpo a corpo entre veículos                                                                             |
| Distante                                         | Alcance menor que 12m sofre 1 Desvantagem; Defesas +3                                                                        |
| Fora de Alcance                                  | Perseguição termina                                                                                                          |
| Colisão                                          | Alvo sofre metade do PV máximo do colisor; colisor sofre metade disso                                                        |
| Destruição                                       | Dano excedente atinge cada ocupante                                                                                          |
| Refinar uma parte                                | 1 recurso (isolamento: 3 recursos, uma vez); limite de refinos por parte = 1/4 do nível de quem refina                       |
| Motor / Blindagem / Pneus / Reforço / Eletrônica | +3m / +2 / +1 Direção / +5 PV / +2 Segurança                                                                                 |
| Armas montadas                                   | Até metade dos assentos (mínimo 1); operadas por ocupante, com Pontaria                                                      |
| Hacking                                          | Segurança 15 (comum) ou 18+ (blindado e militar); Desligar zera o Deslocamento até o fim da próxima rodada, uma vez por cena |
| Aluguel                                          | 5% do preço por interlúdio ou 2% por cena; danos a 10% do preço por 25% do PV perdido                                        |
