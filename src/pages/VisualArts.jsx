import { useState } from 'react'

const curriculum = [
  {
    grade: 1,
    title: 'Descoberta das imagens',
    lessons: [
      {
        title: 'Ponto, linha e formas',
        theory: 'O ponto é um pequeno sinal visual. Quando vários pontos se aproximam ou se organizam, podem formar linhas. A linha é o caminho deixado por um ponto em movimento. Pode ser recta, curva, ondulada, horizontal, vertical ou inclinada. As formas geométricas básicas são o círculo, o quadrado, o rectângulo e o triângulo.',
        example: 'Uma bola pode ser representada por um círculo; uma janela por um quadrado; uma casa simples pode combinar um quadrado e um triângulo.',
        steps: ['Faz pequenos pontos numa folha.', 'Une alguns pontos com linhas rectas.', 'Desenha uma linha curva e outra ondulada.', 'Combina círculo, quadrado e triângulo para criar uma imagem.'],
        task: 'Desenha uma casa usando pelo menos três formas geométricas e diferentes tipos de linha.',
        answer: 'A casa deve apresentar formas reconhecíveis, como quadrado ou rectângulo no corpo e triângulo no telhado.',
        quiz: ['Qual destas figuras tem três lados?', 'Que tipo de linha parece uma onda?'],
        options: [['Círculo', 'Triângulo', 'Quadrado'], ['Linha ondulada', 'Linha vertical', 'Linha recta']],
        correct: [1, 0]
      },
      {
        title: 'Cores e expressão',
        theory: 'A cor ajuda a transmitir sensações e a distinguir os elementos de uma imagem. As cores primárias tradicionais na pintura são vermelho, amarelo e azul. Ao misturá-las, podemos obter outras cores. O vermelho com amarelo produz laranja; amarelo com azul produz verde; azul com vermelho produz violeta.',
        example: 'Uma paisagem pode usar amarelo para representar o Sol, verde para a vegetação e azul para o céu.',
        steps: ['Pinta três círculos separados: vermelho, amarelo e azul.', 'Mistura vermelho com amarelo.', 'Mistura amarelo com azul.', 'Mistura azul com vermelho e observa os resultados.'],
        task: 'Cria um desenho de uma paisagem usando pelo menos cinco cores.',
        answer: 'A paisagem deve combinar cores de forma intencional e apresentar elementos como céu, terra, plantas ou casas.',
        quiz: ['Quais são as três cores primárias tradicionais na pintura?', 'Que cor resulta da mistura de amarelo e azul?'],
        options: [['Verde, laranja e violeta', 'Vermelho, amarelo e azul', 'Preto, branco e cinzento'], ['Laranja', 'Violeta', 'Verde']],
        correct: [1, 2]
      }
    ]
  },
  {
    grade: 2,
    title: 'Formas e observação',
    lessons: [
      {
        title: 'Formas naturais e artificiais',
        theory: 'As formas naturais encontram-se na natureza, como folhas, pedras, frutos, flores e nuvens. As formas artificiais são criadas pelas pessoas, como mesas, cadeiras, edifícios e ferramentas. Observar as diferenças ajuda a representar o mundo através do desenho.',
        example: 'Uma folha tem contorno irregular e nervuras; uma mesa costuma apresentar linhas mais rectas e formas geométricas.',
        steps: ['Escolhe um objecto natural e outro fabricado.', 'Observa o contorno de cada um.', 'Identifica as formas simples que os compõem.', 'Desenha os dois objectos lado a lado.'],
        task: 'Desenha uma folha e uma cadeira, mostrando as diferenças entre as suas formas.',
        answer: 'O desenho deve mostrar um elemento natural e outro artificial, com contornos diferentes.',
        quiz: ['Uma flor é uma forma...', 'Uma cadeira é geralmente uma forma...'],
        options: [['Artificial', 'Natural', 'Digital'], ['Natural', 'Artificial', 'Orgânica']],
        correct: [1, 1]
      },
      {
        title: 'Texturas e padrões',
        theory: 'Textura é a aparência da superfície de um material. Pode parecer lisa, rugosa, áspera, macia ou irregular. Num desenho, a textura pode ser representada com linhas, pontos, manchas e repetição de sinais. Um padrão surge quando formas ou sinais se repetem de maneira organizada.',
        example: 'Pequenos traços podem representar a textura da casca de uma árvore; pontos repetidos podem criar um padrão decorativo.',
        steps: ['Desenha quatro pequenos quadrados.', 'Preenche o primeiro com pontos.', 'Preenche o segundo com linhas paralelas.', 'No terceiro usa ziguezagues e no quarto repete formas geométricas.'],
        task: 'Cria uma composição decorativa com três padrões diferentes.',
        answer: 'A composição deve apresentar repetição organizada e pelo menos três tipos de marcas ou formas.',
        quiz: ['O que é textura?', 'O que caracteriza um padrão?'],
        options: [['A aparência da superfície', 'O tamanho da folha', 'O nome do desenho'], ['A repetição organizada de elementos', 'Uma única mancha', 'A ausência de formas']],
        correct: [0, 0]
      }
    ]
  },
  {
    grade: 3,
    title: 'Construção de imagens',
    lessons: [
      {
        title: 'Desenho de observação',
        theory: 'Desenhar por observação significa olhar atentamente para um objecto real e representar as suas características. Antes de desenhar, observa a forma geral, a posição, o tamanho relativo e os detalhes. Não comeces pelos pormenores: constrói primeiro a forma principal.',
        example: 'Para desenhar uma chávena, observa a forma do corpo, a abertura superior, a base e a asa.',
        steps: ['Coloca um objecto simples à tua frente.', 'Observa a sua forma geral durante alguns segundos.', 'Desenha levemente a forma principal.', 'Acrescenta as partes menores e os detalhes.'],
        task: 'Desenha um fruto real, como uma manga, uma laranja ou uma banana.',
        answer: 'O desenho deve representar a forma observada e incluir características que permitam reconhecer o fruto.',
        quiz: ['Qual deve ser o primeiro passo no desenho de observação?', 'Porque devemos observar o objecto?'],
        options: [['Pintar os detalhes', 'Observar a forma geral', 'Apagar o desenho'], ['Para reconhecer as suas características', 'Para mudar o seu nome', 'Para evitar desenhar']],
        correct: [1, 0]
      },
      {
        title: 'Composição e organização',
        theory: 'Composição é a maneira como os elementos são organizados numa imagem. O artista decide onde colocar cada elemento, que tamanhos usar e que espaços deixar livres. Uma composição organizada facilita a leitura e ajuda a destacar o assunto principal.',
        example: 'Num cartaz sobre limpeza, o título pode ficar na parte superior, a imagem principal no centro e uma mensagem curta na parte inferior.',
        steps: ['Escolhe o assunto da imagem.', 'Define o elemento mais importante.', 'Organiza os outros elementos à sua volta.', 'Observa se existe equilíbrio entre as partes.'],
        task: 'Cria uma composição sobre a protecção do ambiente.',
        answer: 'A imagem deve ter um assunto principal claro e elementos organizados de modo compreensível.',
        quiz: ['O que é composição visual?', 'O elemento que deve chamar mais atenção é...'],
        options: [['A organização dos elementos', 'A mistura de água', 'O tipo de papel'], ['O elemento principal', 'O elemento mais escondido', 'Qualquer elemento sem intenção']],
        correct: [0, 0]
      }
    ]
  },
  {
    grade: 4,
    title: 'Cor e representação',
    lessons: [
      {
        title: 'Cores quentes e frias',
        theory: 'As cores podem ser agrupadas de acordo com as sensações que normalmente transmitem. Vermelho, laranja e amarelo são consideradas cores quentes, associadas ao Sol, ao fogo e à energia. Azul, verde e violeta são frequentemente consideradas cores frias, associadas à água, à sombra e à tranquilidade. Estas associações são convenções visuais, não regras absolutas.',
        example: 'Uma cena de pôr do Sol pode destacar laranja, vermelho e amarelo; uma paisagem de noite pode usar azuis e violetas.',
        steps: ['Divide uma folha em duas partes.', 'Na primeira usa vermelho, laranja e amarelo.', 'Na segunda usa azul, verde e violeta.', 'Compara as sensações criadas.'],
        task: 'Pinta duas pequenas paisagens: uma com cores quentes e outra com cores frias.',
        answer: 'As duas paisagens devem evidenciar os grupos de cores escolhidos.',
        quiz: ['O laranja pertence ao grupo das cores...', 'O azul é geralmente classificado como cor...'],
        options: [['Frias', 'Quentes', 'Neutras'], ['Quente', 'Fria', 'Metálica']],
        correct: [1, 1]
      },
      {
        title: 'Mistura e tonalidades',
        theory: 'Uma tonalidade é uma variação de uma cor. Podemos clarear uma cor acrescentando branco e escurecê-la acrescentando preto, quando usamos tintas apropriadas. A quantidade de cada pigmento altera o resultado. Misturar cores exige pequenas experiências e registo dos resultados.',
        example: 'Ao acrescentar branco ao azul, obtém-se um azul mais claro. Ao acrescentar pequenas quantidades de preto, obtém-se um azul mais escuro.',
        steps: ['Escolhe uma cor de tinta.', 'Coloca pequenas porções em espaços separados.', 'Acrescenta branco em quantidades diferentes.', 'Repete com pequenas quantidades de preto e compara.'],
        task: 'Cria uma escala com cinco tonalidades de uma mesma cor.',
        answer: 'A escala deve mostrar uma passagem gradual entre uma tonalidade clara e outra escura.',
        quiz: ['O que acontece quando acrescentamos branco a uma tinta?', 'Uma escala tonal mostra...'],
        options: [['A cor fica geralmente mais clara', 'A cor desaparece sempre', 'A tinta transforma-se em água'], ['Variações de luminosidade de uma cor', 'Apenas formas geométricas', 'O tamanho do pincel']],
        correct: [0, 0]
      }
    ]
  },
  {
    grade: 5,
    title: 'Técnicas de desenho',
    lessons: [
      {
        title: 'Contorno e proporção',
        theory: 'O contorno define o limite exterior de uma forma. A proporção compara o tamanho das diferentes partes de um objecto ou figura. Para desenhar com maior precisão, observa as relações entre altura, largura e posição. As primeiras linhas devem ser leves para permitir correcções.',
        example: 'Ao desenhar uma garrafa, compara a altura do corpo com a largura da base e do gargalo.',
        steps: ['Observa o objecto de frente.', 'Marca levemente a altura e a largura gerais.', 'Divide a forma em partes simples.', 'Desenha o contorno e compara as proporções.'],
        task: 'Desenha uma garrafa ou um vaso, procurando respeitar as proporções.',
        answer: 'A forma deve apresentar relação coerente entre altura, largura, base e abertura.',
        quiz: ['O contorno representa...', 'A proporção compara...'],
        options: [['O limite exterior da forma', 'A cor da sombra', 'A textura do papel'], ['As relações de tamanho entre partes', 'A quantidade de tinta', 'O preço dos materiais']],
        correct: [0, 0]
      },
      {
        title: 'Luz, sombra e volume',
        theory: 'A luz permite perceber o volume dos objectos. A parte voltada para a fonte de luz tende a ficar mais iluminada; a parte oposta pode apresentar sombra. A sombra própria aparece no objecto, enquanto a sombra projectada aparece na superfície onde ele se apoia. O sombreado ajuda a criar a sensação de tridimensionalidade.',
        example: 'Uma esfera desenhada com uma zona iluminada, uma transição gradual e uma sombra projectada parece mais volumosa do que um círculo plano.',
        steps: ['Desenha um círculo.', 'Escolhe uma direcção para a luz.', 'Deixa uma área mais clara.', 'Escurece gradualmente o lado oposto e acrescenta a sombra no chão.'],
        task: 'Desenha uma esfera com luz e sombra usando lápis de grafite.',
        answer: 'A esfera deve mostrar uma área clara, uma transição tonal, uma zona escura e uma sombra projectada.',
        quiz: ['A sombra própria aparece...', 'O sombreado ajuda a representar...'],
        options: [['No próprio objecto', 'Apenas no céu', 'No título do desenho'], ['Volume', 'Somente cor', 'Somente letras']],
        correct: [0, 0]
      }
    ]
  },
  {
    grade: 6,
    title: 'Desenho e pintura',
    lessons: [
      {
        title: 'Perspectiva intuitiva',
        theory: 'A perspectiva é um conjunto de métodos para representar a profundidade numa superfície plana. Na observação, os objectos mais distantes parecem menores e alguns elementos parecem aproximar-se de um ponto no horizonte. A linha do horizonte corresponde à altura dos olhos do observador numa representação simples.',
        example: 'Numa estrada vista de frente, as margens parecem aproximar-se à medida que se afastam.',
        steps: ['Traça uma linha horizontal para representar o horizonte.', 'Marca um ponto sobre essa linha.', 'Desenha linhas que se aproximam desse ponto.', 'Acrescenta elementos de tamanhos diferentes ao longo do caminho.'],
        task: 'Desenha uma estrada que se afasta em direcção ao horizonte.',
        answer: 'As margens devem parecer aproximar-se e os elementos distantes devem parecer menores.',
        quiz: ['O que representa a linha do horizonte?', 'Na perspectiva, objectos distantes parecem...'],
        options: [['A altura dos olhos do observador', 'O limite da folha', 'A linha da moldura'], ['Maiores', 'Menores', 'Sempre iguais']],
        correct: [0, 1]
      },
      {
        title: 'Materiais e técnicas de pintura',
        theory: 'A pintura utiliza pigmentos aplicados sobre uma superfície. Lápis de cor, aguarela, guache e acrílico são materiais com características diferentes. A aguarela é geralmente diluída em água e permite transparências. O guache costuma ser mais opaco. O acrílico seca relativamente depressa e pode ser usado em várias superfícies preparadas.',
        example: 'Uma aguarela pode criar uma paisagem leve e transparente; o guache permite áreas de cor mais sólidas.',
        steps: ['Escolhe o material adequado ao exercício.', 'Prepara a superfície.', 'Experimenta a quantidade de água ou tinta numa folha de teste.', 'Aplica a cor por camadas, respeitando o tempo de secagem.'],
        task: 'Pinta uma paisagem simples usando aguarela ou guache.',
        answer: 'O trabalho deve mostrar aplicação consciente da técnica escolhida e organização das cores.',
        quiz: ['A aguarela é normalmente diluída com...', 'O guache costuma produzir uma pintura mais...'],
        options: [['Óleo', 'Água', 'Areia'], ['Opaca', 'Transparente em todas as camadas', 'Metálica']],
        correct: [1, 0]
      }
    ]
  },
  {
    grade: 7,
    title: 'Linguagem visual',
    lessons: [
      {
        title: 'Equilíbrio, contraste e ritmo',
        theory: 'Equilíbrio visual é a distribuição dos elementos de modo a criar estabilidade. O contraste surge quando elementos diferentes se destacam, como claro e escuro ou grande e pequeno. O ritmo visual é criado pela repetição ou alternância de formas, linhas, cores e espaços.',
        example: 'Um cartaz pode equilibrar uma imagem grande com um título e pequenos elementos; cores contrastantes ajudam a destacar a mensagem.',
        steps: ['Escolhe três formas diferentes.', 'Organiza-as numa folha procurando equilíbrio.', 'Cria contraste usando tamanhos ou cores diferentes.', 'Repete uma forma para produzir ritmo.'],
        task: 'Cria uma composição abstracta que mostre equilíbrio, contraste e ritmo.',
        answer: 'A composição deve apresentar distribuição intencional, diferenças visíveis e alguma repetição.',
        quiz: ['O contraste acontece quando...', 'O ritmo visual pode ser criado por...'],
        options: [['Elementos se destacam por diferenças', 'Tudo tem exactamente a mesma aparência', 'Não existem formas'], ['Repetição e alternância', 'Apagar todos os elementos', 'Usar apenas uma linha']],
        correct: [0, 0]
      },
      {
        title: 'Desenho de objectos e natureza',
        theory: 'A natureza-morta é uma composição de objectos inanimados, como frutos, recipientes e utensílios. O desenho exige observação das formas, proporções, posições, sobreposições e sombras. A composição deve ser organizada antes de acrescentar detalhes.',
        example: 'Uma mesa com uma garrafa, duas frutas e um pano pode formar uma natureza-morta.',
        steps: ['Organiza dois ou três objectos.', 'Observa a posição e a sobreposição.', 'Marca as formas gerais.', 'Corrige proporções, contornos e sombras.'],
        task: 'Desenha uma natureza-morta com pelo menos três objectos.',
        answer: 'Os objectos devem estar organizados numa composição coerente e apresentar proporções observadas.',
        quiz: ['A natureza-morta representa principalmente...', 'Antes dos detalhes devemos construir...'],
        options: [['Objectos inanimados', 'Apenas pessoas em movimento', 'Somente paisagens marítimas'], ['As formas gerais', 'As assinaturas', 'As molduras']],
        correct: [0, 0]
      }
    ]
  },
  {
    grade: 8,
    title: 'Representação e cultura',
    lessons: [
      {
        title: 'Perspectiva com um ponto de fuga',
        theory: 'Na perspectiva linear com um ponto de fuga, as linhas que recuam em profundidade parecem dirigir-se para um único ponto na linha do horizonte. As linhas verticais e horizontais frontais mantêm geralmente a sua orientação. O método ajuda a representar corredores, ruas e interiores.',
        example: 'Um corredor visto de frente pode ser construído com um ponto de fuga central e linhas que indicam paredes, chão e tecto.',
        steps: ['Desenha a linha do horizonte.', 'Marca um ponto de fuga.', 'Desenha um rectângulo frontal.', 'Liga os cantos ao ponto de fuga e define os limites do espaço.'],
        task: 'Representa um corredor ou uma rua usando um ponto de fuga.',
        answer: 'As linhas de profundidade devem convergir visualmente para o mesmo ponto.',
        quiz: ['Quantos pontos de fuga principais são usados neste método?', 'Onde se coloca o ponto de fuga numa construção simples?'],
        options: [['Um', 'Dois', 'Quatro'], ['Na linha do horizonte', 'Fora da folha obrigatoriamente', 'No canto inferior sempre']],
        correct: [0, 0]
      },
      {
        title: 'Arte africana e moçambicana',
        theory: 'A arte africana reúne tradições muito diversas, ligadas a diferentes povos, épocas e contextos. Em Moçambique existem expressões artísticas como escultura, pintura, cerâmica, cestaria, dança, máscaras, tecidos e arte contemporânea. Ao estudar uma obra, devemos considerar o seu contexto, função, materiais e significado, evitando tratar o continente como uma cultura única.',
        example: 'A escultura em madeira, a cerâmica e os padrões têxteis podem comunicar memórias, identidades, funções sociais e experiências de comunidades.',
        steps: ['Escolhe uma manifestação artística moçambicana.', 'Identifica os materiais utilizados.', 'Observa as formas, cores e padrões.', 'Regista o que a obra comunica e o contexto em que existe.'],
        task: 'Faz uma pesquisa ilustrada sobre uma expressão artística de Moçambique.',
        answer: 'O trabalho deve identificar a expressão, os materiais, as características visuais e o seu contexto cultural.',
        quiz: ['A arte africana é...', 'Ao estudar uma obra cultural devemos considerar...'],
        options: [['Uma única tradição igual em todo o continente', 'Diversa e ligada a diferentes contextos', 'Apenas arte antiga'], ['O contexto e a função', 'Somente o preço', 'Apenas o tamanho']],
        correct: [1, 0]
      }
    ]
  },
  {
    grade: 9,
    title: 'Técnicas e expressão',
    lessons: [
      {
        title: 'Figura humana e proporção',
        theory: 'O estudo da figura humana observa a relação entre cabeça, tronco, membros, postura e movimento. As proporções variam entre pessoas e idades; por isso, medidas de referência são apenas auxiliares. Uma construção inicial com formas simples ajuda a organizar a pose antes dos detalhes.',
        example: 'Uma figura em pé pode começar com uma forma oval para a cabeça, volumes simples para o troncoe linhas para indicar os membros.',
        steps: ['Marca a direcção geral da pose.', 'Desenha a cabeça e os volumes principais.', 'Indica os eixos dos braços e pernas.', 'Revê as proporções e acrescenta roupa e detalhes.'],
        task: 'Desenha uma figura humana numa pose simples, usando formas básicas.',
        answer: 'A figura deve apresentar cabeça, tronco e membros ligados de forma coerente e uma postura identificável.',
        quiz: ['Para iniciar a figura humana podemos usar...', 'As proporções humanas são...'],
        options: [['Formas geométricas simples', 'Apenas letras', 'Somente manchas'], ['Idênticas em todas as pessoas', 'Variáveis entre pessoas e idades', 'Sempre fixas']],
        correct: [0, 1]
      },
      {title: 'Expressão e técnicas mistas',
        theory: 'A expressão artística permite comunicar ideias, experiências e emoções por meio de escolhas visuais. Técnicas mistas combinam materiais ou processos diferentes, como desenho, pintura, colagem e impressão. A combinação deve ter intenção e respeitar as características dos materiais.',
        example: 'Um trabalho pode combinar desenho a lápis, pintura acrílica e recortes de papel para construir uma paisagem urbana.',
        steps: ['Define a ideia que pretendes comunicar.', 'Escolhe dois ou mais materiais compatíveis.', 'Experimenta os materiais em separado.', 'Combina-os numa composição e avalia o resultado.'],
        task: 'Produz uma obra com duas técnicas diferentes sobre um tema da tua comunidade.',
        answer: 'A obra deve combinar pelo menos duas técnicas de forma intencional e comunicar um tema identificável.',
        quiz: ['Técnica mista significa...', 'Antes de combinar materiais é importante...'],       options: [['Combinar técnicas ou materiais', 'Usar apenas um lápis', 'Copiar uma imagem sem alterações'], ['Testar os materiais', 'Molhar todos os materiais', 'Ignorar a superfície']],
        correct: [0, 0]
      }
    ]
  },
  {
    grade: 10,
    title: 'Projecto visual e design',
    lessons: [
      {
        title: 'Cartaz e comunicação visual',
        theory: 'Um cartaz comunica uma mensagem através de texto e imagem. Deve ter um tema claro, título legível, informação organizada e imagens adequadas ao público. Hierarquia visual significa organizar os elementos segundo a sua importância, para orientar a leitura.',
        example: 'Num cartaz sobre prevenção de doenças, o título deve ser facilmente identificado, a imagem deve reforçar a mensagem e os dados essenciais devem ser legíveis.',
        steps: ['Define o público e a mensagem.', 'Escreve um título curto.', 'Escolhe uma imagem que apoie a mensagem.', 'Organiza título, imagem e informação por importância.'],
        task: 'Cria um cartaz de sensibilização sobre a conservação da água.',
        answer: 'O cartaz deve apresentar mensagem clara, título legível, imagem relacionada e informação organizada.',quiz: ['A hierarquia visual serve para...', 'Um cartaz deve comunicar...'],
        options: [['Organizar os elementos por importância', 'Esconder a mensagem', 'Usar letras sempre iguais'], ['Uma mensagem clara', 'Várias mensagens contraditórias', 'Apenas decoração']],
        correct: [0, 0]
      },
      {
        title: 'Design, símbolo e identidade',
        theory: 'Design é o processo de planear soluções visuais ou funcionais para responder a necessidades. Um símbolo é uma imagem simplificada que representa uma ideia, organização ou actividade. Uma identidade visual utiliza elementos coerentes, como símbolo, cores e letras, para tornar uma organização reconhecível.',example: 'Uma associação ambiental pode usar uma folha estilizada como símbolo e repetir as mesmas cores nos seus materiais.',
        steps: ['Identifica a organização ou projecto.', 'Escolhe uma ideia central para representar.', 'Experimenta formas simples e legíveis.', 'Define cores e testa o símbolo em tamanhos diferentes.'],
        task: 'Cria um símbolo para uma iniciativa escolar ou comunitária.',
        answer: 'O símbolo deve ser simples, relacionado com a iniciativa e reconhecível em diferentes tamanhos.',
        quiz: ['Um símbolo visual representa...', 'Uma identidade visual deve manter...'],
        options: [['Uma ideia ou entidade', 'Apenas um material', 'Um som'], ['Coerência entre os elementos', 'Cores aleatórias em cada peça', 'Ausência de padrão']],
        correct: [0, 0]
      }
    ]
  },
  {
    grade: 11,
    title: 'Investigação e criação artística',
    lessons: [
      {
        title: 'História da arte e movimentos',
        theory: 'A História da Arte estuda obras, artistas, técnicas e contextos ao longo do tempo. Movimentos artísticos reúnem tendências e ideias partilhadas por determinados artistas e períodos. Entre os exemplos estudados estão Renascimento, Barroco, Impressionismo, Cubismo e Surrealismo. Cada movimento apresenta características próprias e não deve ser reduzido a uma única fórmula.',example: 'O Cubismo explorou a representação de objectos através de formas geométricas e vários pontos de vista.',
        steps: ['Escolhe um movimento artístico.', 'Investiga o período e o contexto.', 'Identifica artistas e obras representativas.', 'Compara as características visuais de duas obras.'],
        task: 'Prepara uma ficha ilustrada sobre um movimento artístico.',
        answer: 'A ficha deve apresentar contexto, características, artistas e exemplos de obras.',
        quiz: ['A História da Arte estuda...', 'O Cubismo explorou...'],
        options: [['Obras, artistas e contextos', 'Somente preços de quadros', 'Apenas materiais escolares'], ['Formas geométricas e vários pontos de vista', 'Apenas fotografias', 'Somente paisagens realistas']],
        correct: [0, 0]
      },
      {
        title: 'Pesquisa e projecto artístico',
theory: 'Um projecto artístico começa com uma questão ou intenção. A pesquisa ajuda a compreender o tema, conhecer referências e escolher materiais. Depois surgem esboços, experiências, produção, revisão e apresentação. Registar o processo permite explicar as decisões tomadas.',
        example: 'Um projecto sobre memória local pode recolher histórias, fotografias autorizadas, padrões e objectos do quotidiano para criar uma obra visual.',
        steps: ['Formula uma ideia e um objectivo.', 'Pesquisa referências e regista fontes.', 'Faz esboços e testes de materiais.', 'Produz, revê e apresenta a obra.'],
        task: 'Planeia um projecto artístico sobre uma história ou tradição da tua comunidade.',
        answer: 'O plano deve conter tema, objectivo, referências, materiais, etapas e forma de apresentação.',
        quiz: ['Qual é uma etapa inicial de um projecto?', 'Porque devemos registar o processo?'],
        options: [['Definir a ideia e o objectivo', 'Apresentar sem preparar', 'Comprar materiais sem plano'], ['Para explicar as decisões tomadas', 'Para evitar a avaliação', 'Para substituir a obra']],
        correct: [0, 0]
      }
    ]
  },
  {
    grade: 12,
    title: 'Autonomia e portefólio',
    lessons: [
      {
        title: 'Crítica e interpretação de obras',theory: 'A análise de uma obra pode considerar descrição, elementos visuais, interpretação e avaliação fundamentada. Primeiro descrevemos o que vemos; depois analisamos composição, cor, forma, técnica e materiais. A interpretação propõe significados possíveis, considerando o contexto. Uma crítica responsável apresenta argumentos e não se limita a dizer que gosta ou não gosta.',
        example: 'Ao analisar uma pintura, identifica o assunto, observa a distribuição das formas, explica o efeito das cores e fundamenta a tua interpretação.',
        steps: ['Descreve os elementos visíveis.', 'Analisa forma, cor, composição e técnica.', 'Relaciona a obra com o seu contexto.', 'Apresenta uma interpretação apoiada em observações.'],
        task: 'Escolhe uma obra de arte e escreve uma análise organizada em quatro partes.',answer: 'A análise deve incluir descrição, análise visual, interpretação e avaliação fundamentada.',
        quiz: ['Uma crítica fundamentada deve apresentar...', 'A descrição de uma obra começa por...'],
        options: [['Argumentos e observações', 'Insultos ao artista', 'Apenas uma nota'], ['Identificar o que se vê', 'Inventar o contexto', 'Avaliar sem observar']],
        correct: [0, 0]
      },
      {
        title: 'Portefólio e apresentação final',
        theory: 'Um portefólio reúne trabalhos que demonstram o percurso, as competências e as decisões de um artista ou estudante. Pode incluir esboços, estudos, obras finais, fotografias do processo, textos de reflexão e identificação dos materiais. A selecção deve mostrar variedade, evolução e qualidade de apresentação.',
        example: 'Um portefólio escolar pode reunir desenhos de observação, pinturas, cartazes, estudos de cor e um projecto final acompanhado por uma reflexão.',
        steps: ['Selecciona trabalhos representativos.', 'Organiza-os por tema ou ordem cronológica.', 'Inclui título, data, técnica e breve explicação.', 'Revê a apresentação e prepara uma exposição oral.'],
        task: 'Organiza um pequeno portefólio com cinco trabalhos e uma reflexão sobre a tua evolução.',
        answer: 'O portefólio deve incluir cinco trabalhos identificados e uma reflexão sobre aprendizagens e desafios.',
        quiz: ['Um portefólio reúne...', 'A identificação de um trabalho pode incluir...'],options: [['Trabalhos e registos do processo', 'Apenas folhas em branco', 'Somente notas de testes'], ['Título, data e técnica', 'Apenas o preço', 'Somente o nome da escola']],
        correct: [0, 0]
      }
    ]
  }
]

function DrawingGuide() {
  return (
    <div className="va-drawing">
      <div className="va-drawing-heading">
        <span>OFICINA DE DESENHO</span>
        <strong>Do simples ao completo</strong>
        <p>Exemplo: construção de uma casa com formas geométricas.</p>
      </div>

      <svg viewBox="0 0 900 255" role="img" aria-label="Três etapas para desenhar uma casa">
        <rect x="8" y="8" width="280" height="230" rx="14" fill="#f4eee4" />
        <rect x="310" y="8" width="280" height="230" rx="14" fill="#f4eee4" />
        <rect x="612" y="8" width="280" height="230" rx="14" fill="#f4eee4" />

        <g stroke="#594b42" strokeWidth="5" strokeLinejoin="round" fill="none">
          <rect x="85" y="105" width="125" height="95" />
          <path d="M72 108 L147 45 L222 108" />
          <rect x="125" y="145" width="40" height="55" />
          <rect x="105" y="120" width="25" height="25" />

          <rect x="387" y="105" width="125" height="95" />
          <path d="M374 108 L449 45 L524 108" />
          <rect x="427" y="145" width="40" height="55" />
          <rect x="407" y="120" width="25" height="25" />
          <rect x="467" y="120" width="25" height="25" />

          <rect x="689" y="105" width="125" height="95" fill="#e9b96f" />
          <path d="M676 108 L751 45 L826 108" fill="#c86e48" />
          <rect x="729" y="145" width="40" height="55" fill="#9b6746" />
          <rect x="709" y="120" width="25" height="25" fill="#8ab6c9" />
          <rect x="769" y="120" width="25" height="25" fill="#8ab6c9" />
        </g>

        <g fill="#51463e" fontSize="18" fontWeight="bold" textAnchor="middle">
          <text x="148" y="225">1. Formas básicas</text>
          <text x="450" y="225">2. Detalhes</text>
          <text x="752" y="225">3. Cor e acabamento</text>
        </g>
      </svg>
      <p className="va-note">Observa como as formas simples ajudam a construir um desenho mais completo.</p>
    </div>
  )
}

export default function VisualArts() {
  const [grade, setGrade] = useState(1)
  const [lessonIndex, setLessonIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [showResult, setShowResult] = useState(false)
  const [completed, setCompleted] = useState({})
  const [reflection, setReflection] = useState('')

  const currentGrade = curriculum.find(item => item.grade === grade)
  const lesson = currentGrade.lessons[lessonIndex]
  const answerKey = `${grade}-${lessonIndex}`

  function changeGrade(number) {
    setGrade(number)
    setLessonIndex(0)
    setAnswers({})
    setShowResult(false)
    setReflection('')
  }

  function chooseAnswer(questionIndex, optionIndex) {
    setAnswers(previous => ({
      ...previous,
      [questionIndex]: optionIndex
    }))
    setShowResult(false)
  }

  const score = lesson.correct.reduce(
    (total, correct, index) =>
      total + (answers[index] === correct ? 1 : 0),
    0
  )

  const finished = Boolean(completed[answerKey])

  return (
    <section className="page-container va-page">
      <style>{`
        .va-page { color: #28251f; }
        .va-hero {
          background: linear-gradient(135deg, #302820, #765039);
          color: #fff;
          padding: 30px 24px;
          border-radius: 20px;
          margin-bottom: 24px;
        }
        .va-hero .eyebrow { color: #f2c98e; }
        .va-hero h1 { font-size: clamp(30px, 5vw, 44px); margin: 9px 0; }
        .va-hero p { max-width: 720px; line-height: 1.7; color: #f5e9dc; }
        .va-tag {
          display: inline-block; padding: 6px 11px;
          background: #ffffff1c; border-radius: 20px;
          font-size: 12px; margin-top: 8px;
        }
        .va-section { margin: 25px 0; }
        .va-section h2 { font-size: 22px; margin-bottom: 8px; }
        .va-muted { color: #746d64; line-height: 1.6; }
        .va-grades {
          display: grid; grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 9px; margin-top: 15px;
        }
        .va-grade {
          border: 1px solid #e5d9ca; background: #fff;
          padding: 12px 5px; border-radius: 11px;
          color: #493b30; font-weight: 700; cursor: pointer;
        }
        .va-grade.active { background: #754c32; color: white; border-color: #754c32; }
        .va-progress {
          background: #eee7de; border-radius: 20px;
          height: 8px; overflow: hidden; margin-top: 12px;
        }
        .va-progress span { display: block; height: 100%; background: #b77a42; }
        .va-layout {
          display: grid; grid-template-columns: minmax(190px, 245px) 1fr;
          gap: 18px; align-items: start; margin-top: 20px;
        }
        .va-sidebar, .va-card {
          background: #fff; border: 1px solid #e9e0d6;
          border-radius: 15px; padding: 18px;
        }
        .va-sidebar h3 { margin: 0 0 13px; font-size: 16px; }
        .va-lesson-button {
          display: block; width: 100%; text-align: left;
          border: 0; background: #f6f2ed; color: #493b30;
          padding: 12px; margin: 8px 0; border-radius: 10px;
          cursor: pointer; line-height: 1.4;
        }
        .va-lesson-button.active { background: #754c32; color: white; }
        .va-content { min-width: 0; }
        .va-content h2 { font-size: 25px; margin: 7px 0 16px; }
        .va-content h3 { font-size: 18px; margin: 20px 0 8px; }
        .va-content p { line-height: 1.8; }
        .va-label {
          color: #a36c39; font-size: 11px;
          font-weight: 800; letter-spacing: 1px;
        }
        .va-example {
          background: #f8f2e9; border-left: 4px solid #b77a42;
          padding: 14px; border-radius: 8px; margin-top: 15px;
        }
        .va-steps { padding-left: 22px; line-height: 1.8; }
        .va-steps li { padding: 3px 0 3px 4px; }
        .va-drawing {
          background: #fff; border: 1px solid #e9e0d6;
          border-radius: 15px; padding: 15px; margin: 18px 0;
          overflow: hidden;
        }
        .va-drawing-heading span {
          display: block; color: #a36c39; font-size: 10px;
          font-weight: 800; letter-spacing: 1px;
        }
        .va-drawing-heading strong { display: block; margin-top: 5px; }
        .va-drawing-heading p { color: #746d64; font-size: 13px; }
        .va-drawing svg { width: 100%; height: auto; display: block; }
        .va-note { font-size: 12px; color: #746d64; }
        .va-task {
          background: #f2f5ed; border: 1px solid #dce5d4;
          border-radius: 13px; padding: 16px; margin: 18px 0;
        }
        .va-task textarea {
          width: 100%; min-height: 85px; margin-top: 10px;
          padding: 11px; border: 1px solid #d6d0c7;
          border-radius: 9px; font: inherit; box-sizing: border-box;
          background: white; color: #28251f;
        }
        .va-button {
          border: 0; border-radius: 10px; padding: 11px 16px;
          background: #754c32; color: white; font-weight: 700;
          cursor: pointer; margin: 8px 6px 0 0;
        }
        .va-button.secondary { background: #eee7de; color: #493b30; }
        .va-quiz {
          border: 1px solid #e9e0d6; border-radius: 13px;
          padding: 16px; margin: 17px 0;
        }
        .va-question { margin: 17px 0; }
        .va-option {
          display: block; padding: 10px; margin: 7px 0;
          border: 1px solid #e5ddd3; border-radius: 9px;
          cursor: pointer; line-height: 1.4;
        }
        .va-option input { margin-right: 8px; }
        .va-result {
          margin-top: 12px; padding: 12px;
          background: #f2f5ed; border-radius: 9px;
        }
        .va-complete { color: #39764b; font-weight: 700; }
        @media(max-width: 650px) {
          .va-grades { grid-template-columns: repeat(4, minmax(0, 1fr)); }
          .va-layout { grid-template-columns: 1fr; }
          .va-sidebar { padding: 13px; }
          .va-lesson-button { display: inline-block; width: auto; margin: 4px; }
          .va-hero { padding: 23px 17px; }
          .va-drawing { padding: 8px; }
        }
      `}</style>

      <div className="va-hero">
        <span className="eyebrow">APRENDEJÁ • EXPRESSÃO ARTÍSTICA</span>
        <h1>Artes Visuais</h1>
        <p>
          Aprende a observar, desenhar, pintar e comunicar ideias através
          das imagens. Desenvolve a tua criatividade com teoria e prática.
        </p>
        <span className="va-tag">1.ª à 12.ª classe • Aulas práticas</span>
      </div>

      <div className="va-section">
        <h2>Escolhe a tua classe</h2>
        <p className="va-muted">
          Os conteúdos estão organizados por nível de aprendizagem.
          Começa pela tua classe e avança ao teu ritmo.
        </p>
        <div className="va-grades">
          {curriculum.map(item => (
            <button
              key={item.grade}
              className={`va-grade ${grade === item.grade ? 'active' : ''}`}
              onClick={() => changeGrade(item.grade)}
            >
              {item.grade}.ª
            </button>
          ))}
        </div>
      </div>

      <div className="va-card">
        <span className="va-label">PROGRAMA DE APRENDIZAGEM</span>
        <h2>{grade}.ª classe — {currentGrade.title}</h2>
        <p className="va-muted">
          {currentGrade.lessons.length} aulas disponíveis nesta classe.
          Estuda a explicação, observa o exemplo e realiza a actividade.
        </p>
        <div className="va-progress">
          <span style={{
            width: `${(currentGrade.lessons.filter((item, index) =>
              completed[`${grade}-${index}`]
            ).length / currentGrade.lessons.length) * 100}%`
          }} />
        </div>
      </div>

      <div className="va-layout">
        <aside className="va-sidebar">
          <h3>Conteúdos da classe</h3>
          {currentGrade.lessons.map((item, index) => (
            <button
              key={item.title}
              className={`va-lesson-button ${lessonIndex === index ? 'active' : ''}`}
              onClick={() => {
                setLessonIndex(index)
                setAnswers({})
                setShowResult(false)
                setReflection('')
              }}
            >
              {completed[`${grade}-${index}`] ? '✓ ' : ''}
              Aula {index + 1}: {item.title}
            </button>
          ))}
        </aside>

        <main className="va-content">
          <div className="va-card">
            <span className="va-label">
              {grade}.ª CLASSE • AULA {lessonIndex + 1}
            </span>
            <h2>{lesson.title}</h2>

            <h3>1. Explicação da matéria</h3>
            <p>{lesson.theory}</p>

            <div className="va-example">
              <strong>Exemplo prático</strong>
              <p>{lesson.example}</p>
            </div>

            <DrawingGuide />

            <h3>2. Como realizar a actividade</h3>
            <ol className="va-steps">
              {lesson.steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>

            <div className="va-task">
              <span className="va-label">ATELIÊ DO ALUNO</span>
              <h3>3. A tua actividade prática</h3>
              <p>{lesson.task}</p>
              <p className="va-muted">
                Realiza o trabalho no teu caderno ou numa folha.
                Depois escreve uma pequena reflexão sobre o que fizeste.
              </p>
              <textarea
                value={reflection}
                onChange={event => setReflection(event.target.value)}
                placeholder="Escreve aqui o que aprendeste ou as dificuldades que encontraste..."
              />
              <button
                className="va-button"
                onClick={() => setCompleted(previous => ({
                  ...previous,
                  [answerKey]: true
                }))}
              >
                Marcar aula como concluída
              </button>
              {finished && (
                <p className="va-complete">Aula marcada como concluída nesta sessão.</p>
              )}
            </div>

            <div className="va-card">
              <span className="va-label">VERIFICA A APRENDIZAGEM</span>
              <h3>4. Exercício de compreensão</h3>
              <p className="va-muted">
                Responde às perguntas para verificar o que aprendeste.
              </p>

              {lesson.quiz.map((question, index) => (
                <div className="va-question" key={index}>
                  <strong>{index + 1}. {question}</strong>
                  {lesson.options[index].map((option, optionIndex) => (
                    <label className="va-option" key={option}>
                      <input
                        type="radio"
                        name={`question-${grade}-${lessonIndex}-${index}`}
                        checked={answers[index] === optionIndex}
                        onChange={() => chooseAnswer(index, optionIndex)}
                      />
                      {option}
                    </label>
                  ))}
                  {showResult && (
                    <p className="va-muted">
                      {answers[index] === lesson.correct[index]
                        ? 'Resposta correcta.'
                        : `Resposta correcta: ${lesson.options[index][lesson.correct[index]]}.`}
                    </p>
                  )}
                </div>
              ))}

              <button
                className="va-button"
                onClick={() => setShowResult(true)}
                disabled={Object.keys(answers).length !== lesson.quiz.length}
              >
                Corrigir respostas
              </button>

              <button
                className="va-button secondary"
                onClick={() => {
                  setAnswers({})
                  setShowResult(false)
                }}
              >
                Recomeçar exercício
              </button>

              {showResult && (
                <div className="va-result">
                  <strong>Resultado: {score} de {lesson.quiz.length} respostas correctas.</strong>
                  <p>
                    {score === lesson.quiz.length
                      ? 'Muito bem! Compreendeste esta matéria.'
                      : 'Revê a explicação e tenta novamente para melhorar o resultado.'}
                  </p>
                </div>
              )}
            </div>

            <div className="va-example">
              <strong>Critérios para avaliar o teu trabalho</strong>
              <p>{lesson.answer}</p>
              <p className="va-muted">
                A actividade artística deve ser avaliada pela observação,
                aplicação das técnicas, criatividade e capacidade de explicar
                as escolhas realizadas.
              </p>
            </div>

            <div>
              <button
                className="va-button secondary"
                disabled={lessonIndex === 0}
                onClick={() => {
                  setLessonIndex(index => index - 1)
                  setAnswers({})
                  setShowResult(false)
                  setReflection('')
                }}
              >
                Aula anterior
              </button>
              <button
                className="va-button"
                disabled={lessonIndex === currentGrade.lessons.length - 1}
                onClick={() => {
                  setLessonIndex(index => index + 1)
                  setAnswers({})
                  setShowResult(false)
                  setReflection('')
                }}
              >
                Próxima aula
              </button>
            </div>
          </div>
        </main>
      </div>

      <div className="va-section va-card">
        <h2>Objectivo da disciplina</h2>
        <p className="va-muted">
          Desenvolver a capacidade de observar, interpretar, criar e comunicar
          através das artes visuais, valorizando a cultura moçambicana,
          os materiais disponíveis e a expressão individual.
        </p>
        <p className="va-muted">
          Nota: este é um programa pedagógico inicial do AprendeJá.
          Deve ser comparado com os programas oficiais de cada classe
          para garantir o alinhamento curricular.
        </p>
      </div>
    </section>
  )
}
