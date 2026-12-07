Em New Meridian, tudo está conectado: câmeras, portas, armas, carros, torres automáticas e o cromo dentro das pessoas. Quem domina a Rede domina tudo isso. Este capítulo traz as regras de hacking em tempo real, o catálogo de hacks, a calculadora para criar hacks novos, o mergulho em sistemas protegidos e o que existe além da Muralha.

## 10.1 Quem pode hackear

Qualquer personagem **treinado em Hacking** pode hackear. O que muda de um personagem para outro é o equipamento e o tipo de hack que ele consegue usar.

### Os três tipos de hack

|Tipo|O que faz|O que precisa|
|---|---|---|
|**Invasão**|Abre, liga, desliga ou controla aparelhos e redes: portas, câmeras, elevadores, terminais, torres e veículos sem piloto. Inclui o mergulho (seção 10.9).|Treinamento em Hacking e uma conexão com o alvo (abaixo).|
|**Hack rápido**|Afeta uma criatura e o cromo dela de forma não letal ou tática: cega, distrai, trava armas, aciona alarmes, chama reforços.|Treinamento em Hacking, conexão com o alvo e um **Cyberdeck de Netrunner** (seção 9.7) com o hack instalado.|
|**Hack de combate**|Causa dano ou efeitos letais pelo cromo do alvo: queima, choque, superaquecimento, colapso sináptico.|Treinamento em Hacking, conexão com o alvo e um Cyberdeck de Netrunner com o hack instalado.|

Um personagem sem Cyberdeck de Netrunner só pode usar hacks de invasão. Outros Cyberdecks (Acelerador Temporal, Sistema de Fúria e os demais) não dão acesso a hacks rápidos nem de combate, mesmo que o personagem seja treinado em Hacking.

### Conexão com o alvo

Para hackear, você precisa estar conectado ao alvo de uma destas formas:

- **Sem fio:** o alvo está dentro do alcance da sua Interface Neural (C × 10 metros, onde C é a Categoria da Interface Neural) e você consegue vê-lo, diretamente ou por uma câmera que você já controla.
- **Por cabo:** você está adjacente ao alvo e ligou um cabo nele, ou em um terminal da mesma rede. Ligar o cabo é uma ação secundária. Um alvo que é uma criatura precisa estar agarrado, inconsciente ou ser voluntário.
- **Pela rede local:** você controla uma câmera ou um terminal de um prédio e o alvo está visível por ela. A distância passa a ser contada a partir da câmera ou do terminal.

Um personagem sem Interface Neural (removida ou avariada) só pode hackear por cabo.

### Slots de hacks

O Cyberdeck de Netrunner tem 3 slots de hacks na Categoria 1, 4 na Categoria 2, 5 na Categoria 3, 6 na Categoria 4 e 8 na Categoria 5. Cada hack rápido ou de combate que você pode usar ocupa 1 slot. Os hacks de invasão não ocupam slots: qualquer personagem treinado em Hacking conhece todos eles.

- Instalar ou trocar um hack num slot leva 1 ação de interlúdio, sem teste. Você pode instalar ou trocar quantos hacks quiser nessa ação.
- Um hack precisa ser comprado (Capítulo 12) ou criado pela calculadora (seção 10.8) antes de ser instalado. Um hack comprado fica com você para sempre, mesmo fora do slot.
- Os valores de todos os hacks dependem da Categoria do Cyberdeck de Netrunner, chamada de **C** neste capítulo. Quem tem dois Cyberdecks de Netrunner (pelo Coprocessador de Sistemas) usa a Categoria do melhor e soma os slots dos dois.

## 10.2 Defesa de Rede e o teste de hack

### Defesa de Rede

Toda criatura com pelo menos um implante tem **Defesa de Rede**. Ela mede o quão difícil é entrar no cromo dela.

**Defesa de Rede = 7 + ((Intelecto × 6) + (Moral × 4) + (Técnica × 3) + Nível) / 14**, arredondado para cima, mais os bônus de implantes, Habilidades, Vantagens e Talentos.

Uma criatura sem nenhum implante (rara em New Meridian) não tem Defesa de Rede e é imune a hacks rápidos e de combate, a menos que o hack diga "afeta criaturas sem cromo".

### O teste de hack

Para usar um hack rápido ou de combate contra uma criatura, faça um teste de **1d20 + Hacking** contra a Defesa de Rede dela. Se o resultado for igual ou maior, o hack funciona.

Para usar um hack de invasão contra um aparelho, faça o mesmo teste contra a **Segurança** do aparelho:

|Nível de segurança|Segurança|Exemplos|
|---|---|---|
|Doméstico|10|Eletrodomésticos, portas de apartamento, câmeras de loja.|
|Comercial|14|Lojas grandes, clubes, delegacias de bairro, carros comuns.|
|Corporativo|18|Escritórios de corporação, torres automáticas, veículos da Égide.|
|Militar|22|Bases, arsenais, sistemas da Divisão Ômega, AVs de combate.|
|Ápice|26|O coração dos sistemas da Mesa dos Nove e do Consórcio Sentinela.|

### CD do hack

Alguns hacks pedem que o alvo, ou as criaturas numa área, façam um teste de resistência. A CD desse teste é:

**CD do hack = 10 + (C × 2)**, mais os bônus de implantes (como o Compilador Agressivo), Habilidades, Vantagens e Talentos.

Quando um hack pede um teste de resistência, ele só é feito depois que o teste de hack acerta. Um hack de área faz um teste de hack contra a criatura de maior Defesa de Rede na área; se acertar, todas na área fazem o teste de resistência.

### 20 e 1 naturais

- **20 natural:** o hack acerta mesmo que o resultado não alcance a Defesa de Rede. O dano é dobrado, ou a duração é dobrada se o hack não causar dano.
- **1 natural:** o hack falha, a RAM é gasta, e você é rastreado automaticamente pelo alvo ou pelo sistema (seção 10.5), mesmo que ninguém estivesse rastreando.

## 10.3 Upload e hacks sustentados

### Upload instantâneo

O upload de um hack é **instantâneo**: você gasta a ação e a RAM, faz o teste de hack e, se acertar, o efeito acontece na hora. Não existe upload em andamento, barra de progresso nem passos a completar.

|Tipo de hack|Ação padrão|
|---|---|
|Invasão|Secundária (algumas invasões pedem primária, ver seção 10.7)|
|Hack rápido|Secundária|
|Hack de combate|Primária|

A RAM é gasta mesmo que o teste de hack falhe. Você não pode usar um hack se não tiver RAM suficiente para pagá-lo.

### Limites

- Você só pode usar **um hack de combate por turno**, mesmo que tenha ações e RAM para mais.
- O mesmo hack não se acumula no mesmo alvo. Usar de novo um hack num alvo que já está sob ele só renova a duração.
- Um hack que diz "fora de combate" não pode ser usado durante um combate, nem para começar um.

### Hacks sustentados

Alguns hacks têm duração **sustentada**. Eles continuam funcionando enquanto você quiser, sem custo extra, até que algo os encerre. O número de hacks sustentados que você mantém ao mesmo tempo depende da Categoria do seu Cyberdeck de Netrunner:

|Categoria do Cyberdeck|Hacks sustentados ao mesmo tempo|
|---|---|
|1 e 2|1|
|3 e 4|2|
|5|3|

Personagens sem Cyberdeck de Netrunner sustentam 1 hack de invasão.

Um hack sustentado termina quando:

- Você decide encerrá-lo (ação livre).
- Você sustenta um hack novo acima do seu limite. Você escolhe qual dos antigos termina.
- A conexão com o alvo cai: ele sai do dobro do alcance da sua Interface Neural, ou o cabo é desligado.
- Você fica inconsciente, atordoado ou em surto de ciberpsicose.
- Um netrunner inimigo expulsa você (seção 10.6).
- A cena termina.

## 10.4 Escanear

Escanear é olhar para algo com a óptica e ler os dados que ele transmite. Você precisa de pelo menos um implante nos olhos (a Óptica Básica basta).

- **Ação:** livre, uma vez por turno. Não custa RAM e não exige treinamento em Hacking.
- **Alcance:** qualquer criatura ou aparelho que você veja a até 30 metros (o zoom da óptica não aumenta esse alcance).
- **Duração:** o alvo fica escaneado até o fim da cena. Habilidades e implantes que falam de "criatura que você escaneou" usam isso.
- Escanear não é um hack: não provoca rastreamento.

|O que o scan revela|Criatura|Aparelho|
|---|---|---|
|Sempre|Nome registrado, facção, se tem recompensa ativa pela cabeça (Capítulo 14) e se está com mais ou menos da metade dos PV.|O que o aparelho é, a rede a que pertence e o nível de segurança.|
|Se você for treinado em Hacking|Defesa de Rede, se é netrunner, se está rastreando alguém e os implantes visíveis com a Categoria de cada um.|Os outros aparelhos ligados a ele a até 30 metros.|

Uma criatura com o Talento ou implante que diga "oculta dados" mostra só o nome falso que escolheu, a menos que você passe em Hacking contra a Defesa de Rede dela. Esse teste não custa RAM nem provoca rastreamento.

## 10.5 Rastreamento

Todo hack deixa um rastro. Um netrunner inimigo ou um sistema de segurança pode segui-lo até você. Em Phantom Signal, o rastreamento funciona por **palpite**: você esconde um número e o rastreador tenta adivinhá-lo.

### Quem rastreia

Um **rastreador** é qualquer um destes:

- Um netrunner inimigo consciente na cena, conectado à mesma rede que você está hackeando ou ao alvo.
- Um sistema de segurança de nível Corporativo, Militar ou Ápice (seção 10.2).

Sistemas Domésticos e Comerciais, e criaturas que não são netrunners, não rastreiam.

### Sua assinatura

No seu primeiro hack da cena contra um alvo que tem um rastreador, faça um teste de **1d20 + Hacking**. Esse resultado é o seu **alcance de assinatura**. Escolha em segredo um número inteiro entre 1 e o resultado e anote-o. Esse é o seu **número de assinatura** para a cena. Mostre o resultado do teste ao Narrador, mas não o número.

### O palpite

Sempre que você usar um hack (de qualquer tipo, inclusive o primeiro) contra um alvo com rastreador, cada rastreador dá um palpite: o Narrador diz um número entre 1 e o seu alcance de assinatura.

- Se o palpite for diferente do seu número, nada acontece.
- Se for igual, você está **rastreado**.
- O Narrador anota os palpites errados e **não pode repeti-los** na mesma cena. Cada hack aproxima o rastreador de você.
- Com mais de um rastreador, cada um dá o próprio palpite, mas todos compartilham a lista de palpites errados.

### Netrunners trabalhando juntos

Quando dois ou mais personagens hackeiam a mesma rede na mesma cena, o de maior Hacking faz o teste de assinatura, e cada um dos outros acrescenta 1 Vantagem ao teste. Todos usam o mesmo alcance de assinatura, e cada um escolhe o próprio número. Se um palpite acertar o número de qualquer um deles, **todos** estão rastreados.

### Limpar o rastro

Com uma ação primária e 2 RAM, você refaz o teste de assinatura e escolhe um número novo. A lista de palpites errados é apagada. Se você já estava rastreado, isso não tira o rastreamento: só vale para os próximos hacks.

### Estar rastreado

Um personagem rastreado sofre estas consequências até o fim da cena:

- O rastreador sabe sua posição exata.
- Um netrunner rastreador pode usar hacks contra você de qualquer distância, sem precisar ver você, enquanto você estiver conectado à rede.
- Um sistema rastreador dispara o alarme do local. Reforços chegam em 1d4 rodadas, e todas as câmeras da rede seguem você.
- Seus hacks contra aquela rede sofrem −2 no teste.
- Fora da cena, a facção dona da rede sabe quem você é se tiver seus dados registrados (decisão do Narrador).

O rastreamento termina no fim da cena, quando você se desconecta da rede (saindo do dobro do alcance e sem cabo) ou quando todos os rastreadores ficam inconscientes, são destruídos ou são desligados.

## 10.6 Netrunners inimigos

Netrunners inimigos usam as mesmas regras dos personagens: têm Hacking, RAM, Defesa de Rede e um Cyberdeck com hacks instalados. Eles agem na própria Iniciativa e rastreiam pelo palpite.

### Contra-hack

Quando um hack é usado contra você e você tem um Cyberdeck de Netrunner, pode usar sua reação e pagar a mesma RAM do hack para tentar bloqueá-lo. Faça um teste oposto de Hacking contra quem usou o hack.

- Se você vencer, o hack falha, e o atacante fica rastreado por você até o fim da cena, sem palpite.
- Se empatar ou perder, o hack segue normalmente.

O contra-hack só pode ser usado uma vez por rodada.

### Disputa por um aparelho

Quando você tenta hackear um aparelho que outro hacker está controlando com um hack sustentado, o teste é um teste oposto de Hacking no lugar do teste contra a Segurança. Quem vencer fica com o controle. Se você vencer, o hack sustentado do outro termina (isso é a **expulsão**).

### Exemplo de netrunner inimigo

**Corredora da Lótus de Neon** (Elite, nível 12, calculada pela tabela da seção 17.1). PV 73, RAM 9, Recarga 2, Defesa 16, Defesa de Rede 15, Hacking +8, Cyberdeck de Netrunner Categoria 2 (CD do hack 14). Hacks: Reinício Óptico, Curto-Circuito, Pane de Arma, Silêncio de Rede. Tática: fica atrás de cobertura, rastreia primeiro e só ataca quem já rastreou.

## 10.7 Catálogo de hacks

### Como ler o catálogo

- **C** é a Categoria do seu Cyberdeck de Netrunner. Para hacks de invasão usados por quem não tem esse Cyberdeck, **C** é a Categoria da Interface Neural.
- **CD** é a CD do hack (seção 10.2).
- Todo hack precisa acertar o teste de hack antes. Se houver teste de resistência, ele vem depois.
- "1 rodada" significa até o fim do próximo turno do alvo.
- O dano de **rede** é um tipo de dano próprio, causado direto no sistema nervoso pelo cromo. A redução de dano física não o reduz.
- O preço de cada hack rápido ou de combate está no Capítulo 12. Os hacks de invasão são gratuitos e conhecidos por todo personagem treinado em Hacking.

### Hacks de invasão

|Hack|Ação e RAM|Efeito|
|---|---|---|
|**Abrir ou Trancar**|Secundária, 1 RAM|Abre ou tranca uma porta, um cofre, uma grade ou um elevador eletrônico. Um aparelho trancado por você só é aberto por outro hacker com Hacking contra CD 10 + Hacking.|
|**Controlar Câmera**|Secundária, 1 RAM, sustentado|Você vê pela câmera, gira e dá zoom nela, e pode parar a gravação. A câmera passa a servir de ponto de conexão (seção 10.1).|
|**Desligar Aparelho**|Secundária, 1 RAM|Desliga luzes, máquinas, alto-falantes, um veículo parado ou um eletrodoméstico por 10 rodadas. Não funciona em torres, drones nem armas.|
|**Desativar Alarme**|Primária, 2 RAM|O alarme de um prédio ou de uma área não dispara até o fim da cena. Um alarme que já disparou para de tocar, mas quem foi avisado continua avisado.|
|**Assumir Torre**|Primária, 3 RAM, sustentado|Uma torre automática passa a atacar os alvos que você escolher, na sua Iniciativa, logo depois de você.|
|**Assumir Drone ou Veículo**|Primária, 3 RAM, sustentado|Você controla um drone ou um veículo sem piloto. Com uma ação secundária por turno, ele age na sua Iniciativa. Veículos com motorista exigem os hacks de veículo (seção 13.9).|
|**Baixar Dados**|Primária, 2 RAM|Você copia os arquivos de um terminal para a sua Interface Neural. O Narrador diz o que há de relevante. Arquivos de nível Militar ou Ápice exigem um mergulho (seção 10.9).|
|**Apagar Registros**|Primária, 2 RAM|Apaga as gravações das câmeras e os registros de acesso da rede dos últimos C × 10 minutos. Se você não foi rastreado, a facção dona da rede não descobre quem esteve ali.|
|**Sobrecarga de Aparelho**|Primária, 2 RAM|O aparelho solta faíscas e queima: cada criatura adjacente a ele sofre 1d6 + C de dano elétrico (Reflexos contra CD para metade). O aparelho fica destruído.|
|**Violação de Protocolo**|Primária, 2 RAM, uma vez por rede por cena|Precisa ser feito num terminal, numa câmera controlada ou numa criatura ligada por cabo. Até o fim da cena, todas as criaturas e aparelhos ligados a essa rede têm −2 de Defesa de Rede e −2 de Segurança, e seus hacks contra eles custam 1 RAM a menos (mínimo 1).|

### Hacks rápidos clássicos

|Hack|Ação e RAM|Efeito|
|---|---|---|
|**Sinal de Eco**|Secundária, 1 RAM|Por C rodadas, você vê, através de paredes, todas as criaturas com implantes e todos os aparelhos ligados à mesma rede do alvo a até C × 10 metros dele. Você pode escaneá-los como se os visse.|
|**Reinício Óptico**|Secundária, 2 RAM|O alvo fica cego por 1 rodada (2 rodadas nas Categorias 3, 4 e 5).|
|**Pane de Arma**|Secundária, 2 RAM|Por 2 rodadas, o alvo sofre −(C + 1) nos ataques com armas tecnológicas e inteligentes. Na Categoria 5, a arma que ele estiver segurando também não dispara na primeira rodada.|
|**Trava Motora**|Secundária, 2 RAM|A Movimentação do alvo vira 0 por 1 rodada (2 rodadas nas Categorias 4 e 5). Ele ainda pode agir parado.|
|**Assobio**|Secundária, 1 RAM, fora de combate|O alvo ouve um ruído no aparelho dele e vai até um ponto que você escolher a até C × 3 metros, investigando por 1 rodada. Ele não fica em alerta.|
|**Distração**|Secundária, 1 RAM|Por 2 rodadas, o alvo não pode usar reações e sofre −2 em Percepção.|
|**Choque Sônico**|Secundária, 1 RAM|Por C rodadas, o alvo fica surdo e não pode usar a Interface Neural para se comunicar nem chamar reforços.|
|**Apagar Memória**|Primária, 3 RAM, fora de combate|O alvo faz Vontade contra CD. Se falhar, esquece os últimos C minutos e sai do estado de alerta.|
|**Pane de Cromo**|Secundária, 2 RAM|Escolha um implante ativo do alvo que você viu no scan. Ele fica desativado por C rodadas. Cyberdecks não podem ser escolhidos.|

### Hacks de combate clássicos

|Hack|Ação e RAM|Efeito|
|---|---|---|
|**Curto-Circuito**|Primária, 2 RAM|1d6 + (C × 2) de dano elétrico. Contra drones, robôs e torres, o dano é dobrado.|
|**Superaquecimento**|Primária, 3 RAM|O alvo fica em chamas por 3 rodadas: sofre 1d4 + C de dano térmico no início de cada turno dele. Ele pode gastar uma ação primária para apagar as chamas com Fortitude contra CD.|
|**Contágio**|Primária, 3 RAM|O alvo fica envenenado por 2 rodadas e sofre 1d4 + C de dano químico no início de cada turno dele. O hack salta na hora para mais 1 criatura com implantes a até 6 metros do alvo (2 criaturas nas Categorias 3 e 4, 3 na Categoria 5), sem novo teste de hack.|
|**Esgotamento Sináptico**|Primária, 4 RAM|2d6 + (C × 2) de dano de rede. Se o alvo estiver com metade dos PV ou menos, o dano aumenta em 50%, arredondado para baixo.|
|**Desligamento Total**|Primária, 5 RAM|Se o alvo estiver com C × 4 PV ou menos, ele cai inconsciente por 1d4 × 10 minutos. Se tiver mais PV, sofre 1d6 de dano de rede. Não funciona em criaturas de nível maior que o seu + 5, nem em netrunners.|
|**Indução de Surto**|Primária, 5 RAM|O alvo faz Vontade contra CD. Se falhar, por 1 rodada (2 rodadas nas Categorias 4 e 5) ele ataca a criatura mais próxima, inimiga ou aliada, com o ataque mais forte que tiver. Não dá Marcas de Ciberpsicose.|
|**Detonar Granada**|Primária, 4 RAM|Só funciona num alvo que carrega uma granada tecnológica ou inteligente (o scan mostra). A granada explode no cinto dele, com o dano normal + C, centrado nele. Ele não faz o teste de resistência da granada.|
|**Chamado do Abismo**|Primária, 8 RAM, só na Categoria 5|Você abre uma fresta na Muralha e deixa passar algo do outro lado. 6d6 + 10 de dano de rede no alvo e metade em até 2 outras criaturas com implantes a até 6 metros dele. Você sofre 1d6 de dano de rede que não pode ser reduzido, e todo rastreador presente dá dois palpites em vez de um.|

### Hacks rápidos de New Meridian

|Hack|Ação e RAM|Efeito|
|---|---|---|
|**Falso Aliado**|Secundária, 3 RAM|O alvo faz Vontade contra CD. Se falhar, o sistema de identificação dele marca você como aliado por 1 rodada: ele não ataca você nem usa hacks contra você. O efeito termina se você causar dano a ele ou a um aliado dele que ele possa ver.|
|**Eco Fantasma**|Secundária, 2 RAM|Seu sinal aparece a até C × 3 metros de onde você está, num ponto que você escolher. Por 1 rodada, os ataques do alvo contra você sofrem −2, e ele não pode rastrear você.|
|**Bloqueio de Cyberdeck**|Secundária, 3 RAM|O alvo não pode usar a ativação de nenhum Cyberdeck por C rodadas. Uma ativação já em andamento continua até terminar.|
|**Inversão de Mira**|Secundária, 3 RAM|O próximo ataque à distância do alvo, até o fim do próximo turno dele, vai contra outra criatura que você escolher a até 3 metros do alvo original. O atacante não pode escolher não atacar.|
|**Silêncio de Rede**|Secundária, 3 RAM|O alvo não pode usar hacks, contra-hack nem se comunicar pela Rede por 1 rodada (2 rodadas nas Categorias 4 e 5).|
|**Marca de Caça**|Secundária, 2 RAM, sustentado|Seus aliados com Interface Neural veem o alvo através de paredes a até 30 metros e recebem +1 nos ataques contra ele (+2 na Categoria 5).|
|**Desorientação**|Secundária, 2 RAM|A sua imagem salta na óptica do alvo. Por 1 rodada, a Defesa dele cai em 2 (3 na Categoria 5).|
|**Pânico Induzido**|Secundária, 3 RAM|O alvo faz Vontade contra CD. Se falhar, fica amedrontado por 1 rodada: precisa usar a Movimentação para se afastar de você e sofre −2 nos ataques.|
|**Sobrecarga de RAM**|Secundária, 2 RAM|O alvo perde C de RAM. Não afeta RAM temporária.|
|**Atraso Neural**|Secundária, 2 RAM|O alvo perde a ação secundária do próximo turno dele.|
|**Falso Alarme**|Primária, 3 RAM, fora de combate|Todos os guardas e funcionários ligados à rede do alvo a até C × 10 metros recebem um alerta falso e vão até um ponto que você escolher, ficando lá por 3 rodadas. Se houver rastreador, ele dá um palpite a mais por este hack.|
|**Pane Robótica**|Secundária, 2 RAM|Um drone, robô ou torre fica desligado por C rodadas. Usado em um drone de um personagem, ele faz Hacking contra CD para religar o drone com uma ação secundária.|
|**Mão Fantasma**|Secundária, 3 RAM|O alvo faz Fortitude contra CD. Se falhar, larga o que estiver segurando numa das mãos, à sua escolha. Armas de implante não são afetadas.|
|**Vínculo de Dor**|Secundária, 2 RAM|Por 2 rodadas, sempre que o alvo causar dano a alguém, ele sofre C de dano de rede.|
|**Ruído Branco**|Secundária, 2 RAM|Centrado no alvo, num raio de 3 metros: por 1 rodada, todas as criaturas ficam surdas e não podem se comunicar pela Rede, e todo alarme e alto-falante da área fica mudo.|

### Hacks de combate de New Meridian

|Hack|Ação e RAM|Efeito|
|---|---|---|
|**Pulso de Sobrecarga**|Primária, 4 RAM|Centrado no alvo, num raio de 3 metros: 1d6 + C de dano elétrico em cada criatura com implantes (Reflexos contra CD para metade).|
|**Queima de Implante**|Primária, 5 RAM|Escolha um implante do alvo, visto no scan, de Categoria igual ou menor que C. O alvo faz Fortitude contra CD. Se falhar, o implante fica avariado (seção 9.6). Cyberdecks e implantes básicos não podem ser escolhidos.|
|**Hemorragia Digital**|Primária, 3 RAM|O alvo começa a sangrar: sofre 1d4 + C de dano no início de cada turno dele até alguém passar num teste de Medicina contra CD 12 + C com uma ação primária, ou até o fim da cena.|
|**Colapso de Equilíbrio**|Primária, 3 RAM|1d6 + C de dano de rede, e o alvo fica derrubado sem teste.|
|**Fritura Lenta**|Primária, 2 RAM, sustentado|No início de cada turno do alvo, ele sofre 1d4 + C de dano de rede.|
|**Arco Elétrico**|Primária, 4 RAM|1d6 + C de dano elétrico no alvo e em mais 1 criatura com implantes a até 6 metros dele (2 nas Categorias 3 e 4, 3 na Categoria 5). Cada criatura só é atingida uma vez.|
|**Explosão de Bateria**|Primária, 5 RAM|Só funciona num alvo que segura uma arma tecnológica ou inteligente, ou tem uma arma de implante. 2d6 + C de dano explosivo no alvo e em cada criatura adjacente a ele (Reflexos contra CD para metade, só para os adjacentes). A arma fica avariada.|
|**Retroalimentação**|Secundária, 2 RAM|O próximo dano que o alvo sofrer até o fim do seu turno aumenta em C × 2. Conta como hack de combate para o limite de um por turno.|
|**Choque Cardíaco**|Primária, 4 RAM|Só funciona num alvo com implante no Sistema Circulatório. 2d6 + C de dano de rede, e o alvo faz Fortitude contra CD ou fica atordoado por 1 rodada.|
|**Travamento de Articulações**|Primária, 3 RAM|Só funciona num alvo com implante no Esqueleto ou nas Pernas. 1d6 + C de dano de rede, e por C rodadas a Movimentação dele cai pela metade e ele sofre −2 em Reflexos.|
|**Sifão**|Primária, 3 RAM|1d6 + C de dano de rede. Você recupera RAM igual à metade do dano causado, arredondada para baixo, até o máximo de C.|
|**Descarga em Massa**|Primária, 4 RAM|Todos os drones, robôs e torres inimigos a até C × 5 metros do alvo sofrem 2d6 + C de dano elétrico, sem teste de resistência. O alvo precisa ser um drone, robô ou torre.|
|**Golpe de Misericórdia**|Primária, 4 RAM|Se o alvo estiver com um quarto dos PV ou menos, sofre 3d6 + (C × 2) de dano de rede. Se não estiver, sofre 1d6 de dano de rede.|
|**Arma Incandescente**|Primária, 3 RAM|Por 2 rodadas, sempre que o alvo atacar com uma arma tecnológica, inteligente ou de implante, ele sofre 1d6 + C de dano térmico.|
|**Cascata Sináptica**|Primária, 3 RAM|1d8 + C de dano de rede. Se o alvo foi afetado por outro hack seu ou de um aliado nesta rodada, o dano aumenta em C × 2.|

## 10.8 Calculadora de hacks

A calculadora cria hacks rápidos e de combate que não estão no catálogo, e mostra como os hacks do catálogo foram balanceados. Hacks de invasão não são criados pela calculadora.

### Passo 1: escolha o tipo

- **Hack rápido:** ação secundária. Não pode ter componentes de dano.
- **Hack de combate:** ação primária. Precisa ter pelo menos um componente de dano ou de condição.

### Passo 2: compre os componentes

Cada componente custa **pontos de hack (PH)**.

|Componente|Custo em PH|Limite|
|---|---|---|
|1d6 de dano (escolha o tipo: rede, elétrico, térmico ou químico)|3 por dado|C + 1 dados|
|+C de dano|2|Uma vez|
|+(C × 2) de dano|4|No lugar de +C|
|Dano dobrado contra um tipo de alvo (drones, robôs, torres ou veículos)|1|Um tipo|
|Dano aumenta 50% se o alvo estiver com metade dos PV ou menos|2|—|
|Dano contínuo: o dano se repete no início de cada turno do alvo por 2 rodadas|+3|—|
|Condição leve por 1 rodada: derrubado, surdo, distraído (sem reações) ou −2 na Defesa|2|Duas condições|
|Condição pesada por 1 rodada: cego, atordoado, Movimentação 0, sem ação secundária ou sem hacks|4|Uma condição|
|Duração de C rodadas no lugar de 1 rodada|+2 por condição|—|
|Sustentado (no lugar de uma duração)|+3|Só hacks sem condição pesada|
|Tirar C de RAM do alvo|3|—|
|Você recupera RAM igual a metade do dano, até C|3|—|
|Área: raio de 3 metros centrado no alvo|4|—|
|Salto: atinge mais 1 criatura a até 6 metros do alvo|3 por criatura|C criaturas|
|Redução: o alvo faz um teste de resistência contra a CD do hack; se passar, o hack não tem efeito (ou causa metade do dano)|−2|—|
|Restrição: só funciona num tipo de alvo (com certo implante, com arma, com pouca vida)|−2|Uma restrição|
|Fora de combate|−2|—|

O total de PH nunca pode ser menor que 2.

### Passo 3: veja a Categoria mínima e o custo de RAM

|Total de PH|Categoria mínima do Cyberdeck|
|---|---|
|2 a 4|1|
|5 a 7|2|
|8 a 10|3|
|11 a 14|4|
|15 a 18|5|
|19 ou mais|Proibido|

**Custo de RAM = PH ÷ 3, arredondado para baixo, mínimo 1.** Um hack que tira RAM do alvo ou devolve RAM a você custa 1 RAM a mais.

Um hack só pode ser instalado num Cyberdeck de Netrunner com a Categoria mínima ou maior. Os valores com C usam a Categoria real do deck, e não a mínima. Os hacks do catálogo foram ajustados à mão e podem diferir da calculadora em 1 RAM.

### Passo 4: crie o hack

Criar um hack leva 1 ação de interlúdio e um teste de Hacking contra CD 12 + PH. O material custa recursos iguais ao custo de RAM do hack. Se falhar, você perde a ação, mas não os recursos, e pode tentar de novo. O hack pode ser vendido ou copiado para aliados com outra ação de interlúdio, sem teste.

### Exemplo: Martelo de Estática

Nix quer um hack de combate que derrube e machuque.

- 1d6 de dano elétrico (3 PH), +C de dano (2 PH) e derrubado por 1 rodada (2 PH). Total: 7 PH.
- Ela acrescenta um teste de Fortitude para evitar o efeito (−2 PH). Total: 5 PH.
- **Resultado:** Categoria mínima 2, custo de 1 RAM (5 ÷ 3 = 1). Ela cria o hack com Hacking contra CD 17 e 1 recurso.

## 10.9 Mergulho

Os hacks comuns funcionam por fora da rede: você olha para um aparelho e manda um comando. Os sistemas Militares e Ápice, os cofres de dados das corporações e os servidores que controlam um prédio inteiro só se abrem para quem entra neles. Isso é o **mergulho**: a mente do netrunner deixa o corpo e percorre a **arquitetura** do sistema, nó por nó.

### Começar um mergulho

- Você precisa ser treinado em Hacking e estar ligado por cabo a um terminal ou servidor da arquitetura. Mergulhar sem fio não é possível.
- Entrar leva uma ação primária e não custa RAM.
- Enquanto mergulha, seu corpo fica largado: você está derrubado, não pode se mover nem agir com o corpo, e ataques contra o seu corpo recebem +5. Você sente quando o corpo sofre dano.
- As rodadas do mergulho correm junto com as rodadas da cena. Você continua na mesma Iniciativa.
- O rastreamento (seção 10.5) funciona normalmente: toda arquitetura de nível Corporativo ou maior é um rastreador. Se você for rastreado dentro de uma arquitetura, a segurança física do local sabe onde está o seu corpo.

### A arquitetura

Uma arquitetura é uma sequência de **nós** ligados em profundidade. Você entra pelo primeiro nó e desce um de cada vez.

|Segurança da arquitetura|Número de nós|Gelos|Recompensa no nó mais fundo|
|---|---|---|---|
|Corporativa (18)|4|2|Arquivos corporativos ou o controle de um prédio|
|Militar (22)|6|3|Arquivos militares, controle de armas e torres|
|Ápice (26)|8|5|Segredos da Mesa dos Nove ou do Consórcio Sentinela|

Cada nó é de um destes tipos. O Narrador monta a arquitetura antes da cena ou rola 1d6 para cada nó depois do primeiro:

|1d6|Nó|O que acontece|
|---|---|---|
|1|Vazio|Nada. Você pode descer sem teste.|
|2 e 3|Gelo|Um programa de defesa (abaixo) bloqueia o nó.|
|4|Arquivo|Dados com valor. Copiar leva uma ação primária.|
|5|Controle|Você pode usar qualquer hack de invasão em qualquer aparelho do prédio, sem teste e sem precisar ver o aparelho, enquanto estiver neste nó.|
|6|Porta trancada|Para descer, você precisa passar em Hacking contra a Segurança da arquitetura. Se falhar, pode tentar de novo na próxima rodada.|

Se uma arquitetura tiver menos gelos do que a tabela pede, o Narrador transforma nós vazios em gelo até completar o número.

### Ações no mergulho

|Ação|Tipo|Efeito|
|---|---|---|
|Descer|Secundária|Vai para o próximo nó, se o atual não tem gelo ativo nem porta trancada.|
|Subir|Secundária|Volta para o nó anterior. Gelos destruídos continuam destruídos.|
|Usar hack|Conforme o hack|Seus hacks rápidos e de combate funcionam contra os gelos, com a Defesa de Rede do gelo.|
|Usar daemon|Secundária|Ativa um daemon (abaixo).|
|Sair|Primária|Volta ao corpo, se você estiver no primeiro nó.|
|Desconexão de emergência|Livre, uma vez|Volta ao corpo de qualquer nó. Você sofre 2d6 de dano de rede, que não pode ser reduzido, e fica atordoado por 1 rodada.|

Um aliado ao lado do seu corpo pode desligar o cabo com uma ação secundária. Isso conta como desconexão de emergência.

### Gelos

Todo gelo tem Defesa de Rede igual à Segurança da arquitetura e PV iguais a 10 + Segurança. Ele age na Iniciativa da arquitetura, logo depois do netrunner mais rápido. Um gelo só age contra netrunners que estejam no nó dele.

|Gelo|O que faz no turno dele|
|---|---|
|**Muralha Menor**|Não ataca. Enquanto existir, ninguém desce do nó. Tem o dobro dos PV.|
|**Mastim**|Ataca um netrunner: Segurança − 8 no teste contra a Defesa de Rede dele, 2d6 de dano de rede.|
|**Queimador**|Ataca um netrunner como o Mastim, com 1d6 de dano de rede. Se acertar, o netrunner faz Fortitude contra CD igual à Segurança; se falhar, um implante dele, escolhido pelo Narrador, fica avariado (seção 9.6).|
|**Sentinela**|Não ataca. Dá um palpite de rastreamento a mais a cada turno dele, mesmo que ninguém tenha usado hack.|
|**Espelho**|Usa contra um netrunner o último hack que ele usou no mergulho, com Segurança − 8 no teste e CD igual à Segurança − 4.|
|**Âncora**|Não ataca. Enquanto existir, a desconexão de emergência causa 4d6 em vez de 2d6.|

### Daemons

Daemons são programas de mergulho. Você carrega até C daemons, onde C é a Categoria do seu Cyberdeck de Netrunner, ou 1 daemon se não tiver esse Cyberdeck. Daemons não ocupam slots de hacks. Cada daemon só pode ser usado uma vez por mergulho. Os preços estão no Capítulo 12.

|Daemon|RAM|Efeito|
|---|---|---|
|**Picareta**|2|Você recebe +5 no próximo teste contra uma porta trancada.|
|**Chave Mestra**|4|Uma porta trancada se abre sem teste. Não funciona em arquiteturas Ápice.|
|**Marreta**|3|Um gelo no seu nó sofre 3d6 + (C × 2) de dano, sem teste.|
|**Isca**|2|Até o fim da rodada, todos os gelos do seu nó atacam a isca e não você.|
|**Véu**|3|Pelo resto do mergulho, a lista de palpites errados não é apagada quando você limpa o rastro: só o seu número muda.|
|**Copiador**|2|Copiar um arquivo vira uma ação secundária neste nó.|

### Dano e 0 PV no mergulho

O dano de rede sofrido no mergulho tira PV normalmente. Um netrunner que chega a 0 PV dentro de uma arquitetura é expulso dela: o corpo fica com 0 PV, morrendo, e a Interface Neural fica avariada.

### Recompensas

- **Arquivos comuns:** valem Segurança × 100 × 1d6 eddies para o fixer certo, ou uma pista para o contrato.
- **Arquivos do nó mais fundo:** valem o dobro, ou são o objetivo do contrato.
- **Controle:** permite abrir caminho para o resto da equipe enquanto você ficar no nó.
- Vender arquivos da arquitetura de uma facção pode colocar uma recompensa pela sua cabeça (Capítulo 14).

### Mergulho em grupo

Até 3 netrunners podem mergulhar juntos na mesma arquitetura, cada um ligado por cabo. Cada um age no próprio turno e pode estar num nó diferente. Todos compartilham o rastreamento como na seção 10.5. Um netrunner pode usar hacks e daemons em gelos de outro nó apenas se estiver no nó vizinho.

## 10.10 Além da Muralha

A Rede que existe hoje é a metade segura de algo muito maior. Na Segunda Guerra Corporativa, programas autônomos tomaram a Rede antiga e quase derrubaram as cidades. O que sobrou foi isolado atrás da **Muralha**, mantida pelo Consórcio Sentinela. Do outro lado vivem as **IAs errantes**, restos de código de antes da guerra e coisas que ninguém sabe nomear.

Atravessar a Muralha é crime para a Mesa dos Nove, e o Consórcio Sentinela caça quem tenta. Mesmo assim, netrunners atravessam: o que existe do outro lado vale mais do que qualquer cofre corporativo.

### Como atravessar

- Só um personagem com Cyberdeck de Netrunner de Categoria 5 pode atravessar.
- É preciso achar uma **fresta**: um ponto fraco da Muralha. Uma fresta é sempre o nó mais fundo de uma arquitetura Ápice, ou um local que o Narrador cria como gancho de campanha.
- Atravessar leva uma ação primária e um teste de Hacking contra CD 30. Se falhar, você sofre 3d6 de dano de rede que não pode ser reduzido e é rastreado pelo Consórcio Sentinela.

### O custo de ficar lá

No fim de cada rodada além da Muralha, você faz um teste de Vontade contra CD 15 + o número de rodadas que já passou lá. Se falhar, recebe 1 Marca de Ciberpsicose (seção 9.5). A mente humana não foi feita para aquele lugar.

Voltar é uma ação primária pela mesma fresta, sem teste. A desconexão de emergência também funciona, mas causa 6d6 de dano de rede.

### IAs errantes

Uma IA errante usa as regras de um netrunner inimigo de nível muito alto, com Defesa de Rede entre 24 e 30. Ela pode atacar, fugir, ignorar você ou conversar. O Narrador decide o que ela quer, e quase nunca é o que parece.

### Pactos

Uma IA errante pode oferecer um **pacto**: ela dá algo que só ela tem (um hack único, um segredo, um engrama de alguém que morreu) em troca de algo que você faça no mundo real. As regras de um pacto:

- O pacto é combinado em palavras, e o Narrador anota os termos exatos.
- Ao aceitar, você recebe 1 Marca de Ciberpsicose.
- Se você cumprir a sua parte, a IA cumpre a dela.
- Se não cumprir, a IA pode, a qualquer momento depois, usar um hack de combate de Categoria 5 contra você de qualquer lugar onde haja Rede, sem teste de hack e sem que você possa usar contra-hack. Isso acontece uma vez por pacto quebrado.

### O Sinal Fantasma

O Phantom Signal, a transmissão que atravessa a cidade (Capítulo 2), parece vir do outro lado da Muralha. Ninguém sabe se é uma IA, um engrama, um defeito da Muralha ou uma mensagem. O Narrador decide a verdade da sua campanha, e o Capítulo 17 traz sugestões.
