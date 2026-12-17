import { useState } from 'react'

const curriculum = [
  [
    ['Alfabeto e vogais', 'O alfabeto português tem 26 letras. As vogais são A, E, I, O e U. As restantes letras são consoantes.', 'A palavra CASA tem as vogais A e A.', 'Quantas vogais existem?', '5', 'Quais são as primeiras duas letras do alfabeto?', 'AB'],
    ['Sílabas e palavras', 'As palavras são formadas por sílabas. Uma sílaba é um conjunto de sons pronunciados numa só emissão de voz.', 'CA-SA tem duas sílabas. BO-LA também tem duas.', 'Quantas sílabas tem MALA?', '2', 'Separa a palavra BOLA em sílabas.', 'BO-LA'],
    ['Frases simples', 'Uma frase é um conjunto de palavras com sentido. Começa geralmente com letra maiúscula e termina com pontuação.', 'A menina brinca. O pai trabalha.', 'Qual é a primeira letra de uma frase?', 'maiúscula', 'Que sinal termina esta frase: O sol nasceu.', '.']
  ],
  [
    ['Leitura e compreensão', 'Ler é reconhecer palavras e compreender a mensagem de um texto. Devemos identificar quem participa, onde acontece e o que acontece.', 'Na frase “O João foi à escola”, João é quem pratica a acção.', 'Na frase “A Ana lê um livro”, quem lê?', 'Ana', 'O que devemos procurar ao interpretar um texto?', 'mensagem'],
    ['Nomes e adjectivos', 'O nome identifica pessoas, animais, lugares e coisas. O adjectivo indica uma característica do nome.', 'Menino é nome. Bonito é adjectivo.', 'Na expressão “casa bonita”, qual é o adjectivo?', 'bonita', 'Na frase “O cão pequeno corre”, qual é o nome?', 'cão'],
    ['Pontuação básica', 'O ponto final termina uma afirmação. O ponto de interrogação indica pergunta. O ponto de exclamação transmite emoção ou surpresa.', 'Que horas são? Hoje está calor! A aula terminou.', 'Que sinal usamos numa pergunta?', '?', 'Que sinal termina uma afirmação?', '.']
  ],
  [
    ['Tipos de frases', 'As frases podem ser declarativas, interrogativas, exclamativas e imperativas.', '“Hoje estudo.” é declarativa. “Vens comigo?” é interrogativa.', '“Onde moras?” é uma frase de que tipo?', 'interrogativa', '“Fecha a porta!” transmite uma ordem. É imperativa ou declarativa?', 'imperativa'],
    ['Artigos e pronomes', 'O artigo acompanha o nome. O pronome substitui ou representa um nome.', 'O livro. A menina. Ele estuda.', 'Na expressão “o carro”, qual é o artigo?', 'o', 'Na frase “Ela canta”, qual é o pronome?', 'ela'],
    ['Verbos e tempos', 'O verbo indica uma acção, estado ou acontecimento. Pode estar no passado, presente ou futuro.', 'Ontem estudei. Hoje estudo. Amanhã estudarei.', 'Em “Maria corre”, qual é o verbo?', 'corre', '“Amanhã viajarei” está em que tempo?', 'futuro']
  ],
  [
    ['Classes de palavras', 'As palavras organizam-se em classes. Entre elas estão nomes, verbos, adjectivos, artigos, pronomes e advérbios.', 'Casa é nome; correr é verbo; rápido é adjectivo.', 'A palavra “escrever” é nome ou verbo?', 'verbo', 'A palavra “feliz” é geralmente que classe?', 'adjectivo'],
    ['Sujeito e predicado', 'O sujeito é sobre quem se fala. O predicado é aquilo que se diz sobre o sujeito.', '“O aluno estuda.” Sujeito: O aluno. Predicado: estuda.', 'Em “A professora ensina”, qual é o sujeito?', 'a professora', 'Em “O cão ladra”, qual é o predicado?', 'ladra'],
    ['Acentuação e ortografia', 'A acentuação ajuda a indicar a pronúncia correcta. Devemos respeitar a escrita das palavras e consultar o dicionário quando necessário.', 'Árvore, música, lápis e café são exemplos de palavras acentuadas.', 'Qual destas palavras leva acento: arvore ou árvore?', 'árvore', 'Como se escreve correctamente: excessão ou exceção?', 'exceção']
  ],
  [
    ['Substantivos e adjectivos', 'Os substantivos podem ser próprios ou comuns, concretos ou abstractos. Os adjectivos qualificam os substantivos.', 'Moçambique é nome próprio. País é nome comum. Corajoso é adjectivo.', '“Maputo” é nome próprio ou comum?', 'próprio', 'Na expressão “menina inteligente”, qual é o adjectivo?', 'inteligente'],
    ['Pronomes e determinantes', 'Os pronomes substituem nomes. Os determinantes acompanham os nomes e ajudam a identificá-los.', 'Este livro é meu. “Este” acompanha livro; “meu” indica posse.', 'Em “A minha casa”, qual palavra indica posse?', 'minha', 'Em “Eles chegaram”, qual é o pronome?', 'eles'],
    ['Texto narrativo', 'O texto narrativo apresenta acontecimentos. Normalmente tem personagens, espaço, tempo, narrador e acção.', 'Um conto sobre uma viagem pode apresentar personagens, lugar e acontecimentos.', 'Como se chama quem conta a história?', 'narrador', 'As pessoas que participam na história chamam-se?', 'personagens']
  ],
  [
    ['Classes gramaticais', 'As palavras podem ser variáveis, como nomes e verbos, ou invariáveis, como algumas preposições e conjunções.', 'Em “O rapaz corre rapidamente”, rapaz é nome e rapidamente é advérbio.', 'A palavra “rapidamente” é geralmente que classe?', 'advérbio', '“De” e “com” são exemplos de quê?', 'preposições'],
    ['Conjugação verbal', 'Conjugar é apresentar as formas de um verbo conforme a pessoa, o número, o tempo e o modo.', 'Eu estudo; tu estudas; ele estuda; nós estudamos.', 'Qual é a forma de “estudar” para nós no presente?', 'estudamos', '“Eles cantaram” está em que tempo?', 'passado'],
    ['Texto descritivo', 'O texto descritivo apresenta características de pessoas, lugares, animais ou objectos. Usa adjectivos e detalhes.', 'A casa é ampla, clara e tem um jardim bonito.', 'Que classe de palavras ajuda a indicar características?', 'adjectivos', 'O texto descritivo apresenta características ou apenas ordens?', 'características']
  ],
  [
    ['Sujeito e funções sintácticas', 'A análise sintáctica estuda a função das palavras na frase. O sujeito é um dos elementos principais da oração.', '“Os alunos fizeram o trabalho.” Sujeito: Os alunos.', 'Em “A mãe preparou o jantar”, quem é o sujeito?', 'a mãe', 'A análise sintáctica estuda a função das palavras na frase ou a sua origem?', 'função'],
    ['Orações e períodos', 'Uma oração organiza-se em torno de um verbo. Um período pode ser simples ou composto, conforme tenha uma ou mais orações.', '“O Pedro chegou.” é período simples. “O Pedro chegou e sentou-se.” é composto.', 'Um período com uma oração é simples ou composto?', 'simples', 'O que é essencial para identificar uma oração?', 'verbo'],
    ['Texto argumentativo', 'O texto argumentativo apresenta uma opinião ou tese e utiliza argumentos para defendê-la.', 'Defender a importância da leitura com razões e exemplos é argumentar.', 'Como se chama a ideia principal defendida?', 'tese', 'O argumento serve para defender ou contradizer sem razão?', 'defender']
  ],
  [
    ['Sintaxe da frase', 'A sintaxe estuda a organização das palavras e das orações. A frase pode apresentar sujeito e predicado.', '“Os estudantes leram o texto.” Sujeito: Os estudantes. Predicado: leram o texto.', 'Como se chama a parte que apresenta o que se diz do sujeito?', 'predicado', 'A sintaxe estuda a organização das palavras ou a sua pronúncia?', 'organização'],
    ['Coordenação e subordinação', 'Orações coordenadas têm uma relação de independência sintáctica. Orações subordinadas dependem de outra oração.', '“Estudei e passei.” apresenta coordenação. “Espero que venhas.” apresenta subordinação.', 'Em “Estudei e passei”, existe coordenação ou subordinação?', 'coordenação', 'Uma oração subordinada depende de outra?', 'sim'],
    ['Texto expositivo', 'O texto expositivo apresenta informações e explica um assunto de forma clara e organizada.', 'Um texto que explica o ciclo da água é expositivo.', 'Qual é a finalidade principal do texto expositivo?', 'informar', 'O texto expositivo deve apresentar informações organizadas ou opiniões sem explicação?', 'informações']
  ],
  [
    ['Orações subordinadas', 'As orações subordinadas desempenham funções em relação a outra oração. Podem ser substantivas, adjectivas ou adverbiais.', '“Espero que estudes.” A oração introduzida por “que” completa o sentido de espero.', 'As orações subordinadas dependem de outra oração?', 'sim', '“Quando cheguei, ele saiu.” indica uma circunstância de tempo ou lugar?', 'tempo'],
    ['Discurso directo e indirecto', 'No discurso directo reproduzem-se as palavras da personagem. No indirecto, o narrador transmite o que foi dito.', 'Directo: Ana disse: “Estou feliz.” Indirecto: Ana disse que estava feliz.', 'Qual discurso reproduz as palavras exactas da personagem?', 'directo', 'No discurso indirecto, quem transmite as palavras?', 'narrador'],
    ['Literatura e géneros literários', 'A literatura utiliza a linguagem artística. Entre os géneros literários destacam-se o narrativo, o lírico e o dramático.', 'Um romance é narrativo; um poema lírico expressa sentimentos; uma peça teatral é dramática.', 'Qual é o género normalmente associado ao teatro?', 'dramático', 'Um poema pertence frequentemente a que género?', 'lírico']
  ],
  [
    ['Literatura moçambicana', 'A literatura moçambicana expressa experiências, culturas, identidades e transformações da sociedade. Pode abordar memória, liberdade e pertença.', 'A leitura de autores moçambicanos permite conhecer diferentes realidades do país.', 'A literatura pode expressar a identidade de um povo?', 'sim', 'A literatura moçambicana representa experiências de que sociedade?', 'moçambicana'],
    ['Figuras de estilo', 'As figuras de estilo dão expressividade à linguagem. A metáfora estabelece uma relação de sentido; a comparação aproxima elementos usando palavras como “como”.', 'Metáfora: “Ele é uma rocha.” Comparação: “Forte como uma rocha.”', '“Brilha como o sol” é metáfora ou comparação?', 'comparação', 'Que figura aproxima elementos sem usar “como”?', 'metáfora'],
    ['Texto crítico', 'O texto crítico analisa uma obra ou assunto, apresenta uma avaliação e fundamenta opiniões com argumentos.', 'Uma crítica de um livro pode analisar tema, linguagem, personagens e mensagem.', 'Uma opinião crítica deve ser acompanhada de argumentos?', 'sim', 'O texto crítico analisa ou apenas copia uma obra?', 'analisa']
  ],
  [
    ['Análise literária', 'A análise literária interpreta uma obra considerando o tema, a estrutura, o narrador, as personagens, o espaço, o tempo e os recursos expressivos.', 'Ao analisar um conto, identificamos o conflito e a evolução das personagens.', 'O narrador participa sempre como personagem?', 'não', 'A análise literária procura interpretar ou apenas contar palavras?', 'interpretar'],
    ['Produção de textos', 'A produção textual exige planificação, escrita, revisão e aperfeiçoamento. A coerência organiza as ideias; a coesão liga as partes do texto.', 'Um texto bem organizado apresenta introdução, desenvolvimento e conclusão.', 'Como se chama a ligação entre as partes do texto?', 'coesão', 'Qual etapa permite corrigir e melhorar o texto?', 'revisão'],
    ['Comunicação formal e académica', 'A linguagem formal é adequada a contextos institucionais e académicos. Deve ser clara, precisa, respeitosa e organizada.', 'Relatórios, cartas formais e trabalhos académicos usam linguagem adequada ao contexto.', 'A linguagem académica deve ser clara ou confusa?', 'clara', 'Um relatório é exemplo de texto formal ou informal?', 'formal']
  ],
  [
    ['Investigação e escrita académica', 'Um trabalho académico apresenta um tema, objectivos, pesquisa, desenvolvimento, conclusão e referências das fontes consultadas.', 'Num trabalho sobre educação, devemos pesquisar fontes credíveis e indicar as referências.', 'Para que servem as referências bibliográficas?', 'identificar fontes', 'Um trabalho académico deve apresentar objectivos?', 'sim'],
    ['Retórica e argumentação', 'A retórica estuda os meios de construir discursos persuasivos. Uma argumentação consistente apresenta tese, argumentos, exemplos e conclusão.', 'Uma proposta pode ser defendida com dados, exemplos e raciocínio lógico.', 'Como se chama a ideia defendida num texto argumentativo?', 'tese', 'Os exemplos podem reforçar os argumentos?', 'sim'],
    ['Interpretação e pensamento crítico', 'A leitura crítica distingue factos, opiniões, intenções e pontos de vista. Também avalia a credibilidade das informações.', 'Antes de partilhar uma notícia, devemos verificar a fonte e comparar informações.', 'Uma opinião é sempre igual a um facto?', 'não', 'O que devemos verificar numa notícia?', 'fonte']
  ]
]

const classNames = Array.from({ length: 12 }, (_, i) => `${i + 1}.ª Classe`)

function normalise(value) {
  return String(value || '')
    .trim()
    .toLocaleLowerCase('pt')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[.!?]/g, '')
}

export default function Portuguese() {
  const [classNumber, setClassNumber] = useState(0)
  const [selected, setSelected] = useState(0)
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState({})
  const [testMode, setTestMode] = useState(false)
  const [testAnswers, setTestAnswers] = useState({})
  const [testResult, setTestResult] = useState(false)

  const lessons = curriculum[classNumber - 1] || []
  const lesson = lessons[selected]
  const questions = lessons.map(item => ({ q: item[3], a: item[4] }))
  const score = questions.filter(
    (q, i) => normalise(testAnswers[i]) === normalise(q.a)
  ).length

  function chooseClass(number) {
    setClassNumber(number)
    setSelected(0)
    setAnswers({})
    setChecked({})
    setTestMode(false)
    setTestAnswers({})
    setTestResult(false)
  }

  function chooseLesson(index) {
    setSelected(index)
    setTestMode(false)
    setChecked({})
  }

  return (
    <section className="page-container math-page">
      <span className="eyebrow">LÍNGUAS E COMUNICAÇÃO</span>
      <h1>Língua Portuguesa</h1>
      <p className="math-intro">
        Aprende a ler, escrever, interpretar e comunicar melhor, da 1.ª à 12.ª classe.
      </p>

      {classNumber === 0 ? (
        <>
          <div className="math-class-heading">
            <div>
              <span className="eyebrow">ENSINO PRIMÁRIO E SECUNDÁRIO</span>
              <h2>Escolhe a tua classe</h2>
              <p>Conteúdos de Língua Portuguesa</p>
            </div>
            <span className="math-progress">12 classes</span>
          </div>

          <div className="feature-grid">
            {classNames.map((name, index) => (
              <article className="feature-card" key={name}>
                <span className="eyebrow">PORTUGUÊS</span>
                <h3>{name}</h3>
                <p>Teoria, exemplos, exercícios e avaliação.</p>
                <button
                  className="math-topic active"
                  onClick={() => chooseClass(index + 1)}
                >
                  Entrar na classe
                </button>
              </article>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="math-class-heading">
            <div>
              <span className="eyebrow">LÍNGUA PORTUGUESA</span>
              <h2>{classNumber}.ª Classe</h2>
              <p>Unidades de aprendizagem</p>
            </div>
            <span className="math-progress">{lessons.length} unidades</span>
          </div>

          <button className="math-topic" onClick={() => chooseClass(0)}>
            ← Escolher outra classe
          </button>

          <div className="math-layout">
            <aside className="math-sidebar">
              <h3>Conteúdos</h3>

              {lessons.map((item, index) => (
                <button
                  type="button"
                  key={item[0]}
                  className={`math-topic ${selected === index && !testMode ? 'active' : ''}`}
                  onClick={() => chooseLesson(index)}
                >
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {item[0]}
                </button>
              ))}

              <button
                type="button"
                className={`math-topic math-test-link ${testMode ? 'active' : ''}`}
                onClick={() => setTestMode(true)}
              >
                <span>★</span> Teste de avaliação
              </button>
            </aside>

            <div className="math-content">
              {!testMode ? (
                <>
                  <span className="eyebrow">UNIDADE {selected + 1}</span>
                  <h2>{lesson[0]}</h2>
                  <p className="math-subtitle">
                    Língua Portuguesa — {classNumber}.ª Classe
                  </p>

                  <section className="math-section">
                    <h3>1. Teoria e explicação</h3>
                    <p>{lesson[1]}</p>
                  </section>

                  <section className="math-section">
                    <h3>2. Exemplo explicado</h3>
                    <p>{lesson[2]}</p>
                  </section>

                  <section className="math-section">
                    <h3>3. Exercícios práticos</h3>

                    {[3, 5].map((position, index) => (
                      <div key={position}>
                        <p><strong>{index + 1}. {lesson[position]}</strong></p>

                        <input
                          type="text"
                          value={answers[index] || ''}
                          placeholder="Escreve a tua resposta"
                          onChange={e => {
                            setAnswers(old => ({
                              ...old,
                              [index]: e.target.value
                            }))
                            setChecked(old => ({
                              ...old,
                              [index]: false
                            }))
                          }}
                        />

                        <button
                          type="button"
                          className="math-topic active"
                          onClick={() => setChecked(old => ({
                            ...old,
                            [index]: true
                          }))}
                        >
                          Verificar resposta
                        </button>

                        {checked[index] && (
                          <p>
                            {normalise(answers[index]) === normalise(lesson[position + 1])
                              ? 'Correcto! Muito bem.'
                              : `Ainda não está correcto. Resposta: ${lesson[position + 1]}`}
                          </p>
                        )}
                      </div>
                    ))}
                  </section>
                </>
              ) : (
                <>
                  <span className="eyebrow">AVALIAÇÃO</span>
                  <h2>Teste de Português</h2>
                  <p className="math-subtitle">
                    {classNumber}.ª Classe — responde às questões.
                  </p>

                  {questions.map((question, index) => (
                    <section className="math-section" key={index}>
                      <p><strong>{index + 1}. {question.q}</strong></p>
                      <input
                        type="text"
                        value={testAnswers[index] || ''}
                        placeholder="A tua resposta"
                        onChange={e => {
                          setTestAnswers(old => ({
                            ...old,
                            [index]: e.target.value
                          }))
                          setTestResult(false)
                        }}
                      />
                    </section>
                  ))}

                  <button
                    className="math-topic active"
                    onClick={() => setTestResult(true)}
                  >
                    Corrigir teste
                  </button>

                  {testResult && (
                    <section className="math-section">
                      <h3>Resultado: {score} / {questions.length}</h3>
                      <p>
                        {score === questions.length
                          ? 'Excelente! Respondeste correctamente a tudo.'
                          : 'Continua a estudar e tenta novamente.'}
                      </p>
                      <button
                        className="math-topic"
                        onClick={() => {
                          setTestAnswers({})
                          setTestResult(false)
                        }}
                      >
                        Repetir teste
                      </button>
                    </section>
                  )}
                </>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  )
}
