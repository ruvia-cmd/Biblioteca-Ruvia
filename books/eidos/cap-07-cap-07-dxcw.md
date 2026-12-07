## 7.1 Como programar uma magia

No mundo de _Eidos_, magia moderna é código. O mago descreve, numa linguagem arcana, qual substância quer reescrever e de que jeito, e o CAD transforma esse código em ondas de psions. Em jogo, toda magia é montada com **Pontos de Programação (PP)** e segue sempre os mesmos seis passos, em qualquer categoria.

1. **Categoria.** Define o tipo de impacto da magia, a ficha que ela gera, os PP base e os núcleos e o eixo exclusivos disponíveis (seções 7.5 e 7.6). Uma magia pode ter mais de uma categoria (seção 7.9).
2. **Núcleos, a substância.** Um ou mais núcleos: os 12 universais, os exclusivos da categoria, o da família de casta ou o familiar (seção 7.2).
3. **Eixos, o verbo.** Os 7 eixos universais e o eixo exclusivo da categoria, cada um de −10 a +10 ou Nulo (seção 7.3).
4. **Ficha.** A combinação de núcleos e eixos gera, sem nenhuma escolha subjetiva, os atributos da magia (seção 7.4).
5. **Ajustes manuais.** Com os PP que sobraram, o mago ajusta a ficha: mais dados, mais alcance, mais alvos, outra duração (seção 7.7).
6. **Descrição.** O jogador escreve o que a magia faz, dentro do que a ficha permite, e o narrador aprova (seção 7.14).

O sistema é **determinístico**: dois magos que nunca se viram e escolhem os mesmos núcleos, na mesma ordem, com os mesmos eixos, chegam à mesma magia, com os mesmos números. É por isso que o conhecimento se acumula: grimórios, aulas e famílias ensinam combinações que funcionam, e um mago experiente sabe atalhos que um calouro não sabe.

### PP disponíveis

Os PP disponíveis para montar uma magia são:

**PP base da categoria + nível + Programação**

com estes acréscimos e descontos:

| Situação                                | Efeito nos PP disponíveis                             |
| --------------------------------------- | ----------------------------------------------------- |
| Psiprojetor do CAD (Capítulo 6)         | +0 a +4, conforme o modelo                            |
| Módulos Amplificador de PP (Capítulo 6) | +1, +2 ou +3                                          |
| Magia de ação completa                  | + Programação                                         |
| Magia espiritual                        | + Sensitividade                                       |
| Estudo de Programação no interlúdio     | +1 até o próximo interlúdio                           |
| Magia passiva                           | −3                                                    |
| CAD Especializado                       | O total é dobrado, e a sobrecarga de psions soma mais |

Os PP são um limite de complexidade, não um recurso que se gasta: um mago pode programar quantas magias quiser, cada uma com até o seu total de PP. Uma magia comprada, copiada ou programada para um CAD melhor só compila se couber nos PP de quem vai conjurá-la naquele CAD.

### Custo em PS

Conjurar uma magia custa **a metade dos PP gastos nela (arredondada para cima), mais 1 PS por núcleo além do primeiro**. Fora de uma situação de pressão (combate, perseguição, furtividade, prova cronometrada, negociação tensa), o custo cai pela metade de novo, arredondado para baixo, com mínimo de 1. No CAD Especializado, o custo é 1 PS por PP gasto.

### Programar no interlúdio

Programar magias novas é uma ação de interlúdio que custa **2 Recursos** e cria uma magia. Na mesma ação, cada magia extra custa **+1 Recurso**: duas magias custam 3 Recursos, três custam 4, e assim por diante. Para colocar uma magia nova num CAD cheio, o mago apaga uma antiga ou usa outro CAD.

Reprogramar uma magia existente, mudando qualquer coisa nela, conta como criar uma magia nova.

## 7.2 Núcleos

O núcleo é a **substância** da magia: aquilo cujo Eidos está sendo reescrito. Cada núcleo tem seis valores base, que são o ponto de partida da ficha, e um tipo de dano natural.

### Os 12 núcleos universais

Dos treze elementos do livro base, doze viram núcleos universais, que qualquer mago pode usar. O Espírito fica reservado ao familiar.

| Núcleo       | Dano | Alcance | Área | Chance de efeito | Duração | Tipo natural |
| ------------ | ---- | ------- | ---- | ---------------- | ------- | ------------ |
| Fogo         | 1d6  | 9 m     | 2    | 50%              | 0       | Ígneo        |
| Água         | 1d4  | 9 m     | 3    | 10%              | 1       | Concussivo   |
| Ar           | 1d4  | 18 m    | 4    | 20%              | 0       | Cinético     |
| Terra        | 1d8  | 6 m     | 2    | 15%              | 2       | Concussivo   |
| Eletricidade | 1d6  | 12 m    | 1    | 40%              | 0       | Elétrico     |
| Metal        | 1d8  | 6 m     | 1    | 15%              | 0       | Cortante     |
| Gelo         | 1d6  | 9 m     | 2    | 35%              | 1       | Glacial      |
| Madeira      | 1d6  | 6 m     | 2    | 20%              | 2       | Perfurante   |
| Luz          | 1d6  | 18 m    | 1    | 30%              | 0       | Vaporizante  |
| Trevas       | 1d4  | 12 m    | 3    | 30%              | 1       | Mental       |
| Vida         | 1d4  | 6 m     | 1    | 25%              | 1       | Viral        |
| Morte        | 1d6  | 6 m     | 1    | 40%              | 1       | Pútrido      |

A área está em células e a duração em rodadas de efeito.

### Núcleos exclusivos das categorias

Cada categoria libera núcleos próprios, que só podem ser usados em magias daquela categoria. Mente e Corpo aparecem em mais de uma categoria, com significados diferentes em cada uma.

| Núcleo      | Categorias                           | Dano | Alcance | Área | Chance | Duração | Tipo natural | O que é                                |
| ----------- | ------------------------------------ | ---- | ------- | ---- | ------ | ------- | ------------ | -------------------------------------- |
| Lâmina      | Combate                              | 1d8  | 6 m     | 1    | 20%    | 0       | Cortante     | Fio e corte                            |
| Impacto     | Combate                              | 2d6  | 3 m     | 2    | 20%    | 0       | Concussivo   | Força bruta                            |
| Barreira    | Defesa                               | 2d6  | 3 m     | 2    | 10%    | 2       | Concussivo   | Bloqueio                               |
| Reflexo     | Defesa                               | 1d6  | 6 m     | 1    | 30%    | 1       | Cinético     | Devolver o que recebe                  |
| Regeneração | Restauração                          | 2d6  | 3 m     | 1    | 20%    | 2       | Viral        | Reconstituir partes perdidas           |
| Reparo      | Restauração                          | 2d6  | 3 m     | 1    | 15%    | 1       | Cinético     | Objetos e máquinas                     |
| Salto       | Mobilidade                           | 1d4  | 24 m    | 1    | 30%    | 0       | Etéreo       | Deslocamento instantâneo, só em metros |
| Levitação   | Mobilidade                           | 1d6  | 12 m    | 2    | 25%    | 1       | Concussivo   | Voo e controle de queda                |
| Clima       | Ambiente                             | 1d4  | 18 m    | 4    | 20%    | 2       | Glacial      | Chuva, vento, neblina, pressão         |
| Terreno     | Ambiente                             | 1d6  | 9 m     | 4    | 15%    | 3       | Concussivo   | Relevo, solo, vegetação                |
| Visão       | Ilusão                               | 1d4  | 18 m    | 2    | 30%    | 1       | Mental       | Enganar os olhos                       |
| Audição     | Ilusão                               | 1d4  | 12 m    | 3    | 30%    | 1       | Sônico       | Enganar os ouvidos                     |
| Tato        | Ilusão                               | 1d4  | 3 m     | 1    | 30%    | 1       | Mental       | Enganar a pele                         |
| Paladar     | Ilusão                               | 1d4  | 1 m     | 1    | 30%    | 1       | Mental       | Enganar a boca                         |
| Olfato      | Ilusão                               | 1d4  | 9 m     | 3    | 30%    | 1       | Mental       | Enganar o nariz                        |
| Mente       | Controle, Aprimoramento, Comunicação | 1d4  | 9 m     | 1    | 35%    | 1       | Mental       | Vontades e pensamentos                 |
| Corpo       | Controle, Aprimoramento              | 1d6  | 6 m     | 1    | 30%    | 1       | Concussivo   | Músculos e movimentos                  |
| Linguagem   | Comunicação                          | 1d4  | 12 m    | 1    | 20%    | 2       | Mental       | Tradução e fala                        |
| Sinal       | Comunicação                          | 1d4  | 30 m    | 1    | 20%    | 1       | Elétrico     | Redes e aparelhos                      |
| Forma       | Utilitário                           | 1d4  | 3 m     | 1    | 20%    | 2       | Cortante     | Aparência, formato e tamanho           |
| Sentidos    | Utilitário                           | 1d4  | 3 m     | 1    | 20%    | 1       | Químico      | Sabor, cheiro e textura reais          |
| Ordem       | Utilitário                           | 1d4  | 6 m     | 3    | 15%    | 1       | Cinético     | Limpar, organizar, arrumar             |

### Núcleos de casta e o familiar

- **Núcleo de casta.** Cada família de casta tem um núcleo exclusivo, que os membros dela usam em magias de qualquer categoria, sem custo extra. Os valores dos 41 núcleos de casta estão no Capítulo 5.
- **Familiar.** Um mago com familiar pode usá-lo como núcleo. Toda magia que usa o familiar é uma magia espiritual (seção 7.9). Os valores de cada familiar estão no Capítulo 9.

Para criar núcleos novos, de uma família inventada pela mesa ou de um familiar, o narrador usa o **poder total**:

**Poder = dados × faces ÷ 2 + alcance ÷ 3 + área × 2 + chance ÷ 5 + duração × 3**

Os núcleos universais têm poder entre 11 e 21. Um núcleo de casta pode ter até **22**; o de um familiar, até **44**.

### Mais de um núcleo

Uma magia pode ter vários núcleos, e a ordem importa. Com N núcleos, o 1º pesa N, o 2º pesa N − 1, e assim por diante até o último, que pesa 1. Núcleos repetidos somam os pesos. Os valores base da magia são a **média ponderada** dos núcleos, e o **núcleo dominante** é o de maior peso total.

> _Exemplo:_ Fogo, Água, Ar e Fogo, nessa ordem. Os pesos são 4, 3, 2 e 1, então o Fogo pesa 5, a Água 3 e o Ar 2. O alcance base é (9 × 5 + 9 × 3 + 18 × 2) ÷ 10 = 10,8 m. O Fogo é o dominante.

O primeiro núcleo é grátis. Cada núcleo além dele custa **1 PP** e **+1 PS** na conjuração.

**O Éter.** Doze núcleos universais com exatamente o mesmo peso formam o Éter. Sem o núcleo de casta dos Pendragon, essa programação colapsa e a magia não funciona.

## 7.3 Eixos

Os eixos são o **verbo** da magia: o que ela faz com a substância. Toda magia tem os sete eixos universais, mesmo os que ficam em 0. Cada categoria tem também um eixo exclusivo.

### Escala e Nulo

Cada eixo vai de **−10 a +10**. Além da escala existe o estado **Nulo**, que é diferente de 0: o 0 mantém a propriedade como ela é, e o Nulo a remove por completo. Temperatura 0 não muda o calor de nada; Temperatura Nula leva ao zero absoluto. A Liberação não tem Nulo.

### Custo

Os eixos são comprados em graus:

| Valor no eixo | Custo  |
| ------------- | ------ |
| 0             | grátis |
| ±1 a ±3       | 1 PP   |
| ±4 a ±6       | 2 PP   |
| ±7 a ±9       | 3 PP   |
| ±10           | 4 PP   |
| Nulo          | 3 PP   |

Os eixos exclusivos das categorias seguem a mesma tabela. Quase todos vão de 0 a +10; só a Precisão (Mobilidade) aceita valores negativos.

### O que cada eixo faz

| Eixo         | Negativo                                                | 0                             | Positivo                                          | Nulo                              |
| ------------ | ------------------------------------------------------- | ----------------------------- | ------------------------------------------------- | --------------------------------- |
| Temperatura  | Esfria                                                  | Mantém                        | Aquece                                            | Zero absoluto                     |
| Densidade    | Mais rarefeito (ver marcos)                             | Líquido                       | Mais compacto (ver marcos)                        | Sem matéria: energia pura         |
| Peso         | Mais leve                                               | Mantém                        | Mais pesado                                       | Sem peso                          |
| Movimento    | Para longe do conjurador                                | Segue a física                | Para perto do conjurador                          | Imóvel                            |
| Velocidade   | Desacelera                                              | Mantém                        | Acelera                                           | Sem velocidade                    |
| Estabilidade | Fantasia: misticismo, espíritos, bênçãos e maldições    | Física real, sem os materiais | Ficção científica: dados, redes, matéria estranha | Surreal: paradoxos e o impossível |
| Liberação    | Transmutação: absorve, destrói ou converte o que existe | Manipulação do que já existe  | Invocação: cria do nada, com psions               | —                                 |

**Movimento e Velocidade.** Quando o Movimento é Nulo e a Velocidade não é 0, a Velocidade passa a falar das partículas da substância: agitação, vibração, correntes de elétrons.

**Os Domínios do livro base** continuam existindo dentro dos eixos: Invocação, Manipulação e Transmutação são as três faixas da Liberação, e a Emanação vive no Movimento negativo.

### Marcos da Densidade

| Densidade | Estado da substância |
| --------- | -------------------- |
| −10 a −7  | Plasma               |
| −6 a −3   | Gás                  |
| −2 a +2   | Líquido              |
| +3 a +6   | Sólido               |
| +7 a +9   | Hiperdenso           |
| +10       | Condensado           |
| Nulo      | Sem matéria          |

### Eixos exclusivos

| Categoria     | Eixo         | O que mede                                                                           |
| ------------- | ------------ | ------------------------------------------------------------------------------------ |
| Combate       | Penetração   | Cada ponto ignora 1 de RD do alvo; em +10, ignora toda a RD                          |
| Defesa        | Dureza       | +1 de RD a cada 2 pontos                                                             |
| Restauração   | Profundidade | Remove 1 condição a cada 3 pontos; em +10, reconstitui membros e órgãos              |
| Mobilidade    | Precisão     | Desvio no destino: (10 − Precisão)% da distância; negativo torna o destino aleatório |
| Ambiente      | Intensidade  | CD dos testes de terreno e exposição: 10 + Intensidade + metade da Temperatura       |
| Ilusão        | Coerência    | A ilusão aguenta 1 + Coerência interações antes de exigir novo teste                 |
| Controle      | Firmeza      | +1 na CD para se libertar a cada 2 pontos                                            |
| Aprimoramento | Sobrecarga   | +1 de bônus por ponto; o alvo sofre 1 de dano por ponto quando a magia termina       |
| Comunicação   | Clareza      | Banda: palavras (0 a 2), imagens (3 a 5), emoções (6 a 8), memórias (9 e 10)         |
| Utilitário    | Fidelidade   | +1 no teste de perícia ligado ao resultado a cada 2 pontos                           |

## 7.4 Do núcleo à ficha

Toda ficha é calculada da mesma forma, atributo por atributo:

**Valor final = (base dos núcleos + modificador do eixo responsável) × multiplicadores dos outros eixos**

- **Base.** A média ponderada dos núcleos (seção 7.2).
- **Modificador.** Cada atributo tem um eixo responsável, que soma ou subtrai um valor fixo.
- **Multiplicadores.** Os outros eixos multiplicam o resultado. Todo multiplicador começa em 1, e o produto nunca fica abaixo de 0,1.
- **Arredondamento.** Arredonde para o inteiro mais próximo, nunca abaixo de 1 dado, 1 célula e 1% de chance. As faces são sempre um número par (mínimo 2). O alcance pode chegar a 0, que é toque.
- **Ajustes.** Só depois disso entram os ajustes manuais (seção 7.7).

Cada categoria usa os eixos de um jeito próprio, descrito na ficha dela. O Combate é o caso mais completo, e serve de referência para todos os outros.

### Combate: modificadores

| Atributo            | Eixo responsável | Modificador                                                                       | Se o eixo for Nulo |
| ------------------- | ---------------- | --------------------------------------------------------------------------------- | ------------------ |
| Dados               | Peso             | +1 a cada 7 pontos (+1 em 7 a 10)                                                 | −2                 |
| Faces               | Velocidade       | +2 a cada 7 pontos                                                                | −4                 |
| Alcance             | Movimento        | +1,5 m por ponto, positivo ou negativo                                            | Toque              |
| Área                | Densidade        | Gasoso (−3 ou menos): +1 a cada 2 pontos; sólido (+3 ou mais): −1 a cada 4 pontos | +2                 |
| Chance de efeito    | Liberação        | +3% por ponto (negativo subtrai)                                                  | —                  |
| Duração dos efeitos | Estabilidade     | +1 rodada a cada 3 pontos, positivo ou negativo                                   | +1                 |
| Dano fixo           | Temperatura      | +1 a cada 2 pontos, positivo ou negativo                                          | +5                 |

### Combate: multiplicadores

| Eixo         | Positivo                                                                               | Negativo                                                     |
| ------------ | -------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Peso         | Alcance × (1 − 0,03 por ponto)                                                         | Alcance × (1 + 0,02 por ponto); dados × (1 − 0,02 por ponto) |
| Velocidade   | Alcance × (1 + 0,03 por ponto); dados × (1 − 0,02 por ponto)                           | Duração × (1 + 0,05 por ponto); faces × (1 − 0,02 por ponto) |
| Movimento    | Dados × (1 − 0,05 por ponto); faces × (1 − 0,02 por ponto); área × (1 + 0,1 por ponto) | O mesmo que o positivo                                       |
| Densidade    | Dados × (1 + 0,03 por ponto); alcance × (1 − 0,02 por ponto)                           | Área × (1 + 0,05 por ponto); dados × (1 − 0,03 por ponto)    |
| Temperatura  | Chance × (1 + 0,04 por ponto)                                                          | Duração × (1 + 0,05 por ponto)                               |
| Estabilidade | Chance × (1 + 0,02 por ponto)                                                          | O mesmo que o positivo                                       |
| Liberação    | Dados × (1 + 0,03 por ponto); alcance × (1 − 0,02 por ponto)                           | Área × (1 + 0,05 por ponto); dados × (1 − 0,03 por ponto)    |

Eixos Nulos não aplicam multiplicadores, com duas exceções: Temperatura Nula multiplica a duração por 1,5, e Estabilidade Nula multiplica a chance por 1,5.

### Um cálculo do começo ao fim

Uma magia de Combate com o núcleo **Metal** e os eixos Densidade +4, Velocidade +7, Peso −3 e Movimento −6. Os eixos custam 2 + 3 + 1 + 2 = **8 PP**.

| Atributo | Base | Modificador        | Multiplicador                    | Resultado  |
| -------- | ---- | ------------------ | -------------------------------- | ---------- |
| Dados    | 1    | Peso −3: +0        | 0,94 × 0,86 × 0,70 × 1,12 = 0,63 | 1 (mínimo) |
| Faces    | 8    | Velocidade +7: +2  | Movimento: 0,88                  | 8,8 → 8    |
| Alcance  | 6 m  | Movimento −6: +9 m | 1,06 × 1,21 × 0,92 = 1,18        | 18 m       |
| Área     | 1    | Densidade +4: −1   | Movimento: 1,6                   | 1 (mínimo) |
| Chance   | 15%  | Liberação 0: +0    | 1                                | 15%        |

O resultado é um projétil metálico sólido, leve, rápido e lançado para longe: **1d8 Perfurante, 18 m, 1 célula, 15% de chance de efeito**, por 8 PP. Os eixos definiram o que a magia é; daqui em diante, o mago usa os PP que sobraram para torná-la forte.

## 7.5 As categorias (1 a 5)

Cada categoria tem um **atributo focal**, que é o que ela faz de mais importante. Fora do Combate e da Restauração, o focal tem um **valor** (que sobe com PP) e uma **unidade** (que sobe em passos, seção 7.7). As fichas abaixo trazem a fórmula de cada atributo; os números entre colchetes são os ajustes manuais.

### 1. Combate (PP base 4)

Causar dano e aplicar os efeitos dos tipos de dano. É a única categoria com dano direto na ficha.

- **Ficha:** tipo de dano, acerto, dano, alcance, área, alvos, chance de efeito, duração dos efeitos, Penetração e registro. As fórmulas estão na seção 7.4.
- **Núcleos exclusivos:** Lâmina e Impacto. **Eixo exclusivo:** Penetração.
- **Registro:** a Estabilidade diz como o ataque se apresenta: místico (−), físico (0), tecnológico (+) ou surreal (Nulo).
- **Resistência:** magias de alvo único usam o teste de acerto de Psiônica; o alvo só resiste aos efeitos. Contra magias de área, resistir reduz o dano à metade (Capítulo 4).
- **Duração:** o ataque acontece uma vez; a duração vale só para os efeitos que ele deixa.

| Atributo            | Como se calcula                         | Na prática                                                                                           |
| ------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Tipo de dano        | Tabela da seção 7.10                    | Define a resistência ou vulnerabilidade que o alvo usa e quais efeitos a magia pode aplicar          |
| Acerto              | Teste de Psiônica + bônus do compilador | Contra a Defesa do alvo, em magias de alvo único; se errar, a magia não causa nada                   |
| Dano                | Dados × faces + dano fixo (seção 7.4)   | Os PV que o alvo perde, antes de RD e resistências                                                   |
| Alcance             | Base + Movimento                        | Até onde o mago consegue mirar; 0 é toque, e o alvo precisa estar ao alcance da mão                  |
| Área                | Base + Densidade                        | Quantas células contíguas a magia atinge a partir do ponto de impacto; com 1, só o alvo              |
| Alvos               | 1 + ajustes                             | Quantos pontos de impacto diferentes a mesma conjuração tem; cada um recebe a área inteira           |
| Chance de efeito    | Base + Liberação                        | Testada uma vez, na criação; se passar, o efeito do tipo de dano acontece em todo acerto             |
| Duração dos efeitos | Base + Estabilidade                     | Por quantas rodadas os efeitos que dependem de duração continuam agindo depois do golpe              |
| Penetração          | Eixo exclusivo                          | Quanto da RD do alvo o dano ignora; armaduras e barreiras físicas deixam de proteger                 |
| Registro            | Estabilidade                            | Como o ataque aparece e o que o detecta: um raio místico, um disparo de dados ou um golpe impossível |

### 2. Defesa (PP base 5)

Proteger pessoas, objetos e lugares com barreiras.

| Atributo                            | Como se calcula                                                                                                                                        | Na prática                                                                                                         |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| Integridade (PV da barreira)        | (dados × faces dos núcleos + Peso) × multiplicadores [+3 por PP]                                                                                       | Quanto dano a barreira absorve antes de cair; todo ataque contra quem está protegido acerta a barreira primeiro    |
| Multiplicadores da Integridade      | Densidade positiva × (1 + 0,05 por ponto); negativa × (1 − 0,04 por ponto); Peso Nulo × 0,5; Liberação 0 × 1,25 (reforça o que existe), negativa × 1,1 | Barreiras sólidas e reforços do que já existe aguentam mais; barreiras de névoa ou sem peso aguentam menos         |
| Cobertura (unidade)                 | pessoal → grupo → sala → prédio → quarteirão → bairro                                                                                                  | O tamanho do que fica dentro da proteção: só o conjurador, o grupo ao redor, um cômodo inteiro, um bairro          |
| RD                                  | metade da Dureza + 1 a cada 4 pontos de Densidade positiva [+1 por 2 PP]                                                                               | Subtraído de cada golpe antes de chegar à Integridade; contra muitos ataques fracos, vale mais que Integridade     |
| Regeneração                         | 2 de Integridade por rodada por ponto de Velocidade positiva                                                                                           | No início de cada rodada, a barreira se reconstrói nesse valor, até o máximo                                       |
| Proteção térmica                    | Temperatura positiva: resistência igual ao valor contra Ígneo; negativa: contra Glacial; Nula: contra os dois, total                                   | Quem está dentro reduz o dano daquele tipo e aguenta incêndios, nevascas ou o vácuo frio                           |
| Reflexo                             | Com o núcleo Reflexo, a barreira devolve ao atacante 50% do dano × (peso do Reflexo ÷ peso total)                                                      | Parte de cada golpe recebido volta para quem atacou, como dano do mesmo tipo                                       |
| O que bloqueia (Densidade)          | Gás: gases, venenos e partículas; líquido: líquidos e impactos leves; sólido: impactos e projéteis; hiperdenso: toda matéria; Nulo: só energia e magia | O que não atravessa a barreira; o resto passa como se ela não existisse                                            |
| Contra o quê protege (Estabilidade) | −: espíritos, maldições e efeitos mentais; 0: matéria e energia comuns; +: radiação, sinais e invasão digital; Nulo: conceitos e paradoxos             | Que tipo de ameaça a barreira reconhece; uma barreira física não para um espírito, e uma mística não para uma bala |
| Repulsão (Movimento)                | −: empurra quem toca; +: prende quem toca                                                                                                              | O que acontece com quem encosta na barreira: é jogado para trás ou fica grudado nela                               |
| Origem (Liberação)                  | +: cria uma barreira nova; 0: reforça algo que existe, como uma parede ou a pele; −: converte o ambiente em barreira                                   | De onde a proteção vem: um domo de luz do nada, uma parede comum que vira aço, o chão que se ergue                 |

Não há teste de resistência: quem quiser atravessar ataca a Integridade. **Núcleos exclusivos:** Barreira e Reflexo. **Eixo exclusivo:** Dureza.

### 3. Restauração (PP base 5)

Curar seres vivos e consertar objetos.

| Atributo                      | Como se calcula                                                                                                                                               | Na prática                                                                                                             |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Restauração                   | dados = base + 1 a cada 7 pontos de Peso (Nulo: −1); faces = base + 2 a cada 7 pontos de Velocidade (Nulo: −2) [+1 dado por 3 PP; +2 faces por 1 PP por dado] | Os PV que o alvo recupera, ou a Integridade que um objeto recupera, sem passar do máximo                               |
| Alcance                       | base + 1,5 m por ponto de Movimento (Nulo: toque) [+3 m por PP]                                                                                               | A distância até o ferido; com toque, o mago precisa chegar até ele                                                     |
| Alvos                         | 1 [+1 por PP]                                                                                                                                                 | Quantas pessoas ou objetos recebem a cura inteira na mesma conjuração                                                  |
| Área                          | Só com Densidade gasosa: área base + metade da Densidade                                                                                                      | Uma névoa curativa: todos os aliados nas células recebem a cura, sem contar como alvos                                 |
| Condições removidas           | 1 a cada 3 pontos de Profundidade; em +10, todas, e reconstitui membros e órgãos                                                                              | Quantas condições negativas (Sangramento, Envenenado, Necrose…) o alvo perde, escolhidas por ele                       |
| Cauterização (Temperatura)    | +: remove Sangramento; −: remove Incendiar; Nula: remove os dois                                                                                              | Além das condições da Profundidade, essa condição acaba na hora                                                        |
| O que restaura (Estabilidade) | −: PS, espírito e maldições; 0: tecido e matéria; +: CADs, máquinas e dados; Nulo: desfaz um acontecimento recente                                            | O que a cura devolve: PS em vez de PV, um CAD sobrecarregado, um arquivo apagado ou um vaso que nunca chegou a quebrar |
| Modo (Liberação)              | +: cria tecido ou matéria nova; 0: acelera a recuperação natural; −: transmuta o dano em matéria saudável                                                     | Como a cura aparece: carne crescendo do nada, a ferida fechando rápido, o ferimento virando pele lisa                  |

Com duração acima de instantânea, a cura se repete no início de cada rodada, com metade dos dados. Alvos voluntários não fazem teste. **Núcleos exclusivos:** Regeneração e Reparo. **Eixo exclusivo:** Profundidade.

### 4. Mobilidade (PP base 5)

Deslocar pessoas e objetos: voo, velocidade, saltos, convocação e teleporte. Dura até o alvo chegar ao destino.

| Atributo              | Como se calcula                                                                                                                                                                                     | Na prática                                                                                                   |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Distância             | (alcance base + 2 por ponto de Movimento) × multiplicadores [+10 por PP]                                                                                                                            | A distância máxima que o alvo percorre; ele pode parar antes                                                 |
| Multiplicadores       | Velocidade positiva × (1 + 0,05 por ponto); Peso positivo × (1 − 0,03 por ponto)                                                                                                                    | Ir mais rápido leva mais longe; levar mais peso encurta a viagem                                             |
| Unidade               | metro → quilômetro → megâmetro (1.000 km) → gigâmetro                                                                                                                                               | A escala da viagem: atravessar uma sala, a cidade, um continente ou o planeta                                |
| Tempo de trânsito     | Velocidade de 20 km/h × 1,5 elevado à Velocidade. Instantâneo com o núcleo Espaço (família Arganzo) ou com o Salto, este só em metros. Movimento Nulo ancora o alvo; Velocidade Nula o deixa parado | Quanto tempo o trajeto leva; voando a 20 km/h, 10 km levam meia hora, e com Espaço levam zero                |
| Passageiros           | 1 a cada 2 pontos de Peso positivo [+1 por PP]                                                                                                                                                      | Quantas pessoas viajam junto com o alvo                                                                      |
| Carga                 | 100 kg × (1 + Peso positivo); Peso Nulo: sem limite                                                                                                                                                 | O peso total que pode ir junto, de mochilas a um carro                                                       |
| Desvio no destino     | (10 − Precisão)% da distância; Precisão negativa: destino aleatório dentro da distância                                                                                                             | A que distância do ponto desejado o alvo chega; o narrador escolhe a direção do erro                         |
| Modo (Movimento)      | −: envia para longe; 0: desloca pela rota escolhida; +: convoca até o conjurador                                                                                                                    | Quem vai para onde: o alvo é mandado embora, viaja pelo caminho que o mago traça, ou é puxado até ele        |
| Meio (Estabilidade)   | −: plano astral; 0: espaço físico; +: redes e sinais; Nulo: caminhos impossíveis                                                                                                                    | Por onde o alvo passa: pelo plano astral, pelo ar, digitalizado por cabos, ou por um corredor que não existe |
| Atravessa (Densidade) | Gás: frestas; Nulo: paredes e matéria                                                                                                                                                               | O que deixa de ser obstáculo no caminho                                                                      |
| Veículo (Liberação)   | +: cria um veículo, portal ou montaria; 0: move o próprio alvo; −: troca de lugar com algo no destino                                                                                               | A forma da viagem: um portal se abre, o alvo voa sozinho, ou ele e uma pedra no destino trocam de lugar      |

Alvos involuntários resistem com Fortitude. **Núcleos exclusivos:** Salto e Levitação. **Eixo exclusivo:** Precisão.

### 5. Ambiente (PP base 4)

Alterar clima, terreno e as condições de um lugar.

| Atributo                | Como se calcula                                                                                                 | Na prática                                                                                                                      |
| ----------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Área                    | (área base × 2 + metade da Densidade; Nula: +2) × multiplicadores [+10 por PP]                                  | Quantas unidades de espaço mudam; tudo dentro delas sofre a alteração                                                           |
| Multiplicadores         | Densidade negativa × (1 + 0,05 por ponto); positiva × (1 − 0,03 por ponto)                                      | Fenômenos gasosos se espalham mais; terreno sólido cobre menos espaço                                                           |
| Unidade                 | células → quarteirões → bairros → cidades → regiões                                                             | A escala: um corredor alagado, uma tempestade sobre o bairro, uma cidade sob neblina                                            |
| Intensidade             | CD 10 + Intensidade + metade da Temperatura para terreno difícil e exposição; Intensidade 0 é branda, sem teste | O quão perigoso o lugar fica: quem atravessa ou fica exposto testa contra essa CD ou sofre o efeito                             |
| Temperatura             | Muda a temperatura do lugar em 5 °C por ponto; Nula: zero absoluto                                              | O calor ou o frio que todos ali sentem; extremos causam exposição pela Intensidade                                              |
| Gravidade local         | 1 g + 0,1 g por ponto de Peso; Nulo: 0 g                                                                        | Em gravidade alta, tudo pesa e anda devagar; em 0 g, nada fica no chão                                                          |
| Correntes (Movimento)   | −: se afastam do conjurador; +: convergem para ele; Nulo: ar e água imóveis                                     | Para onde o vento, a água e a fumaça correm; útil para dispersar gás ou juntar destroços                                        |
| Mudança (Velocidade)    | +: instantânea; 0: em poucas rodadas; −: gradual, ao longo da cena; Nula: congelada                             | Quanto tempo os outros têm para reagir antes de o lugar estar transformado                                                      |
| Estado (Densidade)      | O estado do terreno e do ar pelos marcos da Densidade; Nulo: vácuo                                              | O que o chão e o ar viram: lama, névoa, gelo, rocha ou vazio                                                                    |
| Registro (Estabilidade) | −: zona sagrada ou amaldiçoada; 0: físico; +: campo eletromagnético ou interferência; Nulo: ambiente surreal    | O tipo de lugar que surge: um santuário, uma tempestade comum, uma zona onde aparelhos falham, uma sala com escadas impossíveis |
| Origem (Liberação)      | +: cria o fenômeno; 0: altera o que existe; −: remove ou absorve, como secar um lago                            | Se o mago faz chover, desvia a chuva que já cai, ou some com ela                                                                |

Quem está na área resiste aos efeitos com Reflexos ou Fortitude. **Núcleos exclusivos:** Clima e Terreno. **Eixo exclusivo:** Intensidade.

## 7.6 As categorias (6 a 10)

### 6. Ilusão (PP base 5)

Enganar sentidos, mentes e máquinas.

| Atributo                | Como se calcula                                                                                                                             | Na prática                                                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Convicção               | CD 10 + Psiônica + metade da Estabilidade (Nula: +4) [+1 por 2 PP]                                                                          | A CD que alguém precisa vencer para perceber que é ilusão; enquanto não vencer, age como se fosse real                          |
| Escala (unidade)        | objeto → pessoa → sala → prédio → quarteirão                                                                                                | O tamanho do que a ilusão mostra ou esconde: um anel, um disfarce, uma sala inteira, um prédio que não existe                   |
| Sentidos                | Um sentido por núcleo de sentido (Visão, Audição, Tato, Paladar, Olfato). Sem nenhum, a magia não engana ninguém                            | Por onde a ilusão é percebida; um sentido que ela não engana dá +1 vantagem para desacreditar                                   |
| Alcance                 | base + 1 m por ponto de Movimento [+3 m por PP]                                                                                             | A que distância do mago a ilusão pode aparecer                                                                                  |
| Coerência               | Aguenta 1 + Coerência interações antes de exigir novo teste                                                                                 | Quantas vezes alguém pode tocar, conversar ou testar a ilusão antes de ganhar outra chance de desacreditá-la                    |
| Substância (Peso)       | Peso positivo: resiste a 5 kg de pressão por ponto; senão, é atravessável                                                                   | Se dá para apoiar a mão, sentar ou bater nela sem atravessar                                                                    |
| Animação (Movimento)    | −: se afasta; 0: se move livremente; +: se aproxima; Nulo: parada                                                                           | Como a ilusão se mexe: uma horda que foge, um guarda que patrulha, um monstro que avança, uma pintura imóvel                    |
| Dinamismo (Velocidade)  | Positiva: reage em tempo real; Nula: estática                                                                                               | Se a ilusão responde ao que acontece à volta, como desviar o olhar ou responder uma pergunta                                    |
| Registro (Estabilidade) | −: reescreve a percepção e a memória de quem vê; 0: luz e som reais; +: engana câmeras, sensores e dados; Nulo: faz acreditar no impossível | Quem cai: só mentes (e elas lembram depois), olhos e câmeras igualmente, só máquinas, ou qualquer um, por mais absurdo que seja |
| Modo (Liberação)        | +: cria uma ilusão nova; 0: disfarça algo que existe; −: apaga algo da percepção, como invisibilidade e silêncio                            | Se o mago acrescenta algo ao mundo, muda a aparência de algo, ou faz algo sumir dos sentidos                                    |

Resistência: Vontade contra ilusões de Estabilidade negativa, Percepção contra as outras. **Núcleos exclusivos:** os cinco sentidos, uma exceção à regra de até três. **Eixo exclusivo:** Coerência.

### 7. Controle (PP base 4)

Mover objetos e dominar corpos, mentes e máquinas.

| Atributo                       | Como se calcula                                                                                                                       | Na prática                                                                                          |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Força                          | (dados × faces × 5 + 5 por ponto de Peso) × multiplicadores [+10 por PP]. Peso Nulo: move qualquer massa, mas sem impacto             | O peso máximo que o mago move ou segura; contra criaturas, quanto ele consegue empurrar ou prender  |
| Multiplicadores                | Velocidade negativa × (1 + 0,04 por ponto); positiva × (1 − 0,03 por ponto)                                                           | Movimentos lentos e firmes erguem mais; movimentos rápidos erguem menos                             |
| Unidade                        | quilo → tonelada → quilotonelada                                                                                                      | A escala: uma cadeira, um carro, um prédio                                                          |
| Alcance                        | base + 1,5 m por ponto de Movimento (Nulo: toque) [+3 m por PP]                                                                       | A distância até o que é controlado                                                                  |
| Alvos                          | 1 [+1 por PP]                                                                                                                         | Quantas coisas ou criaturas são controladas ao mesmo tempo; a Força vale para cada uma              |
| Resistir                       | CD 10 + Psiônica                                                                                                                      | O teste que uma criatura faz quando a magia a atinge; se passar, nada acontece                      |
| Libertar-se                    | CD 10 + Psiônica + metade da Firmeza                                                                                                  | O teste que a criatura controlada pode fazer no fim de cada turno para escapar                      |
| Velocidade do movimento        | 3 m por rodada × (1 + metade da Velocidade); Nula: imobiliza                                                                          | Quantos metros por rodada o mago desloca o alvo; com Velocidade Nula, só o segura parado            |
| Estado controlável (Densidade) | Gás: gases; líquido: líquidos e sólidos; sólido: sólidos; Nulo: energia pura                                                          | O que o mago consegue agarrar: fumaça, água e pedras, só pedras, ou raios e chamas                  |
| O que controla (Estabilidade)  | −: mentes e espíritos; 0: corpos e objetos; +: máquinas e dados; Nulo: probabilidades e conceitos                                     | Sobre o quê a vontade do mago age: pensamentos, músculos e coisas, sistemas e redes, ou a sorte     |
| Modo (Liberação)               | +: cria forças ou fios invisíveis; 0: move o que existe; −: toma o controle de um objeto até o próximo interlúdio, nunca de criaturas | Como o controle aparece: fios de psions, telecinese pura, ou um objeto que passa a obedecer sozinho |

Resistência: Vontade contra núcleo Mente, Fortitude contra núcleo Corpo; objetos não resistem. **Núcleos exclusivos:** Mente e Corpo. **Eixo exclusivo:** Firmeza.

### 8. Aprimoramento (PP base 5)

Conceder bônus, sentidos ampliados e capacidades novas a si mesmo e a aliados. É também a categoria de percepção: detectar, rastrear e ver à distância.

| Atributo                          | Como se calcula                                                                                                                                                                                                                                                                                                                                                                                                                                     | Na prática                                                                                                                                                     |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bônus                             | dados × faces dos núcleos ÷ 6, no mínimo 1, + Sobrecarga [+1 por 2 PP]                                                                                                                                                                                                                                                                                                                                                                              | O tamanho do reforço que o alvo recebe enquanto a magia dura                                                                                                   |
| Escopo (unidade, 2 PP por passo)  | perícia (o bônus inteiro) → atributo (metade do bônus) → estatística (bônus × 5 em PV ou PS, ou o bônus em células de deslocamento) → capacidade nova (exige Liberação positiva; o bônus vira a intensidade)                                                                                                                                                                                                                                        | Onde o bônus entra: num teste específico, num atributo e em tudo o que vem dele, nos PV ou no deslocamento, ou numa capacidade que o alvo não tinha, como voar |
| Sentidos ampliados (Estabilidade) | −: detectar espíritos, Eidos e magia; 0: visão, audição e olfato aguçados, para rastrear; +: ler sinais, redes e câmeras, para ver à distância; Nulo: perceber o que já aconteceu ali                                                                                                                                                                                                                                                               | O que o alvo passa a perceber; é assim que se detecta, rastreia e espiona                                                                                      |
| Alcance dos sentidos              | alcance base × (1 + metade do Movimento positivo)                                                                                                                                                                                                                                                                                                                                                                                                   | Até onde os sentidos ampliados chegam                                                                                                                          |
| Bônus secundários                 | Velocidade +3 ou mais: +1 célula de deslocamento e +1 em Iniciativa a cada 3 pontos. Peso +3 ou mais: +1 em Força e carga a cada 3 pontos; −3 ou menos: saltos × (1 + Peso ÷ 5) e queda lenta. Densidade +3 ou mais: +1 de RD a cada 3 pontos; −3 ou menos: +1 em Acrobacia a cada 3 pontos. Temperatura ±2 ou mais: resistência de metade do valor a Ígneo (+) ou Glacial (−). Movimento ±3 ou mais: +1 célula de alcance de toque a cada 3 pontos | Pequenos reforços que vêm junto, de graça, por causa dos eixos escolhidos                                                                                      |
| Tipo do bônus (Estabilidade)      | −: sorte, intuição e sentido espiritual; 0: atributos físicos e mentais; +: interface com máquinas e processamento; Nulo: capacidades impossíveis                                                                                                                                                                                                                                                                                                   | A natureza do reforço: um pressentimento, músculos mais fortes, o cérebro conectado à rede, ou algo que não deveria ser possível                               |
| Modo (Liberação)                  | +: concede uma capacidade nova; 0: amplifica uma existente; −: converte uma capacidade em outra                                                                                                                                                                                                                                                                                                                                                     | Se o alvo ganha algo que não tinha, fica melhor no que já faz, ou troca uma coisa por outra (enxergar com os ouvidos, por exemplo)                             |

Alvos voluntários, sem teste. **Núcleos exclusivos:** Corpo e Mente. **Eixo exclusivo:** Sobrecarga.

### 9. Comunicação (PP base 6)

Transmitir e receber informação: telepatia, tradução, mensagens, conversar com o que não fala. Dura até a conversa ou a mensagem terminar.

| Atributo                      | Como se calcula                                                                                                                                               | Na prática                                                                                      |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Alcance                       | (alcance base + 2 por ponto de Movimento) × (1 + 0,03 por ponto de Velocidade positiva) [+10 por PP]. Movimento Nulo bloqueia a comunicação em vez de criá-la | A distância máxima entre os participantes da conversa                                           |
| Unidade                       | metro → quilômetro → megâmetro                                                                                                                                | A escala: falar com alguém na sala, na cidade ou em outro continente                            |
| Banda (Clareza)               | palavras → imagens → emoções → memórias                                                                                                                       | O que passa pelo canal: frases, cenas vistas, o que alguém sente, lembranças inteiras           |
| Participantes                 | 2 + metade do Peso positivo [+1 por PP]                                                                                                                       | Quantas pessoas, bichos ou máquinas estão no mesmo canal                                        |
| Latência (Velocidade)         | +3 ou mais: instantânea; 0 a +2: 1 rodada; negativa: 1 rodada de atraso por ponto; Nula: congelada                                                            | Quanto tempo a mensagem leva para chegar; em combate, define se a ordem chega a tempo           |
| Direção (Movimento)           | −: enviar; 0: diálogo; +: receber                                                                                                                             | Se o mago só fala, conversa, ou só escuta (ler pensamentos é receber)                           |
| Meio (Densidade)              | Gasoso ou líquido: pelo ar; sólido: pela matéria; Nulo: mente a mente                                                                                         | Por onde a mensagem viaja e o que a bloqueia: paredes, água, ou nada                            |
| Carga emocional (Temperatura) | +: intensa; −: fria e contida; Nula: nenhuma                                                                                                                  | Como a mensagem chega: carregada de sentimento, seca e objetiva, ou sem emoção alguma           |
| Com quem (Estabilidade)       | −: espíritos, animais e plantas; 0: pessoas; +: máquinas e redes; Nulo: objetos e conceitos                                                                   | Quem pode falar e ser ouvido: o gato, o colega, o servidor do instituto, a própria porta        |
| Canal (Liberação)             | +: cria um canal novo; 0: amplifica um existente, como a voz; −: traduz ou converte                                                                           | Se a magia abre uma linha telepática, faz a voz chegar longe, ou transforma uma língua em outra |

Resistência: Vontade, só quando a magia lê a mente de quem não quer. **Núcleos exclusivos:** Mente, Linguagem e Sinal. **Eixo exclusivo:** Clareza.

### 10. Utilitário (PP base 6)

Magia do dia a dia: aparência, culinária, organização, conforto, pequenas fabricações. Dura o tempo necessário: até a tarefa terminar, ou até cada item criado ser usado, quando ele evanesce.

| Atributo                 | Como se calcula                                                                               | Na prática                                                                                                                        |
| ------------------------ | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Escala                   | área base dos núcleos + 1 a cada 3 pontos de Densidade, em itens [+10 itens por PP]           | Quantas coisas a magia cria ou altera de uma vez: dois pratos, uma mala de roupas, cem livros                                     |
| Unidade (tamanho máximo) | objeto pequeno → objeto grande → cômodo → prédio                                              | O tamanho de cada item: uma colher, um sofá, um quarto inteiro, uma fachada                                                       |
| Fidelidade               | +1 no teste de perícia ligado ao resultado a cada 2 pontos                                    | Quão bom fica o resultado: o prato cozido dá bônus em Culinária, a ferramenta criada dá bônus em Mecânica                         |
| Alvos                    | 1 [+1 por PP]                                                                                 | Quantas pessoas ou lugares recebem o efeito, como pentear três amigos de uma vez                                                  |
| Rapidez (Velocidade)     | 10 minutos por tarefa ÷ (1 + Velocidade); negativa: × (1 + o valor); Nula: congela o processo | Quanto tempo a tarefa leva: arrumar o quarto em segundos, ou deixar um vinho envelhecer devagar                                   |
| Calor (Temperatura)      | Aquece ou resfria até 20 °C + 20 °C por ponto; Nula: conserva por congelamento total          | A temperatura que o mago aplica: assar, ferver, gelar, conservar                                                                  |
| Textura (Densidade)      | +: compacta e encolhe; −: expande e afofa; Nula: desfaz a matéria                             | O que acontece com o material: roupas que cabem numa caixa de fósforos, um bolo que cresce, sujeira que some                      |
| Peso alterado            | × (1 + Peso ÷ 5); Nulo: sem peso                                                              | Quanto o item passa a pesar: uma mala leve como pena, uma porta difícil de arrombar                                               |
| Registro (Estabilidade)  | místico, físico, tecnológico ou surreal                                                       | O estilo do resultado: um brilho encantado, um trabalho comum feito rápido, um acabamento futurista, algo que não deveria existir |
| Modo (Liberação)         | +: cria um item ou substância; 0: ajusta o que existe; −: transforma o que existe             | Se o mago faz aparecer algo novo, arruma o que está lá, ou muda o que uma coisa é                                                 |

Efeitos em criaturas involuntárias exigem Combate ou Controle. **Núcleos exclusivos:** Forma, Sentidos e Ordem. **Eixo exclusivo:** Fidelidade.

## 7.7 Ajustes manuais

Depois que núcleos e eixos geraram a ficha, o mago gasta os PP restantes para ajustá-la. Os ajustes são somados no fim do cálculo e não passam pelos multiplicadores.

| Categoria     | Ajuste                                  | Custo                  |
| ------------- | --------------------------------------- | ---------------------- |
| Combate       | +1 dado                                 | 3 PP                   |
| Combate       | +2 faces em todos os dados              | 1 PP por dado da magia |
| Combate       | +3 m de alcance                         | 1 PP                   |
| Combate       | +1 célula de área                       | 1 PP                   |
| Combate       | +1 alvo                                 | 1 PP                   |
| Combate       | +1 rodada de duração dos efeitos        | 1 PP                   |
| Combate       | Dobrar a chance de efeito (máximo 100%) | 1 PP                   |
| Combate       | Segundo tipo de dano (máximo 1)         | 2 PP                   |
| Defesa        | +3 de Integridade                       | 1 PP                   |
| Defesa        | +1 de RD                                | 2 PP                   |
| Restauração   | +1 dado                                 | 3 PP                   |
| Restauração   | +2 faces em todos os dados              | 1 PP por dado da magia |
| Restauração   | +3 m de alcance                         | 1 PP                   |
| Restauração   | +1 alvo                                 | 1 PP                   |
| Mobilidade    | +10 de distância                        | 1 PP                   |
| Mobilidade    | +1 passageiro                           | 1 PP                   |
| Ambiente      | +10 de área                             | 1 PP                   |
| Ilusão        | +1 de Convicção                         | 2 PP                   |
| Ilusão        | +3 m de alcance                         | 1 PP                   |
| Controle      | +10 de Força                            | 1 PP                   |
| Controle      | +3 m de alcance                         | 1 PP                   |
| Controle      | +1 alvo                                 | 1 PP                   |
| Aprimoramento | +1 de bônus                             | 2 PP                   |
| Aprimoramento | +1 alvo                                 | 1 PP                   |
| Comunicação   | +10 de alcance                          | 1 PP                   |
| Comunicação   | +1 participante                         | 1 PP                   |
| Utilitário    | +10 itens                               | 1 PP                   |
| Utilitário    | +1 alvo                                 | 1 PP                   |

### Passos de unidade

Nas categorias com valor e unidade, subir a unidade custa cada vez mais. O custo depende do tamanho do salto:

| Grupo               | Categorias                           | Custo do passo n | Acumulado (1, 2, 3, 4 passos) |
| ------------------- | ------------------------------------ | ---------------- | ----------------------------- |
| Saltos de mil vezes | Mobilidade, Controle, Comunicação    | 3 × n² PP        | 3, 15, 42, 90                 |
| Saltos de escala    | Defesa, Ambiente, Ilusão, Utilitário | 2 × n PP         | 2, 6, 12, 20                  |
| Escopo              | Aprimoramento                        | 2 PP             | 2, 4, 6                       |

O valor continua sendo um número na unidade nova: 18 de distância com um passo são 18 km; com dois, 18.000 km. Uma travessia continental em Mobilidade custa 15 PP só em passos, o que a deixa fora do alcance de quase todo calouro.

## 7.8 Tempo de conjuração, duração e magias passivas

### Tempo de conjuração

Por padrão, toda magia é conjurada com uma ação primária. O tempo é escolhido na programação e fica gravado na magia.

| Tempo                          | Efeito nos PP                    |
| ------------------------------ | -------------------------------- |
| Ação primária                  | —                                |
| Ação completa                  | + Programação nos PP disponíveis |
| Ação secundária                | custa 3 PP                       |
| Reação                         | custa 4 PP                       |
| Ação livre, uma vez por rodada | custa 6 PP                       |

### Duração

A duração é medida em faixas: **instantânea → 1 rodada → cena → 1 hora → até o próximo interlúdio**. A Liberação define a faixa padrão:

| Liberação               | Duração padrão                                                              | Por quê                                                             |
| ----------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Positiva (invocação)    | Rodadas: 1 + 1 a cada 3 pontos de Estabilidade + a duração base dos núcleos | O que foi criado do nada dura enquanto houver psions sustentando    |
| Neutra (manipulação)    | Cena                                                                        | O que foi movido ou ajustado volta ao normal quando a cena acaba    |
| Negativa (transmutação) | Até o próximo interlúdio                                                    | A transmutação dura mais, mas o Eidos volta ao normal no interlúdio |

Cada faixa acima do padrão custa 1 PP; cada faixa abaixo devolve 1 PP. O conjurador pode encerrar qualquer magia sua a qualquer momento, com uma ação livre. Nenhuma magia ativa é permanente.

Algumas categorias não usam faixas:

- **Combate:** o ataque é instantâneo; só os efeitos que ele deixa duram, pela duração dos efeitos da ficha.
- **Utilitário:** o tempo necessário, até a tarefa terminar ou até cada item criado ser usado.
- **Mobilidade:** até o alvo chegar ao destino.
- **Comunicação:** até a conversa ou a mensagem terminar.

Em magias mistas, cada parte segue a própria regra, e as faixas só se aplicam às categorias que as usam.

### Magias passivas

Uma magia passiva fica ativa o tempo todo, sem conjuração. Ela precisa ser declarada passiva no início da programação e segue estas regras:

- o mago tem **3 PP a menos** para montá-la;
- ela não causa dano e não tem alcance: é centrada no conjurador;
- só causa efeitos benéficos ou neutros;
- não custa PS por uso, mas ocupa um slot do CAD enquanto estiver ativa, e só funciona com esse CAD vinculado e ao alcance.

A magia passiva é a única que mantém o efeito 100% do tempo.

## 7.9 Magias mistas e magias espirituais

### Magias mistas

Uma magia pode ter quantas categorias o mago conseguir pagar. Um escudo que empurra quem o toca e devolve o golpe, um teleporte que deixa uma explosão para trás, um perfume que descobre o cheiro favorito de quem o segura: todas são magias mistas.

- **Custo.** A 2ª categoria custa +1 PP, a 3ª +2 PP, a 4ª +3 PP, e assim por diante: três categorias custam 3 PP no total.
- **PP base.** Usa a maior base entre as categorias escolhidas.
- **Núcleos e eixos.** Ficam disponíveis os núcleos e os eixos exclusivos de todas as categorias escolhidas.
- **Ficha.** A magia gera a ficha de todas as categorias ao mesmo tempo, e cada eixo age em todas elas, cada uma do seu jeito. Uma Densidade sólida aumenta os dados no Combate e a Integridade na Defesa.
- **Ajustes.** Os ajustes de cada categoria são comprados separadamente.
- **Dano.** Só a parte de Combate causa dano direto.

### Magias espirituais

A magia espiritual não é uma categoria. Uma magia de qualquer categoria se torna espiritual quando usa o **familiar** como núcleo.

- Ela recebe **PP extras iguais à Sensitividade** do mago.
- Ela causa o **dobro de dano e de efeito contra espíritos**.
- O familiar precisa estar presente e disposto a ceder o próprio aspecto. Se ele estiver ferido, banido ou contrariado, a magia não compila.
- CADs autônomos não conseguem conjurar magias espirituais.

As regras dos familiares e dos espíritos estão no Capítulo 9.

## 7.10 Tipos de dano

Existem 17 tipos de dano: Concussivo, Cortante, Perfurante, Químico, Glacial, Ígneo, Elétrico, Pútrido, Venenoso, Mental, Vaporizante, Sônico, Cinético, Viral, Explosivo, Radioativo e Etéreo. O tipo de dano de uma magia não é escolhido: ele sai dos eixos e dos núcleos.

### Como se define

Percorra a lista abaixo de cima para baixo. O **primeiro** tipo cuja condição a magia cumprir é o tipo de dano dela. "Dominante" é o núcleo de maior peso; os estados da matéria seguem os marcos da Densidade.

| Ordem | Tipo         | Condição                                                                  |
| ----- | ------------ | ------------------------------------------------------------------------- |
| 1     | Mental       | Estabilidade Nula                                                         |
| 2     | Etéreo       | Estabilidade −7 ou menos                                                  |
| 3     | Radioativo   | Estabilidade +7 ou mais                                                   |
| 4     | Explosivo    | Temperatura +5 ou mais, Velocidade +6 ou mais e Liberação +3 ou mais      |
| 5     | Ígneo        | Temperatura +5 ou mais                                                    |
| 6     | Glacial      | Temperatura −5 ou menos, ou Nula                                          |
| 7     | Elétrico     | Movimento Nulo e Velocidade +5 ou mais (partículas agitadas)              |
| 8     | Sônico       | Velocidade +5 ou mais e substância gasosa                                 |
| 9     | Perfurante   | Substância sólida, Velocidade +7 ou mais e Peso −3 ou menos               |
| 10    | Cortante     | Substância sólida, Velocidade +5 ou mais e Peso 0 ou menos                |
| 11    | Concussivo   | Substância sólida e Peso +5 ou mais                                       |
| 12    | Químico      | Substância líquida e Liberação −5 ou menos                                |
| 13    | Venenoso     | Morte dominante e Densidade +2 ou menos                                   |
| 14    | Viral        | Vida e Morte na mesma magia                                               |
| 15    | Vaporizante  | Luz dominante e Temperatura +3 ou mais                                    |
| 16    | Mental       | Trevas dominante e Estabilidade −3 ou menos                               |
| 17    | Cinético     | Movimento ±6 ou mais e substância não sólida                              |
| —     | Tipo natural | Se nenhuma condição for cumprida, vale o tipo natural do núcleo dominante |

O tipo natural depende do núcleo, então magias diferentes caem em tipos diferentes mesmo sem cumprir nenhuma condição. O Éter dos Pendragon é sempre Etéreo.

### Segundo tipo de dano

Uma magia de Combate pode ter dois tipos de dano, pagando 2 PP (seção 7.7). O segundo tipo é o próximo da lista cuja condição a magia também cumpre. Se não houver, é o tipo natural do próximo núcleo, em ordem de peso, que seja diferente do primeiro. O dano é dividido igualmente entre os dois tipos, e a magia pode aplicar o efeito de qualquer um deles.

### Bom senso

Os efeitos mecânicos dos tipos de dano (seções 7.11 e 7.12) são regras para as cenas mecânicas. Fora delas, vale a física do nosso mundo: gelo jogado na água a congela, fogo encostado em algo inflamável o incendeia, mesmo que a magia não tenha efeito gravado e mesmo que o efeito em objetos daquele tipo diga outra coisa.

## 7.11 Efeitos dos tipos de dano (1 a 9)

Cada tipo de dano tem até seis efeitos. Quando a chance de efeito de uma magia foi gravada (seção 7.13), ela aplica o efeito que corresponde ao que atingiu:

- **Alvo:** criaturas atingidas por uma magia hostil.
- **Ambiente:** as células da área da magia.
- **Objeto:** objetos atingidos.
- **Eidos:** alvos atingidos no nível conceitual, quando a magia afeta o Eidos (todos os alvos da cena que se encaixam no que está sendo reescrito).
- **Positivo:** aliados voluntários, em magias de Defesa, Restauração ou Aprimoramento com esse tipo de dano.
- **Neutro:** o uso cotidiano do tipo, fora de combate, em magias de Utilitário, Controle ou Ambiente.

Efeitos marcados como cumulativos se somam a cada nova aplicação. Salvo indicação, os efeitos duram até o fim da cena.

### Concussivo

- **Alvo, Derrubada:** se qualquer dado de dano mostrar o valor máximo, o alvo cai.
- **Ambiente, Destroços:** a área vira terreno difícil.
- **Objeto, Bruto:** causa o triplo de dano a objetos e ignora a RD deles.
- **Eidos:** não tem.
- **Positivo, Firmeza:** o aliado não pode ser derrubado nem empurrado.
- **Neutro, Demolir:** paredes, portas e estruturas comuns de categoria 2 ou menos cedem, abrindo passagem.

### Cortante

- **Alvo, Sangramento:** no começo de cada turno, o alvo sofre dano igual ao menor dado de dano da magia, até o fim da cena ou até gastar uma ação primária para estancar. Cumulativo.
- **Ambiente:** não tem.
- **Objeto, Sucatear:** a categoria do objeto cai 1.
- **Eidos, Dividir:** remove do alvo uma magia que ele tenha, um efeito agindo sobre ele ou uma parte de si (esta última só em alvos voluntários), até o fim da cena ou até o efeito ser usado de novo no mesmo alvo.
- **Positivo, Fio:** os ataques corpo a corpo do aliado causam +1d4 de dano Cortante.
- **Neutro, Corte Preciso:** corta tecido, madeira, pedra e metal fino com precisão de alfaiate.

### Perfurante

- **Alvo, Dormência:** o dano causado pelo alvo diminui num valor igual ao menor dado de dano da magia.
- **Ambiente, Desregular:** quem está na área tem −1 de Defesa. Cumulativo.
- **Objeto:** não tem.
- **Eidos, Marcado:** ataques contra o alvo recebem vantagem parcial para acertar. Cumulativo.
- **Positivo, Foco:** o próximo ataque do aliado ignora 2 de RD.
- **Neutro, Perfurar:** abre furos precisos de até 2 cm em qualquer material não mágico.

### Químico

- **Alvo, Derreter:** a margem de crítico contra o alvo aumenta em 1 (o crítico passa a sair com 19, depois 18). Cumulativo.
- **Ambiente, Poça Cáustica:** quem terminar o turno na poça sofre dano igual a 50% dos PV máximos, arredondado para cima.
- **Objeto, Decapar:** remove toda a RD e as resistências do objeto e as que ele concede.
- **Eidos:** não tem.
- **Positivo, Neutralizar:** remove do aliado os efeitos Químicos e Venenosos.
- **Neutro, Dissolver:** dissolve sujeira, ferrugem e cola; limpa ou grava superfícies.

### Glacial

- **Alvo, Congelar:** todas as ações do alvo custam um passo a mais, até o fim da cena ou até ele gastar uma ação secundária para se livrar do gelo.
- **Ambiente, Gelo Fino:** a área fica escorregadia. Quem andar por ela rola 1d4; com 1, cai e perde o resto do turno.
- **Objeto:** não tem.
- **Eidos, Estase:** o alvo perde o turno e não se defende. Só se aplica num acerto crítico.
- **Positivo, Refrescar:** o aliado tem resistência 5 a dano Ígneo, e Incendiar acaba nele.
- **Neutro, Conservar:** alimentos, amostras e corpos ficam conservados até o próximo interlúdio.

### Ígneo

- **Alvo, Incendiar:** no começo de cada turno, o alvo sofre 1d4 de dano a mais do que sofreu no turno anterior (começando em 1d4). Acaba com uma ação primária ou no fim da cena.
- **Ambiente, Brasa:** cada célula percorrida na área causa 1d6 de dano.
- **Objeto, Esquentar:** quem segura o objeto precisa largá-lo na hora ou sofre 1d8 de dano, e +1d8 no começo de cada turno em que continuar segurando. Acaba no fim da cena ou com uma ação primária para resfriar o objeto.
- **Eidos:** não tem.
- **Positivo, Aquecer:** o aliado tem resistência 5 a dano Glacial, e Congelar acaba nele.
- **Neutro, Fogueira:** acende, cozinha, solda e seca.

### Elétrico

- **Alvo, Paralisia:** no começo de cada turno, o alvo rola 1d6. Com 1, nada acontece; com 2, perde a reação até o próximo turno; com 3, perde também a ação de movimento; com 4, também a secundária; com 5, também a primária; com 6, também a livre. Acaba no fim da cena.
- **Ambiente, Estática:** quem entra na área precisa terminar o turno nela, a menos que gaste uma ação primária para sair.
- **Objeto:** não tem.
- **Eidos, Condução:** sempre que o alvo sofre dano, todos a 1 célula dele sofrem metade desse dano como dano Elétrico. Cumulativo: cada acúmulo aumenta o raio em 1 célula.
- **Positivo, Reflexos:** o aliado recebe +2 em Iniciativa e Reflexos.
- **Neutro, Energizar:** liga aparelhos sem energia e recarrega baterias comuns.

### Pútrido

- **Alvo, Necrose:** o alvo recebe metade das curas, arredondada para baixo. Cumulativo.
- **Ambiente:** não tem.
- **Objeto, Apodrecimento:** um objeto perecível apodrece na hora.
- **Eidos, Decrepção:** se o alvo cair a 0 PV, falha automaticamente num teste de sobrevivência. Cumulativo.
- **Positivo, Necrofagia:** o aliado recupera 1d4 PV cada vez que derruba um inimigo.
- **Neutro, Decompor:** decompõe matéria orgânica morta, fertiliza o solo e acelera compostagens.

### Venenoso

- **Alvo, Envenenado:** cada ação do alvo causa 2d4 de dano a ele. Só acaba com um antídoto ou com tratamento de alguém com Medicina 6 ou mais.
- **Ambiente, Tontura:** quem esteve na área recebe 1 desvantagem em todas as ações até o fim da rodada.
- **Objeto:** não tem.
- **Eidos, Vazamento:** cada uso de psions custa 1 PS a mais. Cumulativo.
- **Positivo, Imunizar:** o aliado não pode ser Envenenado.
- **Neutro, Destilar:** extrai toxinas e princípios ativos de plantas e animais.

## 7.12 Efeitos dos tipos de dano (10 a 17)

### Mental

- **Alvo, Bloqueio Mental:** no começo de cada turno, o alvo rola 1d4. Com 1, não pode usar psions até o próximo turno; com 4, o efeito acaba. Também acaba no fim da cena ou com uma ação primária.
- **Ambiente, Confusão:** quem termina o turno na área repete automaticamente o último ataque que fez, contra o alvo mais próximo.
- **Objeto:** não tem.
- **Eidos, Brainstorm:** o dano causado aos PV do alvo neste turno também é causado aos PS dele, pela metade.
- **Positivo, Clareza:** o aliado recebe +2 em Vontade e nas resistências contra efeitos Mentais.
- **Neutro, Calmaria:** acalma pessoas e animais não hostis e facilita o sono.

### Vaporizante

- **Alvo, Ofuscar:** se qualquer dado de dano mostrar o valor máximo, o alvo fica cego até o começo do próximo turno dele.
- **Ambiente, Revelar:** tudo o que estiver escondido na área é revelado.
- **Objeto, Luminescência:** o objeto brilha e anula efeitos de escuridão a 1 célula de quem o carrega. Cumulativo.
- **Eidos:** não tem.
- **Positivo, Aura:** o aliado brilha, e ataques à distância contra ele recebem 1 desvantagem.
- **Neutro, Iluminar:** luz forte como a do dia, que também esteriliza superfícies.

### Sônico

- **Alvo, Empurrar:** o alvo é empurrado um número de células igual ao maior dado de dano. Se bater em algo antes de terminar, sofre de dano as células que faltaram.
- **Ambiente:** não tem.
- **Objeto, Ressonar:** o objeto emite um som estridente. Todos na cena rolam 1d4; com 1, recebem desvantagem parcial em todos os testes até o próximo turno do conjurador.
- **Eidos, Ensurdecer:** se qualquer dado de dano mostrar o valor máximo, o alvo fica surdo até o começo do próximo turno dele.
- **Positivo, Eco:** o aliado percebe tudo num raio de 10 m por ecolocalização, mesmo no escuro.
- **Neutro, Abafar:** abafa ou amplifica todo o som de uma área.

### Cinético

- **Alvo, Puxão:** o alvo é movido 1d6 metros na direção que o conjurador escolher, sem provocar ataques de oportunidade.
- **Ambiente, Gravitação:** quem entra na área perde os bônus de deslocamento e de voo até o próximo turno.
- **Objeto, Atração:** o objeto voa até a mão do conjurador ou de um aliado na cena. Se não puder ser pego, para na frente dele.
- **Eidos:** não tem.
- **Positivo, Impulso:** o aliado recebe +2 células de deslocamento.
- **Neutro, Toque Distante:** move objetos de até 5 kg pelo ar.

### Viral

- **Alvo, Adoecer:** a RD do alvo cai 1d4, podendo ficar negativa. Cumulativo.
- **Ambiente, Contaminação:** quem passa pela área perde 1 de Vigor até o fim da cena.
- **Objeto:** não tem.
- **Eidos, Fragilizar:** os PV máximos do alvo caem 1. Cumulativo. Só voltam com tratamento de alguém com Medicina 10 ou mais.
- **Positivo, Vacinar:** o aliado não pode sofrer Adoecer nem Contaminação, e recupera o Vigor perdido por elas.
- **Neutro, Cultivar:** multiplica culturas de microrganismos, fermentos e leveduras.

### Explosivo

- **Alvo:** não tem.
- **Ambiente, Volátil:** sempre que alguém na área ataca ou é atacado, rola 1d20; com 20, a área explode e causa 1d10 de dano por célula volátil a todos dentro dela.
- **Objeto, Fragmentação:** se o dano passar da RD do objeto, ele é destruído, e todos a 3 m sofrem dano igual à Integridade máxima dele.
- **Eidos:** não tem.
- **Positivo, Propulsão:** uma vez, o aliado pode saltar o dobro da distância normal com uma ação de movimento.
- **Neutro, Detonação Controlada:** demolição precisa: abre rochas e paredes sem atingir o que está ao lado.

### Radioativo

- **Alvo, Latência:** todas as ações do alvo têm 1 desvantagem, e ele sofre de dano o valor rolado no dado de desvantagem. Acaba no fim da cena.
- **Ambiente:** não tem.
- **Objeto, Isótopo:** cada rodada em contato com o objeto causa 1 de dano aos PV e 1 aos PS.
- **Eidos, Rádio:** o alvo recebe −1 em todos os testes. Cumulativo. Acaba no fim do próximo interlúdio.
- **Positivo, Estável:** o aliado tem resistência 5 a dano Radioativo e +1 nos testes de Vigor.
- **Neutro, Datar:** esteriliza materiais e revela a idade de objetos e restos.

### Etéreo

O Etéreo é diferente dos outros tipos: ele não tem efeitos separados por alvo. Em todos os casos, o dano Etéreo **ignora RD e resistências e é dobrado**. Contra espíritos, ele não ignora a RD.

- **Positivo, Véu:** o aliado toca e ataca espíritos normalmente e sofre metade do dano deles.
- **Neutro, Travessia:** o conjurador vê e conversa com espíritos próximos e pode passar objetos pequenos ao plano espiritual e de volta.

## 7.13 Chance de efeito e gravação

A chance de efeito não é rolada a cada conjuração. Ela é rolada **uma única vez, quando a magia é criada**.

1. Com a ficha pronta e os ajustes feitos, o jogador rola **1d100**.
2. Se o resultado for **igual ou menor** que a chance de efeito, o efeito fica **gravado** na magia: toda vez que ela atingir algo, o efeito correspondente acontece (seções 7.11 e 7.12).
3. Se o resultado for maior, a magia nunca terá efeito. Ela continua funcionando e causando dano normalmente.

Para tentar de novo, é preciso reprogramar a magia, o que conta como criar uma magia nova e gasta a ação e os Recursos do interlúdio (seção 7.1). O módulo Pré-compilador (Capítulo 6) deixa rolar dois d100 e ficar com o melhor.

Um efeito gravado ainda permite resistência: o alvo faz o teste indicado pelo efeito contra a CD 10 + Psiônica do conjurador (Capítulo 4). Magias compradas já vêm com a chance testada, com ou sem efeito gravado, e o preço de mercado leva isso em conta.

## 7.14 A descrição define o efeito

A mesma combinação de núcleos e eixos pode gerar efeitos diferentes, e isso é proposital. **A ficha é um envelope:** ela diz sobre qual substância a magia age, com qual verbo, com quanta força, a que distância, por quanto tempo e com quanta precisão. **A descrição escolhe o efeito concreto dentro desse envelope.** É isso que deixa o sistema capaz de fazer qualquer coisa imaginável sem uma lista infinita de efeitos.

Para que isso não vire vale-tudo, há quatro travas:

1. **Coerência.** A descrição precisa ser explicável pelos núcleos e eixos. Núcleo Vida com Liberação negativa altera tecido vivo: pode mudar a cor de um cabelo, mas não pode teleportar ninguém.
2. **A categoria limita o impacto.** Efeitos que prejudicam uma criatura contra a vontade dela só podem ser construídos no Combate ou no Controle, as categorias com ataque, resistência e consequências previstas. Mudar o próprio cabelo (Utilitário, alvo voluntário) e adoecer o corpo de um inimigo (Combate, com dano Viral ou Pútrido) podem ter os mesmos núcleos e eixos, mas são magias diferentes, com fichas, custos e regras de resistência diferentes. As outras categorias só ferem de forma indireta: uma pedra movida por Controle que cai sobre alguém causa dano de queda, pelas regras de dano ambiental do livro base.
3. **Uma magia, uma descrição.** A descrição é escrita na criação e fica gravada, como a chance de efeito. Ela pode prever variações ("muda o cabelo para qualquer cor e corte"), mas fazer algo fora dela exige uma magia nova.
4. **O narrador aprova.** Ele confere se a descrição cabe no envelope e pede ajustes quando não couber.

O jogador tem liberdade criativa total, o sistema continua determinístico nos números, e o narrador mantém o tom e o equilíbrio da mesa.

### Alvos voluntários e testes

Magias em alvos voluntários funcionam automaticamente. Magias de Utilitário só pedem teste sob pressão. Alvos involuntários resistem com a CD 10 + Psiônica do conjurador, usando a perícia que a ficha da categoria indicar.

## 7.15 Biblioteca de Fenômenos

Algumas combinações de núcleos e eixos reproduzem fenômenos que o mundo já conhece, e a ciência mágica deu nome a eles. Quando uma magia cumpre as condições de um fenômeno, ela recebe o nome dele. Se cumprir mais de um, vale o primeiro da lista.

A maioria das magias não corresponde a nenhum fenômeno. Nesse caso, ela fica sem nome técnico: o jogador lê a descrição gerada pelos eixos ("Fogo invocado do nada, aquecido, em estado gasoso, lançado para longe do conjurador") e batiza a magia como quiser. A biblioteca completa, sempre em expansão, fica na calculadora de magias.

Os nomes da biblioteca são fenômenos ao alcance de qualquer mago. Alguns coincidem com núcleos de casta (Vapor, Magma, Plasma, Neve, Areia, Miragem): qualquer mago pode criar algo que lembra vapor, mas só os Ashcombe usam o núcleo Vapor.

| Fenômeno | Condições                                                                                     |
| -------- | --------------------------------------------------------------------------------------------- |
| Plasma   | Fogo ou Eletricidade dominante; Densidade −7 ou menos                                         |
| Vapor    | Água dominante; Temperatura +3 ou mais; Densidade de −3 a −6                                  |
| Névoa    | Água dominante; Densidade de −3 a −6; Temperatura entre −2 e +2                               |
| Granizo  | Água dominante; Temperatura −4 ou menos (ou Nula); Densidade +3 ou mais; Movimento ±3 ou mais |
| Neve     | Água dominante; Temperatura −3 ou menos (ou Nula); Densidade de +3 a +6; Peso −2 ou menos     |
| Ácido    | Água dominante; Liberação −5 ou menos                                                         |
| Lama     | Terra e Água na magia; Densidade entre −2 e +2                                                |
| Magma    | Terra dominante; Temperatura +5 ou mais; Densidade entre −2 e +2                              |
| Vidro    | Terra dominante; Temperatura +4 ou mais; Densidade +3 ou mais                                 |
| Areia    | Terra dominante; Peso −3 ou menos; Densidade de +3 a +6                                       |
| Raio     | Eletricidade dominante; Movimento ±4 ou mais; Velocidade +6 ou mais                           |
| Vendaval | Ar dominante; Velocidade +6 ou mais; Movimento ±6 ou mais                                     |
| Fuligem  | Fogo dominante; Temperatura −2 ou menos (ou Nula)                                             |
| Mercúrio | Metal dominante; Densidade entre −2 e +2                                                      |
| Miragem  | Luz e Ar na magia; Estabilidade −3 ou menos                                                   |

O nome é só um nome: ele não muda a ficha. Mas ajuda a mesa a imaginar, e ajuda a perícia forense, porque um fenômeno catalogado é mais fácil de reconhecer numa assinatura.

## 7.16 Exemplos completos

Os três exemplos abaixo são de personagens de nível 1 com Programação 2 e CAD de modelo 1, e foram conferidos na calculadora.

### Faísca Dirigida (Caio, Combate)

Caio tem 4 + 1 + 2 = **7 PP**.

1. **Categoria:** Combate.
2. **Núcleo:** Eletricidade (grátis).
3. **Eixos:** Temperatura +4 (2 PP) e Movimento −4 (2 PP).
4. **Ficha:** a Temperatura soma +2 de dano fixo e aumenta a chance de efeito; o Movimento soma +6 m de alcance. Nenhuma condição da tabela de tipos é cumprida, então vale o tipo natural do núcleo: Elétrico.
5. **Ajuste:** +1 dado (3 PP).
6. **Descrição:** "Uma faísca quente salta do relógio de Caio e corre pelo ar até o alvo."

| Dano             | Alcance | Área     | Alvos | Chance de efeito | Custo      |
| ---------------- | ------- | -------- | ----- | ---------------- | ---------- |
| 2d6 + 2 Elétrico | 18 m    | 1 célula | 1     | 46%              | 7 PP, 4 PS |

Caio rola o d100 da criação e tira 31: a Paralisia fica gravada.

### Ferramentas de Urânio (herdeiro Whitmore, Utilitário)

Um Whitmore de nível 1 tem 6 + 1 + 2 = **9 PP**.

1. **Categoria:** Utilitário.
2. **Núcleo:** Urânio, o núcleo de casta da família (grátis).
3. **Eixos:** Liberação +3, Peso −3, Movimento +3, Velocidade +3 e Estabilidade −3 (1 PP cada), Densidade +4 (2 PP) e Fidelidade +4 (2 PP).
4. **Ficha:** 2 itens do tamanho de um objeto pequeno, 3 minutos por tarefa, peso × 0,4, registro místico, +2 no teste de perícia ligado ao resultado.
5. **Ajustes:** nenhum.
6. **Descrição:** "Dois objetos pequenos de urânio místico, ferramentas ou peças, se formam no ar, brilham com uma luz verde fraca e voam até a mão do conjurador. São leves e dão +2 no teste da perícia em que forem usados. Cada um evanesce depois de usado."

Custo: 9 PP e 5 PS, ou 2 PS fora de pressão.

### Salto de Portal (Dorottya, Mobilidade)

Dorottya tem 5 + 1 + 2 = **8 PP**.

1. **Categoria:** Mobilidade.
2. **Núcleo:** Espaço, o núcleo de casta dos Arganzo (grátis).
3. **Eixos:** Movimento −4 (2 PP), para enviar o alvo para longe.
4. **Ficha:** distância (18 + 8) = 26; com o núcleo Espaço, o trânsito é instantâneo.
5. **Ajuste:** 1 passo de unidade, de metros para quilômetros (3 PP).
6. **Descrição:** "Um portal se abre atrás de Dorottya e a deixa em qualquer ponto que ela conheça até 26 km de distância."

Custo: 5 PP e 3 PS. O desvio no destino é de 10% da distância: para chegar exatamente onde quer, ela precisaria de Precisão.

### Dez ideias para começar

| Magia                         | Categoria                                  | Núcleos                     | Eixos que importam                                                                                    |
| ----------------------------- | ------------------------------------------ | --------------------------- | ----------------------------------------------------------------------------------------------------- |
| Voo até o próximo interlúdio  | Aprimoramento                              | Ar, Corpo                   | Liberação + (capacidade nova), Velocidade +3, Peso −3; duração subida para "até o próximo interlúdio" |
| Rifle de ar perfurante        | Combate                                    | Ar                          | Densidade +6, Velocidade +9, Peso −3, Movimento −9, Penetração +10                                    |
| O garoto que virou pássaros   | Ilusão                                     | Visão, Audição              | Estabilidade −7, Liberação −, Movimento −                                                             |
| O Infinito                    | Defesa + Mobilidade                        | Salto (ou Espaço), Barreira | Velocidade Nula, Estabilidade Nula, Liberação 0                                                       |
| O frasco de perfume           | Utilitário + Comunicação, num CAD autônomo | Sentidos, Água, Mente       | Liberação +, Densidade −3, Estabilidade −2, Fidelidade alta                                           |
| Atmosfera para astronautas    | Ambiente (+ Defesa contra radiação)        | Ar, Clima                   | Liberação +, Densidade −4, Temperatura +3, Movimento +                                                |
| Unicórnios que disparam laser | Controle + Combate                         | Luz, Vida                   | Liberação +, Estabilidade −6, Temperatura +5                                                          |
| O gato que fala               | Comunicação                                | Linguagem, Vida             | Estabilidade −3, Movimento 0, Clareza +3                                                              |
| Roupas de boneca              | Utilitário                                 | Forma, Madeira              | Densidade +6, Peso −3, Liberação 0                                                                    |
| O carro que vem buscar        | Mobilidade, num CAD autônomo               | (o carro como alvo)         | Movimento +, Estabilidade +3, Precisão +3; sem Salto ou Espaço, o carro vem dirigindo                 |
