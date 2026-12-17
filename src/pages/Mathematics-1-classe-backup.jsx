import { useState } from 'react'

const lessons = [
  {
    title: 'Noções matemáticas básicas',
    subtitle: 'Quantidade, tamanho, posição e distância',
    theory: [
      'A Matemática ajuda-nos a contar, comparar, medir e compreender o que acontece à nossa volta.',
      'Quantidade indica quanto existe. Podemos dizer muitos, poucos, nenhum ou alguns.',
      'Tamanho permite comparar objectos: grande e pequeno, comprido e curto, alto e baixo.',
      'Posição indica onde algo se encontra: em cima, em baixo, dentro, fora, à frente ou atrás.',
      'Distância indica o espaço entre dois lugares ou objectos: perto e longe.'
    ],
    examples: [
      'Se tens 3 lápis e o teu colega tem 5, o teu colega tem mais lápis.',
      'Uma árvore pode ser alta e uma flor pode ser baixa.',
      'Se o livro está dentro da mochila, a sua posição é dentro.'
    ],
    exercises: [
      { q: 'Qual é maior: 8 laranjas ou 3 laranjas?', a: '8 laranjas', tip: 'Compara as duas quantidades.' },
      { q: 'Se a bola está debaixo da mesa, onde está a bola?', a: 'debaixo', tip: 'Observa a palavra que indica a posição.' },
      { q: 'O que indica a distância entre dois lugares?', a: 'espaço', tip: 'É o espaço que separa os lugares.' }
    ]
  },
  {
    title: 'Números e contagem',
    subtitle: 'Reconhecer, ler, escrever e ordenar números',
    theory: [
      'Os números servem para representar quantidades e identificar posições.',
      'Os números naturais começam em 0 e continuam: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 e assim por diante.',
      'Contar significa dizer os números pela ordem, associando cada número a um objecto.',
      'Comparar números permite descobrir qual é maior, menor ou se são iguais.',
      'A ordem crescente vai do menor para o maior. A ordem decrescente vai do maior para o menor.'
    ],
    examples: [
      'Uma mão tem 5 dedos. Contamos: 1, 2, 3, 4, 5.',
      '7 é maior que 4, porque vem depois de 4 na sequência numérica.',
      'Na ordem crescente: 2, 4, 6, 8. Na ordem decrescente: 8, 6, 4, 2.'
    ],
    exercises: [
      { q: 'Que número vem depois do 6?', a: '7', tip: 'Continua a contagem: 5, 6...' },
      { q: 'Qual é maior: 9 ou 5?', a: '9', tip: 'O maior número representa a maior quantidade.' },
      { q: 'Completa: 2, 3, 4, __.', a: '5', tip: 'Continua a sequência.' }
    ]
  },
  {
    title: 'Adição',
    subtitle: 'Juntar quantidades e calcular somas',
    theory: [
      'Adição é a operação matemática usada para juntar ou acrescentar quantidades.',
      'O sinal da adição é + e lê-se mais.',
      'O resultado da adição chama-se soma ou total.',
      'Para adicionar, podemos contar todos os objectos juntos ou continuar a contagem a partir do primeiro número.'
    ],
    examples: [
      '2 + 3 = 5. Juntamos 2 objectos com mais 3 objectos e ficamos com 5.',
      '4 + 1 = 5. Começamos no 4 e avançamos uma unidade.',
      'A Maria tem 3 mangas e recebe mais 2. Fica com 3 + 2 = 5 mangas.'
    ],
    exercises: [
      { q: '2 + 2 = ?', a: '4', tip: 'Junta duas unidades com outras duas.' },
      { q: '3 + 4 = ?', a: '7', tip: 'Conta a partir do 3 mais quatro unidades.' },
      { q: 'O Paulo tem 2 livros e recebe mais 3. Quantos tem?', a: '5', tip: 'É necessário juntar as quantidades.' }
    ]
  },
  {
    title: 'Subtracção',
    subtitle: 'Retirar quantidades e descobrir o que sobra',
    theory: [
      'Subtracção é a operação usada para retirar uma quantidade de outra ou descobrir a diferença entre duas quantidades.',
      'O sinal da subtracção é − e lê-se menos.',
      'O resultado chama-se diferença ou resto.',
      'Podemos resolver uma subtracção retirando objectos ou contando para trás.'
    ],
    examples: [
      '5 − 2 = 3. Temos 5 objectos, retiramos 2 e ficam 3.',
      '4 − 1 = 3. Começamos no 4 e recuamos uma unidade.',
      'O João tinha 6 bolas e perdeu 2 num jogo. Ficou com 6 − 2 = 4 bolas.'
    ],
    exercises: [
      { q: '5 − 2 = ?', a: '3', tip: 'Começa no 5 e recua duas unidades.' },
      { q: '7 − 3 = ?', a: '4', tip: 'Retira três unidades de sete.' },
      { q: 'Tens 6 bananas e comes 1. Quantas sobram?', a: '5', tip: 'É uma situação de retirar.' }
    ]
  },
  {
    title: 'Espaço, linhas e figuras',
    subtitle: 'Ponto, linhas rectas, curvas e figuras planas',
    theory: [
      'Um ponto indica uma posição. Podemos representá-lo com uma pequena marca.',
      'Uma linha recta não apresenta curvas. Uma linha curva muda de direcção suavemente.',
      'Uma figura plana é uma forma que podemos desenhar numa superfície.',
      'O quadrado tem quatro lados iguais. O rectângulo tem quatro lados e os lados opostos iguais.',
      'O triângulo tem três lados. O círculo é redondo e não tem lados rectos.'
    ],
    examples: [
      'Uma régua ajuda a desenhar uma linha recta.',
      'Uma roda vista de frente lembra um círculo.',
      'Uma janela rectangular lembra um rectângulo.'
    ],
    exercises: [
      { q: 'Quantos lados tem um triângulo?', a: '3', tip: 'O nome triângulo está relacionado com três.' },
      { q: 'Qual figura é redonda e não tem lados rectos?', a: 'círculo', tip: 'Pensa na forma de uma moeda.' },
      { q: 'Uma linha sem curvas chama-se linha de que tipo?', a: 'recta', tip: 'É a linha que podemos traçar com uma régua.' }
    ]
  },
  {
    title: 'Tempo e sequência',
    subtitle: 'Antes, depois, dias e partes do dia',
    theory: [
      'O tempo permite organizar os acontecimentos e saber quando algo acontece.',
      'Antes indica algo que aconteceu primeiro. Depois indica algo que acontece a seguir.',
      'Um dia tem manhã, tarde e noite.',
      'A semana tem sete dias: segunda-feira, terça-feira, quarta-feira, quinta-feira, sexta-feira, sábado e domingo.',
      'O relógio é um instrumento utilizado para medir e indicar as horas.'
    ],
    examples: [
      'Primeiro acordamos, depois tomamos o pequeno-almoço.',
      'Depois de segunda-feira vem terça-feira.',
      'A noite vem depois da tarde.'
    ],
    exercises: [
      { q: 'Quantos dias tem uma semana?', a: '7', tip: 'Conta de segunda-feira até domingo.' },
      { q: 'Que dia vem depois de segunda-feira?', a: 'terça-feira', tip: 'Segue a ordem dos dias da semana.' },
      { q: 'Qual parte do dia vem depois da tarde?', a: 'noite', tip: 'Pensa na sequência do dia.' }
    ]
  }
]

const testQuestions = [
  { q: 'Quanto é 3 + 2?', options: ['4', '5', '6'], correct: '5' },
  { q: 'Quanto é 6 − 3?', options: ['2', '3', '4'], correct: '3' },
  { q: 'Qual figura tem três lados?', options: ['Círculo', 'Quadrado', 'Triângulo'], correct: 'Triângulo' },
  { q: 'Quantos dias tem uma semana?', options: ['5', '7', '10'], correct: '7' },
  { q: 'Qual número vem depois do 8?', options: ['7', '9', '10'], correct: '9' }
]

export default function Mathematics() {
  const [selected, setSelected] = useState(0)
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState({})
  const [testAnswers, setTestAnswers] = useState({})
  const [testResult, setTestResult] = useState(false)

  const lesson = lessons[selected]
  const score = testQuestions.filter(
    (question, index) => testAnswers[index] === question.correct
  ).length

  function checkExercise(index) {
    setChecked(previous => ({ ...previous, [index]: true }))
  }

  function startTestAgain() {
    setTestAnswers({})
    setTestResult(false)
  }

  return (
    <section className="page-container math-page">
      <span className="eyebrow">CIÊNCIAS EXACTAS</span>
      <h1>Matemática</h1>
      <p className="math-intro">
        Aprende Matemática passo a passo, desde os conceitos básicos
        até à resolução de problemas.
      </p>

      <div className="math-class-heading">
        <div>
          <span className="eyebrow">ENSINO PRIMÁRIO</span>
          <h2>1.ª Classe</h2>
          <p>Unidades de aprendizagem</p>
        </div>
        <span className="math-progress">{lessons.length} unidades</span>
      </div>

      <div className="math-layout">
        <aside className="math-sidebar">
          <h3>Conteúdos</h3>
          {lessons.map((item, index) => (
            <button
              type="button"
              key={item.title}
              className={`math-topic ${selected === index ? 'active' : ''}`}
              onClick={() => {
                setSelected(index)
                setChecked({})
              }}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              {item.title}
            </button>
          ))}
          <button
            type="button"
            className={`math-topic math-test-link ${selected === -1 ? 'active' : ''}`}
            onClick={() => setSelected(-1)}
          >
            <span>★</span>
            Teste de avaliação
          </button>
        </aside>

        <div className="math-content">
          {selected !== -1 ? (
            <>
              <span className="eyebrow">UNIDADE {selected + 1}</span>
              <h2>{lesson.title}</h2>
              <p className="math-subtitle">{lesson.subtitle}</p>

              <section className="math-section">
                <h3>1. Teoria e explicação</h3>
                {lesson.theory.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </section>

              <section className="math-section">
                <h3>2. Exemplos resolvidos</h3>
                {lesson.examples.map((example, index) => (
                  <div className="math-example" key={index}>
                    <strong>Exemplo {index + 1}</strong>
                    <p>{example}</p>
                  </div>
                ))}
              </section>

              <section className="math-section">
                <h3>3. Exercícios para praticar</h3>
                <p>Tenta responder sem consultar os exemplos.</p>
                {lesson.exercises.map((exercise, index) => {
                  const isCorrect =
                    answers[index]?.trim().toLowerCase() ===
                    exercise.a.toLowerCase()

                  return (
                    <div className="math-exercise" key={index}>
                      <strong>Questão {index + 1}</strong>
                      <p>{exercise.q}</p>
                      <input
                        type="text"
                        value={answers[index] || ''}
                        placeholder="Escreve a tua resposta"
                        onChange={event => {
                          setAnswers(previous => ({
                            ...previous,
                            [index]: event.target.value
                          }))
                          setChecked(previous => ({
                            ...previous,
                            [index]: false
                          }))
                        }}
                      />
                      <button
                        type="button"
                        className="math-check-button"
                        onClick={() => checkExercise(index)}
                      >
                        Verificar resposta
                      </button>
                      {checked[index] && (
                        <p className={isCorrect ? 'math-correct' : 'math-wrong'}>
                          {isCorrect
                            ? 'Correcto! Muito bem.'
                            : `Ainda não. Dica: ${exercise.tip}`}
                        </p>
                      )}
                    </div>
                  )
                })}
              </section>

              <button
                type="button"
                className="math-next-button"
                onClick={() => {
                  setSelected(selected === lessons.length - 1 ? -1 : selected + 1)
                  setAnswers({})
                  setChecked({})
                }}
              >
                {selected === lessons.length - 1
                  ? 'Ir para o teste'
                  : 'Próxima unidade'}
              </button>
            </>
          ) : (
            <section className="math-section">
              <span className="eyebrow">AVALIAÇÃO</span>
              <h2>Teste de Matemática — 1.ª Classe</h2>
              <p>Responde às cinco perguntas e verifica os teus conhecimentos.</p>

              {testQuestions.map((question, index) => (
                <div className="math-exercise" key={index}>
                  <strong>Questão {index + 1}</strong>
                  <p>{question.q}</p>
                  <div className="math-options">
                    {question.options.map(option => (
                      <label key={option}>
                        <input
                          type="radio"
                          name={`question-${index}`}
                          checked={testAnswers[index] === option}
                          disabled={testResult}
                          onChange={() =>
                            setTestAnswers(previous => ({
                              ...previous,
                              [index]: option
                            }))
                          }
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                  {testResult && (
                    <p className={
                      testAnswers[index] === question.correct
                        ? 'math-correct'
                        : 'math-wrong'
                    }>
                      Resposta correcta: {question.correct}
                    </p>
                  )}
                </div>
              ))}

              {!testResult ? (
                <button
                  type="button"
                  className="math-next-button"
                  disabled={Object.keys(testAnswers).length !== testQuestions.length}
                  onClick={() => setTestResult(true)}
                >
                  Corrigir teste
                </button>
              ) : (
                <div className="math-result">
                  <h3>Resultado: {score} de {testQuestions.length}</h3>
                  <p>
                    {score === 5
                      ? 'Excelente! Respondeste correctamente a todas as perguntas.'
                      : 'Revê as unidades e tenta novamente para melhorares o resultado.'}
                  </p>
                  <button
                    type="button"
                    className="math-next-button"
                    onClick={startTestAgain}
                  >
                    Repetir teste
                  </button>
                </div>
              )}
            </section>
          )}
        </div>
      </div>
    </section>
  )
}
