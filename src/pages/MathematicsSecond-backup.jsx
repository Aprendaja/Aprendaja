import { useState } from 'react'

const units = [
  {
    title: 'Números Naturais e Operações I',
    topics: [
      {
        title: 'Números até 100',
        theory: [
          'Os números servem para contar e representar quantidades.',
          'Um número tem dezenas e unidades.',
          'Por exemplo, 47 tem 4 dezenas e 7 unidades.',
          'Usamos > para maior, < para menor e = para igual.'
        ],
        examples: [
          '35 = 30 + 5.',
          '58 é maior que 45.',
          'Na ordem crescente: 12, 25, 41, 67.'
        ],
        exercises: [
          ['Quantas dezenas tem 46?', '4'],
          ['Decompõe 35: 30 + ?', '5'],
          ['Qual é maior: 72 ou 27?', '72']
        ]
      },
      {
        title: 'Adição e subtracção até 100',
        theory: [
          'A adição serve para juntar quantidades. O sinal é +.',
          'A subtracção serve para retirar ou descobrir diferenças. O sinal é −.',
          'Na conta vertical, colocamos unidades debaixo de unidades e dezenas debaixo de dezenas.'
        ],
        examples: [
          '23 + 14 = 37.',
          '48 − 16 = 32.',
          '25 cadernos mais 13 cadernos são 38 cadernos.'
        ],
        exercises: [
          ['24 + 13 = ?', '37'],
          ['48 − 16 = ?', '32'],
          ['30 − 10 = ?', '20']
        ]
      },
      {
        title: 'Números ordinais',
        theory: [
          'Os números ordinais indicam a posição de uma pessoa ou objecto.',
          '1.º significa primeiro; 2.º significa segundo; 3.º significa terceiro.',
          'A sequência continua até ao 20.º, que se lê vigésimo.'
        ],
        examples: [
          'Numa fila, Ana está no 1.º lugar.',
          'O aluno na posição 8 está em oitavo lugar.',
          'Depois do 19.º vem o 20.º.'
        ],
        exercises: [
          ['Como se lê 1.º?', 'primeiro'],
          ['Como se lê 3.º?', 'terceiro'],
          ['Qual vem depois do 9.º?', '10.º']
        ]
      }
    ]
  }
]

  ,
  {
    title: 'Grandezas e Medidas I',
    topics: [
      {
        title: 'O relógio e as horas',
        theory: [
          'O relógio serve para medir e indicar o tempo.',
          'O ponteiro pequeno indica as horas.',
          'O ponteiro grande indica os minutos.',
          'Uma hora tem 60 minutos.',
          'Um dia tem 24 horas.'
        ],
        examples: [
          '08:00 significa oito horas.',
          '12:00 significa meio-dia.',
          '18:00 significa dezoito horas.'
        ],
        exercises: [
          ['Quantos minutos tem uma hora?', '60'],
          ['Quantas horas tem um dia?', '24'],
          ['Como se lê 08:00?', 'oito horas']
        ]
      },
      {
        title: 'O calendário',
        theory: [
          'O calendário ajuda-nos a organizar os dias, semanas e meses.',
          'Uma semana tem 7 dias.',
          'Um ano tem 12 meses.',
          'Os meses têm 28, 29, 30 ou 31 dias.'
        ],
        examples: [
          'Depois de segunda-feira vem terça-feira.',
          'Depois de Março vem Abril.',
          'Dezembro é o último mês do ano.'
        ],
        exercises: [
          ['Quantos dias tem uma semana?', '7'],
          ['Quantos meses tem um ano?', '12'],
          ['Qual é o último mês do ano?', 'dezembro']
        ]
      }
    ]
  },
  {
    title: 'Números Naturais e Operações II',
    topics: [
      {
        title: 'Números pares e ímpares',
        theory: [
          'Os números pares podem ser divididos em dois grupos iguais, sem sobrar nenhum.',
          'Os números ímpares não podem ser divididos em dois grupos iguais sem sobrar um.',
          'Os números terminados em 0, 2, 4, 6 e 8 são pares.',
          'Os números terminados em 1, 3, 5, 7 e 9 são ímpares.'
        ],
        examples: [
          '8 é par.',
          '13 é ímpar.',
          '20 é par.'
        ],
        exercises: [
          ['O número 12 é par ou ímpar?', 'par'],
          ['O número 15 é par ou ímpar?', 'ímpar'],
          ['O número 30 é par ou ímpar?', 'par']
        ]
      },
      {
        title: 'Contagem de 2 em 2, 5 em 5 e 10 em 10',
        theory: [
          'Contar de forma alternada significa avançar sempre a mesma quantidade.',
          'Podemos contar de 2 em 2, de 5 em 5 ou de 10 em 10.',
          'Esta contagem ajuda a reconhecer padrões numéricos.'
        ],
        examples: [
          'De 2 em 2: 2, 4, 6, 8, 10.',
          'De 5 em 5: 5, 10, 15, 20.',
          'De 10 em 10: 10, 20, 30, 40.'
        ],
        exercises: [
          ['Completa: 2, 4, 6, __.', '8'],
          ['Completa: 5, 10, 15, __.', '20'],
          ['Completa: 10, 20, 30, __.', '40']
        ]
      }
    ]
  }
]


  ,
  {
    title: 'Multiplicação e divisão',
    topics: [
      {
        title: 'Introdução à multiplicação',
        theory: [
          'A multiplicação é uma forma rápida de somar quantidades iguais.',
          'O sinal da multiplicação é ×.',
          'Multiplicar significa juntar grupos com a mesma quantidade.'
        ],
        examples: [
          '2 × 3 = 6.',
          '3 × 4 = 12.',
          '4 grupos com 2 laranjas têm 8 laranjas.'
        ],
        exercises: [
          ['2 × 3 = ?', '6'],
          ['3 × 5 = ?', '15'],
          ['4 × 2 = ?', '8']
        ]
      },
      {
        title: 'Dobro, metade e triplo',
        theory: [
          'O dobro de um número é esse número multiplicado por 2.',
          'A metade é dividir uma quantidade em duas partes iguais.',
          'O triplo de um número é esse número multiplicado por 3.'
        ],
        examples: [
          'O dobro de 4 é 8.',
          'A metade de 10 é 5.',
          'O triplo de 3 é 9.'
        ],
        exercises: [
          ['Qual é o dobro de 5?', '10'],
          ['Qual é a metade de 12?', '6'],
          ['Qual é o triplo de 2?', '6']
        ]
      },
      {
        title: 'Introdução à divisão',
        theory: [
          'A divisão serve para repartir uma quantidade em partes iguais.',
          'O sinal da divisão é ÷.',
          'Uma divisão pode representar uma partilha justa.'
        ],
        examples: [
          '6 ÷ 2 = 3.',
          '10 ÷ 5 = 2.',
          '12 laranjas repartidas por 3 crianças dão 4 a cada uma.'
        ],
        exercises: [
          ['8 ÷ 2 = ?', '4'],
          ['10 ÷ 2 = ?', '5'],
          ['12 ÷ 3 = ?', '4']
        ]
      }
    ]
  },
  {
    title: 'Espaço e Forma',
    topics: [
      {
        title: 'Pontos, linhas e segmentos',
        theory: [
          'Um ponto indica uma posição.',
          'Uma linha é um traço que pode ser recto ou curvo.',
          'Um segmento de recta é uma parte de uma recta limitada por dois pontos.'
        ],
        examples: [
          'O ponto A pode indicar a posição de uma casa num desenho.',
          'Uma linha recta não apresenta curvas.',
          'Um segmento pode representar a distância entre dois pontos.'
        ],
        exercises: [
          ['O que indica uma posição?', 'ponto'],
          ['Como se chama uma linha sem curvas?', 'reta'],
          ['O segmento tem quantas extremidades?', '2']
        ]
      },
      {
        title: 'Figuras geométricas planas',
        theory: [
          'As figuras planas são formas que podemos representar numa superfície.',
          'O triângulo tem 3 lados.',
          'O quadrado tem 4 lados iguais.',
          'O rectângulo tem 4 lados e os lados opostos são iguais.',
          'O círculo é uma figura redonda.'
        ],
        examples: [
          'Uma placa triangular lembra um triângulo.',
          'Uma janela pode ter forma rectangular.',
          'Uma moeda pode ter forma circular.'
        ],
        exercises: [
          ['Quantos lados tem um triângulo?', '3'],
          ['Quantos lados tem um quadrado?', '4'],
          ['Qual figura tem forma redonda?', 'círculo']
        ]
      },
      {
        title: 'Sólidos geométricos',
        theory: [
          'Os sólidos geométricos são formas que ocupam espaço.',
          'O cubo tem faces quadradas.',
          'A esfera é redonda.',
          'O cilindro tem duas bases circulares.',
          'O paralelepípedo tem faces rectangulares.'
        ],
        examples: [
          'Um dado lembra um cubo.',
          'Uma bola lembra uma esfera.',
          'Uma lata lembra um cilindro.'
        ],
        exercises: [
          ['Que sólido lembra uma bola?', 'esfera'],
          ['Que sólido lembra um dado?', 'cubo'],
          ['Que sólido lembra uma lata?', 'cilindro']
        ]
      }
    ]
  }
]


  ,
  {
    title: 'Grandezas e Medidas II',
    topics: [
      {
        title: 'O dinheiro e o metical',
        theory: [
          'O dinheiro é utilizado para comprar e vender produtos.',
          'A moeda utilizada em Moçambique é o metical, representado por MT.',
          'Podemos utilizar notas e moedas de diferentes valores.',
          'Para saber o troco, subtraímos o preço do produto ao dinheiro entregue.'
        ],
        examples: [
          'Um caderno custa 30 MT.',
          'Se pagarmos 50 MT por um produto de 30 MT, recebemos 20 MT de troco.',
          'Dois produtos de 10 MT custam 20 MT.'
        ],
        exercises: [
          ['50 MT - 30 MT = ?', '20'],
          ['10 MT + 10 MT = ?', '20'],
          ['Um produto custa 15 MT. Pagas 20 MT. Qual é o troco?', '5']
        ]
      },
      {
        title: 'Medidas de comprimento',
        theory: [
          'O comprimento indica a distância ou o tamanho de alguma coisa.',
          'O metro é uma unidade utilizada para medir comprimentos.',
          'O símbolo do metro é m.',
          'O centímetro é uma unidade menor que o metro.',
          'O símbolo do centímetro é cm.'
        ],
        examples: [
          'Uma porta pode ter aproximadamente 2 metros de altura.',
          'Um lápis pode medir aproximadamente 15 centímetros.',
          '1 metro corresponde a 100 centímetros.'
        ],
        exercises: [
          ['Qual é o símbolo do metro?', 'm'],
          ['Qual é o símbolo do centímetro?', 'cm'],
          ['1 metro tem quantos centímetros?', '100']
        ]
      },
      {
        title: 'Medidas de capacidade',
        theory: [
          'A capacidade indica a quantidade de líquido que um recipiente pode conter.',
          'O litro é uma unidade de medida de capacidade.',
          'O símbolo do litro é L.',
          'Utilizamos o litro para medir água, leite e outros líquidos.'
        ],
        examples: [
          'Uma garrafa pode conter 1 L de água.',
          'Um recipiente pode conter 2 L de leite.',
          'Dois recipientes de 1 L contêm 2 L no total.'
        ],
        exercises: [
          ['Qual é o símbolo do litro?', 'L'],
          ['1 L + 1 L = quantos litros?', '2'],
          ['O litro mede comprimento ou capacidade?', 'capacidade']
        ]
      },
      {
        title: 'Medidas de massa',
        theory: [
          'A massa indica a quantidade de matéria de um corpo.',
          'O quilograma é uma unidade de medida de massa.',
          'O símbolo do quilograma é kg.',
          'Utilizamos o quilograma para medir, por exemplo, arroz, farinha e açúcar.'
        ],
        examples: [
          'Um saco pode conter 5 kg de arroz.',
          'Dois pacotes de 1 kg têm 2 kg no total.',
          'Uma balança pode ser utilizada para medir a massa.'
        ],
        exercises: [
          ['Qual é o símbolo do quilograma?', 'kg'],
          ['1 kg + 1 kg = quantos quilogramas?', '2'],
          ['Que instrumento utilizamos para medir a massa?', 'balança']
        ]
      }
    ]
  }
]

export default function MathematicsSecond() {
  const [unitIndex, setUnitIndex] = useState(0)
  const [topicIndex, setTopicIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState({})

  const unit = units[unitIndex]
  const topic = unit.topics[topicIndex]

  function checkAnswer(index, expected) {
    const key = `${unitIndex}-${topicIndex}-${index}`
    const correct =
      String(answers[key] || '').trim().toLowerCase() ===
      String(expected).trim().toLowerCase()

    setChecked(previous => ({
      ...previous,
      [key]: correct
    }))
  }

  return (
    <section className="page-container math-class">
      <span className="eyebrow">APRENDEJÁ • MATEMÁTICA</span>
      <h1>Matemática — 2.ª classe</h1>
      <p>
        Aprende passo a passo, estuda os exemplos e pratica
        os exercícios.
      </p>

      <h2>Unidades de aprendizagem</h2>

      <div className="math-unit-list">
        {units.map((item, index) => (
          <button
            key={item.title}
            className={unitIndex === index ? 'active' : ''}
            onClick={() => {
              setUnitIndex(index)
              setTopicIndex(0)
            }}
          >
            {index + 1}. {item.title}
          </button>
        ))}
      </div>

      <h2>{unit.title}</h2>

      <div className="math-topic-list">
        {unit.topics.map((item, index) => (
          <button
            key={item.title}
            className={topicIndex === index ? 'active' : ''}
            onClick={() => setTopicIndex(index)}
          >
            {index + 1}. {item.title}
          </button>
        ))}
      </div>

      <article className="math-lesson">
        <h2>{topic.title}</h2>

        <h3>Teoria</h3>
        {topic.theory.map((line, index) => (
          <p key={index}>{line}</p>
        ))}

        <h3>Exemplos</h3>
        {topic.examples.map((line, index) => (
          <p key={index}>{line}</p>
        ))}

        <h3>Exercícios práticos</h3>
        {topic.exercises.map((exercise, index) => {
          const key = `${unitIndex}-${topicIndex}-${index}`

          return (
            <div className="math-exercise" key={key}>
              <p><strong>{index + 1}. {exercise[0]}</strong></p>

              <input
                value={answers[key] || ''}
                placeholder="Escreve a tua resposta"
                onChange={event => {
                  setAnswers(previous => ({
                    ...previous,
                    [key]: event.target.value
                  }))
                  setChecked(previous => ({
                    ...previous,
                    [key]: undefined
                  }))
                }}
              />

              <button onClick={() => checkAnswer(index, exercise[1])}>
                Verificar resposta
              </button>

              {checked[key] === true && (
                <p className="math-correct">Resposta correcta!</p>
              )}

              {checked[key] === false && (
                <p className="math-wrong">
                  Ainda não está correcto. Tenta novamente.
                </p>
              )}
            </div>
          )
        })}
      </article>
    </section>
  )
}
