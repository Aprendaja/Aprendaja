import './style.css'

const subjects = [
  { name: 'Matemática', icon: '📐', description: 'Teoria, exercícios e resolução de problemas.' },
  { name: 'Português', icon: '📖', description: 'Gramática, leitura e interpretação.' },
  { name: 'Física', icon: '⚛️', description: 'Conceitos científicos e exercícios.' },
  { name: 'Química', icon: '🧪', description: 'Aprende os fundamentos da química.' },
  { name: 'Geografia', icon: '🌍', description: 'Conhece o mundo e o meio ambiente.' },
  { name: 'História', icon: '🏛️', description: 'Conhecimento das sociedades e do passado.' },
  { name: 'Informática', icon: '💻', description: 'Desenvolve competências digitais.' },
  { name: 'Artes Visuais', icon: '🎨', description: 'Desenho, criatividade e expressão artística.' }
]

const questions = [
  {
    question: 'Quanto é 8 × 7?',
    answers: ['54', '56', '64', '48'],
    correct: 1,
    explanation: '8 multiplicado por 7 é igual a 56.'
  },
  {
    question: 'Qual é a língua oficial de Moçambique?',
    answers: ['Inglês', 'Francês', 'Português', 'Suaíli'],
    correct: 2,
    explanation: 'O português é a língua oficial de Moçambique.'
  },
  {
    question: 'Qual é o planeta conhecido como planeta vermelho?',
    answers: ['Vénus', 'Marte', 'Júpiter', 'Saturno'],
    correct: 1,
    explanation: 'Marte é conhecido como planeta vermelho.'
  }
]

let currentQuestion = 0
let score = 0
let answered = false

const app = document.querySelector('#app')

app.innerHTML = `
<header>
  <a class="logo" href="#inicio">Aprende<span>Já.</span></a>

  <nav>
    <a href="#inicio">Início</a>
    <a href="#disciplinas">Disciplinas</a>
    <a href="#exames">Exames</a>
    <a href="#sobre">Sobre</a>
  </nav>

  <div class="header-actions">
    <button class="btn-outline" id="loginBtn">Entrar</button>
    <button class="btn-primary" id="registerBtn">Criar conta</button>
  </div>
</header>

<main>
  <section class="hero" id="inicio">
    <div class="hero-content">
      <small>EDUCAÇÃO SEM FRONTEIRAS</small>
      <h1>O teu futuro começa com o conhecimento.</h1>
      <p>
        Aprende, pratica e prepara-te para vencer.
        Descobre conteúdos educativos, exercícios e
        preparação para exames num único lugar.
      </p>

      <div class="hero-buttons">
        <button class="btn-primary" id="exploreBtn">Explorar disciplinas</button>
        <button class="btn-outline" id="examBtn">Fazer um teste</button>
      </div>
    </div>
    <div class="hero-visual">📚</div>
  </section>

  <section class="section" id="disciplinas">
    <div class="section-heading">
      <h2>Explora as disciplinas</h2>
      <p>Encontra conteúdos para a tua jornada de aprendizagem.</p>
    </div>

    <input id="searchSubject" class="search-box"
      type="search" placeholder="Pesquisar uma disciplina...">

    <div class="grid" id="subjectGrid"></div>
    <p id="emptySearch" class="empty-message" hidden>
      Não encontrámos essa disciplina.
    </p>
  </section>

  <section class="section" id="exames">
    <div class="exam">
      <div>
        <h2>Testa os teus conhecimentos</h2>
        <p>
          Responde a perguntas, recebe correcções
          e descobre a tua pontuação.
        </p>
      </div>
      <button class="btn-primary" id="startQuiz">Começar teste</button>
    </div>
  </section>

  <section class="section" id="sobre">
    <div class="section-heading">
      <h2>Aprender deve ser para todos.</h2>
      <p>
        O AprendeJá nasceu com a missão de aproximar
        a educação dos estudantes moçambicanos.
      </p>
    </div>
  </section>

  <section class="section premium-section">
    <div class="exam">
      <div>
        <h2>Conhece o AprendeJá Premium</h2>
        <p>
          Estamos a preparar cursos especiais,
          simulados avançados e ferramentas adicionais
          para a tua aprendizagem.
        </p>
      </div>
      <button class="btn-primary" id="premiumBtn">Saber mais</button>
    </div>
  </section>
</main>

<footer>
  <strong class="footer-logo">AprendeJá.</strong>
  <p>Aprende. Pratica. Evolui.</p>
  <p>© ${new Date().getFullYear()} AprendeJá. Todos os direitos reservados.</p>
  <p class="creator">Criado por Siedade.</p>
</footer>

<div id="modal" class="modal" aria-hidden="true">
  <div class="modal-content">
    <button class="close-modal" id="closeModal" aria-label="Fechar">×</button>
    <div id="modalBody"></div>
  </div>
</div>
`

const grid = document.querySelector('#subjectGrid')
const modal = document.querySelector('#modal')
const modalBody = document.querySelector('#modalBody')

function renderSubjects(list) {
  grid.innerHTML = list.map(subject => `
    <button class="subject" data-subject="${subject.name}">
      <div class="symbol">${subject.icon}</div>
      <h3>${subject.name}</h3>
      <p>${subject.description}</p>
      <span class="subject-link">Explorar disciplina →</span>
    </button>
  `).join('')

  document.querySelector('#emptySearch').hidden = list.length !== 0
}

function openModal(content) {
  modalBody.innerHTML = content
  modal.classList.add('active')
  modal.setAttribute('aria-hidden', 'false')
  document.body.classList.add('modal-open')
}

function closeModal() {
  modal.classList.remove('active')
  modal.setAttribute('aria-hidden', 'true')
  document.body.classList.remove('modal-open')
}

renderSubjects(subjects)

document.querySelector('#searchSubject').addEventListener('input', event => {
  const term = event.target.value.toLowerCase()
  renderSubjects(subjects.filter(subject =>
    subject.name.toLowerCase().includes(term)
  ))
})

grid.addEventListener('click', event => {
  const card = event.target.closest('[data-subject]')
  if (!card) return

  const subject = subjects.find(item => item.name === card.dataset.subject)

  openModal(`
    <div class="modal-icon">${subject.icon}</div>
    <h2>${subject.name}</h2>
    <p>${subject.description}</p>
    <p class="notice">Os conteúdos desta disciplina estão a ser preparados.</p>
    <button class="btn-primary full-btn" id="modalQuiz">Experimentar teste</button>
  `)

  document.querySelector('#modalQuiz').addEventListener('click', startQuiz)
})

function showQuestion() {
  const q = questions[currentQuestion]
  answered = false

  modalBody.innerHTML = `
    <span class="quiz-label">TESTE DE CONHECIMENTOS</span>
    <p class="quiz-progress">Pergunta ${currentQuestion + 1} de ${questions.length}</p>
    <h2>${q.question}</h2>
    <div class="answers">
      ${q.answers.map((answer, index) => `
        <button class="answer-option" data-answer="${index}">
          ${answer}
        </button>
      `).join('')}
    </div>
    <p id="feedback" class="feedback"></p>
    <button class="btn-primary full-btn" id="nextQuestion" disabled>
      ${currentQuestion === questions.length - 1 ? 'Ver resultado' : 'Próxima pergunta'}
    </button>
  `

  modalBody.querySelectorAll('[data-answer]').forEach(button => {
    button.addEventListener('click', () => {
      if (answered) return
      answered = true

      const selected = Number(button.dataset.answer)
      const correct = selected === q.correct

      if (correct) score++

      modalBody.querySelectorAll('[data-answer]').forEach(option => {
        option.disabled = true
        if (Number(option.dataset.answer) === q.correct) {
          option.classList.add('correct')
        }
      })

      if (!correct) button.classList.add('incorrect')

      document.querySelector('#feedback').textContent =
        (correct ? 'Correcto! ' : 'Não foi desta vez. ') + q.explanation

      document.querySelector('#nextQuestion').disabled = false
    })
  })

  document.querySelector('#nextQuestion').addEventListener('click', () => {
    currentQuestion++
    if (currentQuestion < questions.length) {
      showQuestion()
    } else {
      showResult()
    }
  })
}

function startQuiz() {
  currentQuestion = 0
  score = 0
  showQuestion()
}

function showResult() {
  const percentage = Math.round(score / questions.length * 100)

  modalBody.innerHTML = `
    <div class="modal-icon">🏆</div>
    <h2>Teste concluído!</h2>
    <div class="score">${score}/${questions.length}</div>
    <h3>${percentage}% de aproveitamento</h3>
    <p>${percentage >= 70
      ? 'Muito bem! Continua a aprender.'
      : 'Continua a praticar. A evolução vem com a aprendizagem.'}</p>
    <button class="btn-primary full-btn" id="retryQuiz">Tentar novamente</button>
  `

  document.querySelector('#retryQuiz').addEventListener('click', startQuiz)
}

function accountForm(mode) {
  const isRegister = mode === 'register'

  openModal(`
    <h2>${isRegister ? 'Criar a tua conta' : 'Entrar no AprendeJá'}</h2>
    <p>${isRegister ? 'Prepara o teu espaço de aprendizagem.' : 'Acede à tua área de estudante.'}</p>

    <form id="accountForm">
      ${isRegister ? `
        <label>Nome completo</label>
        <input name="name" required minlength="3" placeholder="O teu nome">
      ` : ''}

      <label>Endereço de email</label>
      <input name="email" type="email" required placeholder="exemplo@email.com">

      <label>Palavra-passe</label>
      <input name="password" type="password" required minlength="8"
        placeholder="Mínimo de 8 caracteres">

      <button class="btn-primary full-btn" type="submit">
        ${isRegister ? 'Continuar registo' : 'Continuar'}
      </button>
    </form>

    <p class="notice">
      A ligação à autenticação segura está na próxima etapa de desenvolvimento.
      Nenhuma palavra-passe será guardada nesta demonstração.
    </p>
  `)

  document.querySelector('#accountForm').addEventListener('submit', event => {
    event.preventDefault()
    openModal(`
      <h2>Autenticação em preparação</h2>
      <p>A interface está pronta. Estamos a preparar a ligação segura ao Supabase para activar contas reais.</p>
      <button class="btn-primary full-btn" id="backAccount">Fechar</button>
    `)
    document.querySelector('#backAccount').addEventListener('click', closeModal)
  })
}

document.querySelector('#loginBtn').addEventListener('click', () => accountForm('login'))
document.querySelector('#registerBtn').addEventListener('click', () => accountForm('register'))
document.querySelector('#exploreBtn').addEventListener('click', () => {
  document.querySelector('#disciplinas').scrollIntoView({ behavior: 'smooth' })
})
document.querySelector('#examBtn').addEventListener('click', startQuiz)
document.querySelector('#startQuiz').addEventListener('click', startQuiz)

document.querySelector('#premiumBtn').addEventListener('click', () => {
  openModal(`
    <div class="modal-icon">⭐</div>
    <h2>AprendeJá Premium</h2>
    <p>Estamos a preparar cursos avançados, simulados especiais e relatórios detalhados.</p>
    <p class="notice">Os planos e pagamentos serão activados numa próxima versão.</p>
    <button class="btn-primary full-btn" id="premiumClose">Entendi</button>
  `)
  document.querySelector('#premiumClose').addEventListener('click', closeModal)
})

document.querySelector('#closeModal').addEventListener('click', closeModal)

modal.addEventListener('click', event => {
  if (event.target === modal) closeModal()
})

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeModal()
})
