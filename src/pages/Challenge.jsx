import { useEffect, useState } from 'react'

const questionBank = [
  {
    category: 'Matemática',
    level: 'Fácil',
    q: 'Quanto é 12 × 5?',
    options: ['50', '60', '65', '70'],
    correct: 1,
    explanation: '12 × 5 = 60.'
  },
  {
    category: 'Matemática',
    level: 'Fácil',
    q: 'Quanto é 100 dividido por 4?',
    options: ['20', '25', '30', '40'],
    correct: 1,
    explanation: '100 ÷ 4 = 25.'
  },
  {
    category: 'Matemática',
    level: 'Médio',
    q: 'Qual é o resultado de 15 + 8 × 2?',
    options: ['46', '31', '38', '23'],
    correct: 1,
    explanation: 'Primeiro fazemos a multiplicação: 8 × 2 = 16. Depois 15 + 16 = 31.'
  },
  {
    category: 'Matemática',
    level: 'Médio',
    q: 'Qual é a área de um quadrado com lado de 5 cm?',
    options: ['10 cm²', '20 cm²', '25 cm²', '30 cm²'],
    correct: 2,
    explanation: 'Área do quadrado = lado × lado. Portanto, 5 × 5 = 25 cm².'
  },
  {
    category: 'Português',
    level: 'Fácil',
    q: 'Qual destas palavras é um substantivo?',
    options: ['Correr', 'Bonito', 'Escola', 'Rapidamente'],
    correct: 2,
    explanation: 'Escola é um substantivo, pois nomeia um lugar.'
  },
  {
    category: 'Português',
    level: 'Fácil',
    q: 'Qual é o plural de papel?',
    options: ['Papeles', 'Papéis', 'Papeis', 'Papelões'],
    correct: 1,
    explanation: 'O plural correcto de papel é papéis.'
  },
  {
    category: 'Português',
    level: 'Médio',
    q: 'Na frase "O aluno estuda", qual é o verbo?',
    options: ['O', 'Aluno', 'Estuda', 'Nenhum'],
    correct: 2,
    explanation: 'Estuda é o verbo, pois indica a acção praticada pelo aluno.'
  },
  {
    category: 'Ciências',
    level: 'Fácil',
    q: 'Qual é a fórmula química da água?',
    options: ['CO₂', 'H₂O', 'O₂', 'NaCl'],
    correct: 1,
    explanation: 'A água é representada pela fórmula H₂O: dois átomos de hidrogénio e um de oxigénio.'
  },
  {
    category: 'Ciências',
    level: 'Fácil',
    q: 'Qual é o órgão responsável por bombear o sangue?',
    options: ['Pulmão', 'Cérebro', 'Coração', 'Estômago'],
    correct: 2,
    explanation: 'O coração bombeia o sangue através do sistema circulatório.'
  },
  {
    category: 'Ciências',
    level: 'Médio',
    q: 'Como se chama a passagem da água líquida para vapor?',
    options: ['Congelação', 'Evaporação', 'Fusão', 'Condensação'],
    correct: 1,
    explanation: 'A evaporação é a passagem da água do estado líquido para o estado gasoso.'
  },
  {
    category: 'Informática',
    level: 'Fácil',
    q: 'Qual destes é um dispositivo de entrada?',
    options: ['Monitor', 'Impressora', 'Teclado', 'Coluna de som'],
    correct: 2,
    explanation: 'O teclado permite introduzir dados no computador.'
  },
  {
    category: 'Informática',
    level: 'Fácil',
    q: 'O que significa CPU?',
    options: [
      'Central Processing Unit',
      'Computer Personal User',
      'Control Program Unit',
      'Central Power Utility'
    ],
    correct: 0,
    explanation: 'CPU significa Central Processing Unit, ou Unidade Central de Processamento.'
  },
  {
    category: 'Informática',
    level: 'Médio',
    q: 'Qual é a principal função de um sistema operativo?',
    options: [
      'Apenas escrever textos',
      'Gerir os recursos do computador',
      'Somente navegar na Internet',
      'Imprimir documentos'
    ],
    correct: 1,
    explanation: 'O sistema operativo gere o hardware, os programas e os recursos do computador.'
  },
  {
    category: 'Música',
    level: 'Fácil',
    q: 'Quantas notas naturais existem na sequência musical básica?',
    options: ['Cinco', 'Seis', 'Sete', 'Oito'],
    correct: 2,
    explanation: 'As sete notas são Dó, Ré, Mi, Fá, Sol, Lá e Si.'
  },
  {
    category: 'Música',
    level: 'Fácil',
    q: 'Qual destes instrumentos pertence aos cordofones?',
    options: ['Tambor', 'Guitarra', 'Flauta', 'Sino'],
    correct: 1,
    explanation: 'A guitarra produz som principalmente através da vibração das cordas.'
  },
  {
    category: 'Música',
    level: 'Médio',
    q: 'Como se chama a organização das durações dos sons e silêncios?',
    options: ['Timbre', 'Ritmo', 'Altura', 'Harmonia'],
    correct: 1,
    explanation: 'O ritmo organiza as durações dos sons e dos silêncios.'
  },
  {
    category: 'Artes',
    level: 'Fácil',
    q: 'Quais são as três cores primárias tradicionais na pintura?',
    options: [
      'Verde, laranja e violeta',
      'Vermelho, amarelo e azul',
      'Preto, branco e cinzento',
      'Rosa, verde e castanho'
    ],
    correct: 1,
    explanation: 'No modelo tradicional de pintura, as cores primárias são vermelho, amarelo e azul.'
  },
  {
    category: 'Artes',
    level: 'Médio',
    q: 'Qual elemento visual está relacionado com claro e escuro?',
    options: ['Valor tonal', 'Textura', 'Forma', 'Contorno'],
    correct: 0,
    explanation: 'O valor tonal representa os diferentes graus de claro e escuro.'
  },
  {
    category: 'Cultura geral',
    level: 'Fácil',
    q: 'Qual é a capital de Moçambique?',
    options: ['Beira', 'Nampula', 'Maputo', 'Tete'],
    correct: 2,
    explanation: 'Maputo é a capital de Moçambique.'
  },
  {
    category: 'Cultura geral',
    level: 'Fácil',
    q: 'Qual é a língua oficial de Moçambique?',
    options: ['Português', 'Inglês', 'Francês', 'Espanhol'],
    correct: 0,
    explanation: 'O português é a língua oficial de Moçambique.'
  },
  {
    category: 'Cultura geral',
    level: 'Médio',
    q: 'Quantos dias tem um ano comum?',
    options: ['360', '364', '365', '366'],
    correct: 2,
    explanation: 'Um ano comum tem 365 dias. Um ano bissexto tem 366.'
  }
]

const categories = [
  'Todas',
  'Matemática',
  'Português',
  'Ciências',
  'Informática',
  'Música',
  'Artes',
  'Cultura geral'
]

function shuffle(items) {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

const QUESTION_TIME = 15
const ROUND_SIZE = 10

export default function Challenge() {
  const [category, setCategory] = useState('Todas')
  const [gameQuestions, setGameQuestions] = useState([])
  const [index, setIndex] = useState(0)
  const [choice, setChoice] = useState(null)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME)
  const [playing, setPlaying] = useState(false)
  const [finished, setFinished] = useState(false)

  const currentQuestion = gameQuestions[index]

  useEffect(() => {
    if (!playing || finished || choice !== null) return

    if (timeLeft <= 0) {
      setChoice(-1)
      setStreak(0)
      return
    }

    const timer = setTimeout(() => {
      setTimeLeft(value => value - 1)
    }, 1000)

    return () => clearTimeout(timer)
  }, [playing, finished, choice, timeLeft])

  function startGame() {
    const available = category === 'Todas'
      ? questionBank
      : questionBank.filter(item => item.category === category)

    const selectedQuestions = shuffle(available).slice(
      0,
      Math.min(ROUND_SIZE, available.length)
    )

    setGameQuestions(selectedQuestions)
    setIndex(0)
    setChoice(null)
    setScore(0)
    setStreak(0)
    setBestStreak(0)
    setTimeLeft(QUESTION_TIME)
    setFinished(false)
    setPlaying(true)
  }

  function answer(optionIndex) {
    if (choice !== null) return

    setChoice(optionIndex)

    if (optionIndex === currentQuestion.correct) {
      const nextStreak = streak + 1
      setStreak(nextStreak)
      setBestStreak(value => Math.max(value, nextStreak))
      setScore(value => value + 10 + (nextStreak > 1 ? 2 : 0))
    } else {
      setStreak(0)
    }
  }

  function nextQuestion() {
    if (index === gameQuestions.length - 1) {
      setFinished(true)
      return
    }

    setIndex(value => value + 1)
    setChoice(null)
    setTimeLeft(QUESTION_TIME)
  }

  function resetGame() {
    setPlaying(false)
    setFinished(false)
    setChoice(null)
    setScore(0)
    setStreak(0)
    setBestStreak(0)
    setIndex(0)
  }

  const percentage = gameQuestions.length
    ? Math.round(
        (gameQuestions.filter((item, i) =>
          item.correct === gameQuestions[i].correct
        ).length / gameQuestions.length) * 100
      )
    : 0

  const resultMessage = score >= 100
    ? 'Excelente desempenho! Tens espírito de campeão.'
    : score >= 60
      ? 'Muito bom! Continua a desenvolver os teus conhecimentos.'
      : score >= 30
        ? 'Bom esforço! Mais prática vai trazer melhores resultados.'
        : 'Não desistas. Aprende com os erros e tenta novamente.'

  return (
    <section className="form-page challenge-page">
      <style>{`
        .challenge-page {
          max-width: 760px;
          margin: 0 auto;
          padding: 20px 14px 45px;
          color: #29251f;
        }
        .game-hero {
          background: linear-gradient(135deg,#29231e,#70492e);
          color: white;
          padding: 27px 22px;
          border-radius: 19px;
          margin-bottom: 22px;
        }
        .game-hero .eyebrow {
          color: #eac18c;
          font-size: 11px;
          letter-spacing: 1.5px;
          font-weight: 800;
        }
        .game-hero h1 {
          font-size: 32px;
          margin: 10px 0;
        }
        .game-hero p {
          color: #f0e5d9;
          line-height: 1.7;
          margin-bottom: 0;
        }
        .game-panel {
          background: white;
          border: 1px solid #e9e0d6;
          border-radius: 16px;
          padding: 20px;
          margin-top: 17px;
        }
        .game-panel h2 {
          font-size: 21px;
          margin: 5px 0 12px;
        }
        .game-muted {
          color: #777067;
          font-size: 13px;
          line-height: 1.7;
        }
        .game-categories {
          display: grid;
          grid-template-columns: repeat(2,minmax(0,1fr));
          gap: 9px;
          margin: 17px 0;
        }
        .game-category {
          background: #faf8f5;
          color: #493b30;
          border: 1px solid #e8dfd5;
          border-radius: 10px;
          padding: 12px 8px;
          cursor: pointer;
          font-weight: 700;
        }
        .game-category.active {
          background: #754c32;
          border-color: #754c32;
          color: white;
        }
        .game-primary {
          width: 100%;
          border: 0;
          border-radius: 11px;
          padding: 14px;
          background: #754c32;
          color: white;
          font-weight: 800;
          font-size: 15px;
          cursor: pointer;
          margin-top: 12px;
        }
        .game-primary:disabled {
          opacity: .5;
          cursor: not-allowed;
        }
        .game-stats {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 9px;
          margin-bottom: 18px;
        }
        .game-stat {
          background: #f7f2eb;
          border-radius: 11px;
          padding: 12px 5px;
          text-align: center;
        }
        .game-stat strong {
          display: block;
          font-size: 20px;
          color: #754c32;
        }
        .game-stat small {
          color: #746d64;
          font-size: 10px;
        }
        .game-progress {
          height: 8px;
          background: #eee8e0;
          border-radius: 20px;
          overflow: hidden;
          margin: 12px 0 18px;
        }
        .game-progress > div {
          height: 100%;
          background: #9a754d;
          transition: width .3s ease;
        }
        .game-question-top {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          align-items: center;
          flex-wrap: wrap;
        }
        .game-tag {
          background: #f3ece3;
          color: #795536;
          border-radius: 20px;
          padding: 6px 10px;
          font-size: 11px;
          font-weight: 800;
        }
        .game-timer {
          font-weight: 900;
          color: #754c32;
          font-size: 18px;
        }
        .game-timer.danger {
          color: #c04435;
        }
        .game-question {
          font-size: 22px;
          line-height: 1.45;
          margin: 22px 0;
        }
        .game-options {
          display: grid;
          gap: 10px;
        }
        .game-option {
          display: flex;
          align-items: center;
          gap: 12px;
          text-align: left;
          background: white;
          border: 1px solid #e4dbd1;
          border-radius: 11px;
          padding: 13px;
          cursor: pointer;
          color: #39332c;
          font-size: 14px;
        }
        .game-option:disabled {
          cursor: default;
          opacity: 1;
        }
        .game-option .letter {
          display: grid;
          place-items: center;
          flex-shrink: 0;
          width: 29px;
          height: 29px;
          border-radius: 8px;
          background: #f2ece4;
          color: #754c32;
          font-weight: 900;
        }
        .game-option.correct {
          border-color: #56865c;
          background: #edf6ed;
        }
        .game-option.wrong {
          border-color: #c65b50;
          background: #fff0ed;
        }
        .game-feedback {
          background: #f6f2eb;
          padding: 14px;
          border-radius: 11px;
          margin-top: 17px;
          line-height: 1.7;
        }
        .game-feedback strong {
          display: block;
          margin-bottom: 5px;
        }
        .game-result {
          text-align: center;
          padding: 25px 10px;
        }
        .game-trophy {
          font-size: 55px;
          margin-bottom: 10px;
        }
        .game-score {
          font-size: 43px;
          font-weight: 900;
          color: #754c32;
          margin: 12px 0;
        }
        .game-result-grid {
          display: grid;
          grid-template-columns: repeat(2,1fr);
          gap: 10px;
          margin: 20px 0;
        }
        .game-result-grid div {
          background: #f7f2eb;
          border-radius: 10px;
          padding: 14px 5px;
        }
        .game-result-grid strong {
          display: block;
          font-size: 21px;
          color: #754c32;
        }
        .game-result-grid small {
          color: #746d64;
        }
        @media(max-width:420px) {
          .game-hero { padding: 22px 16px; }
          .game-panel { padding: 15px; }
          .game-question { font-size: 19px; }
        }
      `}</style>

      <div className="game-hero">
        <span className="eyebrow">APRENDEJÁ • ZONA DE DESAFIOS</span>
        <h1>Desafio do conhecimento</h1>
        <p>
          Testa os teus conhecimentos, vence o relógio, acumula pontos
          e descobre até onde consegues chegar.
        </p>
      </div>

      {!playing && !finished && (
        <div className="game-panel">
          <span className="game-tag">PREPARADO PARA JOGAR?</span>
          <h2>Escolhe a tua categoria</h2>
          <p className="game-muted">
            Podes misturar disciplinas ou concentrar-te numa área.
            Cada partida tem até 10 perguntas.
          </p>

          <div className="game-categories">
            {categories.map(item => (
              <button
                key={item}
                className={`game-category ${category === item ? 'active' : ''}`}
                onClick={() => setCategory(item)}
              >
                {item === 'Todas' ? 'Todas as disciplinas' : item}
              </button>
            ))}
          </div>

          <div className="game-stats">
            <div className="game-stat">
              <strong>10</strong>
              <small>Pontos por acerto</small>
            </div>
            <div className="game-stat">
              <strong>15s</strong>
              <small>Por pergunta</small>
            </div>
            <div className="game-stat">
              <strong>10</strong>
              <small>Perguntas máximas</small>
            </div>
          </div>

          <button className="game-primary" onClick={startGame}>
            COMEÇAR DESAFIO
          </button>
        </div>
      )}

      {playing && currentQuestion && (
        <div className="game-panel">
          <div className="game-stats">
            <div className="game-stat">
              <strong>{score}</strong>
              <small>Pontos</small>
            </div>
            <div className="game-stat">
              <strong>{streak}</strong>
              <small>Sequência</small>
            </div>
            <div className="game-stat">
              <strong>{index + 1}/{gameQuestions.length}</strong>
              <small>Pergunta</small>
            </div>
          </div>

          <div className="game-progress">
            <div style={{
              width: `${((index + 1) / gameQuestions.length) * 100}%`
            }} />
          </div>

          <div className="game-question-top">
            <span className="game-tag">{currentQuestion.category}</span>
            <span className="game-tag">{currentQuestion.level}</span>
            <span className={`game-timer ${timeLeft <= 5 ? 'danger' : ''}`}>
              {choice === null ? `${timeLeft}s` : 'Resposta'}
            </span>
          </div>

          <div className="game-progress">
            <div style={{
              width: `${(timeLeft / QUESTION_TIME) * 100}%`,
              background: timeLeft <= 5 ? '#c04435' : '#9a754d'
            }} />
          </div>

          <h2 className="game-question">{currentQuestion.q}</h2>

          <div className="game-options">
            {currentQuestion.options.map((option, i) => {
              let className = 'game-option'

              if (choice !== null && i === currentQuestion.correct) {
                className += ' correct'
              } else if (choice === i) {
                className += ' wrong'
              }

              return (
                <button
                  key={option}
                  className={className}
                  disabled={choice !== null}
                  onClick={() => answer(i)}
                >
                  <span className="letter">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {option}
                </button>
              )
            })}
          </div>

          {choice !== null && (
            <div className="game-feedback">
              <strong>
                {choice === -1
                  ? 'O tempo terminou!'
                  : choice === currentQuestion.correct
                    ? 'Resposta correcta! + pontos'
                    : 'Não foi desta vez.'}
              </strong>
              {currentQuestion.explanation}
              <button className="game-primary" onClick={nextQuestion}>
                {index === gameQuestions.length - 1
                  ? 'VER RESULTADO'
                  : 'PRÓXIMA PERGUNTA'}
              </button>
            </div>
          )}
        </div>
      )}

      {finished && (
        <div className="game-panel game-result">
          <div className="game-trophy">
            {score >= 100 ? '🏆' : score >= 60 ? '🥇' : '🎯'}
          </div>
          <span className="game-tag">DESAFIO CONCLUÍDO</span>
          <h2>Terminaste a partida!</h2>
          <div className="game-score">{score} pontos</div>
          <p className="game-muted">{resultMessage}</p>

          <div className="game-result-grid">
            <div>
              <strong>{gameQuestions.length}</strong>
              <small>Perguntas</small>
            </div>
            <div>
              <strong>{bestStreak}</strong>
              <small>Melhor sequência</small>
            </div>
          </div>

          <button className="game-primary" onClick={startGame}>
            JOGAR NOVAMENTE
          </button>
          <button
            className="game-primary"
            style={{ background: '#eee7de', color: '#493b30' }}
            onClick={resetGame}
          >
            VOLTAR ÀS CATEGORIAS
          </button>
        </div>
      )}
    </section>
  )
}
