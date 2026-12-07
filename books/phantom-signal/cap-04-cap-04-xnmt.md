As perícias de _Phantom Signal_ seguem a lógica do livro base, com uma lista revisada para o cenário e uma fórmula ajustada à escala dos atributos, que aqui chegam a 25.

## 4.1 Como as perícias funcionam

### Valor base

O valor base de cada perícia é calculado em três etapas:

1. Calcule a média ponderada da fórmula da perícia, usando os atributos atuais.
2. Divida o resultado por 2.
3. Arredonde para cima.

**Valor base = (média ponderada da fórmula) / 2, arredondado para cima.**

A divisão por 2 existe porque os atributos de _Phantom Signal_ vão até 25, muito acima do livro base. Sem ela, uma perícia de um personagem de nível alto passaria de 20 só pelo valor base, e qualquer CD do jogo ficaria trivial. Com a divisão, o valor base máximo de qualquer perícia é 13.

**Exemplo.** Hacking usa ((I × 5) + (T × 2) + M) / 8. Com Intelecto 3, Técnica 4 e Moral 1, a média é (15 + 8 + 1) / 8 = 3. Dividido por 2, fica 1,5, arredondado para cima: valor base 2.

**Valor total da perícia = valor base + bônus de treinamento + bônus de implantes, equipamentos, ferramentas, Habilidades, Vantagens e Talentos.**

O valor base é recalculado na hora sempre que um atributo da fórmula mudar.

### Pontos de treinamento (PT)

**PT iniciais = PT comprados no orçamento da Origem + ((I × 4) + (T × 3)) / 7, arredondado para cima.**

A parte da fórmula que usa Intelecto e Técnica é recalculada sempre que um desses atributos mudar. Se o resultado aumentar, a diferença entra como PT livres, para distribuir na hora. Se diminuir, o personagem não perde PT já distribuídos. Os PT comprados na Origem nunca mudam.

Depois da criação, há só duas formas de ganhar PT:

- **Aumentar Intelecto ou Técnica** com os pontos de atributo dos níveis pares.
- **Treinar Perícia**, ação de interlúdio que dá +2 PT. O custo e as regras estão no Capítulo 16.

Personagens não ganham PT automaticamente ao subir de nível, como no livro base. O crescimento das perícias vem dos atributos, do treino e dos bônus de implantes e equipamentos.

### Como gastar PT

A forma de gastar PT é a do livro base:

- **Treinado.** Gastar 1 PT numa perícia deixa você treinado nela, com +2 no valor total.
- **Mestre.** Depois de treinado, cada grupo de 3 PT colocado na mesma perícia dá +1 no valor total.

|PT na perícia|Bônus de treinamento|
|---|---|
|0|+0|
|1|+2|
|4|+3|
|7|+4|
|10|+5|
|13|+6|

PT que não completam um grupo de 3 ficam guardados na perícia até completar. Eles não podem ser movidos para outra perícia.

### Perícias que exigem treinamento

Seis perícias só podem ser usadas por quem tem pelo menos 1 PT nelas: **Hacking, Direção, Medicina, Etiqueta, Mecânica e Química.** Um personagem sem treinamento não pode fazer testes dessas perícias, nem com bônus de equipamento. Se a situação exigir um teste dessas perícias de quem não é treinado, o teste falha automaticamente.

O Narrador pode permitir que um personagem sem treinamento faça a versão mais simples de uma tarefa sem teste: dirigir um carro automático em trânsito normal, aplicar um curativo pronto, apertar o botão de um programa já instalado. Qualquer coisa que exija um teste exige treinamento.

### Bônus de implantes e equipamentos

Bônus de implantes, equipamentos, Habilidades, Vantagens e Talentos **somam-se sem limite**. Dois bônus de fontes diferentes na mesma perícia somam os dois. Dois bônus da mesma fonte exata (por exemplo, duas cópias do mesmo implante) não existem, porque cada implante ocupa um slot único (Capítulo 9).

### Ferramentas

Algumas tarefas ficam mais fáceis com a ferramenta certa: um deck para hackear, um kit de mecânico para consertar, um kit de retalhador para operar. Ferramentas não são obrigatórias. Elas dão um bônus no teste igual à sua Categoria (de +1 na Categoria 1 até +5 na Categoria 5). O bônus só vale para as perícias listadas na descrição da ferramenta (Capítulo 12). Usar duas ferramentas no mesmo teste não soma os bônus: vale só o maior.

## 4.2 Mudanças na lista

### Perícias removidas

- **Arcanismo.** Não existe magia em _Phantom Signal_.
- **Todas as perícias de arte:** Culinária, Composição, Joalheria, Dança, Artesanato, Pintura, Costura, Escrita e Forja. Produção artística não tem papel mecânico neste suplemento, e a fabricação de itens passa a usar Mecânica e Química.

### Perícias de arte mantidas

**Luta** e **Prestidigitação** continuam existindo e vêm desbloqueadas para todos, sem precisar de treinamento. Como em _Ad Astra_, elas têm um redutor fixo no valor total. Em _Ad Astra_ o redutor era −2. Aqui ele é **−1**, porque a divisão por 2 do valor base já deixa os valores menores, e um redutor de −2 anularia a perícia nos primeiros níveis. O valor total de Luta e Prestidigitação nunca fica abaixo de 0.

### Perícias renomeadas

|Livro base|Phantom Signal|Mudança|
|---|---|---|
|Nobreza|Etiqueta|Passa a cobrir o trato com corporações, a elite e qualquer ambiente formal. Exige treinamento.|
|Cavalgar|Direção|Passa a cobrir todos os veículos: carros, motos, caminhões e veículos voadores. Exige treinamento.|
|Cura|Medicina|Passa a cobrir primeiros socorros, cirurgia, fármacos e tratamento de rejeição de implantes. Exige treinamento.|

**Religião** continua com o mesmo nome e a mesma função.

### Fórmulas reescritas

Todas as fórmulas do livro base usavam Carisma e Expressão, que não existem em _Phantom Signal_. Elas foram reescritas com os seis atributos novos seguindo três princípios:

- O que era Carisma passou para **Moral**, que é o atributo social do suplemento.
- O que era Expressão passou para **Moral** quando ligado a vontade, intuição e presença, e para **Técnica** quando ligado a trabalho manual ou de precisão.
- Perícias de furtividade e precisão ganharam peso de Moral, que no 2077 é o atributo do sangue-frio.

A tabela completa com todas as fórmulas está na seção 4.3.

### Perícias novas

Seis perícias novas ou reformuladas exigem uma descrição mais detalhada. Todas exigem treinamento.

#### Hacking

**Fórmula:** ((I × 5) + (T × 2) + M) / 8, dividido por 2, arredondado para cima.

**Descrição:** A perícia de invadir, controlar e proteger sistemas da rede. Hacking é usado para fazer upload de hacks em alvos, invadir portas, câmeras e terminais, mergulhar em arquiteturas de rede e se defender de netrunners inimigos. Exige a Interface Neural ou outro implante que permita acessar a rede. As regras completas estão no Capítulo 10.

**Exemplos de uso:**

- Abrir uma porta eletrônica trancada sem alarme (CD 15).
- Tomar o controle de uma câmera de segurança e apagar a gravação dos últimos minutos (CD 20).
- Fazer upload de um hack num inimigo em combate (teste contra a defesa de rede do alvo, Capítulo 10).
- Descobrir quem está rastreando você na rede (teste oposto contra o Hacking do rastreador).

#### Mecânica

**Fórmula:** ((T × 4) + I + F) / 6, dividido por 2, arredondado para cima.

**Descrição:** A perícia de construir, consertar, desmontar e modificar máquinas: veículos, armas, drones, torretas, portas mecânicas, geradores e implantes no nível físico. Mecânica é a perícia principal da fabricação e da melhoria de itens (Capítulo 12) e da instalação mecânica de implantes, em conjunto com Medicina (Capítulo 9).

**Exemplos de uso:**

- Consertar o motor de um carro danificado durante uma fuga (CD 15).
- Desativar uma torreta automática abrindo o painel dela (CD 20).
- Fabricar uma peça de reposição com sucata (CD conforme a Categoria, Capítulo 12).
- Ajustar um braço cibernético que travou (CD 15 + Categoria do implante).

#### Química

**Fórmula:** ((I × 3) + (T × 2)) / 5, dividido por 2, arredondado para cima.

**Descrição:** A perícia de identificar, preparar e neutralizar substâncias: drogas de combate, venenos, explosivos químicos, solventes, consumíveis de cura e combustíveis. Química é usada para fabricar consumíveis (Capítulo 12) e para entender o que alguém colocou na sua bebida antes que seja tarde.

**Exemplos de uso:**

- Identificar uma droga pelo cheiro e pela cor (CD 10 para drogas comuns, CD 20 para drogas raras).
- Preparar uma dose de antídoto a partir de um kit de primeiros socorros (CD 15).
- Fabricar um explosivo improvisado com produtos de limpeza (CD 20).
- Neutralizar um gás tóxico vazando numa sala fechada (CD 20).

#### Direção

**Fórmula:** ((D × 3) + (T × 2) + I) / 6, dividido por 2, arredondado para cima.

**Descrição:** A perícia de controlar qualquer veículo em situações de risco: perseguições, manobras, combate veicular, pousos de emergência e desvio de obstáculos. Ela substitui Cavalgar e vale para carros, motos, caminhões e veículos voadores. Dirigir em condições normais não exige teste. As regras completas estão no Capítulo 13.

**Exemplos de uso:**

- Fazer uma curva fechada em alta velocidade sem bater (CD 15).
- Passar entre dois caminhões na Avenida Central durante uma perseguição (CD 20).
- Pousar um veículo voador danificado no telhado de um prédio (CD 25).
- Despistar uma viatura da Égide (teste oposto contra a Direção do perseguidor).

#### Etiqueta

**Fórmula:** ((M × 5) + (I × 2)) / 7, dividido por 2, arredondado para cima.

**Descrição:** A perícia de se comportar, falar e negociar em ambientes formais: escritórios corporativos, festas da Riviera, reuniões com conselheiros e qualquer lugar onde um erro de protocolo custa mais caro que um tiro. Etiqueta substitui Nobreza. Ela também cobre o conhecimento de hierarquias corporativas, códigos de vestimenta e quem manda em quem.

**Exemplos de uso:**

- Entrar numa festa corporativa sem convite e parecer que pertence ao lugar (CD 15).
- Identificar o cargo de um terno pela forma como ele fala e se veste (CD 10).
- Negociar com um diretor da Halvorsen-Kade sem ofendê-lo (CD 20).
- Perceber que um contrato tem uma cláusula escondida que favorece a corporação (CD 20).

#### Medicina

**Fórmula:** ((I × 2) + T + D) / 4, dividido por 2, arredondado para cima.

**Descrição:** A perícia de tratar ferimentos, doenças, intoxicações e problemas de implantes. Medicina substitui Cura. Ela é usada para estabilizar personagens com 0 PV, aplicar tratamentos em interlúdio, fazer cirurgias e lidar com rejeição de cromo. A instalação de implantes exige Medicina e Mecânica (Capítulo 9).

**Exemplos de uso:**

- Estabilizar um aliado com 0 PV (CD conforme o livro base).
- Retirar uma bala sem anestesia (CD 15).
- Identificar os primeiros sinais de ciberpsicose em alguém (CD 20).
- Instalar um implante de Categoria 2 numa clínica improvisada (CD conforme o Capítulo 9).

## 4.3 Tabelas de referência

### Tabela completa de perícias

Abreviações: Força (F), Destreza (D), Vigor (V), Técnica (T), Intelecto (I), Moral (M). Em todas as perícias, o resultado da fórmula é dividido por 2 e arredondado para cima. Perícias marcadas com ★ exigem treinamento.

|Perícia|Fórmula|Uso em Phantom Signal|
|---|---|---|
|Acrobacia|((D × 2) + F) / 3|Saltos, equilíbrio, quedas controladas e parkour entre prédios.|
|Adestramento|(I + M + D) / 3|Lidar com animais de guarda, cães cibernéticos e criaturas das Terras Áridas.|
|Atletismo|((F × 2) + D) / 3|Correr, escalar, nadar e empurrar. Define a Movimentação.|
|Atuação|((M × 3) + I) / 4|Palco, câmera, transmissões e personagens inventados.|
|Blefe|(I + M) / 2|Mentiras rápidas e de improviso.|
|Conhecimento|((I × 4) + M) / 5|Saber geral, ciência e tecnologia teórica.|
|Cultura|((I × 2) + M) / 3|Moda, música, gangues, gírias e tendências da cidade.|
|Diplomacia|(M + I) / 2|Negociar, mediar e convencer.|
|Direção ★|((D × 3) + (T × 2) + I) / 6|Veículos de todos os tipos, inclusive voadores.|
|Enganação|((M × 2) + I) / 3|Golpes elaborados, identidades e perfis falsos.|
|Etiqueta ★|((M × 5) + (I × 2)) / 7|Ambientes formais, corporações e elite.|
|Exploração|(I + D + V) / 3|Encontrar caminhos em ruínas, túneis e nas Terras Áridas.|
|Fortitude|((V × 5) + F) / 6|Resistência a ferimentos, venenos, drogas e fadiga.|
|Furtividade|((D × 2) + (M × 2) + I) / 5|Passar despercebido, se esconder e seguir alguém.|
|Hacking ★|((I × 5) + (T × 2) + M) / 8|Invadir, controlar e proteger sistemas. Fazer upload de hacks.|
|História|((I × 5) + M) / 6|História da cidade, das guerras e das corporações.|
|Iniciativa|((D_5) + (I_2))/7|Ordem de ação no combate.|
|Intimidação|((M × 2) + (F × 2) + V) / 5|Ameaças e imposição de respeito.|
|Intuição|((M × 2) + I) / 3|Perceber intenções, mentiras e tensões.|
|Investigação|I|Analisar cenas, cruzar registros e pesquisar arquivos.|
|Jogatina|((D × 2) + (I × 2) + M) / 5|Apostas, cassinos e jogos de azar.|
|Ladinagem|((D × 3) + T + I) / 5|Bater carteiras, abrir fechaduras mecânicas e esconder objetos.|
|Luta|((F × 3) + (D × 2) + V + I) / 7, −1|Combate corpo a corpo. Desbloqueada para todos.|
|Manha|((I × 2) + (M × 3)) / 5|Conhecimento das ruas, contatos e mercado negro.|
|Mecânica ★|((T × 4) + I + F) / 6|Máquinas, veículos, armas, drones e fabricação.|
|Medicina ★|((I × 2) + T + D) / 4|Ferimentos, cirurgia, fármacos e rejeição de implantes.|
|Natureza|((I × 3) + V + M) / 5|Plantas, animais, clima e geografia das Terras Áridas.|
|Percepção|((I × 5) + D) / 6|Notar detalhes, ouvir conversas, perceber que está sendo seguido.|
|Pontaria|((D × 4) + M + I) / 6|Armas à distância e arremesso.|
|Prestidigitação|((D × 4) + T + I) / 6, −1|Truques de mão e trabalhos manuais finos. Desbloqueada para todos.|
|Química ★|((I × 3) + (T × 2)) / 5|Drogas, venenos, explosivos químicos e consumíveis.|
|Reflexos|((D × 2) + I) / 3|Reagir rápido a perigos repentinos.|
|Religião|(I + M) / 2|Crenças, seitas e instituições religiosas.|
|Sobrevivência|((V × 4) + F + I) / 6|Sobreviver nas Terras Áridas e em lugares sem recursos.|
|Tática|((I × 2) + M) / 3|Planejar emboscadas, ler o campo de batalha e coordenar a equipe.|
|Vontade|((M × 3) + (I × 2) + V) / 6|Resistir à dor, ao medo, à manipulação e à ciberpsicose.|

### CDs padrão

|Dificuldade|CD|Exemplo|
|---|---|---|
|Trivial|5|Escalar uma grade baixa.|
|Fácil|10|Identificar a gangue de um quarteirão pela pichação.|
|Média|15|Abrir uma porta eletrônica comum.|
|Difícil|20|Invadir a câmera de segurança de um prédio corporativo.|
|Muito difícil|25|Pousar um veículo voador sem motor.|
|Extrema|30|Invadir uma Fortaleza da rede de uma corporação da Mesa.|
|Quase impossível|35|Encontrar a origem do Phantom Signal.|

### Testes opostos comuns

Quando dois personagens disputam a mesma coisa, cada um rola a sua perícia e vence o maior resultado. Em caso de empate, vence quem está se defendendo ou reagindo.

|Situação|Quem age|Quem se opõe|
|---|---|---|
|Esconder-se ou passar despercebido|Furtividade|Percepção|
|Bater uma carteira ou plantar um objeto|Ladinagem|Percepção|
|Mentir|Blefe ou Enganação|Intuição|
|Ameaçar|Intimidação|Vontade|
|Rastrear alguém na rede|Hacking|Hacking|
|Esconder-se de um rastreamento na rede|Hacking|Hacking do rastreador|
|Perseguir ou despistar um veículo|Direção|Direção|
|Agarrar ou se soltar de um agarrão|Atletismo ou Luta|Atletismo ou Acrobacia|
|Negociar um preço|Diplomacia|Diplomacia ou Manha|
|Disfarçar-se diante de quem conhece a pessoa imitada|Atuação|Percepção ou Intuição|
|Impor-se numa reunião formal|Etiqueta|Etiqueta ou Vontade|

Hacks usados em combate não são testes opostos. Eles usam um teste de Hacking contra a defesa de rede do alvo, como um ataque (Capítulo 10).
