## 12.1 Categorias

Todo item de _Eidos_ tem uma **categoria**, de 0 a 6. A categoria diz o quão bem o item foi feito e o quão bem ele está conservado: uma faca de cozinha é categoria 1; uma lâmina forjada à mão por um mestre ferreiro da família Valdés é categoria 6; a mesma lâmina, rachada ao meio, é categoria 0.

| Categoria | Nome         | O que significa                     |
| --------- | ------------ | ----------------------------------- |
| 0         | Quebrado     | Danificado, mal funciona            |
| 1         | Comum        | O item de qualquer loja             |
| 2         | Bom          | Uma marca confiável, bem cuidado    |
| 3         | Superior     | O melhor de uma loja comum          |
| 4         | Profissional | Feito para quem vive disso          |
| 5         | Excepcional  | Raro, caro, desejado                |
| 6         | Obra-prima   | O ápice do que aquele item pode ser |

### Como a categoria muda os números

Os valores de todo item são definidos na categoria 1. Cada categoria acima **multiplica o valor da anterior por 1,3**. As tabelas deste capítulo mostram o resultado arredondado para o inteiro mais próximo, mas a conta continua com o valor real: um bônus de +1 na categoria 1 vira 1,3 (+1), 1,69 (+2), 2,2 (+2), 2,86 (+3) e 3,71 (+4).

- **Dados.** Em valores de dano e cura, o que se multiplica é a quantidade de dados: uma arma de 1d8 tem 1d8, 1d8, 2d8, 2d8, 3d8 e 4d8 nas categorias 1 a 6.
- **Exceção: kits de ferramentas.** O bônus de um kit é sempre igual à categoria dele (seção 12.14).
- **O que não muda.** Propriedades, tipos de dano, alcances fixos e regras de uso são iguais em todas as categorias, salvo quando a tabela disser o contrário.

### Categoria 0: quebrado

Um item de categoria 0 ainda funciona, mas mal: tem **metade dos valores da categoria 1** (arredondada para baixo, mínimo 1; em dados, metade do total rolado) e dá **+1 desvantagem** em todo teste feito com ele. Uma poção ou um remédio de categoria 0 está vencido e tem só a metade do efeito.

### Propriedades de categoria alta

Alguns poucos itens ganham uma propriedade extra na categoria 5 ou 6, indicada na coluna "Especial" das tabelas. Além disso, as armas passam a aplicar o efeito do próprio tipo de dano (Capítulo 7, efeito no alvo):

- **categoria 5:** em todo acerto crítico;
- **categoria 6:** em todo acerto com 18 ou mais no d20.

### Como um item perde categoria

| Causa          | Quando acontece                                                                                                                                                                                                                             | Efeito                                                      |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Falha crítica  | O portador tira 1 natural num teste feito com o item (atacar com a arma, usar o kit, operar o aparelho), ou sofre um acerto crítico enquanto usa a armadura ou o escudo. (Situacional, o narrador decide se ele perde ou não uma categoria) | −1 categoria                                                |
| Ataque ao item | Alguém ataca o item diretamente. Ele tem Integridade igual a 5 × a categoria e a Defesa do portador (ou 10, se estiver solto). Quando a Integridade chega a 0                                                                               | −1 categoria, e a Integridade volta cheia na categoria nova |
| Desgaste       | O item foi usado em cena e passou 3 interlúdios seguidos sem uma ação de Manutenção do dono                                                                                                                                                 | −1 categoria                                                |

Poções, remédios e munições não se desgastam. Uma ação de Manutenção revisa todos os itens do personagem e zera o desgaste de todos, sem custo extra.

### Consertar e melhorar

Na ação de Manutenção (Capítulo 11), subir um item uma categoria custa **a categoria atual + 1, em Recursos**. Consertar um item quebrado é o mesmo que subi-lo da categoria 0 para a 1: custa 1 Recurso.

| De  | Para | Recursos |
| --- | ---- | -------- |
| 0   | 1    | 1        |
| 1   | 2    | 2        |
| 2   | 3    | 3        |
| 3   | 4    | 4        |
| 4   | 5    | 5        |
| 5   | 6    | 6        |

Poções, remédios e munições não sobem de categoria: são comprados ou fabricados na categoria em que vão ser usados.

## 12.2 Preços e lojas

O preço de todo item é definido na categoria 1. A partir dela, cada categoria custa mais que a anterior, sempre arredondando para cima:

| Da categoria | Para a categoria | Preço                       |
| ------------ | ---------------- | --------------------------- |
| 1            | 2                | × 1,2                       |
| 2            | 3                | × 1,2                       |
| 3            | 4                | × 1,3                       |
| 4            | 5                | × 1,3                       |
| 5            | 6                | × 1,3                       |
| 1            | 0                | 25% do preço da categoria 1 |

As tabelas deste capítulo já trazem o valor e o preço de cada item em todas as categorias, no formato **valor · preço**. Na coluna da categoria 0, "½" quer dizer metade do valor da categoria 1. As munições têm uma regra própria para a categoria 0 (seção 12.8).

> _Exemplo:_ uma faca de combate custa 30 € na categoria 1. Na 2, 30 × 1,2 = 36 €; na 3, 36 × 1,2 = 43,2, arredondado para 44 €; na 4, 44 × 1,3 = 57,2, arredondado para 58 €.

### Onde comprar

| Categoria | Onde se encontra                                                                                                                                                                                                                    |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0 a 3     | Qualquer loja do ramo, inclusive online, com entrega no dia seguinte                                                                                                                                                                |
| 4 e 5     | Lojas especializadas: armeiros licenciados, farmácias de manipulação, lojas de CAD de rua nobre                                                                                                                                     |
| 6         | Só sob encomenda ou fabricando (seção 12.3). Uma encomenda chega no interlúdio seguinte ao do pedido, se o personagem conseguir um fornecedor, o que pode exigir um vínculo, um contato de estágio ou um teste de Reputação (CD 18) |

**Revender** um item rende metade do preço da categoria atual dele.

**Marcas.** Alguns itens trazem a marca entre parênteses: Iyer, Valdés, Tan, Calloway. A marca dá cor ao mundo, mas não muda nada nas regras; o mesmo item de outra marca funciona igual.

## 12.3 Legalidade e fabricação

### Legalidade

Toda tabela tem uma coluna "Legal", ligada às licenças do Capítulo 6.

| Marcação | Quem pode portar e usar em público                                                           |
| -------- | -------------------------------------------------------------------------------------------- |
| Livre    | Qualquer pessoa                                                                              |
| Civil    | Quem tem licença civil; estudantes com licença acadêmica, só no campus ou em legítima defesa |
| Prof.    | Quem tem licença profissional ligada ao item: policiais, seguranças, médicos                 |
| Esp.     | Quem tem licença especial: militares e casos aprovados pelo CIM                              |
| Ilegal   | Ninguém fora das forças autorizadas                                                          |

Armas de fogo são, no mínimo, de uso profissional. Num mundo em que qualquer mago carrega no pulso algo mais perigoso que uma pistola, elas são o recurso de quem ficou sem PS, dos não-magos e das forças de segurança. Portar um item sem a licença certa rende multa e apreensão; itens ilegais são crime e evento de Reputação negativo (Capítulo 4). O mercado clandestino existe, mas é tratado de forma narrativa: o narrador decide preços, riscos e quem vende.

### Fabricar Item

**Custo:** 1 ação de interlúdio e Recursos iguais à categoria desejada + 1.

O personagem escolhe um item deste capítulo e a categoria que quer, gasta a ação e os Recursos, e o item fica pronto ao fim do interlúdio. **Não há teste:** o custo já representa o tempo, as peças e o trabalho.

| Categoria desejada | 1   | 2   | 3   | 4   | 5   | 6   |
| ------------------ | --- | --- | --- | --- | --- | --- |
| Recursos           | 2   | 3   | 4   | 5   | 6   | 7   |

Algumas fabricações rendem mais de uma unidade por ação:

| Tipo de item                               | Quantidade por ação                                   |
| ------------------------------------------ | ----------------------------------------------------- |
| Armas, armaduras, escudos e kits           | 1                                                     |
| Munições                                   | 3 pacotes                                             |
| Poções                                     | 1                                                     |
| Remédios                                   | 2                                                     |
| Eletrônicos, acessórios de CAD e implantes | 1                                                     |
| Itens arcanos                              | 1; o personagem precisa conhecer a magia gravada nele |
| Itens mundanos                             | 1                                                     |

Fabricar um item exige as ferramentas da área: uma oficina, um laboratório, uma bancada. Os institutos têm todas, e os clubes ligados à área também. A ação Fabricar Item entra na lista de ações de interlúdio do Capítulo 11.

## 12.4 Glossário de propriedades

As propriedades são uma lista fechada: toda propriedade que aparece numa tabela está aqui, com a regra completa. Armas corpo a corpo atacam com **Luta**; armas à distância e arremessadas, com **Pontaria**.

### Armas

| Propriedade  | Regra                                                                                                                                                                                   |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Leve         | Sacar ou guardar a arma é uma ação livre. Quem empunha duas armas Leves pode, depois de atacar com a primeira, atacar com a segunda usando uma ação secundária, com −2 no acerto        |
| Pesada       | Exige Força 2 ou mais; sem isso, o acerto tem −2                                                                                                                                        |
| Duas Mãos    | Precisa das duas mãos para atacar                                                                                                                                                       |
| Versátil     | Pode ser usada com uma mão ou com as duas; com as duas, causa +2 de dano                                                                                                                |
| Alcance      | Ataca alvos a até 3 m                                                                                                                                                                   |
| Arremesso    | Pode ser arremessada a até 9 m, usando Pontaria                                                                                                                                         |
| Ocultável    | Escondida no corpo, só é encontrada numa revista com Percepção (CD 15)                                                                                                                  |
| Precisa      | +1 no acerto. Não muda com a categoria                                                                                                                                                  |
| Perfurante X | O dano ignora X pontos de RD do alvo                                                                                                                                                    |
| Não Letal    | Quem reduz um alvo a 0 PV com esta arma pode deixá-lo inconsciente e estável, em vez de morrendo                                                                                        |
| Atordoante   | Um alvo atingido faz Fortitude (CD 10 + Luta ou Pontaria do atacante) ou perde a ação secundária do próximo turno                                                                       |
| Desarmar     | +2 em testes para desarmar                                                                                                                                                              |
| Derrubar     | Um alvo atingido faz Fortitude (CD 10 + Luta do atacante) ou cai                                                                                                                        |
| Distância    | Curta: 9 m. Média: 30 m. Longa: 100 m. Até o dobro da distância, o acerto tem −2; além disso, não é possível atacar                                                                     |
| Disparo      | Usa munição: o primeiro disparo em cada cena gasta 1 pacote, que dura até o fim dela (seção 12.8)                                                                                       |
| Recarga      | Depois de cada ataque, é preciso uma ação secundária para recarregar antes de atacar de novo                                                                                            |
| Rajada       | Com a ação de ataque, faz dois ataques contra o mesmo alvo, cada um com −3 no acerto                                                                                                    |
| Automática   | Com uma ação primária e um pacote de munição extra, varre uma área de 2 células: todos ali fazem Reflexos (CD 10 + Pontaria do atacante) e sofrem o dano da arma, ou metade se passarem |
| Silenciosa   | O ataque não revela o atacante numa cena de furtividade (Capítulo 4)                                                                                                                    |
| Área X       | O ataque atinge X células a partir do ponto de impacto; quem estiver nelas faz Reflexos para sofrer metade do dano                                                                      |

### Armaduras, roupas e escudos

| Propriedade        | Regra                                                                           |
| ------------------ | ------------------------------------------------------------------------------- |
| Discreta           | Parece roupa comum. Perceber que é proteção exige Percepção (CD 15)             |
| Volumosa           | −2 em Acrobacia e em Furtividade                                                |
| Selada             | Imune a gases, fumaça e venenos inalados enquanto estiver fechada               |
| Uniforme           | Conta como o uniforme oficial de um instituto ou instituição                    |
| Resistência a X    | O dano do tipo X cai à metade                                                   |
| Leve (escudo)      | Não atrapalha o uso da outra mão, nem conjurar com ela                          |
| Pesado (escudo)    | Exige Força 2 ou mais; sem isso, −1 em Acrobacia e em todos os testes de acerto |
| Discreto (escudo)  | Parece um objeto comum                                                          |
| Ocultável (escudo) | Dobrado, cabe numa bolsa                                                        |

### Regras gerais

- **Uma armadura só.** Um personagem usa uma armadura ou roupa de proteção por vez. Escudos se somam a ela.
- **Defesa e RD.** As armaduras dão Defesa e, em poucos casos, RD e resistências. Os escudos dão RD e, em poucos casos, resistências. O bônus de Defesa da armadura soma à Defesa normal do personagem.
- **Resistências.** Duas resistências ao mesmo tipo não se somam.
- **Magia.** Armaduras e escudos não atrapalham a conjuração: o CAD não se importa com o que o mago veste.

## 12.5 Itens mundanos

Itens mundanos são tudo o que não tem efeito nas regras: roupas comuns, móveis, comida, um computador de casa. Eles não aparecem nas tabelas de equipamento, e todos têm o mesmo preço por categoria. A categoria só diz o quão bom, bonito ou caro o item é.

| Categoria | 0   | 1   | 2   | 3   | 4    | 5    | 6    |
| --------- | --- | --- | --- | --- | ---- | ---- | ---- |
| Preço     | 2 € | 5 € | 6 € | 8 € | 11 € | 15 € | 20 € |

Os preços são uma abstração: o jogo não conta centavos, e um computador de 20 € não é barato no mundo, é barato para as regras. Quando um item mundano importar de verdade para a história (o carro da família, o apartamento, um presente caro), o narrador decide o preço.

### Exemplos

| Item                | Categoria 1                               | Categoria 3                                     | Categoria 6                                         |
| ------------------- | ----------------------------------------- | ----------------------------------------------- | --------------------------------------------------- |
| Computador          | Um notebook usado, lento e barulhento     | Uma estação de trabalho nova, com tela dobrável | Neurotecnologia quântica com hardware paramilitar   |
| Celular             | Um modelo de entrada, com a tela trincada | Um modelo do ano, com câmera holográfica        | Um protótipo da Calloway que ninguém mais tem       |
| Roupa               | Camiseta e calça de loja de departamento  | Uma peça de marca, sob medida                   | Alta-costura com tecido inteligente que muda de cor |
| Relógio             | Digital de plástico                       | Analógico de aço, de marca                      | Mecânico de colecionador, feito à mão               |
| Fones de ouvido     | Com fio, de camelô                        | Sem fio, com cancelamento de ruído              | Condução óssea com áudio espacial                   |
| Mochila             | De lona, comprada no centro               | De couro, à prova d'água                        | Feita por estilista, com carregador embutido        |
| Óculos              | De grau, da ótica do bairro               | Com lentes que escurecem ao sol                 | Armação de titânio com lentes de cristal            |
| Perfume             | De farmácia                               | Importado                                       | Exclusivo, feito para quem o usa                    |
| Refeição            | Lanche de cantina                         | Restaurante bom                                 | Jantar de chef com estrela                          |
| Bebida              | Refrigerante                              | Vinho de safra                                  | Um destilado de duzentos anos                       |
| Livro               | Edição de bolso                           | Capa dura ilustrada                             | Primeira edição autografada                         |
| Instrumento musical | Violão de iniciante                       | Instrumento profissional                        | Peça de luthier lendário                            |
| Bicicleta           | Usada, de feira                           | De carbono, para estrada                        | Feita sob medida, com quadro inteligente            |
| Móvel               | Montado de caixa                          | De madeira maciça                               | Design autoral, peça única                          |
| Joia                | Bijuteria                                 | Ouro e pedras pequenas                          | Peça de leilão                                      |
| Maquiagem           | Básica, de farmácia                       | Profissional                                    | Linha de luxo personalizada                         |
| Material escolar    | Caderno e caneta                          | Tablet com caneta digital                       | Lousa holográfica de bolso                          |
| Luminária           | Lâmpada simples                           | Luz inteligente com cores                       | Escultura luminosa interativa                       |

## 12.6 Armas corpo a corpo

Armas corpo a corpo atacam com Luta. Num mundo de magos, elas são o plano B: quem gastou os PS ou ficou Desvinculado ainda precisa de algo nas mãos. Cada célula mostra **dano · preço** na categoria.

| Arma                       | Legal | Dano       | Propriedades                                            | 0         | 1            | 2             | 3             | 4             | 5             | 6             | Especial             |
| -------------------------- | ----- | ---------- | ------------------------------------------------------- | --------- | ------------ | ------------- | ------------- | ------------- | ------------- | ------------- | -------------------- |
| Faca de combate            | Livre | Cortante   | Leve, Arremesso, Ocultável                              | ½ · 8 €   | 1d4 · 30 €   | 1d4 · 36 €    | 2d4 · 44 €    | 2d4 · 58 €    | 3d4 · 76 €    | 4d4 · 99 €    | —                    |
| Soco-inglês                | Civil | Concussivo | Leve, Ocultável                                         | ½ · 5 €   | 1d4 · 20 €   | 1d4 · 24 €    | 2d4 · 29 €    | 2d4 · 38 €    | 3d4 · 50 €    | 4d4 · 65 €    | Cat. 6: Atordoante   |
| Luvas de impacto (Iyer)    | Civil | Concussivo | Leve, Ocultável                                         | ½ · 63 €  | 1d6 · 250 €  | 1d6 · 300 €   | 2d6 · 360 €   | 2d6 · 468 €   | 3d6 · 609 €   | 4d6 · 792 €   | Cat. 6: Derrubar     |
| Bastão retrátil            | Civil | Concussivo | Leve, Ocultável, Não Letal                              | ½ · 10 €  | 1d6 · 40 €   | 1d6 · 48 €    | 2d6 · 58 €    | 2d6 · 76 €    | 3d6 · 99 €    | 4d6 · 129 €   | —                    |
| Bastão de choque           | Civil | Elétrico   | Leve, Não Letal                                         | ½ · 30 €  | 1d4 · 120 €  | 1d4 · 144 €   | 2d4 · 173 €   | 2d4 · 225 €   | 3d4 · 293 €   | 4d4 · 381 €   | Cat. 5: Atordoante   |
| Tonfa                      | Livre | Concussivo | Leve, Desarmar                                          | ½ · 10 €  | 1d6 · 40 €   | 1d6 · 48 €    | 2d6 · 58 €    | 2d6 · 76 €    | 3d6 · 99 €    | 4d6 · 129 €   | —                    |
| Florete                    | Livre | Perfurante | Leve, Precisa                                           | ½ · 38 €  | 1d6 · 150 €  | 1d6 · 180 €   | 2d6 · 216 €   | 2d6 · 281 €   | 3d6 · 366 €   | 4d6 · 476 €   | —                    |
| Sabre                      | Livre | Cortante   | Versátil                                                | ½ · 45 €  | 1d8 · 180 €  | 1d8 · 216 €   | 2d8 · 260 €   | 2d8 · 338 €   | 3d8 · 440 €   | 4d8 · 572 €   | —                    |
| Katana                     | Livre | Cortante   | Versátil, Precisa                                       | ½ · 75 €  | 1d8 · 300 €  | 1d8 · 360 €   | 2d8 · 432 €   | 2d8 · 562 €   | 3d8 · 731 €   | 4d8 · 951 €   | Cat. 6: Perfurante 2 |
| Espada longa               | Livre | Cortante   | Versátil                                                | ½ · 55 €  | 1d10 · 220 € | 1d10 · 264 €  | 2d10 · 317 €  | 2d10 · 413 €  | 3d10 · 537 €  | 4d10 · 699 €  | —                    |
| Montante                   | Livre | Cortante   | Pesada, Duas Mãos                                       | ½ · 88 €  | 2d6 · 350 €  | 3d6 · 420 €   | 3d6 · 504 €   | 4d6 · 656 €   | 6d6 · 853 €   | 7d6 · 1.109 € | —                    |
| Machadinha tática          | Livre | Cortante   | Leve, Arremesso                                         | ½ · 23 €  | 1d6 · 90 €   | 1d6 · 108 €   | 2d6 · 130 €   | 2d6 · 169 €   | 3d6 · 220 €   | 4d6 · 286 €   | —                    |
| Machado de bombeiro        | Livre | Cortante   | Pesada, Duas Mãos; dano dobrado contra portas e objetos | ½ · 20 €  | 1d10 · 80 €  | 1d10 · 96 €   | 2d10 · 116 €  | 2d10 · 151 €  | 3d10 · 197 €  | 4d10 · 257 €  | —                    |
| Martelo de guerra          | Livre | Concussivo | Pesada, Duas Mãos, Derrubar                             | ½ · 50 €  | 1d12 · 200 € | 1d12 · 240 €  | 2d12 · 288 €  | 2d12 · 375 €  | 3d12 · 488 €  | 4d12 · 635 €  | —                    |
| Lança                      | Livre | Perfurante | Duas Mãos, Alcance, Arremesso                           | ½ · 30 €  | 1d8 · 120 €  | 1d8 · 144 €   | 2d8 · 173 €   | 2d8 · 225 €   | 3d8 · 293 €   | 4d8 · 381 €   | —                    |
| Bastão bo                  | Livre | Concussivo | Duas Mãos, Alcance, Não Letal, Derrubar                 | ½ · 13 €  | 1d6 · 50 €   | 1d6 · 60 €    | 2d6 · 72 €    | 2d6 · 94 €    | 3d6 · 123 €   | 4d6 · 160 €   | —                    |
| Chicote de aço             | Civil | Cortante   | Alcance, Desarmar                                       | ½ · 28 €  | 1d4 · 110 €  | 1d4 · 132 €   | 2d4 · 159 €   | 2d4 · 207 €   | 3d4 · 270 €   | 4d4 · 351 €   | —                    |
| Kusarigama                 | Civil | Cortante   | Alcance, Derrubar                                       | ½ · 40 €  | 1d6 · 160 €  | 1d6 · 192 €   | 2d6 · 231 €   | 2d6 · 301 €   | 3d6 · 392 €   | 4d6 · 510 €   | Cat. 5: Desarmar     |
| Lâmina vibratória (Valdés) | Prof. | Cortante   | Versátil, Perfurante 2                                  | ½ · 225 € | 1d8 · 900 €  | 1d8 · 1.080 € | 2d8 · 1.296 € | 2d8 · 1.685 € | 3d8 · 2.191 € | 4d8 · 2.849 € | Cat. 5: Perfurante 4 |

## 12.7 Armas à distância

Armas à distância e arremessadas atacam com Pontaria. Armas com Disparo gastam munição (seção 12.8). Cada célula mostra **dano · preço**; nas armas sem dano, **CD do efeito · preço**.

| Arma                           | Legal  | Dano       | Propriedades                                                                                                  | 0         | 1             | 2             | 3             | 4              | 5              | 6               | Especial             |
| ------------------------------ | ------ | ---------- | ------------------------------------------------------------------------------------------------------------- | --------- | ------------- | ------------- | ------------- | -------------- | -------------- | --------------- | -------------------- |
| Facas de arremesso (jogo de 6) | Livre  | Cortante   | Leve, Ocultável, Arremesso                                                                                    | ½ · 15 €  | 1d4 · 60 €    | 1d4 · 72 €    | 2d4 · 87 €    | 2d4 · 114 €    | 3d4 · 149 €    | 4d4 · 194 €     | —                    |
| Estilingue tático              | Livre  | Concussivo | Distância Curta, Disparo, Silenciosa                                                                          | ½ · 8 €   | 1d4 · 30 €    | 1d4 · 36 €    | 2d4 · 44 €    | 2d4 · 58 €     | 3d4 · 76 €     | 4d4 · 99 €      | —                    |
| Arco recurvo                   | Livre  | Perfurante | Duas Mãos, Distância Média, Disparo                                                                           | ½ · 30 €  | 1d8 · 120 €   | 1d8 · 144 €   | 2d8 · 173 €   | 2d8 · 225 €    | 3d8 · 293 €    | 4d8 · 381 €     | —                    |
| Arco composto                  | Livre  | Perfurante | Duas Mãos, Distância Longa, Disparo                                                                           | ½ · 75 €  | 1d10 · 300 €  | 1d10 · 360 €  | 2d10 · 432 €  | 2d10 · 562 €   | 3d10 · 731 €   | 4d10 · 951 €    | —                    |
| Besta                          | Livre  | Perfurante | Duas Mãos, Distância Média, Disparo, Recarga                                                                  | ½ · 63 €  | 1d12 · 250 €  | 1d12 · 300 €  | 2d12 · 360 €  | 2d12 · 468 €   | 3d12 · 609 €   | 4d12 · 792 €    | Cat. 6: Perfurante 2 |
| Arpão de mergulho              | Livre  | Perfurante | Distância Curta, Disparo, Recarga; sem penalidade debaixo d'água                                              | ½ · 50 €  | 1d8 · 200 €   | 1d8 · 240 €   | 2d8 · 288 €   | 2d8 · 375 €    | 3d8 · 488 €    | 4d8 · 635 €     | —                    |
| Pistola de sinalização         | Livre  | Ígneo      | Distância Curta, Disparo                                                                                      | ½ · 20 €  | 1d6 · 80 €    | 1d6 · 96 €    | 2d6 · 116 €   | 2d6 · 151 €    | 3d6 · 197 €    | 4d6 · 257 €     | —                    |
| Taser                          | Civil  | Elétrico   | Distância Curta, Disparo, Não Letal, Atordoante, Recarga                                                      | ½ · 38 €  | 1d4 · 150 €   | 1d4 · 180 €   | 2d4 · 216 €   | 2d4 · 281 €    | 3d4 · 366 €    | 4d4 · 476 €     | —                    |
| Lança-redes                    | Civil  | —          | Distância Curta, Disparo, Não Letal, Recarga; sem dano: o alvo fica preso até passar em Atletismo contra a CD | ½ · 75 €  | CD 12 · 300 € | CD 13 · 360 € | CD 13 · 432 € | CD 14 · 562 €  | CD 16 · 731 €  | CD 17 · 951 €   | —                    |
| Pistola de dardos              | Civil  | —          | Distância Curta, Disparo, Silenciosa, Não Letal; o alvo faz Fortitude contra a CD ou dorme por 1 minuto       | ½ · 100 € | CD 12 · 400 € | CD 13 · 480 € | CD 13 · 576 € | CD 14 · 749 €  | CD 16 · 974 €  | CD 17 · 1.267 € | —                    |
| Pistola compacta               | Prof.  | Perfurante | Leve, Ocultável, Distância Curta, Disparo                                                                     | ½ · 113 € | 1d6 · 450 €   | 1d6 · 540 €   | 2d6 · 648 €   | 2d6 · 843 €    | 3d6 · 1.096 €  | 4d6 · 1.425 €   | —                    |
| Pistola                        | Prof.  | Perfurante | Leve, Distância Curta, Disparo                                                                                | ½ · 125 € | 1d8 · 500 €   | 1d8 · 600 €   | 2d8 · 720 €   | 2d8 · 936 €    | 3d8 · 1.217 €  | 4d8 · 1.583 €   | —                    |
| Revólver                       | Prof.  | Perfurante | Distância Curta, Disparo                                                                                      | ½ · 138 € | 1d10 · 550 €  | 1d10 · 660 €  | 2d10 · 792 €  | 2d10 · 1.030 € | 3d10 · 1.339 € | 4d10 · 1.741 €  | —                    |
| Escopeta                       | Prof.  | Perfurante | Duas Mãos, Distância Curta, Disparo                                                                           | ½ · 200 € | 2d6 · 800 €   | 3d6 · 960 €   | 3d6 · 1.152 € | 4d6 · 1.498 €  | 6d6 · 1.948 €  | 7d6 · 2.533 €   | Cat. 5: Derrubar     |
| Submetralhadora                | Prof.  | Perfurante | Distância Curta, Disparo, Rajada, Automática                                                                  | ½ · 300 € | 1d8 · 1.200 € | 1d8 · 1.440 € | 2d8 · 1.728 € | 2d8 · 2.247 €  | 3d8 · 2.922 €  | 4d8 · 3.799 €   | —                    |
| Fuzil de assalto               | Esp.   | Perfurante | Duas Mãos, Distância Média, Disparo, Rajada, Automática                                                       | ½ · 400 € | 2d6 · 1.600 € | 3d6 · 1.920 € | 3d6 · 2.304 € | 4d6 · 2.996 €  | 6d6 · 3.895 €  | 7d6 · 5.064 €   | —                    |
| Rifle de precisão              | Esp.   | Perfurante | Duas Mãos, Distância Longa, Disparo, Recarga, Precisa                                                         | ½ · 500 € | 2d8 · 2.000 € | 3d8 · 2.400 € | 3d8 · 2.880 € | 4d8 · 3.744 €  | 6d8 · 4.868 €  | 7d8 · 6.329 €   | Cat. 5: Perfurante 3 |
| Lançador de granadas           | Ilegal | Explosivo  | Duas Mãos, Distância Média, Disparo, Recarga, Área 2                                                          | ½ · 750 € | 3d6 · 3.000 € | 4d6 · 3.600 € | 5d6 · 4.320 € | 7d6 · 5.616 €  | 9d6 · 7.301 €  | 11d6 · 9.492 €  | —                    |

## 12.8 Munições

Armas com a propriedade Disparo usam munição em **pacotes por cena**, como no livro base: o primeiro disparo de uma arma numa cena gasta 1 pacote, e ele dura até o fim da cena. Flechas, virotes, dardos, pedras de estilingue e cargas de taser contam como munição da mesma forma.

- **Bônus da categoria.** Todo disparo causa **+1 de dano por categoria do pacote**: +1 na categoria 1, +2 na 2, até +6 na 6. Um pacote de categoria 0 não dá bônus.
- **Pacote comum.** É um item mundano: custa 3 € na categoria 0 e 5 € na 1, e sobe pela regra normal de preços.
- **Munições especiais.** Somam um efeito próprio ao bônus da categoria. Na categoria 0, custam 60% do preço da categoria 1 e têm metade do efeito.
- **Um tipo por vez.** Uma arma usa um pacote por cena; trocar de tipo no meio da cena gasta outro pacote.
- **Automática.** A varredura de área gasta um pacote extra do mesmo tipo.

Cada célula mostra **efeito · preço**; o bônus de dano da categoria vale para todas.

| Munição                     | Legal  | Efeito                                                                                            | 0        | 1                   | 2                   | 3                   | 4                   | 5                   | 6                   | Especial                  |
| --------------------------- | ------ | ------------------------------------------------------------------------------------------------- | -------- | ------------------- | ------------------- | ------------------- | ------------------- | ------------------- | ------------------- | ------------------------- |
| Pacote comum                | Livre  | Só o bônus de dano da categoria                                                                   | 3 €      | 5 €                 | 6 €                 | 8 €                 | 11 €                | 15 €                | 20 €                | —                         |
| Ponta-oca                   | Prof.  | Dano extra contra alvos sem RD                                                                    | ½ · 8 €  | +2 · 12 €           | +3 · 15 €           | +3 · 18 €           | +4 · 24 €           | +6 · 32 €           | +7 · 42 €           | —                         |
| Perfurante de blindagem     | Esp.   | Os disparos ganham Perfurante                                                                     | ½ · 12 € | Perfurante 1 · 20 € | Perfurante 1 · 24 € | Perfurante 2 · 29 € | Perfurante 2 · 38 € | Perfurante 3 · 50 € | Perfurante 4 · 65 € | —                         |
| Borracha                    | Civil  | Os disparos ganham Não Letal; o bônus de dano da categoria cai à metade                           | 5 €      | 8 €                 | 10 €                | 12 €                | 16 €                | 21 €                | 28 €                | —                         |
| Traçante                    | Livre  | Depois de acertar, o próximo disparo no mesmo alvo nesta rodada recebe bônus no acerto            | ½ · 6 €  | +1 · 10 €           | +1 · 12 €           | +2 · 15 €           | +2 · 20 €           | +3 · 26 €           | +4 · 34 €           | —                         |
| Incendiária                 | Prof.  | O dano vira Ígneo; dano extra                                                                     | ½ · 15 € | +1 · 25 €           | +1 · 30 €           | +2 · 36 €           | +2 · 47 €           | +3 · 62 €           | +4 · 81 €           | —                         |
| Criogênica                  | Prof.  | O dano vira Glacial; dano extra                                                                   | ½ · 15 € | +1 · 25 €           | +1 · 30 €           | +2 · 36 €           | +2 · 47 €           | +3 · 62 €           | +4 · 81 €           | —                         |
| Eletrochoque                | Prof.  | O dano vira Elétrico; dano extra; num acerto crítico, um CAD do alvo sofre Sobrecarga             | ½ · 15 € | +1 · 25 €           | +1 · 30 €           | +2 · 36 €           | +2 · 47 €           | +3 · 62 €           | +4 · 81 €           | —                         |
| Ácida                       | Esp.   | O dano vira Químico; o alvo perde RD até o fim do próximo turno dele                              | ½ · 18 € | −1 RD · 30 €        | −1 RD · 36 €        | −2 RD · 44 €        | −2 RD · 58 €        | −3 RD · 76 €        | −4 RD · 99 €        | —                         |
| Sal e prata                 | Livre  | Atinge espíritos em forma física com resistência simples, não dupla; dano extra contra espíritos  | ½ · 18 € | +1 · 30 €           | +1 · 36 €           | +2 · 44 €           | +2 · 58 €           | +3 · 76 €           | +4 · 99 €           | —                         |
| Supressora                  | Ilegal | Um alvo atingido fica sob Interferência até o fim do próximo turno dele                           | 36 €     | 60 €                | 72 €                | 87 €                | 114 €               | 149 €               | 194 €               | Cat. 5: até o fim da cena |
| Fragmentação (escopeta)     | Esp.   | Os disparos de escopeta ganham Área; o dano vira Explosivo                                        | ½ · 21 € | Área 1 · 35 €       | Área 1 · 42 €       | Área 2 · 51 €       | Área 2 · 67 €       | Área 3 · 88 €       | Área 4 · 115 €      | —                         |
| Sônica                      | Prof.  | O dano vira Sônico; o alvo faz Fortitude contra a CD ou fica surdo até o fim da cena              | ½ · 18 € | CD 12 · 30 €        | CD 13 · 36 €        | CD 13 · 44 €        | CD 14 · 58 €        | CD 16 · 76 €        | CD 17 · 99 €        | —                         |
| Marcadora                   | Civil  | Um alvo atingido fica Marcado (Capítulo 4) pelo tempo indicado                                    | ½ · 9 €  | 2 h · 15 €          | 3 h · 18 €          | 3 h · 22 €          | 4 h · 29 €          | 6 h · 38 €          | 7 h · 50 €          | —                         |
| Sedativa (dardos e flechas) | Civil  | O alvo faz Fortitude contra a CD ou perde a ação secundária no próximo turno                      | ½ · 12 € | CD 12 · 20 €        | CD 13 · 24 €        | CD 13 · 29 €        | CD 14 · 38 €        | CD 16 · 50 €        | CD 17 · 65 €        | —                         |
| Subsônica                   | Prof.  | Armas com Disparo ganham Silenciosa                                                               | 9 €      | 15 €                | 18 €                | 22 €                | 29 €                | 38 €                | 50 €                | —                         |
| Luminosa                    | Livre  | O disparo explode em luz; o alvo faz Reflexos contra a CD ou fica cego até o fim do próximo turno | ½ · 9 €  | CD 12 · 15 €        | CD 13 · 18 €        | CD 13 · 22 €        | CD 14 · 29 €        | CD 16 · 38 €        | CD 17 · 50 €        | —                         |
| Flecha de cabo              | Livre  | Prende um cabo de 20 m no ponto atingido, que aguenta o número de pessoas indicado                | ½ · 12 € | 1 pessoa · 20 €     | 1 pessoa · 24 €     | 2 pessoas · 29 €    | 2 pessoas · 38 €    | 3 pessoas · 50 €    | 4 pessoas · 65 €    | —                         |

## 12.9 Armaduras e roupas de proteção

Armaduras dão **Defesa**, que soma à Defesa normal do personagem. Poucas dão também RD, resistências ou outros bônus. A maioria dos magos usa roupas de fibra arcana, que parecem roupas comuns e protegem como um colete leve; armaduras de verdade são coisa de seguranças, militares e bombeiros. Cada célula mostra **proteção · preço**.

| Armadura                        | Legal | Propriedades                                         | 0         | 1                                    | 2                                    | 3                                    | 4                                    | 5                                    | 6                                    | Especial                         |
| ------------------------------- | ----- | ---------------------------------------------------- | --------- | ------------------------------------ | ------------------------------------ | ------------------------------------ | ------------------------------------ | ------------------------------------ | ------------------------------------ | -------------------------------- |
| Uniforme de instituto           | Livre | Discreta, Uniforme                                   | ½ · 15 €  | Defesa +1 · 60 €                     | Defesa +1 · 72 €                     | Defesa +2 · 87 €                     | Defesa +2 · 114 €                    | Defesa +3 · 149 €                    | Defesa +4 · 194 €                    | —                                |
| Moletom de fibra arcana         | Livre | Discreta                                             | ½ · 23 €  | Defesa +1 · 90 €                     | Defesa +1 · 108 €                    | Defesa +2 · 130 €                    | Defesa +2 · 169 €                    | Defesa +3 · 220 €                    | Defesa +4 · 286 €                    | Cat. 6: Resistência a Cortante   |
| Kimono de treino reforçado      | Livre | Discreta; +1 em Luta para agarrar                    | ½ · 20 €  | Defesa +1 · 80 €                     | Defesa +1 · 96 €                     | Defesa +2 · 116 €                    | Defesa +2 · 151 €                    | Defesa +3 · 197 €                    | Defesa +4 · 257 €                    | —                                |
| Traje de corrida                | Livre | Discreta; +1,5 m de deslocamento                     | ½ · 30 €  | Defesa +1 · 120 €                    | Defesa +1 · 144 €                    | Defesa +2 · 173 €                    | Defesa +2 · 225 €                    | Defesa +3 · 293 €                    | Defesa +4 · 381 €                    | —                                |
| Jaqueta blindada                | Livre | Discreta                                             | ½ · 38 €  | Defesa +2 · 150 €                    | Defesa +3 · 180 €                    | Defesa +3 · 216 €                    | Defesa +4 · 281 €                    | Defesa +6 · 366 €                    | Defesa +7 · 476 €                    | —                                |
| Casaco térmico                  | Livre | Resistência a Glacial                                | ½ · 25 €  | Defesa +1 · 100 €                    | Defesa +1 · 120 €                    | Defesa +2 · 144 €                    | Defesa +2 · 188 €                    | Defesa +3 · 245 €                    | Defesa +4 · 319 €                    | —                                |
| Traje de mergulho               | Livre | Selada; nada sem penalidade                          | ½ · 63 €  | Defesa +1 · 250 €                    | Defesa +1 · 300 €                    | Defesa +2 · 360 €                    | Defesa +2 · 468 €                    | Defesa +3 · 609 €                    | Defesa +4 · 792 €                    | —                                |
| Traje de bombeiro               | Livre | Volumosa, Selada, Resistência a Ígneo                | ½ · 88 €  | Defesa +1 · 350 €                    | Defesa +1 · 420 €                    | Defesa +2 · 504 €                    | Defesa +2 · 656 €                    | Defesa +3 · 853 €                    | Defesa +4 · 1.109 €                  | —                                |
| Traje dielétrico                | Civil | Volumosa, Resistência a Elétrico                     | ½ · 75 €  | Defesa +1 · 300 €                    | Defesa +1 · 360 €                    | Defesa +2 · 432 €                    | Defesa +2 · 562 €                    | Defesa +3 · 731 €                    | Defesa +4 · 951 €                    | —                                |
| Traje de proteção química       | Civil | Volumosa, Selada, Resistência a Químico e a Venenoso | ½ · 100 € | Defesa +1 · 400 €                    | Defesa +1 · 480 €                    | Defesa +2 · 576 €                    | Defesa +2 · 749 €                    | Defesa +3 · 974 €                    | Defesa +4 · 1.267 €                  | —                                |
| Terno tático                    | Civil | Discreta                                             | ½ · 100 € | Defesa +2 · 400 €                    | Defesa +3 · 480 €                    | Defesa +3 · 576 €                    | Defesa +4 · 749 €                    | Defesa +6 · 974 €                    | Defesa +7 · 1.267 €                  | —                                |
| Traje de gala blindado          | Civil | Discreta                                             | ½ · 150 € | Defesa +2 · 600 €                    | Defesa +3 · 720 €                    | Defesa +3 · 864 €                    | Defesa +4 · 1.124 €                  | Defesa +6 · 1.462 €                  | Defesa +7 · 1.901 €                  | Cat. 6: Resistência a Perfurante |
| Colete à prova de balas         | Civil | A RD vale só contra Perfurante                       | ½ · 75 €  | Defesa +1 / RD 2 · 300 €             | Defesa +1 / RD 3 · 360 €             | Defesa +2 / RD 3 · 432 €             | Defesa +2 / RD 4 · 562 €             | Defesa +3 / RD 6 · 731 €             | Defesa +4 / RD 7 · 951 €             | —                                |
| Colete tático pesado            | Prof. | Volumosa                                             | ½ · 200 € | Defesa +2 / RD 2 · 800 €             | Defesa +3 / RD 3 · 960 €             | Defesa +3 / RD 3 · 1.152 €           | Defesa +4 / RD 4 · 1.498 €           | Defesa +6 / RD 6 · 1.948 €           | Defesa +7 / RD 7 · 2.533 €           | —                                |
| Capa de camuflagem óptica (Tan) | Prof. | Discreta; bônus em Furtividade                       | ½ · 375 € | Defesa +2 / Furtividade +2 · 1.500 € | Defesa +3 / Furtividade +3 · 1.800 € | Defesa +3 / Furtividade +3 · 2.160 € | Defesa +4 / Furtividade +4 · 2.808 € | Defesa +6 / Furtividade +6 · 3.651 € | Defesa +7 / Furtividade +7 · 4.747 € | —                                |
| Exoesqueleto leve               | Esp.  | Volumosa; +2 em Atletismo                            | ½ · 625 € | Defesa +3 · 2.500 €                  | Defesa +4 · 3.000 €                  | Defesa +5 · 3.600 €                  | Defesa +7 · 4.680 €                  | Defesa +9 · 6.084 €                  | Defesa +11 · 7.910 €                 | —                                |
| Armadura de combate             | Esp.  | Volumosa, Selada                                     | ½ · 750 € | Defesa +3 / RD 3 · 3.000 €           | Defesa +4 / RD 4 · 3.600 €           | Defesa +5 / RD 5 · 4.320 €           | Defesa +7 / RD 7 · 5.616 €           | Defesa +9 / RD 9 · 7.301 €           | Defesa +11 / RD 11 · 9.492 €         | —                                |

## 12.10 Escudos

Escudos dão **RD**, que se soma à RD de qualquer outra fonte. Poucos dão resistências. Um escudo ocupa uma mão, salvo quando a tabela disser o contrário, mas não impede de conjurar com a outra. Cada célula mostra **RD · preço**.

| Escudo                         | Legal | Propriedades                                                                                              | 0         | 1            | 2              | 3              | 4               | 5               | 6               | Especial                     |
| ------------------------------ | ----- | --------------------------------------------------------------------------------------------------------- | --------- | ------------ | -------------- | -------------- | --------------- | --------------- | --------------- | ---------------------------- |
| Broquel                        | Livre | Leve                                                                                                      | ½ · 15 €  | RD 1 · 60 €  | RD 1 · 72 €    | RD 2 · 87 €    | RD 2 · 114 €    | RD 3 · 149 €    | RD 4 · 194 €    | —                            |
| Guarda-chuva blindado          | Livre | Leve, Discreto; é um guarda-chuva de verdade                                                              | ½ · 63 €  | RD 1 · 250 € | RD 1 · 300 €   | RD 2 · 360 €   | RD 2 · 468 €    | RD 3 · 609 €    | RD 4 · 792 €    | —                            |
| Escudo cerimonial de instituto | Livre | Uniforme                                                                                                  | ½ · 50 €  | RD 1 · 200 € | RD 1 · 240 €   | RD 2 · 288 €   | RD 2 · 375 €    | RD 3 · 488 €    | RD 4 · 635 €    | Cat. 6: Resistência a Etéreo |
| Escudo redondo                 | Livre | —                                                                                                         | ½ · 30 €  | RD 2 · 120 € | RD 3 · 144 €   | RD 3 · 173 €   | RD 4 · 225 €    | RD 6 · 293 €    | RD 7 · 381 €    | —                            |
| Escudo dobrável (Iyer)         | Livre | Ocultável; abrir é uma ação livre                                                                         | ½ · 100 € | RD 2 · 400 € | RD 3 · 480 €   | RD 3 · 576 €   | RD 4 · 749 €    | RD 6 · 974 €    | RD 7 · 1.267 €  | —                            |
| Escudo térmico                 | Livre | Resistência a Ígneo                                                                                       | ½ · 88 €  | RD 2 · 350 € | RD 3 · 420 €   | RD 3 · 504 €   | RD 4 · 656 €    | RD 6 · 853 €    | RD 7 · 1.109 €  | —                            |
| Escudo isolante                | Livre | Resistência a Elétrico                                                                                    | ½ · 75 €  | RD 2 · 300 € | RD 3 · 360 €   | RD 3 · 432 €   | RD 4 · 562 €    | RD 6 · 731 €    | RD 7 · 951 €    | —                            |
| Escudo espelhado               | Livre | Resistência a Vaporizante                                                                                 | ½ · 125 € | RD 2 · 500 € | RD 3 · 600 €   | RD 3 · 720 €   | RD 4 · 936 €    | RD 6 · 1.217 €  | RD 7 · 1.583 €  | —                            |
| Escudo acústico                | Civil | Resistência a Sônico                                                                                      | ½ · 113 € | RD 2 · 450 € | RD 3 · 540 €   | RD 3 · 648 €   | RD 4 · 843 €    | RD 6 · 1.096 €  | RD 7 · 1.425 €  | —                            |
| Escudo de chumbo               | Prof. | Pesado, Resistência a Radioativo                                                                          | ½ · 175 € | RD 2 · 700 € | RD 3 · 840 €   | RD 3 · 1.008 € | RD 4 · 1.311 €  | RD 6 · 1.705 €  | RD 7 · 2.217 €  | —                            |
| Escudo de malha de Faraday     | Civil | Os CADs do portador só podem ser invadidos por contato                                                    | ½ · 163 € | RD 1 · 650 € | RD 1 · 780 €   | RD 2 · 936 €   | RD 2 · 1.217 €  | RD 3 · 1.583 €  | RD 4 · 2.058 €  | —                            |
| Escudo de choque               | Civil | +2 de Defesa contra ataques à distância                                                                   | ½ · 75 €  | RD 3 · 300 € | RD 4 · 360 €   | RD 5 · 432 €   | RD 7 · 562 €    | RD 9 · 731 €    | RD 11 · 951 €   | —                            |
| Escudo de pulso energizado     | Prof. | Não ocupa a mão; só funciona com uma bateria de psions encaixada                                          | ½ · 225 € | RD 3 · 900 € | RD 4 · 1.080 € | RD 5 · 1.296 € | RD 7 · 1.685 €  | RD 9 · 2.191 €  | RD 11 · 2.849 € | —                            |
| Escudo de corpo                | Prof. | Pesado; plantado no chão (ação secundária), dá cobertura total a quem está atrás contra ataques de frente | ½ · 150 € | RD 4 · 600 € | RD 5 · 720 €   | RD 7 · 864 €   | RD 9 · 1.124 €  | RD 11 · 1.462 € | RD 15 · 1.901 € | —                            |
| Pavês portátil                 | Prof. | Pesado; montar é uma ação primária; depois fica no chão e protege até 2 pessoas atrás dele                | ½ · 200 € | RD 5 · 800 € | RD 7 · 960 €   | RD 8 · 1.152 € | RD 11 · 1.498 € | RD 14 · 1.948 € | RD 19 · 2.533 € | —                            |

## 12.11 Poções

Poções são preparados alquímicos carregados de psions: efeitos **fortes e instantâneos**, que acontecem na hora ou duram uma cena, e preços altos. São o que sai da ação Estudar Alquimia (Capítulo 10), com a categoria rolada em 1d6.

- **Usar.** Beber uma poção é uma ação secundária; dá-la a outra pessoa, ao alcance da mão, é uma ação primária.
- **Não se acumulam.** Duas doses da mesma poção ao mesmo tempo não somam os efeitos; vale a maior.
- **Categoria 0.** Uma poção vencida tem metade do efeito da categoria 1.

Cada célula mostra **efeito · preço**.

| Poção                    | Legal | Efeito                                                              | 0        | 1                | 2                | 3                 | 4                 | 5                 | 6                  |
| ------------------------ | ----- | ------------------------------------------------------------------- | -------- | ---------------- | ---------------- | ----------------- | ----------------- | ----------------- | ------------------ |
| Poção de Cura            | Livre | Cura PV, na hora                                                    | ½ · 20 € | 2d8 PV · 80 €    | 3d8 PV · 96 €    | 3d8 PV · 116 €    | 4d8 PV · 151 €    | 6d8 PV · 197 €    | 7d8 PV · 257 €     |
| Poção de Psions          | Livre | Recupera PS, na hora                                                | ½ · 30 € | 2d4 PS · 120 €   | 3d4 PS · 144 €   | 3d4 PS · 173 €    | 4d4 PS · 225 €    | 6d4 PS · 293 €    | 7d4 PS · 381 €     |
| Elixir de Vigor          | Livre | PV temporários até o fim da cena                                    | ½ · 23 € | 10 PV · 90 €     | 13 PV · 108 €    | 17 PV · 130 €     | 22 PV · 169 €     | 29 PV · 220 €     | 37 PV · 286 €      |
| Poção Coagulante         | Livre | Remove Sangramento e cura PV, na hora                               | ½ · 13 € | 1d6 PV · 50 €    | 1d6 PV · 60 €    | 2d6 PV · 72 €     | 2d6 PV · 94 €     | 3d6 PV · 123 €    | 4d6 PV · 160 €     |
| Poção de Força           | Livre | Bônus em Atletismo e no dano corpo a corpo até o fim da cena        | ½ · 18 € | +2 · 70 €        | +3 · 84 €        | +3 · 101 €        | +4 · 132 €        | +6 · 172 €        | +7 · 224 €         |
| Poção de Agilidade       | Livre | Bônus em Acrobacia e Reflexos até o fim da cena                     | ½ · 18 € | +2 · 70 €        | +3 · 84 €        | +3 · 101 €        | +4 · 132 €        | +6 · 172 €        | +7 · 224 €         |
| Poção de Foco            | Livre | Bônus em Psiônica até o fim da cena                                 | ½ · 28 € | +1 · 110 €       | +1 · 132 €       | +2 · 159 €        | +2 · 207 €        | +3 · 270 €        | +4 · 351 €         |
| Poção de Clareza         | Livre | Remove Amedrontado e Confuso; bônus em Vontade até o fim da cena    | ½ · 20 € | +2 · 80 €        | +3 · 96 €        | +3 · 116 €        | +4 · 151 €        | +6 · 197 €        | +7 · 257 €         |
| Poção de Olhos de Coruja | Livre | Vê no escuro e recebe bônus em Percepção até o fim da cena          | ½ · 15 € | +2 · 60 €        | +3 · 72 €        | +3 · 87 €         | +4 · 114 €        | +6 · 149 €        | +7 · 194 €         |
| Poção de Silêncio        | Livre | Os passos não fazem barulho; bônus em Furtividade até o fim da cena | ½ · 15 € | +2 · 60 €        | +3 · 72 €        | +3 · 87 €         | +4 · 114 €        | +6 · 149 €        | +7 · 194 €         |
| Poção de Velocidade      | Livre | Deslocamento extra até o fim da cena                                | ½ · 23 € | +3 m · 90 €      | +4 m · 108 €     | +5 m · 130 €      | +7 m · 169 €      | +9 m · 220 €      | +11 m · 286 €      |
| Antídoto Universal       | Livre | Remove Envenenado; Resistência a Venenoso pelo tempo indicado       | ½ · 18 € | 3 rodadas · 70 € | 4 rodadas · 84 € | 5 rodadas · 101 € | 7 rodadas · 132 € | 9 rodadas · 172 € | 11 rodadas · 224 € |
| Poção Ignífuga           | Livre | Resistência a Ígneo pelo tempo indicado                             | ½ · 15 € | 3 rodadas · 60 € | 4 rodadas · 72 € | 5 rodadas · 87 €  | 7 rodadas · 114 € | 9 rodadas · 149 € | 11 rodadas · 194 € |
| Poção de Calor Interno   | Livre | Resistência a Glacial pelo tempo indicado                           | ½ · 15 € | 3 rodadas · 60 € | 4 rodadas · 72 € | 5 rodadas · 87 €  | 7 rodadas · 114 € | 9 rodadas · 149 € | 11 rodadas · 194 € |
| Poção de Pluma           | Livre | Queda lenta e saltos com o dobro da distância pelo tempo indicado   | ½ · 15 € | 3 rodadas · 60 € | 4 rodadas · 72 € | 5 rodadas · 87 €  | 7 rodadas · 114 € | 9 rodadas · 149 € | 11 rodadas · 194 € |
| Poção de Guelras         | Livre | Respira debaixo d'água pelo tempo indicado                          | ½ · 13 € | 10 min · 50 €    | 13 min · 60 €    | 17 min · 72 €     | 22 min · 94 €     | 29 min · 123 €    | 37 min · 160 €     |
| Poção de Vigília         | Livre | Ignora sono e cansaço pelo tempo indicado                           | ½ · 10 € | 4 h · 40 €       | 5 h · 48 €       | 7 h · 58 €        | 9 h · 76 €        | 11 h · 99 €       | 15 h · 129 €       |
| Poção Etérea             | Livre | Vê espíritos em forma de ruído, sem teste, pelo tempo indicado      | ½ · 38 € | 10 min · 150 €   | 13 min · 180 €   | 17 min · 216 €    | 22 min · 281 €    | 29 min · 366 €    | 37 min · 476 €     |

## 12.12 Remédios

Remédios são farmácia, comum ou de manipulação arcana: efeitos **mais fracos e contínuos**, que agem ao longo de rodadas, cenas ou um dia inteiro, e preços baixos. Também podem sair da ação Estudar Alquimia, no lugar de uma poção.

- **Usar.** Tomar ou aplicar um remédio em si mesmo é uma ação primária; em outra pessoa, também, com um teste de Medicina (CD 10) se ela estiver em combate.
- **Não se acumulam.** Duas doses do mesmo remédio ao mesmo tempo não somam os efeitos.
- **Pode misturar.** Um remédio e uma poção diferentes agem juntos normalmente.

Cada célula mostra **efeito · preço**.

| Remédio                 | Legal | Efeito                                                                           | 0        | 1                 | 2                 | 3                 | 4                 | 5                 | 6                  |
| ----------------------- | ----- | -------------------------------------------------------------------------------- | -------- | ----------------- | ----------------- | ----------------- | ----------------- | ----------------- | ------------------ |
| Curativo regenerativo   | Livre | Cura PV no início de cada turno, por 5 rodadas                                   | ½ · 4 €  | 1 PV/turno · 15 € | 1 PV/turno · 18 € | 2 PV/turno · 22 € | 2 PV/turno · 29 € | 3 PV/turno · 38 € | 4 PV/turno · 50 €  |
| Pomada para queimaduras | Livre | Remove Incendiar e cura PV no início de cada turno, por 3 rodadas                | ½ · 4 €  | 1 PV/turno · 15 € | 1 PV/turno · 18 € | 2 PV/turno · 22 € | 2 PV/turno · 29 € | 3 PV/turno · 38 € | 4 PV/turno · 50 €  |
| Tônico de glândula P    | Civil | Recupera PS no início de cada turno, por 3 rodadas                               | ½ · 10 € | 1 PS/turno · 40 € | 1 PS/turno · 48 € | 2 PS/turno · 58 € | 2 PS/turno · 76 € | 3 PS/turno · 99 € | 4 PS/turno · 129 € |
| Soro psíquico           | Livre | Recupera PS no início de cada uma das próximas 3 cenas                           | ½ · 8 €  | 1 PS · 30 €       | 1 PS · 36 €       | 2 PS · 44 €       | 2 PS · 58 €       | 3 PS · 76 €       | 4 PS · 99 €        |
| Cicatrizante            | Livre | Remove Sangramento; cura PV no início de cada uma das próximas 3 cenas           | ½ · 5 €  | 2 PV · 20 €       | 3 PV · 24 €       | 3 PV · 29 €       | 4 PV · 38 €       | 6 PV · 50 €       | 7 PV · 65 €        |
| Analgésico forte        | Livre | PV temporários que duram a cena                                                  | ½ · 5 €  | 4 PV · 20 €       | 5 PV · 24 €       | 7 PV · 29 €       | 9 PV · 38 €       | 11 PV · 50 €      | 15 PV · 65 €       |
| Estabilizador cardíaco  | Livre | Por uma cena, quem cair a 0 PV fica estável na hora, com os PV indicados         | ½ · 8 €  | 1 PV · 30 €       | 1 PV · 36 €       | 2 PV · 44 €       | 2 PV · 58 €       | 3 PV · 76 €       | 4 PV · 99 €        |
| Sedativo leve           | Civil | Um alvo voluntário dorme profundamente por 1 hora e recupera PV ao acordar       | ½ · 4 €  | 3 PV · 15 €       | 4 PV · 18 €       | 5 PV · 22 €       | 7 PV · 29 €       | 9 PV · 38 €       | 11 PV · 50 €       |
| Anti-inflamatório       | Livre | Bônus em Fortitude até o fim da cena                                             | ½ · 3 €  | +1 · 10 €         | +1 · 12 €         | +2 · 15 €         | +2 · 20 €         | +3 · 26 €         | +4 · 34 €          |
| Imunizante              | Livre | Bônus em Fortitude contra venenos e doenças por um dia                           | ½ · 5 €  | +2 · 20 €         | +3 · 24 €         | +3 · 29 €         | +4 · 38 €         | +6 · 50 €         | +7 · 65 €          |
| Ansiolítico             | Civil | Bônus em Vontade até o fim da cena                                               | ½ · 4 €  | +1 · 15 €         | +1 · 18 €         | +2 · 22 €         | +2 · 29 €         | +3 · 38 €         | +4 · 50 €          |
| Estimulante de cafeína  | Livre | Bônus em Iniciativa até o fim da cena                                            | ½ · 3 €  | +1 · 10 €         | +1 · 12 €         | +2 · 15 €         | +2 · 20 €         | +3 · 26 €         | +4 · 34 €          |
| Colírio de foco         | Livre | Remove Cego; bônus em Percepção visual até o fim da cena                         | ½ · 3 €  | +1 · 10 €         | +1 · 12 €         | +2 · 15 €         | +2 · 20 €         | +3 · 26 €         | +4 · 34 €          |
| Nootrópico              | Civil | Bônus em Conhecimento, Ciências e Investigação por um dia                        | ½ · 7 €  | +1 · 25 €         | +1 · 30 €         | +2 · 36 €         | +2 · 47 €         | +3 · 62 €         | +4 · 81 €          |
| Repositor eletrolítico  | Livre | Remove o cansaço; bônus em Atletismo até o fim da cena                           | ½ · 2 €  | +1 · 8 €          | +1 · 10 €         | +2 · 12 €         | +2 · 16 €         | +3 · 21 €         | +4 · 28 €          |
| Xarope expectorante     | Livre | Remove os efeitos de gases e fumaça; bônus em Fortitude contra eles por uma hora | ½ · 2 €  | +1 · 8 €          | +1 · 10 €         | +2 · 12 €         | +2 · 16 €         | +3 · 21 €         | +4 · 28 €          |

Drogas e estimulantes ilegais (para psions, para o corpo, para a mente) existem em _Eidos_, mas são tratados como gancho narrativo: não têm tabela, e o narrador decide o que fazem e o preço que cobram.

## 12.13 Eletrônicos

Eletrônicos são os aparelhos comuns de 3021: celulares, drones, câmeras e sensores. Nenhum deles conjura magia, mas quase todos facilitam um teste ou fazem algo que um mago só faria gastando PS.

- **Bônus de aparelho.** Quando um eletrônico dá bônus em uma perícia, o bônus vale só para o uso descrito e não se soma ao de um kit da mesma perícia. Use o maior.
- **Bateria.** Os aparelhos funcionam por um dia inteiro e recarregam durante o interlúdio, sem custo.
- **Hackeáveis.** Ao contrário dos círculos (Capítulo 8), eletrônicos conectados podem ser invadidos com Programação (CD 10 + 2 × a categoria do aparelho). Um aparelho invadido fica sob o controle do invasor até o fim da cena.

Cada célula mostra **efeito · preço**.

| Item                              | Legal  | Efeito                                                                                                                 | 0         | 1             | 2             | 3              | 4               | 5               | 6               |
| --------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------- | --------- | ------------- | ------------- | -------------- | --------------- | --------------- | --------------- |
| Celular (Calloway)                | Livre  | Bônus em Investigação para pesquisar online                                                                            | ½ · 25 €  | +1 · 100 €    | +1 · 120 €    | +2 · 144 €     | +2 · 188 €      | +3 · 245 €      | +4 · 319 €      |
| Notebook                          | Livre  | Bônus em Programação fora de combate                                                                                   | ½ · 63 €  | +1 · 250 €    | +1 · 300 €    | +2 · 360 €     | +2 · 468 €      | +3 · 609 €      | +4 · 792 €      |
| Óculos de realidade aumentada     | Livre  | Projeta moldes de círculos (Capítulo 8) e dá bônus em Percepção visual                                                 | ½ · 100 € | +1 · 400 €    | +1 · 480 €    | +2 · 576 €     | +2 · 749 €      | +3 · 974 €      | +4 · 1.267 €    |
| Holocâmera 3D                     | Livre  | Grava uma cena em 3D; bônus em Investigação depois, com a gravação                                                     | ½ · 75 €  | +1 · 300 €    | +1 · 360 €    | +2 · 432 €     | +2 · 562 €      | +3 · 731 €      | +4 · 951 €      |
| Câmera corporal                   | Livre  | Grava 24 h; bônus nos testes forenses feitos depois com a gravação                                                     | ½ · 30 €  | +1 · 120 €    | +1 · 144 €    | +2 · 173 €     | +2 · 225 €      | +3 · 293 €      | +4 · 381 €      |
| Gravador espião                   | Civil  | Ocultável; bônus para esconder o aparelho                                                                              | ½ · 20 €  | +2 · 80 €     | +3 · 96 €     | +3 · 116 €     | +4 · 151 €      | +6 · 197 €      | +7 · 257 €      |
| Tradutor de bolso                 | Livre  | Bônus em Idiomas em conversas faladas                                                                                  | ½ · 38 €  | +1 · 150 €    | +1 · 180 €    | +2 · 216 €     | +2 · 281 €      | +3 · 366 €      | +4 · 476 €      |
| Rádio criptografado               | Civil  | Comunicação segura com aliados até a distância indicada                                                                | ½ · 50 €  | 5 km · 200 €  | 7 km · 240 €  | 8 km · 288 €   | 11 km · 375 €   | 14 km · 488 €   | 19 km · 635 €   |
| Drone de reconhecimento           | Civil  | Voa e transmite imagens até a distância indicada                                                                       | ½ · 125 € | 200 m · 500 € | 260 m · 600 € | 338 m · 720 €  | 439 m · 936 €   | 571 m · 1.217 € | 743 m · 1.583 € |
| Drone de carga                    | Civil  | Leva pelo ar, até 1 km, objetos com o peso indicado                                                                    | ½ · 100 € | 2 kg · 400 €  | 3 kg · 480 €  | 3 kg · 576 €   | 4 kg · 749 €    | 6 kg · 974 €    | 7 kg · 1.267 €  |
| Sensor de movimento               | Livre  | Avisa no celular quando algo se move no raio indicado                                                                  | ½ · 23 €  | 10 m · 90 €   | 13 m · 108 €  | 17 m · 130 €   | 22 m · 169 €    | 29 m · 220 €    | 37 m · 286 €    |
| Visor noturno                     | Civil  | Vê no escuro até a distância indicada                                                                                  | ½ · 88 €  | 20 m · 350 €  | 26 m · 420 €  | 34 m · 504 €   | 44 m · 656 €    | 57 m · 853 €    | 74 m · 1.109 €  |
| Lanterna tática                   | Livre  | Ilumina um cone de 10 m; com uma ação, ofusca: o alvo faz Reflexos contra a CD ou fica cego até o fim do próximo turno | ½ · 10 €  | CD 12 · 40 €  | CD 13 · 48 €  | CD 13 · 58 €   | CD 14 · 76 €    | CD 16 · 99 €    | CD 17 · 129 €   |
| Contador de psions                | Livre  | Bônus em Sensitividade para perceber espíritos em forma de ruído                                                       | ½ · 113 € | +1 · 450 €    | +1 · 540 €    | +2 · 648 €     | +2 · 843 €      | +3 · 1.096 €    | +4 · 1.425 €    |
| Recarregador portátil de baterias | Livre  | Uma vez por interlúdio, carrega uma bateria de psions com PS do próprio mago, sem a perda normal, até o valor indicado | ½ · 150 € | 5 PS · 600 €  | 7 PS · 720 €  | 8 PS · 864 €   | 11 PS · 1.124 € | 14 PS · 1.462 € | 19 PS · 1.901 € |
| Bloqueador de sinal               | Ilegal | Celulares e rádios no raio deixam de funcionar (CADs não são afetados)                                                 | ½ · 175 € | 10 m · 700 €  | 13 m · 840 €  | 17 m · 1.008 € | 22 m · 1.311 €  | 29 m · 1.705 €  | 37 m · 2.217 €  |

## 12.14 Kits

Kits são conjuntos de ferramentas para uma perícia: uma maleta médica, um jogo de gazuas, um estojo de giz e pigmentos para círculos. Eles são a exceção à regra do ×1,3: **o bônus de um kit é igual à sua categoria**.

- **Portar basta.** O bônus vale em todo teste da perícia do kit que faça sentido com ferramentas, enquanto o personagem estiver com ele.
- **Um kit por teste.** Kits não se acumulam entre si, e o bônus de um kit não se soma ao bônus de um eletrônico na mesma perícia. Use o maior.
- **Sem kit.** Alguns testes são impossíveis sem ferramentas (abrir uma fechadura sem gazuas, operar sem instrumentos). O narrador decide quando o kit é obrigatório.
- **Categoria 0.** Um kit quebrado não dá bônus e impõe 1 desvantagem, mas ainda conta como ter as ferramentas para os testes que as exigem.

Cada célula mostra **bônus · preço**.

| Kit                     | Perícia         | 0            | 1          | 2          | 3          | 4          | 5          | 6          |
| ----------------------- | --------------- | ------------ | ---------- | ---------- | ---------- | ---------- | ---------- | ---------- |
| Kit médico              | Medicina        | desv. · 15 € | +1 · 60 €  | +2 · 72 €  | +3 · 87 €  | +4 · 114 € | +5 · 149 € | +6 · 194 € |
| Caixa de ferramentas    | Mecânica        | desv. · 13 € | +1 · 50 €  | +2 · 60 €  | +3 · 72 €  | +4 · 94 €  | +5 · 123 € | +6 · 160 € |
| Kit de solda            | Eletrônica      | desv. · 20 € | +1 · 80 €  | +2 · 96 €  | +3 · 116 € | +4 · 151 € | +5 · 197 € | +6 · 257 € |
| Kit de invasão          | Programação     | desv. · 75 € | +1 · 300 € | +2 · 360 € | +3 · 432 € | +4 · 562 € | +5 · 731 € | +6 · 951 € |
| Gazuas                  | Ladinagem       | desv. · 10 € | +1 · 40 €  | +2 · 48 €  | +3 · 58 €  | +4 · 76 €  | +5 · 99 €  | +6 · 129 € |
| Estojo de traçado       | Prestidigitação | desv. · 18 € | +1 · 70 €  | +2 · 84 €  | +3 · 101 € | +4 · 132 € | +5 · 172 € | +6 · 224 € |
| Kit de disfarce         | Enganação       | desv. · 23 € | +1 · 90 €  | +2 · 108 € | +3 · 130 € | +4 · 169 € | +5 · 220 € | +6 · 286 € |
| Kit forense             | Investigação    | desv. · 38 € | +1 · 150 € | +2 · 180 € | +3 · 216 € | +4 · 281 € | +5 · 366 € | +6 · 476 € |
| Kit de acampamento      | Sobrevivência   | desv. · 15 € | +1 · 60 €  | +2 · 72 €  | +3 · 87 €  | +4 · 114 € | +5 · 149 € | +6 · 194 € |
| Kit de botânica         | Natureza        | desv. · 13 € | +1 · 50 €  | +2 · 60 €  | +3 · 72 €  | +4 · 94 €  | +5 · 123 € | +6 · 160 € |
| Laboratório portátil    | Ciências        | desv. · 50 € | +1 · 200 € | +2 · 240 € | +3 · 288 € | +4 · 375 € | +5 · 488 € | +6 · 635 € |
| Kit de demonologia      | Sensitividade   | desv. · 30 € | +1 · 120 € | +2 · 144 € | +3 · 173 € | +4 · 225 € | +5 · 293 € | +6 · 381 € |
| Equipamento de escalada | Atletismo       | desv. · 25 € | +1 · 100 € | +2 · 120 € | +3 · 144 € | +4 · 188 € | +5 · 245 € | +6 · 319 € |
| Kit de infiltração      | Furtividade     | desv. · 33 € | +1 · 130 € | +2 · 156 € | +3 · 188 € | +4 · 245 € | +5 · 319 € | +6 · 415 € |
| Kit de arqueologia      | História        | desv. · 20 € | +1 · 80 €  | +2 · 96 €  | +3 · 116 € | +4 · 151 € | +5 · 197 € | +6 · 257 € |
| Kit de palco            | Atuação         | desv. · 18 € | +1 · 70 €  | +2 · 84 €  | +3 · 101 € | +4 · 132 € | +5 · 172 € | +6 · 224 € |

## 12.15 Acessórios de CAD

Acessórios são peças externas que se prendem ao CAD ou ao corpo do mago: capas, coldres, lentes, cabos. Eles **não são módulos** (Capítulo 6): não ocupam espaço de módulo, não precisam de Eletrônica para instalar e podem ser trocados com uma ação secundária.

- **Um de cada.** Um CAD aceita qualquer número de acessórios diferentes, mas só um de cada tipo.
- **Vinculados ao CAD.** Se o CAD for tomado, o acessório vai junto. Se o CAD perder uma categoria, os acessórios não perdem.
- **Integridade.** A Integridade extra de uma capa ou estojo é consumida antes da Integridade do próprio CAD.

Cada célula mostra **efeito · preço**.

| Acessório                      | Legal | Efeito                                                                                                     | 0        | 1                 | 2                 | 3                  | 4                  | 5                  | 6                  |
| ------------------------------ | ----- | ---------------------------------------------------------------------------------------------------------- | -------- | ----------------- | ----------------- | ------------------ | ------------------ | ------------------ | ------------------ |
| Capa blindada                  | Livre | O CAD ganha Integridade extra contra ataques diretos                                                       | ½ · 15 € | +5 · 60 €         | +7 · 72 €         | +8 · 87 €          | +11 · 114 €        | +14 · 149 €        | +19 · 194 €        |
| Película refletora             | Livre | Bônus de Defesa contra ataques que miram o CAD                                                             | ½ · 20 € | +2 · 80 €         | +3 · 96 €         | +3 · 116 €         | +4 · 151 €         | +6 · 197 €         | +7 · 257 €         |
| Coldre de saque rápido         | Livre | Sacar o CAD é ação livre; bônus em Iniciativa na primeira rodada                                           | ½ · 13 € | +1 · 50 €         | +1 · 60 €         | +2 · 72 €          | +2 · 94 €          | +3 · 123 €         | +4 · 160 €         |
| Cordão de segurança            | Livre | Bônus em testes para não ter o CAD tomado ou derrubado                                                     | ½ · 5 €  | +2 · 20 €         | +3 · 24 €         | +3 · 29 €          | +4 · 38 €          | +6 · 50 €          | +7 · 65 €          |
| Chaveiro localizador           | Livre | Mostra onde o CAD está, até a distância indicada                                                           | ½ · 8 €  | 1 km · 30 €       | 1 km · 36 €       | 2 km · 44 €        | 2 km · 58 €        | 3 km · 76 €        | 4 km · 99 €        |
| Suporte estabilizador de pulso | Livre | Se o portador não se mover no turno, bônus no acerto de magias de alvo único                               | ½ · 38 € | +1 · 150 €        | +1 · 180 €        | +2 · 216 €         | +2 · 281 €         | +3 · 366 €         | +4 · 476 €         |
| Lente de mira acoplável        | Livre | Alcance extra para magias de alvo único                                                                    | ½ · 50 € | +3 m · 200 €      | +4 m · 240 €      | +5 m · 288 €       | +7 m · 375 €       | +9 m · 488 €       | +11 m · 635 €      |
| Anel de comando                | Livre | Conjura com gestos, mesmo com as mãos ocupadas; bônus em Furtividade ao conjurar discretamente             | ½ · 63 € | +1 · 250 €        | +1 · 300 €        | +2 · 360 €         | +2 · 468 €         | +3 · 609 €         | +4 · 792 €         |
| Fone de compilação             | Livre | Bônus em Psiônica para identificar a magia que um inimigo está conjurando                                  | ½ · 45 € | +1 · 180 €        | +1 · 216 €        | +2 · 260 €         | +2 · 338 €         | +3 · 440 €         | +4 · 572 €         |
| Cooler externo                 | Livre | A Sobrecarga do CAD dura menos (no mínimo, até o fim do turno atual)                                       | ½ · 30 € | −1 rodada · 120 € | −1 rodada · 144 € | −2 rodadas · 173 € | −2 rodadas · 225 € | −3 rodadas · 293 € | −4 rodadas · 381 € |
| Cabo de transferência          | Livre | Com uma ação secundária, transfere PS para outro mago conectado, com a perda normal, até o limite por cena | ½ · 25 € | 4 PS · 100 €      | 5 PS · 120 €      | 7 PS · 144 €       | 9 PS · 188 €       | 11 PS · 245 €      | 15 PS · 319 €      |
| Power bank de psions           | Livre | Guarda PS como uma bateria pequena; encaixa em qualquer CAD junto com a bateria normal                     | ½ · 35 € | 5 PS · 140 €      | 7 PS · 168 €      | 8 PS · 202 €       | 11 PS · 263 €      | 14 PS · 342 €      | 19 PS · 445 €      |
| Dock de programação            | Livre | Bônus em Programação ao programar magias em casa                                                           | ½ · 75 € | +1 · 300 €        | +1 · 360 €        | +2 · 432 €         | +2 · 562 €         | +3 · 731 €         | +4 · 951 €         |
| Luva condutora                 | Civil | O CAD continua vinculado e utilizável até a distância indicada do portador                                 | ½ · 88 € | 3 m · 350 €       | 4 m · 420 €       | 5 m · 504 €        | 7 m · 656 €        | 9 m · 853 €        | 11 m · 1.109 €     |
| Estojo térmico                 | Livre | Calor e frio não causam Sobrecarga no CAD; Integridade extra contra Ígneo e Glacial                        | ½ · 23 € | +3 · 90 €         | +4 · 108 €        | +5 · 130 €         | +7 · 169 €         | +9 · 220 €         | +11 · 286 €        |

## 12.16 Itens arcanos

Itens arcanos são objetos com um **círculo clássico gravado** (Capítulo 8): um anel com runas no aro, um lenço bordado, um sino com o selo fundido no bronze. O círculo já está pronto, então o mago só precisa tocar o item e alimentar o círculo com psions. Valem as vantagens da magia clássica: não precisam de CAD, ignoram inibidores e não podem ser hackeados.

- **Ativar.** Ativar um item arcano é uma ação primária e custa os PS da tabela abaixo. Quem não tem PS não consegue ativar, a não ser com uma bateria de psions, o que é ilegal e perigoso (Capítulo 8).
- **Sem teste de traçado.** O círculo já foi traçado por quem fez o item, então não há teste de Prestidigitação nem tabela de acidentes. Se a magia pedir teste de acerto ou de resistência, use os valores normais do portador.
- **Retoque.** Como todo círculo preparado, o gravado se desgasta a cada uso. Depois de ativado, o item fica inerte até ser retocado, o que custa as doses de material da tabela, em Recursos, e pode ser feito durante a ação Manutenção ou em metade do tempo de traçado do círculo.
- **Um por vez.** Um personagem pode ativar só um item arcano por rodada.

### PP, PS e doses por categoria

Cada item arcano guarda uma magia de 6 PP na categoria 1, e o PP cresce ×1,3 por categoria, como qualquer outro valor. Os PS são os da magia clássica (metade de metade dos PP, arredondando para cima) e as doses são 1 Recurso a cada 10 PP.

| Categoria          | 0   | 1   | 2   | 3   | 4   | 5   | 6   |
| ------------------ | --- | --- | --- | --- | --- | --- | --- |
| PP da magia        | 3   | 6   | 8   | 10  | 13  | 17  | 22  |
| PS para ativar     | 1   | 2   | 2   | 3   | 4   | 5   | 6   |
| Doses para retocar | 1   | 1   | 1   | 1   | 2   | 2   | 3   |

Cada célula mostra **efeito · preço**.

| Item                      | Categoria de magia | Legal | Efeito                                                                                 | 0         | 1                      | 2                      | 3                      | 4                      | 5                      | 6                      |
| ------------------------- | ------------------ | ----- | -------------------------------------------------------------------------------------- | --------- | ---------------------- | ---------------------- | ---------------------- | ---------------------- | ---------------------- | ---------------------- |
| Amuleto de barreira       | Defesa             | Livre | Uma barreira pessoal com Integridade                                                   | ½ · 75 €  | 10 Integridade · 300 € | 13 Integridade · 360 € | 17 Integridade · 432 € | 22 Integridade · 562 € | 29 Integridade · 731 € | 37 Integridade · 951 € |
| Anel de faísca            | Combate            | Prof. | Uma faísca contra um alvo a 12 m                                                       | ½ · 100 € | 2d6 Elétrico · 400 €   | 3d6 Elétrico · 480 €   | 3d6 Elétrico · 576 €   | 4d6 Elétrico · 749 €   | 6d6 Elétrico · 974 €   | 7d6 Elétrico · 1.267 € |
| Pingente de cura          | Restauração        | Livre | Cura um alvo tocado                                                                    | ½ · 88 €  | 2d6 PV · 350 €         | 3d6 PV · 420 €         | 3d6 PV · 504 €         | 4d6 PV · 656 €         | 6d6 PV · 853 €         | 7d6 PV · 1.109 €       |
| Bússola de salto          | Mobilidade         | Livre | Teletransporte instantâneo do portador até um ponto à vista                            | ½ · 100 € | 10 m · 400 €           | 13 m · 480 €           | 17 m · 576 €           | 22 m · 749 €           | 29 m · 974 €           | 37 m · 1.267 €         |
| Chave de passagem         | Mobilidade         | Civil | O portador atravessa uma parede com até a espessura indicada                           | ½ · 125 € | 1 m · 500 €            | 1 m · 600 €            | 2 m · 720 €            | 2 m · 936 €            | 3 m · 1.217 €          | 4 m · 1.583 €          |
| Lenço de névoa            | Ambiente           | Livre | Névoa que bloqueia a visão numa área                                                   | ½ · 63 €  | 4 células · 250 €      | 5 células · 300 €      | 7 células · 360 €      | 9 células · 468 €      | 11 células · 609 €     | 15 células · 792 €     |
| Leque do vento            | Ambiente           | Livre | Uma rajada que empurra todos numa linha de 6 m                                         | ½ · 63 €  | 3 m · 250 €            | 4 m · 300 €            | 5 m · 360 €            | 7 m · 468 €            | 9 m · 609 €            | 11 m · 792 €           |
| Broche de disfarce        | Ilusão             | Civil | Disfarce visual completo do portador                                                   | ½ · 88 €  | Convicção 14 · 350 €   | Convicção 15 · 420 €   | Convicção 17 · 504 €   | Convicção 19 · 656 €   | Convicção 21 · 853 €   | Convicção 25 · 1.109 € |
| Selo de silêncio          | Ilusão             | Livre | Nenhum som sai de uma área                                                             | ½ · 75 €  | 3 células · 300 €      | 4 células · 360 €      | 5 células · 432 €      | 7 células · 562 €      | 9 células · 731 €      | 11 células · 951 €     |
| Pulseira de laço          | Controle           | Prof. | Fios de psions que seguram um objeto ou criatura                                       | ½ · 113 € | Força 50 kg · 450 €    | Força 65 kg · 540 €    | Força 85 kg · 648 €    | Força 110 kg · 843 €   | Força 143 kg · 1.096 € | Força 186 kg · 1.425 € |
| Sino de exorcismo         | Controle           | Livre | Expulsa de um objeto ou lugar possuído um espírito de até o grau indicado (Capítulo 9) | ½ · 125 € | grau 1 · 500 €         | grau 1 · 600 €         | grau 2 · 720 €         | grau 2 · 936 €         | grau 3 · 1.217 €       | grau 4 · 1.583 €       |
| Brinco do falcão          | Aprimoramento      | Livre | Bônus em Percepção até o fim da cena                                                   | ½ · 63 €  | +2 · 250 €             | +3 · 300 €             | +3 · 360 €             | +4 · 468 €             | +6 · 609 €             | +7 · 792 €             |
| Talismã do coração quente | Aprimoramento      | Livre | PV temporários até o fim da cena                                                       | ½ · 63 €  | 5 PV · 250 €           | 7 PV · 300 €           | 8 PV · 360 €           | 11 PV · 468 €          | 14 PV · 609 €          | 19 PV · 792 €          |
| Carta mensageira          | Comunicação        | Livre | Uma mensagem mental para alguém conhecido, até a distância indicada                    | ½ · 50 €  | 1 km · 200 €           | 1 km · 240 €           | 2 km · 288 €           | 2 km · 375 €           | 3 km · 488 €           | 4 km · 635 €           |
| Cantil sem fundo          | Utilitário         | Livre | Enche-se de água potável                                                               | ½ · 38 €  | 2 L · 150 €            | 3 L · 180 €            | 3 L · 216 €            | 4 L · 281 €            | 6 L · 366 €            | 7 L · 476 €            |

## 12.17 Implantes independentes

Os implantes do Capítulo 6 (76 a 100) são extensões do CAD e só funcionam com ele. Os implantes deste capítulo são **independentes**: peças de biotecnologia leve que funcionam sozinhas, em qualquer pessoa, mago ou não. Não conjuram nada e não repetem nenhum efeito do Capítulo 6.

- **Limite.** Um personagem suporta um número de implantes independentes igual ao seu Vigor (mínimo 1). Os implantes de CAD do Capítulo 6 não contam nesse limite.
- **Instalar.** Instalar ou remover um implante exige a ação de interlúdio Cirurgia de Implante, além do preço do item. Subir a categoria de um implante já instalado segue a regra normal de melhoria (Recursos = categoria + 1), sem nova cirurgia.
- **Sem CAD.** Implantes independentes funcionam mesmo sem CAD, sob inibidores e em zonas sem sinal, e não podem ser hackeados.
- **Categoria 0.** Um implante danificado dá metade do efeito e 1 desvantagem em Fortitude até ser reparado, por causa do desconforto.

Cada célula mostra **efeito · preço**.

| Implante               | Legal | Efeito                                                                                           | 0         | 1                 | 2                   | 3                    | 4                    | 5                    | 6                    |
| ---------------------- | ----- | ------------------------------------------------------------------------------------------------ | --------- | ----------------- | ------------------- | -------------------- | -------------------- | -------------------- | -------------------- |
| Tendões sintéticos     | Livre | Bônus em Atletismo para saltar e se equilibrar                                                   | ½ · 175 € | +1 · 700 €        | +1 · 840 €          | +2 · 1.008 €         | +2 · 1.311 €         | +3 · 1.705 €         | +4 · 2.217 €         |
| Ossos de liga leve     | Livre | Reduz o dano de quedas                                                                           | ½ · 225 € | −5 · 900 €        | −7 · 1.080 €        | −8 · 1.296 €         | −11 · 1.685 €        | −14 · 2.191 €        | −19 · 2.849 €        |
| Fígado filtrante       | Livre | Bônus em Fortitude contra venenos ingeridos e álcool                                             | ½ · 150 € | +2 · 600 €        | +3 · 720 €          | +3 · 864 €           | +4 · 1.124 €         | +6 · 1.462 €         | +7 · 1.901 €         |
| Glândula de adrenalina | Civil | Uma vez por cena, com uma ação livre: deslocamento extra e +1 vantagem em Atletismo nesta rodada | ½ · 250 € | +3 m · 1.000 €    | +4 m · 1.200 €      | +5 m · 1.440 €       | +7 m · 1.872 €       | +9 m · 2.434 €       | +11 m · 3.165 €      |
| Pulmão de reserva      | Livre | Segura a respiração pelo tempo indicado                                                          | ½ · 200 € | 5 min · 800 €     | 7 min · 960 €       | 8 min · 1.152 €      | 11 min · 1.498 €     | 14 min · 1.948 €     | 19 min · 2.533 €     |
| Coluna estabilizadora  | Livre | Bônus para não ser derrubado ou empurrado                                                        | ½ · 200 € | +2 · 800 €        | +3 · 960 €          | +3 · 1.152 €         | +4 · 1.498 €         | +6 · 1.948 €         | +7 · 2.533 €         |
| Termorregulador        | Livre | Bônus em Fortitude contra frio e calor extremos                                                  | ½ · 175 € | +2 · 700 €        | +3 · 840 €          | +3 · 1.008 €         | +4 · 1.311 €         | +6 · 1.705 €         | +7 · 2.217 €         |
| Nanocoagulante         | Livre | O Sangramento sofrido dura menos (mínimo 1 rodada)                                               | ½ · 225 € | −1 rodada · 900 € | −1 rodada · 1.080 € | −2 rodadas · 1.296 € | −2 rodadas · 1.685 € | −3 rodadas · 2.191 € | −4 rodadas · 2.849 € |
| Biossensor de estresse | Civil | Ao tocar alguém, bônus em Percepção para notar mentiras                                          | ½ · 150 € | +1 · 600 €        | +1 · 720 €          | +2 · 864 €           | +2 · 1.124 €         | +3 · 1.462 €         | +4 · 1.901 €         |
| Glândula de feromônio  | Civil | Bônus em Diplomacia e Enganação em conversas a menos de 2 m                                      | ½ · 225 € | +1 · 900 €        | +1 · 1.080 €        | +2 · 1.296 €         | +2 · 1.685 €         | +3 · 2.191 €         | +4 · 2.849 €         |
| Dente-cápsula          | Livre | Guarda doses de poção ou remédio; tomar uma é ação livre                                         | ½ · 75 €  | 1 dose · 300 €    | 1 dose · 360 €      | 2 doses · 432 €      | 2 doses · 562 €      | 3 doses · 731 €      | 4 doses · 951 €      |
| Unhas de grafeno       | Livre | Bônus em Atletismo para escalar                                                                  | ½ · 100 € | +1 · 400 €        | +1 · 480 €          | +2 · 576 €           | +2 · 749 €           | +3 · 974 €           | +4 · 1.267 €         |
| Marca-passo de sono    | Livre | Dorme só 2 horas por noite; bônus em Fortitude contra sono                                       | ½ · 125 € | +2 · 500 €        | +3 · 600 €          | +3 · 720 €           | +4 · 936 €           | +6 · 1.217 €         | +7 · 1.583 €         |
| Sensor magnético       | Livre | Sente metais e correntes elétricas até a distância indicada                                      | ½ · 100 € | 3 m · 400 €       | 4 m · 480 €         | 5 m · 576 €          | 7 m · 749 €          | 9 m · 974 €          | 11 m · 1.267 €       |
| Chip de identidade     | Livre | Abre portas e paga contas por aproximação; bônus em testes para comprovar a própria identidade   | ½ · 50 €  | +1 · 200 €        | +1 · 240 €          | +2 · 288 €           | +2 · 375 €           | +3 · 488 €           | +4 · 635 €           |
