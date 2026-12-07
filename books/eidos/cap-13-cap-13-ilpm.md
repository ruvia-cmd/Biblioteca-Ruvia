## 13.1 Visão geral

Em 3021, a maior parte das pessoas atravessa a cidade de metrô, maglev ou ônibus autônomo, e quem precisa ir mais longe paga por um portal da Rede Arganzo. Mesmo assim, veículos continuam em toda parte: a moto do entregador, a van do clube, o carro blindado de uma família de casta, o aerocarro de um executivo e, nos piores dias, o blindado do CIM na porta do instituto.

Este capítulo parte das regras de veículos de _Nova Rúvia_: tipos com PV, Defesa, Deslocamento e Blindagem, assentos com modificadores, perseguição por zonas, colisões e destruição. As principais mudanças são estas:

- **Partes com categoria.** Todo veículo é dividido em partes (Motor, Blindagem, Estrutura, Controle, Eletrônica e, se tiver, Piloto automático), e cada parte tem a sua própria categoria de 0 a 6, como os itens do Capítulo 12. As categorias **substituem os refinos** de _Nova Rúvia_.
- **Bônus de condutor pela perícia.** O bônus de quem conduz vem da perícia Direção (Capítulo 4), não do nível.
- **Piloto automático.** Uma parte opcional, com categoria, que soma ao bônus de condutor e permite que o veículo ande sozinho.
- **Avaria antes da destruição.** Um veículo a 0 PV fica avariado e perde categoria nas partes; só é destruído de vez em casos extremos.
- **Magia.** CADs embutidos, motores psiônicos, círculos gravados, isolamento antimágico e espíritos que possuem veículos.
- **Armas montadas.** A variante Montada das armas de longo alcance do Capítulo 12.
- **Novos tipos.** Aerocarros, hoverbikes, drones tripulados, exoesqueletos e mechas.

As regras de perseguição de _Nova Rúvia_ continuam valendo sem mudanças e estão repetidas aqui para consulta. Licenças de condução são narrativas: o narrador decide quando a falta de uma carteira vira um problema.

## 13.2 Tipos de veículo

Todo veículo pertence a um tipo, que define os valores dele com todas as partes na categoria 1. A tabela abaixo mostra esses valores e o preço de um veículo novo, com todas as partes na categoria 1 e sem piloto automático. Exoesqueletos e mechas têm regras próprias (seção 13.14).

| Tipo                  | Meio             | PV  | Defesa | Deslocamento | Blindagem | Assentos       | Preço base  |
| --------------------- | ---------------- | --- | ------ | ------------ | --------- | -------------- | ----------- |
| Bicicleta ou patinete | Terra            | 6   | 15     | 12 m         | 0         | 1              | 150 €       |
| Moto                  | Terra            | 15  | 14     | 24 m         | 10        | 2              | 2.500 €     |
| Hoverbike             | Flutua a até 2 m | 15  | 14     | 27 m         | 8         | 2              | 16.000 €    |
| Carro                 | Terra            | 25  | 12     | 18 m         | 17        | 5              | 6.000 €     |
| Utilitário (van, SUV) | Terra            | 35  | 11     | 15 m         | 24        | 6              | 9.000 €     |
| Caminhão              | Terra            | 50  | 9      | 12 m         | 34        | 2 + carroceria | 15.000 €    |
| Ônibus                | Terra            | 60  | 7      | 12 m         | 28        | 1 + 40         | 30.000 €    |
| Blindado militar      | Terra            | 95  | 5      | 10 m         | 80        | 4              | Não à venda |
| Lancha                | Água             | 25  | 12     | 18 m         | 17        | 5              | 7.000 €     |
| Barco                 | Água             | 35  | 11     | 15 m         | 24        | 6              | 12.000 €    |
| Aerocarro             | Ar               | 25  | 12     | 24 m         | 17        | 4              | 45.000 €    |
| Drone tripulado       | Ar               | 12  | 15     | 21 m         | 5         | 1              | 25.000 €    |
| Helicóptero           | Ar               | 35  | 11     | 30 m         | 24        | 6              | 70.000 €    |
| Avião pequeno         | Ar               | 35  | 10     | 45 m         | 20        | 6              | 90.000 €    |

- **Bicicletas e patinetes** não têm motor nem sistema: o Deslocamento é 12 m ou o do condutor, o que for maior, e eles só têm as partes Estrutura e Controle. Patinetes elétricos usam os valores de bicicleta.
- **Hoverbikes** flutuam a até 2 m do chão: ignoram terreno difícil, atravessam água parada e podem ser alcançadas por ataques corpo a corpo normalmente.
- **Blindados militares** são fabricados pela Orlova Arsenal (Capítulo 6) e só aparecem nas mãos de exércitos, do CIM e de quem os roubou.
- **Veículos aquáticos e aéreos** seguem as mesmas regras, trocando apenas o meio. Os aéreos têm regras extras na seção 13.13.

O narrador pode ajustar o preço de um veículo específico conforme o estado de conservação e a procedência, legal ou não.

## 13.3 Partes e categorias

Um veículo é dividido em até seis partes, e cada uma tem a sua categoria, de 0 a 6. Um carro pode ter um motor de categoria 4 e uma blindagem de categoria 1, ou uma eletrônica de categoria 5 num chassi velho. As categorias seguem as regras gerais do Capítulo 12, com as exceções desta seção.

| Parte                        | O que define                               | Como escala                    | Fatia do preço base |
| ---------------------------- | ------------------------------------------ | ------------------------------ | ------------------- |
| Motor                        | Deslocamento                               | ×1,3 por categoria             | 25%                 |
| Estrutura                    | PV máximos                                 | ×1,3 por categoria             | 20%                 |
| Blindagem                    | Blindagem                                  | ×1,3 por categoria             | 20%                 |
| Controle                     | Bônus em Direção e na Defesa do veículo    | Como um kit: igual à categoria | 15%                 |
| Eletrônica                   | CD para invadir o veículo                  | +2 por categoria               | 10%                 |
| Piloto automático (opcional) | Bônus de condutor extra e condução sozinha | Seção 13.5                     | 15%                 |

Os 10% que sobram do preço base são o chassi, que não tem categoria.

### Categoria 0

Uma parte de categoria 0 funciona mal: tem metade do valor da categoria 1 e dá +1 desvantagem nos testes de Direção feitos com o veículo. As desvantagens de partes diferentes se somam: um carro com o motor e o controle na categoria 0 impõe +2 desvantagens.

### Motor: Deslocamento

| Tipo                  | 0    | 1    | 2    | 3    | 4    | 5     | 6     |
| --------------------- | ---- | ---- | ---- | ---- | ---- | ----- | ----- |
| Moto                  | 12 m | 24 m | 31 m | 41 m | 53 m | 69 m  | 89 m  |
| Hoverbike             | 13 m | 27 m | 35 m | 46 m | 59 m | 77 m  | 100 m |
| Carro                 | 9 m  | 18 m | 23 m | 30 m | 40 m | 51 m  | 67 m  |
| Utilitário (van, SUV) | 7 m  | 15 m | 20 m | 25 m | 33 m | 43 m  | 56 m  |
| Caminhão              | 6 m  | 12 m | 16 m | 20 m | 26 m | 34 m  | 45 m  |
| Ônibus                | 6 m  | 12 m | 16 m | 20 m | 26 m | 34 m  | 45 m  |
| Blindado militar      | 5 m  | 10 m | 13 m | 17 m | 22 m | 29 m  | 37 m  |
| Lancha                | 9 m  | 18 m | 23 m | 30 m | 40 m | 51 m  | 67 m  |
| Barco                 | 7 m  | 15 m | 20 m | 25 m | 33 m | 43 m  | 56 m  |
| Aerocarro             | 12 m | 24 m | 31 m | 41 m | 53 m | 69 m  | 89 m  |
| Drone tripulado       | 10 m | 21 m | 27 m | 35 m | 46 m | 60 m  | 78 m  |
| Helicóptero           | 15 m | 30 m | 39 m | 51 m | 66 m | 86 m  | 111 m |
| Avião pequeno         | 22 m | 45 m | 59 m | 76 m | 99 m | 129 m | 167 m |

### Estrutura: PV máximos

| Tipo                  | 0   | 1   | 2   | 3   | 4   | 5   | 6   |
| --------------------- | --- | --- | --- | --- | --- | --- | --- |
| Bicicleta ou patinete | 3   | 6   | 8   | 10  | 13  | 17  | 22  |
| Moto                  | 7   | 15  | 20  | 25  | 33  | 43  | 56  |
| Hoverbike             | 7   | 15  | 20  | 25  | 33  | 43  | 56  |
| Carro                 | 12  | 25  | 33  | 42  | 55  | 71  | 93  |
| Utilitário (van, SUV) | 17  | 35  | 46  | 59  | 77  | 100 | 130 |
| Caminhão              | 25  | 50  | 65  | 85  | 110 | 143 | 186 |
| Ônibus                | 30  | 60  | 78  | 101 | 132 | 171 | 223 |
| Blindado militar      | 47  | 95  | 124 | 161 | 209 | 271 | 353 |
| Lancha                | 12  | 25  | 33  | 42  | 55  | 71  | 93  |
| Barco                 | 17  | 35  | 46  | 59  | 77  | 100 | 130 |
| Aerocarro             | 12  | 25  | 33  | 42  | 55  | 71  | 93  |
| Drone tripulado       | 6   | 12  | 16  | 20  | 26  | 34  | 45  |
| Helicóptero           | 17  | 35  | 46  | 59  | 77  | 100 | 130 |
| Avião pequeno         | 17  | 35  | 46  | 59  | 77  | 100 | 130 |

### Blindagem

A Blindagem funciona como Redução de Dano e é aplicada a todo dano que o veículo recebe, mágico ou não, antes de qualquer outra redução.

| Tipo                  | 0   | 1   | 2   | 3   | 4   | 5   | 6   |
| --------------------- | --- | --- | --- | --- | --- | --- | --- |
| Moto                  | 5   | 10  | 13  | 17  | 22  | 29  | 37  |
| Hoverbike             | 4   | 8   | 10  | 14  | 18  | 23  | 30  |
| Carro                 | 8   | 17  | 22  | 29  | 37  | 49  | 63  |
| Utilitário (van, SUV) | 12  | 24  | 31  | 41  | 53  | 69  | 89  |
| Caminhão              | 17  | 34  | 44  | 57  | 75  | 97  | 126 |
| Ônibus                | 14  | 28  | 36  | 47  | 62  | 80  | 104 |
| Blindado militar      | 40  | 80  | 104 | 135 | 176 | 228 | 297 |
| Lancha                | 8   | 17  | 22  | 29  | 37  | 49  | 63  |
| Barco                 | 12  | 24  | 31  | 41  | 53  | 69  | 89  |
| Aerocarro             | 8   | 17  | 22  | 29  | 37  | 49  | 63  |
| Drone tripulado       | 2   | 5   | 7   | 8   | 11  | 14  | 19  |
| Helicóptero           | 12  | 24  | 31  | 41  | 53  | 69  | 89  |
| Avião pequeno         | 10  | 20  | 26  | 34  | 44  | 57  | 74  |

### Controle e Eletrônica

Controle são os pneus, a suspensão, os estabilizadores e os lemes. Como os kits, ele não segue o ×1,3: o bônus em Direção é igual à categoria, e a Defesa do veículo sobe metade disso. Eletrônica é o sistema de bordo: navegação, travas, sensores e a rede. Ela define a CD para invadir o veículo (seção 13.7).

| Categoria                   | 0              | 1   | 2   | 3   | 4   | 5   | 6   |
| --------------------------- | -------------- | --- | --- | --- | --- | --- | --- |
| Controle: bônus em Direção  | +1 desvantagem | +1  | +2  | +3  | +4  | +5  | +6  |
| Controle: Defesa do veículo | −1             | +0  | +1  | +1  | +2  | +2  | +3  |
| Eletrônica: CD para invadir | 16             | 17  | 19  | 21  | 23  | 25  | 27  |

### Preço das partes

O preço de uma parte é a fatia dela no preço base do tipo, multiplicada pelo fator da categoria, que segue a mesma escada do Capítulo 12:

| Categoria      | 0     | 1   | 2    | 3     | 4     | 5     | 6     |
| -------------- | ----- | --- | ---- | ----- | ----- | ----- | ----- |
| Fator de preço | ×0,25 | ×1  | ×1,2 | ×1,44 | ×1,87 | ×2,43 | ×3,17 |

Para trocar uma parte por outra de categoria maior numa loja, o personagem paga o preço da parte nova e recebe metade do preço da antiga, como em qualquer revenda. Lojas comuns vendem partes de categoria 1 a 3; oficinas especializadas, de 4 e 5; a categoria 6 só vem por encomenda ou fabricação.

_Exemplo:_ o motor de um Carro (preço base 6.000 €, fatia 25%) custa 1.500 € na categoria 1, 2.160 € na 3 e 4.748 € na 6.

## 13.4 Condução e bônus de condutor

Todo teste de manobra, perseguição, desvio ou controle de um veículo em situação de risco usa a perícia **Direção** (Capítulo 4), em qualquer meio: terra, água ou ar. Quem conduz o veículo é chamado de condutor. Dirigir no trânsito comum não exige teste.

### Bônus de condutor

O bônus de condutor é **um terço da Direção do condutor**, arredondado para cima. Ele soma:

- esse valor à **Defesa** do veículo;
- **1,5 m de Deslocamento** por ponto desse valor.

| Direção do condutor   | 0    | 1–3    | 4–6  | 7–9    | 10–12 | 13–15  |
| --------------------- | ---- | ------ | ---- | ------ | ----- | ------ |
| Bônus na Defesa       | +0   | +1     | +2   | +3     | +4    | +5     |
| Bônus no Deslocamento | +0 m | +1,5 m | +3 m | +4,5 m | +6 m  | +7,5 m |

O bônus vale enquanto o condutor estiver no controle. Se o condutor ficar inconsciente, Paralisado ou for tirado do assento, o veículo perde o bônus no início do próximo turno e, sem piloto automático, segue em linha reta até bater ou parar.

### Testes de Direção

| Situação                                                                                       | CD  |
| ---------------------------------------------------------------------------------------------- | --- |
| Manobra brusca no trânsito, curva fechada em alta velocidade                                   | 12  |
| Desviar de um obstáculo que surgiu de repente                                                  | 15  |
| Passar por um espaço apertado, subir uma escadaria, pousar na chuva                            | 18  |
| Manobras impossíveis para pessoas comuns: andar em duas rodas, pousar num telhado em movimento | 22  |

O bônus da parte Controle (seção 13.3) soma em todos esses testes. Se o condutor falhar por 5 ou mais, o veículo perde o controle: para na hora, bate em algo próximo (colisão, seção 13.9) ou, se for aéreo, cai uma altitude (seção 13.13), à escolha do narrador.

### Familiaridade

Quem nunca conduziu um tipo de veículo recebe +1 desvantagem nos testes de Direção com ele até o fim da primeira cena em que o conduzir. Veículos aéreos e mechas são a exceção: sem treino formal (narrativo), a desvantagem não some.

## 13.5 Piloto automático

Carros autônomos são comuns em 3021. Quase todo veículo novo sai de fábrica com um piloto automático, e a maioria dos CADs Autônomos da Calloway (Capítulo 6) conversa com eles. O piloto automático é uma parte opcional, com categoria, e funciona de dois jeitos.

### Com condutor

O piloto automático corrige a direção, antecipa o trânsito e ajusta o motor em tempo real. A categoria dele **soma ao bônus de condutor** (seção 13.4), tanto na Defesa quanto no Deslocamento (1,5 m por ponto).

### Sem condutor

O veículo anda sozinho: leva os passageiros até um destino, estaciona, vai buscar o dono ou segue outro veículo. Nesse caso, o piloto automático faz os testes de Direção com o valor da tabela e recebe o bônus de condutor normal desse valor, mas não o bônus extra.

| Categoria               | 0   | 1   | 2   | 3   | 4   | 5   | 6   |
| ----------------------- | --- | --- | --- | --- | --- | --- | --- |
| Bônus de condutor extra | +0  | +1  | +1  | +2  | +2  | +3  | +4  |
| Direção sem condutor    | 1   | 2   | 4   | 6   | 8   | 10  | 12  |

- **Preço.** A fatia do piloto automático é 15% do preço base do tipo, multiplicada pelo fator da categoria (seção 13.3).
- **Limites.** Sem condutor, o piloto automático nunca colide de propósito, não sai das vias, não desrespeita sinais e não foge da polícia, a menos que tenha sido modificado (Programação CD 20 e um código Ilegal no veículo).
- **Invasão.** Um veículo com piloto automático pode ser sequestrado por invasão (seção 13.7): quem invadir passa a conduzi-lo com a Direção do piloto automático.
- **Desligar.** O condutor liga ou desliga o piloto automático com uma ação livre.
- **Categoria 0.** Um piloto automático danificado não dá bônus extra e, sem condutor, faz testes com Direção 1 e +1 desvantagem.

## 13.6 Assentos

Cada assento dá um modificador fixo de ataque e de Defesa a quem o ocupa, pelo ângulo de visão, pela cobertura e pela mobilidade daquela posição. O modificador de ataque soma no teste de acerto do ocupante, e o de Defesa soma na Defesa dele. O condutor não pode atacar nem conjurar enquanto conduz, salvo quando uma regra deste capítulo disser o contrário (CAD embutido, seção 13.11).

| Tipo               | Assento                        | Ataque                    | Defesa                  |
| ------------------ | ------------------------------ | ------------------------- | ----------------------- |
| Moto, hoverbike    | Condutor                       | —                         | +0                      |
| Moto, hoverbike    | Carona                         | +0                        | −2 (totalmente exposto) |
| Carro, aerocarro   | Condutor                       | —                         | +1 (painel)             |
| Carro, aerocarro   | Carona                         | +1 (ângulo frontal)       | −1 (para-brisa)         |
| Carro, aerocarro   | Passageiro esquerdo ou direito | +0 (só o lado da janela)  | +1                      |
| Carro              | Passageiro central             | −2 (mira entre os bancos) | +2 (cercado)            |
| Utilitário, barco  | Condutor                       | —                         | +1                      |
| Utilitário, barco  | Carona                         | +1                        | −1                      |
| Utilitário, barco  | Passageiro traseiro (4)        | +0                        | +1                      |
| Caminhão           | Condutor                       | —                         | +2 (cabine reforçada)   |
| Caminhão           | Carona                         | +1                        | +0                      |
| Caminhão           | Carroceria                     | +1 (360°)                 | −2 (exposto)            |
| Ônibus             | Condutor                       | —                         | +2                      |
| Ônibus             | Passageiro na janela           | +0                        | +1                      |
| Ônibus             | Passageiro no corredor         | −2                        | +2                      |
| Lancha             | Condutor                       | —                         | +0                      |
| Lancha             | Proa ou popa                   | +1                        | −2                      |
| Lancha             | Passageiro sentado             | +0                        | +0                      |
| Drone tripulado    | Condutor                       | —                         | +0                      |
| Helicóptero, avião | Condutor e copiloto            | — / +0                    | +1                      |
| Helicóptero        | Cabine traseira, porta aberta  | +1                        | −1                      |
| Helicóptero, avião | Cabine traseira, porta fechada | Não pode atacar           | +2                      |
| Blindado militar   | Condutor                       | —                         | +3                      |
| Blindado militar   | Torre ou escotilha             | +1                        | +0                      |
| Blindado militar   | Compartimento interno          | Não pode atacar           | +4                      |

Um veículo com isolamento antimágico (seção 13.11) e janelas fechadas impede quem está dentro de conjurar para fora, mesmo nos assentos que podem atacar.

## 13.7 Combate com veículos

### O turno do condutor

O veículo age no turno do condutor. A ação de movimento do condutor move o veículo até o Deslocamento dele; a ação primária serve para uma manobra (um teste de Direção, uma colisão ou o teste da perseguição). Os ocupantes agem nos próprios turnos, normalmente.

### Atacando um ocupante

Primeiro, verifique se o ataque acerta o ocupante, usando a Defesa dele com o modificador do assento. Se não acertar, verifique se o mesmo resultado supera a Defesa do veículo: se superar, o ataque atinge o veículo no lugar do ocupante; se não, apenas erra.

### Atacando o veículo

Um ataque ou uma magia pode mirar o próprio veículo, usando a Defesa dele. O dano é reduzido pela Blindagem, qualquer que seja o tipo. Os efeitos dos tipos de dano (Capítulo 7) valem para veículos com estas trocas:

| Efeito                                            | Num veículo                                                                       |
| ------------------------------------------------- | --------------------------------------------------------------------------------- |
| Derrubada                                         | Uma moto, hoverbike ou bicicleta tomba; outros veículos ignoram                   |
| Sangramento, Envenenado, Necrose, Bloqueio Mental | Sem efeito                                                                        |
| Derreter                                          | Vale normalmente: a margem de crítico contra o veículo aumenta                    |
| Congelar                                          | O condutor sofre o efeito nos testes de Direção                                   |
| Incendiar                                         | Vale normalmente; os ocupantes sofrem 1d4 de dano por turno enquanto o fogo durar |
| Paralisia                                         | O veículo, não o condutor, rola o 1d6: com 3 ou mais, perde o movimento da rodada |
| Ofuscar                                           | O condutor fica cego, com os efeitos normais nos testes de Direção                |
| Empurrar                                          | Só move veículos com PV máximos menores que o dano causado                        |

Veículos só perdem categoria ao serem avariados (seção 13.9): acertos críticos causam o dano dobrado normal, sem outro efeito.

### Invasão

Veículos com Eletrônica são computadores e podem ser invadidos pela regra da seção 6.10. A CD para invadir é a da parte Eletrônica (seção 13.3), mais módulos de Firewall, se o veículo tiver um CAD embutido. Bicicletas, patinetes e veículos sem Eletrônica não podem ser invadidos.

**Em combate**, o invasor precisa de Programação 10 ou mais, de um aparelho conectado e de linha de visão até o veículo a no máximo 10 m (em perseguição: zona Colado ou Próximo). A invasão gasta uma ação completa e um teste de Programação contra a CD. Se passar, o invasor escolhe um efeito:

- **Cortar o motor.** O Deslocamento do veículo cai para 0 até o fim do próximo turno do condutor.
- **Cegar os sensores.** O condutor recebe +1 desvantagem em Direção até o fim da cena.
- **Travar as portas.** Ninguém entra nem sai sem quebrar uma janela até o fim da cena.
- **Assumir o piloto automático.** Só em veículos com essa parte: o invasor conduz o veículo com a Direção do piloto automático até o condutor vencer um teste de Direção contra a mesma CD, com uma ação primária.

**Fora de combate**, com 10 minutos e acesso, o invasor também pode ligar o veículo sem chave, ler o histórico de rotas, plantar um rastreador ou sabotar uma parte, que funciona como se fosse de categoria 0 durante a próxima cena em que o veículo for usado. Se falhar por 5 ou mais, o dono recebe um alerta no celular.

## 13.8 Perseguição

As regras de perseguição são as de _Nova Rúvia_, sem mudanças. Perseguições são resolvidas por zonas abstratas de distância, não por metragem. Existem quatro zonas, da mais próxima à mais distante: **Colado → Próximo → Distante → Fora de Alcance**.

No início da perseguição, o narrador define a zona inicial entre os veículos, normalmente Próximo. A cada rodada, o condutor que quiser mudar a distância faz um teste de Direção oposto ao do condutor adversário, com a ação primária. Quem vencer desloca a zona um passo na direção que quer; empates mantêm a zona.

| Zona            | Efeitos                                                                                                                                                                             |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Colado          | Os veículos estão lado a lado. Permite embarque e desembarque entre veículos, colisões e ataques corpo a corpo entre ocupantes de veículos diferentes. Todas as Defesas recebem −3. |
| Próximo         | Distância normal de combate. Ataques à distância funcionam sem penalidade; ataques corpo a corpo entre veículos são impossíveis.                                                    |
| Distante        | Só ataques e magias com alcance de pelo menos 12 m atingem sem penalidade; os outros sofrem 1 desvantagem. Todas as Defesas recebem +3.                                             |
| Fora de Alcance | A perseguição termina: o fugitivo escapou, salvo circunstância narrativa que reative a cena.                                                                                        |

Quando houver mais de dois veículos, cada par perseguidor e perseguido tem a sua própria zona, e cada condutor faz um único teste de Direção por rodada, comparado com o de cada adversário que quiser afetar.

O bônus da parte Controle soma nesses testes.

## 13.9 Colisões, avaria e destruição

### Colisão

Quando um veículo colide de propósito contra outro veículo, um obstáculo ou uma criatura, ele causa ao alvo dano Concussivo igual à **metade dos PV máximos** dele (arredondado para cima). O próprio veículo sofre metade desse dano (arredondado para cima) como impacto. Colidir é a ação primária do condutor e exige um teste de Direção contra a Defesa do alvo; uma criatura pode trocar a Defesa por um teste de Reflexos contra o resultado do condutor. Em perseguição, só é possível colidir na zona Colado.

_Exemplo:_ um Caminhão com Estrutura 1 (PV máximos 50) colide contra um Carro. O Carro sofre 25 de dano, reduzido em 17 pela Blindagem de categoria 1: perde 8 PV. O Caminhão sofre 13 de impacto, totalmente absorvido pela própria Blindagem de 34.

### Avaria

Um veículo reduzido a 0 PV não é destruído: ele fica **avariado**.

- O veículo para onde está. Um veículo aéreo cai (seção 13.13); um aquático começa a afundar e submerge em 1d6 rodadas.
- A **Estrutura e mais uma parte**, à escolha de quem causou o dano, perdem 1 categoria.
- Todo dano que ultrapassar os PV restantes no golpe que avariou o veículo **vaza** para dentro e é aplicado inteiro a cada ocupante.
- Um veículo avariado pode voltar a andar com 1 PV depois de 1 minuto de trabalho e um teste de Mecânica (CD 15). Sem isso, ele só sai do lugar guinchado.

_Exemplo:_ um Carro com 4 PV restantes sofre 32 de dano. A Blindagem absorve 17, 4 pontos avariam o Carro e os 11 restantes atingem cada ocupante. A Estrutura e o Motor, escolhido pelo atacante, perdem 1 categoria.

### Destruição

Um veículo só é **destruído de vez** (explodido, desmontado, sem conserto) em um destes casos:

- O dano que vazou no golpe que o avariou é igual ou maior que os PV máximos dele.
- Ele sofre dano enquanto está avariado e com a Estrutura na categoria 0.
- Ele é avariado com a Estrutura já na categoria 0.

Um veículo destruído perde todas as partes, as armas montadas e os itens arcanos gravados nele. Quem estiver dentro sofre o dano que vazou e precisa sair na próxima ação de movimento, ou sofre mais 2d6 de dano Ígneo no fim de cada turno em que continuar lá.

## 13.10 Comprar, consertar e melhorar

### Comprar e vender

Veículos são comprados em Euros, pelo preço base do tipo (seção 13.2) ou pelo preço de um modelo pronto (seção 13.15). Como os itens, veículos e partes de categoria 1 a 3 estão nas concessionárias comuns; 4 e 5, em revendas e oficinas especializadas; 6, só por encomenda (Reputação CD 18) ou fabricando a peça. Revender um veículo ou uma parte rende metade do preço.

Personagens **não fabricam veículos inteiros**: um chassi exige uma linha de montagem. Eles podem fabricar e trocar as partes.

### Recuperar PV

- **Na oficina.** Uma oficina recupera todos os PV de um veículo em um dia, por 2% do preço base do tipo.
- **Na ação Manutenção** (Capítulo 11). Cuidar de um veículo recupera todos os PV dele, sem custo extra além dos 2 Recursos da ação.
- **No meio da cena.** Uma vez por cena, com 1 minuto de trabalho e um teste de Mecânica (CD 15), o personagem recupera 1d6 + Mecânica PV do veículo.

### Consertar e melhorar partes

As partes seguem a regra de reparo e melhoria do Capítulo 12, feita durante a ação Manutenção:

- **Consertar** uma parte da categoria 0 para a 1 custa 1 Recurso.
- **Subir** uma parte uma categoria custa Recursos iguais à nova categoria + 1. Isso também recupera uma categoria perdida numa avaria.
- **Na oficina,** recuperar uma categoria perdida custa metade do preço da parte na categoria original.

### Fabricar peças

A ação Fabricar Item (Capítulo 11) pode criar uma peça de veículo (um motor, uma blindagem, um controle, uma eletrônica ou um piloto automático) para um tipo específico, na categoria que o personagem escolher, pelo custo normal de Recursos iguais à categoria + 1. A peça é instalada na próxima ação Manutenção, sem custo extra, e substitui a parte antiga, que pode ser revendida.

A Estrutura é a exceção: ela é o próprio corpo do veículo e só pode ser melhorada, nunca trocada.

## 13.11 Veículos e magia

### CAD embutido

Qualquer veículo com Eletrônica pode receber um CAD embutido no painel: um CAD comum, de qualquer modelo (Capítulo 6), comprado ou fabricado à parte e instalado numa ação Manutenção.

- **Vincular.** Um mago se vincula ao CAD embutido como a qualquer outro CAD. Ele conjura as magias dos slots desde que esteja dentro do veículo.
- **Conjurar dirigindo.** O condutor vinculado pode conjurar com o CAD embutido; essa é a única exceção à regra de que ele não age enquanto conduz. Conjurar gasta a ação primária normal e dá +1 desvantagem em Direção até o fim da rodada.
- **Origem da magia.** A magia parte do veículo: o alcance é medido a partir dele, e magias de alvo pessoal podem ter o próprio veículo como alvo (uma magia de Defesa vira uma barreira em volta dele, uma de Mobilidade o teleporta).
- **Módulos.** O CAD embutido aceita módulos normalmente. O módulo Interface Veicular (Capítulo 6) é dispensável nele, porque o CAD já está ligado ao veículo.
- **Invasão.** Invadir o veículo dá acesso ao CAD embutido, e vice-versa: use a maior das duas CDs.

### Motor psiônico

O Motor de um veículo pode ser psiônico: em vez de baterias elétricas comuns, ele funciona com baterias de psions (Capítulo 6) e pode ser alimentado pelo condutor. Um motor psiônico custa o dobro do preço normal da parte e é Civil.

- **Turbo.** Uma vez por rodada, com uma ação livre, o condutor gasta até tantos PS quanto a categoria do Motor. Para cada PS gasto, o veículo ganha +3 m de Deslocamento e +1 no próximo teste de Direção desta rodada.
- **Silêncio.** Motores psiônicos não fazem barulho: perceber o veículo em movimento exige Percepção (CD 15).
- **Inibidores.** Dentro da área de um inibidor ligado, um motor psiônico funciona como se fosse de categoria 0.

### Círculos gravados

Itens arcanos (Capítulo 12) podem ser gravados na lataria, no painel ou no chassi. Eles funcionam como qualquer item arcano, ativados por um ocupante que toque o painel ou pelo condutor, com a ação primária. Um veículo comporta um número de círculos gravados igual à categoria da Estrutura. Os círculos se retocam como qualquer outro (Capítulo 8) e são perdidos se o veículo for destruído.

### Isolamento antimágico

Uma gaiola de liga inibidora dentro da lataria. Com portas e janelas fechadas, nenhum efeito mágico atravessa a cabine, de fora para dentro nem de dentro para fora: magias que miram os ocupantes atingem o veículo, e os ocupantes não conseguem conjurar para fora. O CAD embutido e os círculos gravados do lado de dentro continuam funcionando, mas só dentro da cabine.

O isolamento é instalado uma vez, numa ação Manutenção, e custa 3 Recursos ou 20% do preço base do tipo na oficina. Ele é Profissional: carros de famílias de casta, de políticos e do CIM quase sempre têm um.

### Veículos possuídos

Espíritos podem possuir coisas sem alma (Capítulo 9), e veículos estão entre as favoritas: um carro velho que liga sozinho à noite, um ônibus que sempre faz a mesma rota errada, um drone que não obedece. Um espírito que possui um veículo o conduz como se fosse o condutor, com Direção igual a 2 × o grau dele.

- **Disputar o controle.** Se houver um condutor, no início de cada rodada ele faz um teste de Direção contra CD 10 + 3 × o grau do espírito. Se falhar, o espírito conduz naquela rodada.
- **Expulsar.** O espírito sai com exorcismo (Capítulo 9), com um Sino de exorcismo (Capítulo 12) ou se o veículo for avariado.
- **Isolamento.** Um veículo com isolamento antimágico não pode ser possuído, a menos que o espírito já estivesse dentro quando as portas foram fechadas.

## 13.12 Armas montadas

As armas de longo alcance do Capítulo 12 têm uma variante **Montada**: a mesma arma, refeita para ficar presa num suporte do veículo, com cano mais longo, alimentação pelo sistema de bordo e estabilizador. Ela é mais poderosa, mas só funciona instalada.

### A variante Montada

Em relação à arma de origem, a variante Montada:

- tem a base de dano (ou de CD) **+1**, e escala ×1,3 a partir daí;
- tem a distância **um passo maior** (Curta vira Média, Média vira Longa, Longa vira Muito Longa, o dobro da Longa);
- perde Leve, Ocultável e Duas Mãos;
- tem o código legal **um passo mais restrito** (Livre vira Civil, Civil vira Prof., Prof. vira Esp., Esp. vira Ilegal);
- custa o triplo;
- mantém as propriedades especiais de categoria 5 e 6 da arma de origem.

Armas de arremesso, arcos e estilingues não têm variante Montada.

### Regras

- **Quem opera.** Uma arma montada é operada por um ocupante num assento que a alcance, nunca pelo condutor. O teste de acerto usa Pontaria, recebe os bônus do assento e ignora as penalidades dele.
- **Fora do veículo.** Uma arma montada arrancada do suporte não pode ser usada.
- **Munição.** Usa os pacotes de munição do Capítulo 12 normalmente: um pacote dura a cena.
- **Instalar.** Instalar ou remover uma arma montada custa 1 Recurso, durante uma ação Manutenção, ou 5% do preço da arma numa oficina.
- **Suportes.** O número de armas montadas depende do tipo: 1 em motos, hoverbikes, lanchas e drones tripulados; 2 em carros, aerocarros, utilitários, barcos e helicópteros; 3 em caminhões, ônibus e aviões; 4 em blindados militares.
- **Categoria.** A arma montada tem a sua própria categoria, separada das partes do veículo, e perde categoria como um item comum (Capítulo 12).

### Tabela

Cada célula mostra **dano · preço**.

| Arma montada                 | Legal  | Dano       | Propriedades                                                                                                  | 0           | 1               | 2               | 3               | 4               | 5               | 6               |
| ---------------------------- | ------ | ---------- | ------------------------------------------------------------------------------------------------------------- | ----------- | --------------- | --------------- | --------------- | --------------- | --------------- | --------------- |
| Besta montada                | Civil  | Perfurante | Distância Longa, Disparo, Recarga                                                                             | ½ · 188 €   | 2d12 · 750 €    | 3d12 · 900 €    | 3d12 · 1.080 €  | 4d12 · 1.404 €  | 6d12 · 1.826 €  | 7d12 · 2.374 €  |
| Arpão montado                | Civil  | Perfurante | Distância Média, Disparo, Recarga; sem penalidade debaixo d'água                                              | ½ · 150 €   | 2d8 · 600 €     | 3d8 · 720 €     | 3d8 · 864 €     | 4d8 · 1.124 €   | 6d8 · 1.462 €   | 7d8 · 1.901 €   |
| Lança-sinalizador montado    | Civil  | Ígneo      | Distância Média, Disparo                                                                                      | ½ · 60 €    | 2d6 · 240 €     | 3d6 · 288 €     | 3d6 · 346 €     | 4d6 · 450 €     | 6d6 · 585 €     | 7d6 · 761 €     |
| Taser montado                | Prof.  | Elétrico   | Distância Média, Disparo, Não Letal, Atordoante, Recarga                                                      | ½ · 113 €   | 2d4 · 450 €     | 3d4 · 540 €     | 3d4 · 648 €     | 4d4 · 843 €     | 6d4 · 1.096 €   | 7d4 · 1.425 €   |
| Lança-redes montado          | Prof.  | —          | Distância Média, Disparo, Não Letal, Recarga; sem dano: o alvo fica preso até passar em Atletismo contra a CD | ½ · 225 €   | CD 13 · 900 €   | CD 14 · 1.080 € | CD 15 · 1.296 € | CD 17 · 1.685 € | CD 19 · 2.191 € | CD 21 · 2.849 € |
| Lança-dardos montado         | Prof.  | —          | Distância Média, Disparo, Silenciosa, Não Letal; o alvo faz Fortitude contra a CD ou dorme por 1 minuto       | ½ · 300 €   | CD 13 · 1.200 € | CD 14 · 1.440 € | CD 15 · 1.728 € | CD 17 · 2.247 € | CD 19 · 2.922 € | CD 21 · 3.799 € |
| Pistola montada              | Esp.   | Perfurante | Distância Média, Disparo                                                                                      | ½ · 375 €   | 2d8 · 1.500 €   | 3d8 · 1.800 €   | 3d8 · 2.160 €   | 4d8 · 2.808 €   | 6d8 · 3.651 €   | 7d8 · 4.747 €   |
| Revólver montado             | Esp.   | Perfurante | Distância Média, Disparo                                                                                      | ½ · 413 €   | 2d10 · 1.650 €  | 3d10 · 1.980 €  | 3d10 · 2.376 €  | 4d10 · 3.089 €  | 6d10 · 4.016 €  | 7d10 · 5.221 €  |
| Escopeta montada             | Esp.   | Perfurante | Distância Média, Disparo                                                                                      | ½ · 600 €   | 3d6 · 2.400 €   | 4d6 · 2.880 €   | 5d6 · 3.456 €   | 7d6 · 4.493 €   | 9d6 · 5.841 €   | 11d6 · 7.594 €  |
| Submetralhadora montada      | Esp.   | Perfurante | Distância Média, Disparo, Rajada, Automática                                                                  | ½ · 900 €   | 2d8 · 3.600 €   | 3d8 · 4.320 €   | 3d8 · 5.184 €   | 4d8 · 6.740 €   | 6d8 · 8.762 €   | 7d8 · 11.391 €  |
| Fuzil de assalto montado     | Ilegal | Perfurante | Distância Longa, Disparo, Rajada, Automática                                                                  | ½ · 1.200 € | 3d6 · 4.800 €   | 4d6 · 5.760 €   | 5d6 · 6.912 €   | 7d6 · 8.986 €   | 9d6 · 11.682 €  | 11d6 · 15.187 € |
| Rifle de precisão montado    | Ilegal | Perfurante | Distância Muito Longa, Disparo, Recarga, Precisa                                                              | ½ · 1.500 € | 3d8 · 6.000 €   | 4d8 · 7.200 €   | 5d8 · 8.640 €   | 7d8 · 11.232 €  | 9d8 · 14.602 €  | 11d8 · 18.983 € |
| Lançador de granadas montado | Ilegal | Explosivo  | Distância Longa, Disparo, Recarga, Área 2                                                                     | ½ · 2.250 € | 4d6 · 9.000 €   | 5d6 · 10.800 €  | 7d6 · 12.960 €  | 9d6 · 16.848 €  | 11d6 · 21.903 € | 15d6 · 28.474 € |

Blindados militares da Orlova Arsenal têm canhões e lançadores próprios, que não estão à venda e ficam a cargo do narrador.

## 13.13 Veículos aéreos

Veículos que voam são **raros e caros** em 3021. O espaço aéreo das megacidades é controlado por autoridades de tráfego e pelo CIM, que temem tanto acidentes quanto magos usando aerocarros para fugir. Aerocarros são símbolo de status de executivos e famílias de casta; helicópteros e aviões pertencem a empresas, hospitais, veículos de imprensa e forças de segurança; drones tripulados são brinquedos de ricos e ferramentas de resgate.

### Faixas aéreas

Nas megacidades, só é permitido voar dentro das faixas aéreas, corredores marcados por boias de luz entre as torres. Sair de uma faixa sem autorização dispara alertas: em 1d4 rodadas, um drone de tráfego chega para escoltar o veículo, e o narrador decide o que acontece se o condutor não obedecer.

### Altitude

Veículos aéreos ficam em uma de três faixas de altitude:

| Altitude | Altura         | O que alcança                                                             |
| -------- | -------------- | ------------------------------------------------------------------------- |
| Baixa    | Até 30 m       | Ataques e magias do chão com Distância Média ou maior; criaturas voando   |
| Média    | 30 a 300 m     | Só ataques e magias com Distância Longa ou maior                          |
| Alta     | Acima de 300 m | Só outros veículos aéreos na mesma altitude e magias de alcance ilimitado |

Subir ou descer uma faixa gasta a ação de movimento do condutor. Ataques corpo a corpo contra um veículo aéreo só são possíveis para criaturas que também estejam no ar ou quando ele estiver pousado.

### Perseguição aérea

Usa as zonas normais (seção 13.8). Um veículo aéreo que persegue um terrestre, ou o contrário, só pode ficar na zona Colado se estiver em altitude Baixa.

### Queda

Um veículo aéreo avariado, ou cujo condutor perde o controle (falha por 5 ou mais), cai. Antes de bater, o condutor pode fazer um teste de Direção (CD 18) para um pouso de emergência: se passar, o veículo e os ocupantes sofrem metade do dano da queda.

| Altitude da queda | Dano no veículo       | Dano em cada ocupante |
| ----------------- | --------------------- | --------------------- |
| Baixa             | Metade dos PV máximos | 4d6 Concussivo        |
| Média             | PV máximos            | 8d6 Concussivo        |
| Alta              | Destruído de vez      | 12d6 Concussivo       |

Um veículo que perdeu o controle sem ser avariado cai uma só faixa e pode retomar o voo na rodada seguinte com um teste de Direção (CD 15), sem sofrer o dano.

Hoverbikes não são veículos aéreos: elas flutuam a no máximo 2 m e seguem as regras dos terrestres.

## 13.14 Exoesqueletos e mechas

### Exoesqueletos

Um exoesqueleto é uma armação motorizada vestida por cima da roupa. Os industriais carregam caixas nos portos e erguem vigas nas obras; os de combate equipam esquadrões do CIM e seguranças de elite. Diferente dos outros veículos, o exoesqueleto não é conduzido: o usuário age normalmente, com as próprias perícias e a própria Defesa.

- **Vestir.** Vestir ou tirar um exoesqueleto leva 1 minuto. Não é possível usar armadura (Capítulo 12) por baixo.
- **PV do exoesqueleto.** Todo dano que o usuário sofre vai primeiro para os PV do exoesqueleto, reduzido pela Blindagem dele. O que sobrar quando os PV chegarem a 0 vai para o usuário.
- **Atuadores.** O exoesqueleto soma o Deslocamento da tabela ao do usuário e dá um bônus igual à categoria dos atuadores em Atletismo para levantar, empurrar, arrombar e carregar.
- **Avaria.** Com 0 PV, o exoesqueleto trava: o usuário tem o Deslocamento reduzido à metade e +1 desvantagem em Acrobacia, Atletismo e Reflexos até tirá-lo.
- **Legalidade.** Exoesqueletos industriais são Civis; os de combate são Esp.

Um exoesqueleto tem quatro partes: Estrutura, Blindagem, Atuadores (no lugar do Motor) e Eletrônica. A fatia de preço dos Atuadores é a mesma do Motor. Preço base: 12.000 € (industrial) ou 20.000 € (combate).

| Categoria                     | 0     | 1    | 2    | 3    | 4    | 5    | 6     |
| ----------------------------- | ----- | ---- | ---- | ---- | ---- | ---- | ----- |
| Estrutura: PV                 | 10    | 20   | 26   | 34   | 44   | 57   | 74    |
| Blindagem                     | 3     | 6    | 8    | 10   | 13   | 17   | 22    |
| Atuadores: Deslocamento extra | +1 m  | +3 m | +4 m | +5 m | +7 m | +9 m | +11 m |
| Atuadores: bônus em Atletismo | desv. | +1   | +2   | +3   | +4   | +5   | +6    |

### Mechas

Mechas são máquinas de combate pilotadas, com 6 a 8 metros de altura. Foram criados para a Quarta Grande Guerra, limitados pelo Tratado de Toronto, e hoje só existem nos exércitos, em algumas divisões do CIM e nas exibições do Torneio. Todo mecha é **Ilegal** fora dessas mãos e não está à venda.

- **Tamanho.** Um mecha ocupa 3 × 3 células, ignora terreno difícil e passa por cima de carros e obstáculos baixos.
- **Condutor.** Um mecha tem 1 assento (Defesa +3). Ao contrário dos outros veículos, **o condutor de um mecha ataca**: ele usa a própria Luta nos golpes do mecha e a própria Pontaria nas armas montadas. Testes de manobra usam Direção normalmente.
- **Golpe.** O punho do mecha é uma arma corpo a corpo de dano Concussivo, que escala com a categoria da Estrutura. Um acerto empurra o alvo 2 células.
- **Armas montadas.** Um mecha tem 2 suportes.
- **Valores base.** PV 80, Defesa 8, Deslocamento 12 m, Blindagem 40. Partes: Motor, Estrutura, Blindagem, Controle e Eletrônica, como qualquer veículo.

| Categoria                | 0    | 1    | 2    | 3    | 4    | 5    | 6    |
| ------------------------ | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| Motor: Deslocamento      | 6 m  | 12 m | 16 m | 20 m | 26 m | 34 m | 45 m |
| Estrutura: PV            | 40   | 80   | 104  | 135  | 176  | 228  | 297  |
| Estrutura: dano do punho | 1d10 | 2d10 | 3d10 | 3d10 | 4d10 | 6d10 | 7d10 |
| Blindagem                | 20   | 40   | 52   | 68   | 88   | 114  | 149  |

## 13.15 Modelos prontos

### Fabricantes

Além das marcas do Capítulo 12, quatro fabricantes dominam o mercado de veículos. Como as marcas de CAD, elas não têm efeito mecânico próprio: servem para dar cor ao mundo.

| Fabricante        | Sede              | Especialidade                               | Fama                                                                                                 |
| ----------------- | ----------------- | ------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Northline         | Toronto, Canadá   | Carros comuns, ônibus e caminhões autônomos | Quase todo o transporte público da América do Norte sai das fábricas dela. Sem glámour, sem defeito. |
| Kaminari Motors   | Osaka, Japão      | Motos, hoverbikes e motores psiônicos       | Inventou o motor psiônico civil. Patrocina metade das equipes de corrida do mundo.                   |
| Ferraz Mobilidade | São Paulo, Brasil | Esportivos e lanchas                        | Barulhenta, bonita e cara. Rival histórica da Kaminari nas pistas.                                   |
| Aurel Aeronáutica | Toulouse, França  | Aerocarros e drones tripulados              | Herdeira das fábricas de aviões do século XXI. Seus aerocarros são os mais seguros e os mais caros.  |

A Calloway e a Tan Neurodynamics entram no mercado pela eletrônica de bordo e pelos CADs embutidos; a Orlova Arsenal fabrica blindados, mechas e exoesqueletos de combate; a Oficina Kepler e a Albatroz fazem veículos baratos para estudantes e trabalhadores.

### Tabela

As colunas de partes mostram a categoria de fábrica de cada uma (— = a parte não existe nesse modelo). O preço já inclui as partes, o piloto automático e qualquer extra citado na característica.

| Modelo               | Fabricante        | Tipo            | Motor | Estrutura | Blindagem | Controle | Eletrônica | Piloto aut. | Característica                                                                                                                            | Preço     |
| -------------------- | ----------------- | --------------- | ----- | --------- | --------- | -------- | ---------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Kepler Dobrável      | Oficina Kepler    | Bicicleta       | —     | 1         | —         | 1        | —          | —           | Dobra em uma ação de movimento e é carregada como um item comum. Presente tradicional para calouros.                                      | 150 €     |
| Albatroz Rua         | Albatroz          | Patinete        | —     | 1         | —         | 2        | —          | —           | Patinete elétrico; cabe embaixo da cama do dormitório.                                                                                    | 170 €     |
| Albatroz Pardal      | Albatroz          | Moto            | 1     | 1         | 0         | 1        | 1          | —           | A moto mais barata do mundo. Entregadores e insurgentes.                                                                                  | 2.150 €   |
| Kaminari Raijin      | Kaminari Motors   | Moto            | 4     | 2         | 1         | 3        | 2          | —           | Motor psiônico de fábrica.                                                                                                                | 4.550 €   |
| Kaminari Fūjin       | Kaminari Motors   | Hoverbike       | 3     | 2         | 1         | 3        | 2          | 1           | A hoverbike dos clipes musicais. Faz manobras sobre a água sem penalidade.                                                                | 22.200 €  |
| Northline Commuter   | Northline         | Carro           | 2     | 1         | 1         | 2        | 1          | 2           | O carro elétrico mais comum de Toronto. Perceber o carro em movimento exige Percepção (CD 15).                                            | 7.550 €   |
| Calloway Hearth      | Calloway          | Carro           | 1     | 1         | 1         | 1        | 3          | 3           | Carro familiar autônomo; obedece a qualquer CAD Autônomo da Calloway vinculado ao dono.                                                   | 7.550 €   |
| Ferraz Tempestade    | Ferraz Mobilidade | Carro           | 4     | 2         | 1         | 4        | 2          | 1           | Esportivo de São Paulo, favorito das corridas de rua.                                                                                     | 9.350 €   |
| Tan Silk             | Tan Neurodynamics | Carro           | 2     | 2         | 2         | 3        | 4          | 4           | Espaço para CAD embutido ligado por interface neural: o condutor vinculado conjura sem a desvantagem em Direção. O CAD é vendido à parte. | 9.400 €   |
| Valdés Escolta       | Valdés            | Carro           | 2     | 3         | 4         | 2        | 3          | 2           | Blindado com isolamento antimágico de fábrica. Prof.                                                                                      | 10.600 €  |
| Van do Clube         | Oficina Kepler    | Utilitário      | 1     | 2         | 1         | 1        | 1          | 1           | Feita pelos alunos de Kepler; tem bancada e permite usar Fabricar Item e Manutenção a bordo.                                              | 10.700 €  |
| Northline Nômade     | Northline         | Utilitário      | 1     | 2         | 1         | 1        | 2          | 2           | Motor-casa para 4 pessoas, com cozinha e chuveiro.                                                                                        | 11.150 €  |
| Iyer Pronto-Resposta | Iyer              | Utilitário      | 3     | 3         | 3         | 3        | 3          | 2           | Viatura de resposta rápida, com sirene e um lança-redes montado de categoria 2. Prof.                                                     | 15.250 €  |
| Northline Carga      | Northline         | Caminhão        | 1     | 2         | 1         | 1        | 2          | 3           | Caminhão de carga autônomo; anda pelas rodovias do Canadá sem condutor.                                                                   | 19.150 €  |
| Northline Lago       | Northline         | Ônibus          | 1     | 1         | 1         | 1        | 2          | 4           | O ônibus autônomo que liga as pontes do Instituto Kepler ao centro de Toronto.                                                            | 39.050 €  |
| Ferraz Maré          | Ferraz Mobilidade | Lancha          | 3     | 1         | 1         | 3        | 1          | —           | Lancha esportiva; +1 nos testes de Direção com mar agitado.                                                                               | 8.250 €   |
| Calloway Skyhome     | Calloway          | Aerocarro       | 2     | 2         | 2         | 3        | 4          | 4           | Aerocarro familiar com autorização permanente para as faixas aéreas de Toronto e Houston.                                                 | 70.400 €  |
| Aurel Zéfiro         | Aurel Aeronáutica | Aerocarro       | 4     | 2         | 2         | 4        | 3          | 2           | Aerocarro esportivo de Toulouse. O sonho de todo aluno de Mecânica.                                                                       | 74.400 €  |
| Aurel Libélula       | Aurel Aeronáutica | Drone tripulado | 3     | 1         | 1         | 4        | 2          | 2           | Drone de resgate de um assento, com guincho que ergue uma pessoa.                                                                         | 36.000 €  |
| Iyer Vigia           | Iyer              | Helicóptero     | 2     | 3         | 3         | 2        | 3          | 2           | Helicóptero policial e de imprensa, com holofote e câmera térmica. Prof.                                                                  | 103.600 € |

**Fora da tabela.** O blindado Urso e o mecha Bogatyr, da Orlova Arsenal, não estão à venda. O exoesqueleto industrial Northline Estivador (Estrutura 2, Blindagem 1, Atuadores 3, Eletrônica 1) custa cerca de 14.000 €, e o de combate Orlova Atlas (todas as partes 3) circula só entre forças de segurança.

## 13.16 Vida sobre rodas

### Transporte público

A maioria dos estudantes não tem veículo próprio. Em Toronto, o metrô, os ônibus autônomos da Northline e o maglev levam qualquer um a qualquer lugar da Grande Toronto em menos de uma hora.

| Serviço                                          | Preço                                                       |
| ------------------------------------------------ | ----------------------------------------------------------- |
| Viagem avulsa de metrô ou ônibus                 | 3 €                                                         |
| Passe mensal de metrô e ônibus                   | 60 € (grátis para alunos dos institutos, com a carteirinha) |
| Maglev entre cidades próximas (Toronto–Montreal) | 40 €                                                        |
| Maglev intercontinental, pelos túneis submarinos | 150 €                                                       |
| Portal de passageiros da Rede Arganzo            | 2.000 € por pessoa, com reserva                             |
| Táxi autônomo                                    | 2 € por km                                                  |
| Aerotáxi                                         | 20 € por km                                                 |

Veículos de transporte público usam os valores do seu tipo, com piloto automático de categoria 4 e Eletrônica de categoria 3. Atrapalhar um deles chama a polícia em 1d4 rodadas.

### Aluguel

Locadoras alugam veículos de categoria 1 a 3 por **2% do preço base do tipo por dia**, com caução de 20% devolvida no fim. Um veículo alugado que volta avariado perde a caução e gera uma cobrança igual ao conserto; um que não volta vira um evento de Reputação negativo (Capítulo 4). Veículos aéreos só são alugados com condutor, pelo dobro do preço.

### Custos de ter um veículo

Ter um veículo custa, por mês de jogo, **1% do preço base do tipo**: energia ou baterias, seguro obrigatório, licenciamento e uma vaga. Veículos aéreos custam 2% por mês, por causa das taxas de faixa aérea. O narrador decide quando passa um mês, como no calendário do Capítulo 10.

- **Estacionar.** As residências estudantis de Kepler têm garagem para bicicletas e motos; carros pagam 30 € por mês no estacionamento da ponte.
- **Sem pagar.** Um veículo com os custos atrasados por dois meses é bloqueado remotamente pelo sistema de licenciamento: a Eletrônica corta o motor até a dívida ser paga, ou até alguém invadir o sistema (CD da Eletrônica + 5).

### Corridas e cultura automotiva

Mesmo num mundo de portais e carros autônomos, dirigir continua sendo uma paixão. A rivalidade entre Kaminari e Ferraz enche os autódromos, as corridas de hoverbike sobre o Lago Ontário lotam as margens no verão, e colecionadores pagam fortunas por carros a combustão do século XXI, restaurados peça por peça.

**Corrida.** Uma corrida é disputada em três trechos. Em cada trecho, todos os condutores fazem um teste de Direção, somando o bônus de condutor e o bônus de Controle. O maior resultado ganha 1 ponto no trecho; quem tirar menos de 12 perde o controle e sai do trecho seguinte. Quem tiver mais pontos no fim vence; empates vão para um quarto trecho. Uma corrida legal tem prêmio de 100 a 2.000 €, conforme o porte; um racha ilegal paga o dobro e, se a polícia chegar, vira uma perseguição (seção 13.8).

## 13.17 Exemplo de perseguição

Dorottya, Caio e Ilya fogem do laboratório clandestino dos Kessler num Northline Commuter alugado. Um capanga da família sai atrás deles num Valdés Escolta.

**Os veículos.**

|                                  | Northline Commuter                        | Valdés Escolta                    |
| -------------------------------- | ----------------------------------------- | --------------------------------- |
| **Condutor**                     | Dorottya, Direção 4                       | Capanga, Direção 6                |
| **Bônus de condutor**            | 2 (Direção) + 1 (piloto automático 2) = 3 | 2 + 1 (piloto automático 2) = 3   |
| **Defesa**                       | 12 + 1 (Controle 2) + 3 = 16              | 12 + 1 (Controle 2) + 3 = 16      |
| **Deslocamento**                 | 23 m (Motor 2) + 4,5 m = 27,5 m           | 23 m (Motor 2) + 4,5 m = 27,5 m   |
| **PV e Blindagem**               | 25 PV (Estrutura 1), Blindagem 17         | 42 PV (Estrutura 3), Blindagem 37 |
| **Bônus de Controle em Direção** | +2                                        | +2                                |
| **CD para invadir**              | 17 (Eletrônica 1)                         | 21 (Eletrônica 3)                 |

A perseguição começa na zona **Próximo**. Ilya, no banco de trás, tem Programação 10.

**Rodada 1.** Os dois condutores disputam a zona. Dorottya tira 9 + 4 + 2 = 15; o capanga, 12 + 6 + 2 = 20. Ele vence e encosta: zona **Colado**. Todas as Defesas recebem −3.

**Rodada 2.** Ilya tenta invadir o Escolta com uma ação completa: 8 + 10 = 18, contra CD 21. Falha. O capanga usa a ação primária para colidir: 14 + 6 + 2 = 22 contra a Defesa 13 do Commuter (16 − 3). Acerta. O Commuter sofre metade dos PV máximos do Escolta, 21 de dano, menos 17 de Blindagem: perde 4 PV. O Escolta sofre 11 de impacto, todo absorvido pela Blindagem de 37. Dorottya gastou a rodada segurando o carro na pista e não disputou a zona.

**Rodada 3.** Ilya tenta de novo: 14 + 10 = 24. Ele escolhe **Cortar o motor**: o Deslocamento do Escolta cai para 0 até o fim do próximo turno do capanga. Um veículo parado não disputa a zona, então Dorottya se afasta sem teste: zona **Próximo**.

**Rodada 4.** O motor do Escolta volta. O Commuter não tem motor psiônico, então Dorottya não tem turbo e disputa a zona só com a perícia: 16 + 4 + 2 = 22, contra 11 + 6 + 2 = 19 do capanga. Zona **Distante**. Agora só ataques com alcance de 12 m ou mais atingem sem penalidade, e todas as Defesas recebem +3.

**Rodada 5.** O capanga precisa vencer para não perder o carro de vista: 7 + 6 + 2 = 15. Dorottya tira 13 + 4 + 2 = 19. Zona **Fora de Alcance**: a perseguição termina, e o grupo some no trânsito de Toronto.

**Depois da cena.** O Commuter terminou com 21 de 25 PV, sem avaria. Mas é alugado: a locadora vai notar o amassado na lataria, e a caução de 20% não volta.
