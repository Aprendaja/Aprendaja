import { useState } from 'react'

const curriculum = [
  {
    class: 8,
    units: [
      {
        title: 'Introdução à Informática',
        theory: 'A Informática é a ciência que estuda o tratamento automático da informação através de computadores e outros dispositivos electrónicos. É utilizada na educação, saúde, comunicação, comércio e investigação.',
        example: 'Quando escreves um documento no computador, guardas fotografias ou pesquisas na Internet, estás a utilizar ferramentas informáticas.',
        question: 'O que estuda a Informática?',
        answer: 'o tratamento automático da informação',
        question2: 'Indica uma área onde a Informática é utilizada.',
        answer2: 'educação'
      },
      {
        title: 'Evolução dos computadores',
        theory: 'Os computadores evoluíram de máquinas grandes e lentas para dispositivos menores, mais rápidos e com maior capacidade. Actualmente existem computadores de secretária, portáteis, tablets e smartphones.',
        example: 'Um smartphone moderno consegue executar muitas tarefas que antigamente exigiam computadores de grandes dimensões.',
        question: 'Como eram os primeiros computadores em comparação com os actuais?',
        answer: 'grandes e menos rápidos',
        question2: 'Indica um dispositivo informático moderno.',
        answer2: 'smartphone'
      },
      {
        title: 'Dados e informação',
        theory: 'Dados são elementos isolados, como números, palavras ou símbolos. Informação é o resultado da organização e interpretação dos dados, de modo que tenham significado.',
        example: 'Os números 15, 17 e 18 são dados. A média das três notas é uma informação obtida através do tratamento desses dados.',
        question: 'Como se chamam os elementos isolados que podem ser tratados?',
        answer: 'dados',
        question2: 'O que resulta da organização e interpretação dos dados?',
        answer2: 'informação'
      }
    ]
  },
  {
    class: 9,
    units: [
      {
        title: 'Hardware',
        theory: 'Hardware é a parte física do computador, ou seja, os componentes que podemos tocar. Inclui o monitor, teclado, rato, processador, memória, disco e impressora.',
        example: 'O teclado permite introduzir texto. O monitor apresenta imagens e informações. A impressora produz documentos em papel.',
        question: 'O que é hardware?',
        answer: 'parte física do computador',
        question2: 'O teclado pertence ao hardware ou software?',
        answer2: 'hardware'
      },
      {
        title: 'Software',
        theory: 'Software é o conjunto de programas e instruções que orientam o funcionamento do computador. Pode ser classificado em software de sistema e software de aplicação.',
        example: 'Windows, Linux e Android são sistemas operativos. Um navegador e um editor de texto são exemplos de aplicações.',
        question: 'O que é software?',
        answer: 'conjunto de programas e instruções',
        question2: 'O Android é hardware ou software?',
        answer2: 'software'
      },
      {
        title: 'Dispositivos de entrada e saída',
        theory: 'Os dispositivos de entrada enviam dados para o computador. Os dispositivos de saída apresentam os resultados do processamento. Alguns dispositivos conseguem desempenhar as duas funções.',
        example: 'Teclado e rato são dispositivos de entrada. Monitor e colunas são dispositivos de saída. Um ecrã táctil pode funcionar como entrada e saída.',
        question: 'Indica um dispositivo de entrada.',
        answer: 'teclado',
        question2: 'Indica um dispositivo de saída.',
        answer2: 'monitor'
      }
    ]
  },
  {
    class: 10,
    units: [
      {
        title: 'Sistemas operativos',
        theory: 'O sistema operativo é o software principal que gere os recursos do computador e permite a comunicação entre o utilizador, os programas e o hardware.',
        example: 'Windows, Linux, macOS e Android são exemplos de sistemas operativos.',
        question: 'Qual é a função principal de um sistema operativo?',
        answer: 'gerir os recursos do computador',
        question2: 'Indica um exemplo de sistema operativo.',
        answer2: 'windows'
      },
      {
        title: 'Gestão de ficheiros e pastas',
        theory: 'Um ficheiro é um conjunto de dados guardados com um nome e, normalmente, uma extensão. Uma pasta serve para organizar ficheiros e outras pastas. Esta organização facilita a localização dos documentos.',
        example: 'Uma pasta chamada Trabalhos pode conter ficheiros como relatório.docx, notas.xlsx e apresentação.pptx.',
        question: 'Para que serve uma pasta no computador?',
        answer: 'organizar ficheiros',
        question2: 'O que identifica o tipo de muitos ficheiros?',
        answer2: 'extensão'
      },
      {
        title: 'Processador e memória',
        theory: 'O processador (CPU) executa instruções e realiza operações. A memória RAM guarda temporariamente os dados e programas em utilização. O armazenamento conserva os ficheiros mesmo quando o equipamento é desligado.',
        example: 'Quando abres um programa, parte dos seus dados é carregada na RAM para que o processador possa trabalhar com eles.',
        question: 'Que componente executa instruções?',
        answer: 'processador',
        question2: 'Que memória guarda temporariamente os dados em utilização?',
        answer2: 'ram'
      }
    ]
  },
  {
    class: 11,
    units: [
      {
        title: 'Microsoft Word',
        theory: 'Um processador de texto permite criar, editar, formatar e imprimir documentos. No Word podemos alterar fontes, tamanhos, alinhamento, margens, inserir imagens e criar tabelas.',
        example: 'Uma escola pode utilizar o Word para preparar cartas, relatórios, trabalhos e declarações.',
        question: 'Para que serve o Microsoft Word?',
        answer: 'criar e editar documentos',
        question2: 'Que ferramenta permite organizar dados em linhas e colunas num documento?',
        answer2: 'tabela'
      },
      {
        title: 'Microsoft Excel',
        theory: 'O Excel é uma aplicação de folha de cálculo. Organiza dados em células, linhas e colunas. Permite efectuar cálculos, utilizar fórmulas, criar tabelas e construir gráficos.',
        example: 'A fórmula =SOMA(A1:A5) calcula a soma dos valores das células A1 até A5.',
        question: 'Para que serve o Excel?',
        answer: 'folhas de cálculo',
        question2: 'Qual é a função da fórmula SOMA?',
        answer2: 'somar valores'
      },
      {
        title: 'Microsoft PowerPoint',
        theory: 'O PowerPoint é utilizado para criar apresentações compostas por diapositivos. Permite inserir textos, imagens, tabelas, gráficos, áudio e vídeo.',
        example: 'Um estudante pode preparar uma apresentação sobre o ambiente utilizando títulos, fotografias e gráficos.',
        question: 'Como se chamam as páginas de uma apresentação PowerPoint?',
        answer: 'diapositivos',
        question2: 'Indica um elemento que pode ser inserido num diapositivo.',
        answer2: 'imagem'
      }
    ]
  },
  {
    class: 12,
    units: [
      {
        title: 'Internet e redes informáticas',
        theory: 'Uma rede informática liga dois ou mais dispositivos para permitir a comunicação e a partilha de recursos. A Internet é uma rede mundial de redes que permite aceder a serviços e informações.',
        example: 'Uma rede local de uma escola pode ligar computadores e uma impressora. A Internet permite consultar páginas e comunicar com pessoas distantes.',
        question: 'O que é uma rede informática?',
        answer: 'conjunto de dispositivos ligados',
        question2: 'O que é a Internet?',
        answer2: 'rede mundial de redes'
      },
      {
        title: 'Segurança digital',
        theory: 'A segurança digital reúne práticas que ajudam a proteger dispositivos, contas e informações. É importante utilizar palavras-passe fortes, activar autenticação adicional, actualizar programas e desconfiar de mensagens suspeitas.',
        example: 'Uma mensagem que pede a palavra-passe através de um endereço desconhecido pode ser uma tentativa de phishing.',
        question: 'Como se chama a tentativa de enganar alguém para obter dados pessoais?',
        answer: 'phishing',
        question2: 'Indica uma prática que ajuda a proteger uma conta.',
        answer2: 'palavra-passe forte'
      },
      {
        title: 'Algoritmos e programação',
        theory: 'Um algoritmo é uma sequência organizada e finita de passos para resolver um problema. A programação consiste em escrever instruções numa linguagem que o computador possa executar.',
        example: 'Algoritmo para calcular uma soma: iniciar, receber dois números, somar os números, apresentar o resultado e terminar.',
        question: 'O que é um algoritmo?',
        answer: 'sequência de passos para resolver um problema',
        question2: 'O que é programação?',
        answer2: 'escrever instruções para o computador'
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
  let symbols = ['CPU', 'RAM', 'SSD']
  let caption = 'Componentes de um sistema informático'

  if (name.includes('hardware')) {
    symbols = ['⌨', '🖥', '🖱']
    caption = 'Exemplos de componentes físicos'
  } else if (name.includes('software') || name.includes('operativo')) {
    symbols = ['⚙', 'OS', 'APP']
    caption = 'Programas e sistema operativo'
  } else if (name.includes('dados') || name.includes('informação')) {
    symbols = ['101', 'ABC', '123']
    caption = 'Dados organizados para produzir informação'
  } else if (name.includes('internet') || name.includes('redes')) {
    symbols = ['PC', 'Wi-Fi', 'PC']
    caption = 'Dispositivos ligados numa rede'
  } else if (name.includes('segurança')) {
    symbols = ['🔒', '🛡', '✓']
    caption = 'Protecção da informação digital'
  } else if (name.includes('algoritmo') || name.includes('programação')) {
    symbols = ['IN', '→', 'OUT']
    caption = 'Entrada, processamento e resultado'
  } else if (name.includes('excel')) {
    symbols = ['A1', 'B1', 'Σ']
    caption = 'Células e cálculos numa folha de cálculo'
  } else if (name.includes('word')) {
    symbols = ['A', '¶', '▤']
    caption = 'Criação e formatação de documentos'
  } else if (name.includes('powerpoint')) {
    symbols = ['▣', '▣', '▣']
    caption = 'Apresentação por diapositivos'
  }

  return (
    <div className="info-illustration">
      <div className="info-visual">
        {symbols.map((symbol, index) => (
          <span className="info-symbol" key={index}>{symbol}</span>
        ))}
      </div>
      <small>{caption}</small>
    </div>
  )
}

export default function Informatics() {
  const [selectedClass, setSelectedClass] = useState(8)
  const [selectedUnit, setSelectedUnit] = useState(0)
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState({})
  const [testMode, setTestMode] = useState(false)
  const [testAnswers, setTestAnswers] = useState({})
  const [testResult, setTestResult] = useState(null)

  const current = curriculum.find(item => item.class === selectedClass)
  const lesson = current.units[selectedUnit]

  function changeClass(number) {
    setSelectedClass(number)
    setSelectedUnit(0)
    setAnswers({})
    setChecked({})
    setTestAnswers({})
    setTestMode(false)
    setTestResult(null)
  }

  function verify(key, correct) {
    setChecked(previous => ({
      ...previous,
      [key]: normalise(answers[key] || '') === normalise(correct)
    }))
  }

  function finishTest() {
    const score = current.units.filter((unit, index) =>
      normalise(testAnswers[index] || '') === normalise(unit.answer)
    ).length

    setTestResult(score)
  }

  return (
    <section className="page-container math-page info-page">
      <span className="eyebrow">TECNOLOGIA · APRENDEJÁ</span>
      <h1>Informática</h1>
      <p>Aprende tecnologia, desenvolve competências digitais e descobre o mundo da programação.</p>

      <div className="info-class-selector">
        <h2>Escolhe a tua classe</h2>
        <div className="feature-grid">
          {curriculum.map(item => (
            <button
              type="button"
              key={item.class}
              className="feature-card info-class-button"
              onClick={() => changeClass(item.class)}
              style={{
                border: selectedClass === item.class ? '2px solid #e66b32' : '1px solid #ddd',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              <span className="eyebrow">INFORMÁTICA</span>
              <h3>{item.class}.ª Classe</h3>
              <p>3 unidades de aprendizagem</p>
            </button>
          ))}
        </div>
      </div>

      <div className="math-class-heading">
        <span className="eyebrow">APRENDIZAGEM DIGITAL</span>
        <h2>Informática — {selectedClass}.ª Classe</h2>
        <p>Aprende os conceitos e pratica os conhecimentos adquiridos.</p>
      </div>

      <div className="info-progress">
        <span>Unidade {selectedUnit + 1} de {current.units.length}</span>
        <div className="info-progress-track">
          <div style={{ width: `${((selectedUnit + 1) / current.units.length) * 100}%` }} />
        </div>
      </div>

      <div className="info-layout">
        <aside className="info-sidebar">
          <h3>Conteúdos</h3>
          {current.units.map((unit, index) => (
            <button
              type="button"
              key={unit.title}
              className={selectedUnit === index ? 'info-unit active' : 'info-unit'}
              onClick={() => {
                setSelectedUnit(index)
                setTestMode(false)
                setTestResult(null)
              }}
            >
              <span>Unidade {index + 1}</span>
              <strong>{unit.title}</strong>
            </button>
          ))}
          <button
            type="button"
            className="info-test-button"
            onClick={() => {
              setTestMode(true)
              setTestResult(null)
            }}
          >
            Fazer teste da classe
          </button>
        </aside>

        <main className="info-content">
          {testMode ? (
            <>
              <span className="eyebrow">AVALIAÇÃO</span>
              <h2>Teste de Informática — {selectedClass}.ª Classe</h2>
              <p>Responde às três perguntas para avaliar os teus conhecimentos.</p>

              {current.units.map((unit, index) => (
                <div className="info-question" key={unit.title}>
                  <strong>{index + 1}. {unit.question}</strong>
                  <input
                    value={testAnswers[index] || ''}
                    onChange={event => {
                      setTestAnswers(previous => ({ ...previous, [index]: event.target.value }))
                      setTestResult(null)
                    }}
                    placeholder="Escreve a tua resposta"
                  />
                </div>
              ))}

              <button type="button" className="info-action" onClick={finishTest}>
                Corrigir teste
              </button>

              {testResult !== null && (
                <div className="info-feedback">
                  <h3>Resultado: {testResult}/3</h3>
                  <p>{testResult === 3
                    ? 'Excelente! Respondeste correctamente a todas as perguntas.'
                    : 'Continua a estudar e tenta novamente.'}</p>
                </div>
              )}

              <button
                type="button"
                className="info-secondary"
                onClick={() => {
                  setTestAnswers({})
                  setTestResult(null)
                }}
              >
                Recomeçar teste
              </button>
            </>
          ) : (
            <>
              <span className="eyebrow">UNIDADE {selectedUnit + 1} · {selectedClass}.ª CLASSE</span>
              <h2>{lesson.title}</h2>
              <Illustration title={lesson.title} />

              <div className="info-section">
                <h3>1. Explicação da matéria</h3>
                <p>{lesson.theory}</p>
              </div>

              <div className="info-section">
                <h3>2. Exemplo prático</h3>
                <p>{lesson.example}</p>
              </div>

              <div className="info-exercises">
                <h3>3. Exercícios de aprendizagem</h3>
                {[1, 2].map(number => {
                  const question = number === 1 ? lesson.question : lesson.question2
                  const correct = number === 1 ? lesson.answer : lesson.answer2
                  const key = `${selectedClass}-${selectedUnit}-${number}`

                  return (
                    <div className="info-question" key={key}>
                      <strong>{number}. {question}</strong>
                      <input
                        value={answers[key] || ''}
                        onChange={event => {
                          setAnswers(previous => ({ ...previous, [key]: event.target.value }))
                          setChecked(previous => ({ ...previous, [key]: undefined }))
                        }}
                        placeholder="Escreve a tua resposta"
                      />
                      <button type="button" className="info-action" onClick={() => verify(key, correct)}>
                        Verificar resposta
                      </button>
                      {checked[key] === true && <p className="info-correct">Resposta correcta!</p>}
                      {checked[key] === false && <p className="info-wrong">Resposta incorrecta. Revê a matéria e tenta novamente.</p>}
                    </div>
                  )
                })}
              </div>

              <div className="info-navigation">
                <button
                  type="button"
                  className="info-secondary"
                  disabled={selectedUnit === 0}
                  onClick={() => setSelectedUnit(value => value - 1)}
                >
                  Unidade anterior
                </button>
                <button
                  type="button"
                  className="info-action"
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
        .info-class-selector { margin: 28px 0; }
        .info-class-button { color: inherit; background: transparent; font: inherit; }
        .info-progress { margin: 22px 0; }
        .info-progress-track {
          height: 8px; background: #e8e8e8; border-radius: 20px;
          overflow: hidden; margin-top: 9px;
        }
        .info-progress-track div { height: 100%; background: #e66b32; }
        .info-layout {
          display: grid; grid-template-columns: minmax(190px, 260px) 1fr;
          gap: 22px; align-items: start;
        }
        .info-sidebar, .info-content {
          border: 1px solid var(--border-color, #ddd);
          border-radius: 14px; padding: 18px; min-width: 0;
        }
        .info-unit {
          display: block; width: 100%; text-align: left;
          padding: 12px; margin: 8px 0; border-radius: 9px;
          border: 1px solid #ddd; background: transparent;
          color: inherit; cursor: pointer;
        }
        .info-unit span, .info-unit strong { display: block; }
        .info-unit span { font-size: 12px; opacity: .7; margin-bottom: 5px; }
        .info-unit.active { border: 2px solid #e66b32; background: #e66b3210; }
        .info-illustration {
          margin: 20px 0; padding: 22px; border-radius: 14px;
          background: #e66b3210; text-align: center;
        }
        .info-visual {
          display: flex; justify-content: center; align-items: center;
          gap: 16px; min-height: 90px; flex-wrap: wrap;
        }
        .info-symbol {
          width: 64px; height: 64px; border-radius: 15px;
          display: grid; place-items: center; background: #e66b32;
          color: white; font-weight: bold; font-size: 18px;
        }
        .info-illustration small { display: block; margin-top: 12px; }
        .info-section, .info-exercises { padding: 15px 0; border-bottom: 1px solid #ddd; }
        .info-section p { line-height: 1.8; }
        .info-question {
          padding: 15px; margin: 14px 0; border-radius: 10px;
          background: var(--card-background, #f5f5f5);
        }
        .info-question strong { display: block; margin-bottom: 12px; }
        .info-question input {
          display: block; width: 100%; box-sizing: border-box;
          padding: 12px; border: 1px solid #ccc; border-radius: 8px;
          margin-bottom: 10px; background: transparent; color: inherit; font: inherit;
        }
        .info-action, .info-secondary, .info-test-button {
          padding: 11px 15px; border: 0; border-radius: 8px;
          cursor: pointer; font: inherit; margin: 5px 5px 5px 0;
        }
        .info-action, .info-test-button { background: #e66b32; color: white; }
        .info-secondary { background: #e8e8e8; color: #222; }
        .info-action:disabled, .info-secondary:disabled { opacity: .45; cursor: not-allowed; }
        .info-test-button { width: 100%; margin-top: 15px; }
        .info-navigation { display: flex; flex-wrap: wrap; justify-content: space-between; margin-top: 20px; }
        .info-correct { color: #168348; font-weight: bold; }
        .info-wrong { color: #c34b36; }
        .info-feedback { padding: 15px; margin: 15px 0; border-radius: 10px; background: #e66b3210; }
        @media(max-width: 650px) {
          .info-layout { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}
