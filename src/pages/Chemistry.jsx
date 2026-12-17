import { useState } from 'react'

const curriculum = [
  {
    class: 8,
    units: [
      {
        title: 'Introdução à Química',
        theory: 'A Química é a ciência que estuda a matéria, a sua composição, as suas propriedades e as transformações que ela sofre. Está presente na cozinha, na agricultura, na medicina, na construção e no ambiente.',
        example: 'Quando o ferro enferruja, ocorre uma transformação química. Quando o gelo derrete, ocorre uma transformação física.',
        question: 'O que estuda a Química?',
        answer: 'a matéria, a sua composição, propriedades e transformações',
        question2: 'Dá um exemplo de transformação química.',
        answer2: 'ferrugem'
      },
      {
        title: 'Classificação da matéria',
        theory: 'A matéria é tudo aquilo que tem massa e ocupa espaço. Pode ser classificada em substâncias puras e misturas. As substâncias puras têm composição definida. As misturas resultam da união de duas ou mais substâncias.',
        example: 'Água destilada é uma substância pura. Água com areia é uma mistura. O ar também é uma mistura de gases.',
        question: 'Como se classificam os dois grandes grupos da matéria?',
        answer: 'substâncias puras e misturas',
        question2: 'Água com areia é substância pura ou mistura?',
        answer2: 'mistura'
      },
      {
        title: 'Estados físicos da matéria',
        theory: 'A matéria pode apresentar-se nos estados sólido, líquido e gasoso. No estado sólido, mantém a forma e o volume. No líquido, mantém o volume e adapta-se ao recipiente. No gasoso, não tem forma nem volume fixos.',
        example: 'Gelo é água no estado sólido; água no copo é líquida; vapor de água é gasoso.',
        question: 'Quais são os três estados físicos mais comuns?',
        answer: 'sólido, líquido e gasoso',
        question2: 'Em que estado a matéria não tem forma nem volume fixos?',
        answer2: 'gasoso'
      }
    ]
  },
  {
    class: 9,
    units: [
      {
        title: 'Estrutura do átomo',
        theory: 'O átomo é uma unidade básica de um elemento químico. É constituído por um núcleo, onde se encontram protões e neutrões, e por electrões que ocupam a região à volta do núcleo. O protão tem carga positiva, o electrão negativa e o neutrão não tem carga.',
        example: 'Num átomo neutro, o número de protões é igual ao número de electrões.',
        question: 'Quais são as três partículas subatómicas principais?',
        answer: 'protões, neutrões e electrões',
        question2: 'Qual é a carga eléctrica do electrão?',
        answer2: 'negativa'
      },
      {
        title: 'Elemento e símbolo químico',
        theory: 'Um elemento químico é formado por átomos que possuem o mesmo número de protões. Cada elemento tem um nome e um símbolo químico. O símbolo pode ter uma ou duas letras, sendo a primeira sempre maiúscula.',
        example: 'H representa hidrogénio; O representa oxigénio; Na representa sódio; Fe representa ferro.',
        question: 'Qual é o símbolo químico do oxigénio?',
        answer: 'o',
        question2: 'Que elemento é representado pelo símbolo Fe?',
        answer2: 'ferro'
      },
      {
        title: 'Moléculas e fórmulas químicas',
        theory: 'Uma molécula é formada por dois ou mais átomos ligados. A fórmula química utiliza símbolos e números para indicar os elementos presentes e a quantidade relativa dos seus átomos.',
        example: 'H₂O representa água: dois átomos de hidrogénio e um de oxigénio. O₂ representa uma molécula com dois átomos de oxigénio.',
        question: 'Quantos átomos de hidrogénio existem em H₂O?',
        answer: '2',
        question2: 'O que representa o número pequeno numa fórmula química?',
        answer2: 'a quantidade de átomos'
      }
    ]
  },
  {
    class: 10,
    units: [
      {
        title: 'Tabela periódica',
        theory: 'A tabela periódica organiza os elementos químicos de acordo com o número atómico e as suas propriedades. As linhas horizontais chamam-se períodos e as colunas verticais chamam-se grupos ou famílias.',
        example: 'O hidrogénio tem símbolo H e número atómico 1. O oxigénio tem símbolo O e número atómico 8.',
        question: 'Como se chamam as linhas horizontais da tabela periódica?',
        answer: 'períodos',
        question2: 'Como se chamam as colunas verticais?',
        answer2: 'grupos'
      },
      {
        title: 'Metais e não metais',
        theory: 'Os elementos podem ser classificados, de forma geral, em metais, não metais e metalóides. Muitos metais apresentam brilho e conduzem calor e electricidade. Os não metais apresentam propriedades variadas e, geralmente, são maus condutores.',
        example: 'Ferro, cobre e alumínio são metais. Oxigénio, carbono e enxofre são não metais.',
        question: 'O cobre pertence a que grupo geral?',
        answer: 'metais',
        question2: 'O oxigénio é metal ou não metal?',
        answer2: 'não metal'
      },
      {
        title: 'Ligações químicas',
        theory: 'As ligações químicas mantêm os átomos unidos. Entre os tipos principais estão a ligação iónica, associada à transferência de electrões, e a ligação covalente, associada à partilha de electrões.',
        example: 'O cloreto de sódio (NaCl) apresenta ligação iónica. Na molécula de água (H₂O), as ligações entre oxigénio e hidrogénio são covalentes.',
        question: 'Que ligação está associada à partilha de electrões?',
        answer: 'covalente',
        question2: 'Que ligação está associada à transferência de electrões?',
        answer2: 'iónica'
      }
    ]
  },
  {
    class: 11,
    units: [
      {
        title: 'Reacções químicas',
        theory: 'Uma reacção química é um processo em que uma ou mais substâncias, chamadas reagentes, se transformam noutras substâncias, chamadas produtos. Os átomos reorganizam-se durante a reacção.',
        example: 'Na formação da água: hidrogénio + oxigénio → água. A equação equilibrada é 2H₂ + O₂ → 2H₂O.',
        question: 'Como se chamam as substâncias existentes antes da reacção?',
        answer: 'reagentes',
        question2: 'Como se chamam as substâncias formadas?',
        answer2: 'produtos'
      },
      {
        title: 'Equações químicas',
        theory: 'Uma equação química representa uma reacção através de símbolos e fórmulas. Deve respeitar a conservação dos átomos: o número de átomos de cada elemento tem de ser igual nos dois lados da equação.',
        example: '2H₂ + O₂ → 2H₂O. Existem quatro átomos de hidrogénio e dois de oxigénio em cada lado.',
        question: 'O que deve ser igual nos dois lados de uma equação equilibrada?',
        answer: 'o número de átomos de cada elemento',
        question2: 'Qual é a finalidade de equilibrar uma equação?',
        answer2: 'respeitar a conservação dos átomos'
      },
      {
        title: 'Ácidos, bases e indicadores',
        theory: 'Ácidos e bases são classes de substâncias com propriedades características. Na escala de pH, valores inferiores a 7 indicam acidez, 7 indica neutralidade e valores superiores a 7 indicam basicidade, em condições usuais.',
        example: 'O sumo de limão é ácido. Uma solução de sabão pode ser básica. A água pura é aproximadamente neutra.',
        question: 'Um pH inferior a 7 indica que a solução é como?',
        answer: 'ácida',
        question2: 'Qual é o valor de pH neutro, em condições usuais?',
        answer2: '7'
      }
    ]
  },
  {
    class: 12,
    units: [
      {
        title: 'Quantidade de matéria e mole',
        theory: 'A mole é a unidade SI da quantidade de matéria. Uma mole contém aproximadamente 6,022 × 10²³ entidades elementares. Essas entidades podem ser átomos, moléculas ou iões.',
        example: 'Uma mole de moléculas de água contém aproximadamente 6,022 × 10²³ moléculas de H₂O.',
        question: 'Qual é a unidade SI da quantidade de matéria?',
        answer: 'mole',
        question2: 'Como se chama a constante 6,022 × 10²³?',
        answer2: 'constante de avogadro'
      },
      {
        title: 'Soluções e concentração',
        theory: 'Uma solução é uma mistura homogénea formada por soluto e solvente. O soluto é a substância dissolvida e o solvente é aquela que dissolve. A concentração indica a quantidade de soluto numa determinada quantidade de solução.',
        example: 'Ao dissolver sal em água, o sal é o soluto e a água é o solvente. A concentração molar calcula-se por C = n/V, em que n é a quantidade de matéria e V é o volume em litros.',
        question: 'Numa solução de água e sal, qual é o soluto?',
        answer: 'sal',
        question2: 'Qual é a fórmula da concentração molar?',
        answer2: 'c = n/v'
      },
      {
        title: 'Química e ambiente',
        theory: 'A Química ajuda a compreender a qualidade da água, a poluição do ar, o tratamento de resíduos e as transformações ambientais. O uso responsável de produtos químicos reduz riscos para as pessoas e para os ecossistemas.',
        example: 'O tratamento da água pode envolver processos físicos e químicos para remover impurezas e torná-la adequada ao uso previsto.',
        question: 'Indica uma área ambiental em que a Química é importante.',
        answer: 'tratamento da água',
        question2: 'Qual é uma vantagem do tratamento correcto de resíduos?',
        answer2: 'reduzir a poluição'
      }
    ]
  }
]

function normalise(value) {
  return String(value)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[.,!?;:]/g, '')
    .trim()
}

function Illustration({ title }) {
  const name = title.toLowerCase()
  let symbols = ['H', 'O', 'H']
  let caption = 'Representação ilustrativa da matéria'

  if (name.includes('átomo')) {
    symbols = ['+', '0', '−']
    caption = 'Núcleo e região dos electrões'
  } else if (name.includes('tabela')) {
    symbols = ['H', 'C', 'O']
    caption = 'Elementos químicos organizados'
  } else if (name.includes('ligação') || name.includes('molécula')) {
    symbols = ['H', 'O', 'H']
    caption = 'Modelo simples de uma molécula'
  } else if (name.includes('reacção') || name.includes('equação')) {
    symbols = ['A', '+', 'B']
    caption = 'Reagentes transformam-se em produtos'
  } else if (name.includes('ácido')) {
    symbols = ['pH', '7', '14']
    caption = 'Escala ilustrativa de pH'
  } else if (name.includes('solução') || name.includes('concentração')) {
    symbols = ['H₂O', '+', 'NaCl']
    caption = 'Soluto dissolvido no solvente'
  }

  return (
    <div className="chem-illustration">
      <div className="chem-visual">
        {symbols.map((symbol, index) => (
          <span className="chem-particle" key={index}>{symbol}</span>
        ))}
      </div>
      <small>{caption}</small>
    </div>
  )
}

export default function Chemistry() {
  const [selectedClass, setSelectedClass] = useState(8)
  const [selectedUnit, setSelectedUnit] = useState(0)
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState({})
  const [testMode, setTestMode] = useState(false)
  const [testAnswers, setTestAnswers] = useState({})
  const [testResult, setTestResult] = useState(null)

  const current = curriculum.find(item => item.class === selectedClass)
  const lesson = current.units[selectedUnit]

  function verify(key, correct) {
    setChecked(previous => ({
      ...previous,
      [key]: normalise(answers[key] || '') === normalise(correct)
    }))
  }

  function changeClass(number) {
    setSelectedClass(number)
    setSelectedUnit(0)
    setAnswers({})
    setChecked({})
    setTestMode(false)
    setTestResult(null)
    setTestAnswers({})
  }

  function finishTest() {
    const score = current.units.filter((unit, index) =>
      normalise(testAnswers[index] || '') === normalise(unit.answer)
    ).length

    setTestResult(score)
  }

  return (
    <section className="page-container math-page">
      <span className="eyebrow">CIÊNCIAS NATURAIS · APRENDEJÁ</span>
      <h1>Química</h1>
      <p>Descobre a matéria, os elementos e as transformações químicas.</p>

      <div className="chem-class-selector">
        <h2>Escolhe a tua classe</h2>
        <div className="feature-grid">
          {curriculum.map(item => (
            <button
              type="button"
              key={item.class}
              className="feature-card chem-class-button"
              onClick={() => changeClass(item.class)}
              style={{
                border: selectedClass === item.class
                  ? '2px solid #e66b32'
                  : '1px solid #ddd',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              <span className="eyebrow">QUÍMICA</span>
              <h3>{item.class}.ª Classe</h3>
              <p>3 unidades de aprendizagem</p>
            </button>
          ))}
        </div>
      </div>

      <div className="math-class-heading">
        <span className="eyebrow">PROGRAMA DE APRENDIZAGEM</span>
        <h2>Química — {selectedClass}.ª Classe</h2>
        <p>Estuda cada unidade, observa os exemplos e resolve os exercícios.</p>
      </div>

      <div className="chem-progress">
        <span>Progresso das unidades</span>
        <strong>{selectedUnit + 1} de {current.units.length}</strong>
        <div className="chem-progress-track">
          <div style={{
            width: `${((selectedUnit + 1) / current.units.length) * 100}%`
          }} />
        </div>
      </div>

      <div className="chem-layout">
        <aside className="chem-sidebar">
          <h3>Unidades</h3>
          {current.units.map((unit, index) => (
            <button
              type="button"
              key={unit.title}
              onClick={() => {
                setSelectedUnit(index)
                setTestMode(false)
                setTestResult(null)
              }}
              className={selectedUnit === index ? 'chem-unit active' : 'chem-unit'}
            >
              <span>Unidade {index + 1}</span>
              <strong>{unit.title}</strong>
            </button>
          ))}
          <button
            type="button"
            className="chem-test-button"
            onClick={() => {
              setTestMode(true)
              setTestResult(null)
            }}
          >
            Fazer teste da classe
          </button>
        </aside>

        <main className="chem-content">
          {testMode ? (
            <div>
              <span className="eyebrow">AVALIAÇÃO</span>
              <h2>Teste de Química — {selectedClass}.ª Classe</h2>
              <p>Responde às três perguntas seguintes.</p>

              {current.units.map((unit, index) => (
                <div className="chem-question" key={unit.title}>
                  <strong>{index + 1}. {unit.question}</strong>
                  <input
                    type="text"
                    value={testAnswers[index] || ''}
                    onChange={event => {
                      setTestAnswers(previous => ({
                        ...previous,
                        [index]: event.target.value
                      }))
                      setTestResult(null)
                    }}
                    placeholder="Escreve a tua resposta"
                  />
                </div>
              ))}

              <button
                type="button"
                className="chem-action"
                onClick={finishTest}
              >
                Corrigir teste
              </button>

              {testResult !== null && (
                <div className="chem-feedback">
                  <h3>Resultado: {testResult}/3</h3>
                  <p>
                    {testResult === 3
                      ? 'Excelente! Respondeste correctamente a todas as perguntas.'
                      : 'Continua a estudar. Revê as unidades e tenta novamente.'}
                  </p>
                </div>
              )}

              <button
                type="button"
                className="chem-secondary"
                onClick={() => {
                  setTestAnswers({})
                  setTestResult(null)
                }}
              >
                Recomeçar teste
              </button>
            </div>
          ) : (
            <>
              <span className="eyebrow">
                UNIDADE {selectedUnit + 1} · {selectedClass}.ª CLASSE
              </span>
              <h2>{lesson.title}</h2>

              <Illustration title={lesson.title} />

              <div className="chem-section">
                <h3>1. Explicação da matéria</h3>
                <p>{lesson.theory}</p>
              </div>

              <div className="chem-section">
                <h3>2. Exemplo prático</h3>
                <p>{lesson.example}</p>
              </div>

              <div className="chem-exercises">
                <h3>3. Exercícios de aprendizagem</h3>

                {[1, 2].map(number => {
                  const question = number === 1
                    ? lesson.question
                    : lesson.question2
                  const correct = number === 1
                    ? lesson.answer
                    : lesson.answer2
                  const key = `${selectedClass}-${selectedUnit}-${number}`

                  return (
                    <div className="chem-question" key={key}>
                      <strong>{number}. {question}</strong>
                      <input
                        type="text"
                        placeholder="Escreve a tua resposta"
                        value={answers[key] || ''}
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
                      <button
                        type="button"
                        className="chem-action"
                        onClick={() => verify(key, correct)}
                      >
                        Verificar resposta
                      </button>

                      {checked[key] === true && (
                        <p className="chem-correct">Resposta correcta!</p>
                      )}
                      {checked[key] === false && (
                        <p className="chem-wrong">
                          Ainda não está correcto. Revê a explicação e tenta novamente.
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>

              <div className="chem-navigation">
                <button
                  type="button"
                  className="chem-secondary"
                  disabled={selectedUnit === 0}
                  onClick={() => setSelectedUnit(value => value - 1)}
                >
                  Unidade anterior
                </button>
                <button
                  type="button"
                  className="chem-action"
                  disabled={selectedUnit === current.units.length - 1}
                  onClick={() => setSelectedUnit(value => value + 1)}
                >
                  Próxima unidade
                </button>
              </div>
            </>
          )}
        </main>
      </div>

      <style>{`
        .chem-class-selector { margin: 28px 0; }
        .chem-class-button { color: inherit; background: transparent; font: inherit; }
        .chem-progress { margin: 24px 0; }
        .chem-progress-track {
          height: 8px; background: #e8e8e8;
          border-radius: 20px; overflow: hidden; margin-top: 9px;
        }
        .chem-progress-track div {
          height: 100%; background: #e66b32; transition: width .2s;
        }
        .chem-layout {
          display: grid; grid-template-columns: minmax(190px, 260px) 1fr;
          gap: 22px; align-items: start;
        }
        .chem-sidebar, .chem-content {
          border: 1px solid var(--border-color, #ddd);
          border-radius: 14px; padding: 18px; min-width: 0;
        }
        .chem-unit {
          display: block; width: 100%; text-align: left;
          padding: 12px; margin: 8px 0; border-radius: 9px;
          border: 1px solid #ddd; background: transparent;
          color: inherit; cursor: pointer;
        }
        .chem-unit span, .chem-unit strong { display: block; }
        .chem-unit span { font-size: 12px; opacity: .7; margin-bottom: 5px; }
        .chem-unit.active { border: 2px solid #e66b32; background: #e66b3210; }
        .chem-content h2 { margin-top: 10px; }
        .chem-illustration {
          margin: 20px 0; padding: 22px; border-radius: 14px;
          background: #e66b3210; text-align: center;
        }
        .chem-visual {
          display: flex; justify-content: center; align-items: center;
          gap: 18px; min-height: 90px;
        }
        .chem-particle {
          width: 58px; height: 58px; border-radius: 50%;
          display: grid; place-items: center; background: #e66b32;
          color: white; font-weight: bold; font-size: 20px;
          box-shadow: 0 3px 9px #0002;
        }
        .chem-illustration small { display: block; margin-top: 12px; }
        .chem-section, .chem-exercises {
          padding: 15px 0; border-bottom: 1px solid #ddd;
        }
        .chem-section p { line-height: 1.8; }
        .chem-question {
          padding: 15px; margin: 14px 0; border-radius: 10px;
          background: var(--card-background, #f5f5f5);
        }
        .chem-question strong { display: block; margin-bottom: 12px; }
        .chem-question input {
          display: block; width: 100%; box-sizing: border-box;
          padding: 12px; border: 1px solid #ccc;
          border-radius: 8px; margin-bottom: 10px;
          background: transparent; color: inherit; font: inherit;
        }
        .chem-action, .chem-secondary, .chem-test-button {
          padding: 11px 15px; border: 0; border-radius: 8px;
          cursor: pointer; font: inherit; margin: 5px 5px 5px 0;
        }
        .chem-action, .chem-test-button {
          background: #e66b32; color: white;
        }
        .chem-secondary {
          background: #e8e8e8; color: #222;
        }
        .chem-action:disabled, .chem-secondary:disabled {
          opacity: .45; cursor: not-allowed;
        }
        .chem-test-button { width: 100%; margin-top: 15px; }
        .chem-navigation {
          display: flex; flex-wrap: wrap;
          justify-content: space-between; margin-top: 20px;
        }
        .chem-correct { color: #168348; font-weight: bold; }
        .chem-wrong { color: #c34b36; }
        .chem-feedback {
          padding: 15px; margin: 15px 0;
          border-radius: 10px; background: #e66b3210;
        }
        @media(max-width: 650px) {
          .chem-layout { grid-template-columns: 1fr; }
          .chem-sidebar { order: 1; }
          .chem-content { order: 2; }
        }
      `}</style>
    </section>
  )
}
