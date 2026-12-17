import { useState } from 'react'

const topics = [
  {
    title: 'Introdução à Música',
    theory: 'A música é uma forma de expressão artística organizada através de sons e silêncios. Pode transmitir ideias, sentimentos, contar histórias, acompanhar cerimónias, danças e diferentes actividades sociais. A voz humana e os instrumentos são fontes de produção musical.',
    sections: [
      {
        heading: 'O que é o som?',
        text: 'O som é produzido por vibrações que se propagam através de um meio, como o ar, e podem ser percebidas pelo ouvido. Na música, os sons são organizados de forma intencional.'
      },
      {
        heading: 'Som e silêncio',
        text: 'O silêncio também faz parte da música. Uma pausa permite interromper momentaneamente o som e contribui para a organização de uma composição.'
      },
      {
        heading: 'Música no quotidiano',
        text: 'Encontramos música em canções, cerimónias, celebrações, danças, manifestações culturais, rádio, televisão e outros contextos da vida social.'
      }
    ],
    example: 'Uma pessoa pode cantar uma melodia, acompanhar o canto com palmas e criar uma sequência musical usando sons e pausas.',
    activity: 'Escolhe uma canção que conheces. Identifica quem canta, que instrumentos ou sons acompanham a voz e em que momentos aparecem pausas.',
    questions: [
      'A música organiza principalmente...',
      'O silêncio na música...'
    ],
    options: [
      ['Sons e silêncios', 'Apenas imagens', 'Somente palavras escritas'],
      ['Não tem qualquer função', 'Também participa na organização musical', 'É sempre um erro']
    ],
    correct: [0, 1]
  },
  {
    title: 'Elementos da música',
    theory: 'Os elementos musicais são características que ajudam a construir e compreender uma obra. Entre os principais estão a melodia, o ritmo, a harmonia, a intensidade, o timbre e a altura do som.',
    sections: [
      {
        heading: 'Melodia',
        text: 'É uma sequência organizada de notas que percebemos como uma linha musical. É frequentemente a parte que conseguimos cantarolar ou assobiar.'
      },
      {
        heading: 'Ritmo',
        text: 'É a organização das durações dos sons e dos silêncios. Ajuda a criar movimento e regularidade numa música.'
      },
      {
        heading: 'Harmonia',
        text: 'Estuda a combinação de sons tocados simultaneamente. Os acordes são exemplos de combinações harmónicas.'
      },
      {
        heading: 'Altura, intensidade e timbre',
        text: 'A altura permite distinguir sons graves e agudos. A intensidade relaciona-se com sons fortes e fracos. O timbre permite reconhecer a fonte sonora, mesmo quando duas fontes produzem a mesma nota.'
      }
    ],
    example: 'Numa canção, a voz pode apresentar a melodia, a guitarra pode tocar acordes e a bateria pode marcar o ritmo.',
    activity: 'Ouve uma música e tenta identificar a melodia, o acompanhamento, os sons fortes e fracos e os diferentes timbres.',
    questions: [
      'A sequência de notas que podemos cantarolar é a...',
      'O timbre permite distinguir...'
    ],
    options: [
      ['Melodia', 'Intensidade', 'Pausa'],
      ['As fontes sonoras', 'Apenas a velocidade', 'O tamanho do instrumento']
    ],
    correct: [0, 0]
  },
  {
    title: 'Notas musicais',
    theory: 'Na música ocidental, utilizamos sete nomes fundamentais para as notas musicais: Dó, Ré, Mi, Fá, Sol, Lá e Si. Depois de Si, a sequência pode continuar num novo Dó, numa região mais aguda. As notas podem ser representadas na pauta musical.',
    sections: [
      {
        heading: 'As sete notas',
        text: 'A sequência fundamental é: Dó – Ré – Mi – Fá – Sol – Lá – Si. Esta sequência repete-se em diferentes alturas.'
      },
      {
        heading: 'Notas naturais e alterações',
        text: 'As notas naturais não apresentam sustenido ou bemol. O sustenido (#) eleva a nota um semitom e o bemol (b) baixa a nota um semitom, no sistema de afinação habitual.'
      },
      {
        heading: 'Escala musical',
        text: 'Uma escala é uma organização de notas por ordem de altura. A escala de Dó maior utiliza as notas Dó, Ré, Mi, Fá, Sol, Lá e Si, regressando ao Dó.'
      }
    ],
    example: 'Cantar lentamente Dó, Ré, Mi, Fá, Sol, Lá, Si e Dó ajuda a reconhecer a sequência das notas.',
    activity: 'Escreve as sete notas pela ordem correcta. Depois, canta a sequência lentamente, começando numa nota confortável para a tua voz.',
    questions: [
      'Quantos nomes fundamentais de notas existem nesta sequência?',
      'Qual é a nota que vem depois de Fá?'
    ],
    options: [
      ['Cinco', 'Sete', 'Dez'],
      ['Mi', 'Sol', 'Lá']
    ],
    correct: [1, 1]
  },
  {
    title: 'Ritmo e compasso',
    theory: 'O ritmo organiza a duração dos sons e dos silêncios. O compasso organiza os tempos em grupos regulares. A indicação de compasso aparece geralmente no início da pauta, através de dois números, um sobre o outro.',
    sections: [
      {
        heading: 'Pulso musical',
        text: 'O pulso é uma marcação regular que sentimos ao ouvir muitas músicas. Podemos acompanhá-lo batendo palmas ou marcando os pés.'
      },
      {
        heading: 'Duração das figuras',
        text: 'As figuras musicais indicam durações relativas. A semibreve, a mínima, a semínima e a colcheia são exemplos de figuras utilizadas na escrita musical.'
      },
      {
        heading: 'Compasso',
        text: 'O compasso agrupa os tempos. Num compasso 4/4, por exemplo, agrupam-se quatro tempos de referência de semínima. A barra de compasso separa um grupo do seguinte.'
      },
      {
        heading: 'Andamento',
        text: 'O andamento indica a velocidade de execução. Pode ser lento, moderado ou rápido. A indicação metronómica pode expressar o número de pulsações por minuto.'
      }
    ],
    example: 'Conta regularmente 1, 2, 3, 4 e repete. Experimenta bater palmas em cada número para sentir um pulso em quatro tempos.',
    activity: 'Marca quatro pulsações com palmas. Repete a sequência e deixa uma pausa na quarta pulsação. Observa como o silêncio também organiza o ritmo.',
    questions: [
      'O pulso musical é...',
      'Um compasso 4/4 agrupa...'
    ],
    options: [
      ['Uma marcação regular', 'Uma nota específica', 'O nome de um instrumento'],
      ['Dois tempos', 'Três tempos', 'Quatro tempos de referência de semínima']
    ],
    correct: [0, 2]
  },
  {
    title: 'Leitura de partituras',
    theory: 'Uma partitura é uma forma de registar música através de símbolos. A pauta musical tradicional tem cinco linhas e quatro espaços. As notas são colocadas nas linhas ou nos espaços, e a clave indica como interpretar essas posições.',
    sections: [
      {
        heading: 'A pauta musical',
        text: 'A pauta é formada por cinco linhas horizontais e quatro espaços. As linhas e os espaços são contados de baixo para cima.'
      },
      {
        heading: 'Clave',
        text: 'A clave é um sinal colocado no início da pauta. A clave de Sol indica a posição da nota Sol na segunda linha. A clave de Fá indica a posição da nota Fá na quarta linha.'
      },
      {
        heading: 'Figuras e pausas',
        text: 'As figuras representam a duração dos sons. As pausas representam períodos de silêncio com durações correspondentes.'
      },
      {
        heading: 'Leitura musical',
        text: 'Para ler uma partitura, identifica primeiro a clave, observa a posição das notas, reconhece as figuras rítmicas e acompanha a sequência respeitando as durações.'
      }
    ],
    example: 'Na clave de Sol, a segunda linha da pauta representa a nota Sol. A partir dessa referência, podemos identificar as outras posições.',
    activity: 'Desenha uma pauta com cinco linhas. Marca a clave de Sol e identifica a segunda linha, escrevendo nela a nota Sol.',
    questions: [
      'Quantas linhas tem a pauta musical tradicional?',
      'Na clave de Sol, a nota Sol encontra-se...'
    ],
    options: [
      ['Quatro', 'Cinco', 'Seis'],
      ['Na primeira linha', 'Na segunda linha', 'Na quinta linha']
    ],
    correct: [1, 1]
  },
  {
    title: 'Famílias de instrumentos',
    theory: 'Os instrumentos musicais podem ser agrupados de acordo com a forma como produzem o som. Existem classificações diferentes. Uma classificação comum distingue cordofones, aerofones, membranofones, idiofones e electrofones.',
    sections: [
      {
        heading: 'Cordofones',
        text: 'Produzem som principalmente através da vibração de cordas. Exemplos: guitarra, violino, viola e harpa.'
      },
      {
        heading: 'Aerofones',
        text: 'Produzem som através da vibração de uma coluna de ar. Exemplos: flauta, trompete, saxofone e clarinete.'
      },
      {
        heading: 'Membranofones',
        text: 'Produzem som através da vibração de uma membrana esticada. Muitos tambores pertencem a esta família.'
      },
      {
        heading: 'Idiofones',
        text: 'O próprio corpo do instrumento vibra para produzir som. Exemplos: xilofone, sino, maracas e reco-reco.'
      },
      {
        heading: 'Electrofones',
        text: 'Utilizam circuitos electrónicos para produzir ou transformar o som. Exemplos: sintetizadores electrónicos.'
      }
    ],
    example: 'Uma guitarra é um cordofone porque o som é produzido pela vibração das suas cordas. Um tambor é um membranofone porque a sua membrana vibra.',
    activity: 'Faz uma lista de cinco instrumentos que conheces. Identifica a família de cada um e explica como produz som.',
    questions: [
      'A guitarra pertence à família dos...',
      'O tambor tradicional é geralmente classificado como...'
    ],
    options: [
      ['Aerofones', 'Cordofones', 'Idiofones'],
      ['Membranofones', 'Cordofones', 'Electrofones']
    ],
    correct: [1, 0]
  },
  {
    title: 'Composição musical',
    theory: 'Composição musical é o processo de criar e organizar elementos musicais para formar uma obra. Pode envolver uma melodia, um ritmo, uma harmonia, uma estrutura e escolhas de instrumentos ou vozes.',
    sections: [
      {
        heading: 'Ideia musical',
        text: 'Uma composição pode começar com uma pequena sequência de notas, um padrão rítmico, uma frase cantada ou uma ideia sonora.'
      },
      {
        heading: 'Repetição e variação',
        text: 'A repetição ajuda a criar reconhecimento. A variação introduz mudanças numa ideia musical, mantendo alguma relação com o material inicial.'
      },
      {
        heading: 'Estrutura',
        text: 'Uma música pode ser organizada em introdução, estrofe, refrão, ponte e final. Nem todas as composições utilizam necessariamente estas partes.'
      },
      {
        heading: 'Criação e revisão',
        text: 'Depois de criar uma ideia, é importante ouvi-la, verificar se existe coerência e fazer alterações quando necessário.'
      }
    ],
    example: 'Cria uma sequência curta de palmas, repete-a duas vezes e muda o final na terceira repetição. Essa alteração é uma forma simples de variação.',
    activity: 'Cria um padrão rítmico de quatro tempos. Repete-o duas vezes e inventa uma pequena mudança para a terceira repetição.',
    questions: [
      'Compor música significa...',
      'A variação musical consiste em...'
    ],
    options: [
      ['Organizar ideias e elementos musicais', 'Apenas ouvir música', 'Somente copiar letras'],
      ['Introduzir mudanças numa ideia musical', 'Eliminar todo o ritmo', 'Tocar sempre em silêncio']
    ],
    correct: [0, 0]
  },
  {
    title: 'História da Música',
    theory: 'A História da Música estuda como as práticas musicais se desenvolveram em diferentes sociedades e épocas. Investiga instrumentos, formas de cantar, dançar, compor, registar e transmitir música. Para estudar este tema com rigor, é importante consultar documentos, registos sonoros, estudos e fontes culturais fiáveis.',
    sections: [
      {
        heading: 'Música e sociedade',
        text: 'A música está ligada à vida social. Pode acompanhar celebrações, rituais, trabalho, educação, entretenimento e momentos de memória colectiva.'
      },
      {
        heading: 'Tradições musicais',
        text: 'Diferentes comunidades desenvolvem práticas musicais próprias. Estas podem ser transmitidas oralmente, por aprendizagem prática, por escrita musical ou por gravações.'
      },
      {
        heading: 'Transformações ao longo do tempo',
        text: 'Os instrumentos, as tecnologias de gravação, os meios de comunicação e os contextos sociais influenciam a criação e a divulgação da música.'
      },
      {
        heading: 'Música em Moçambique',
        text: 'Moçambique possui diversas expressões musicais associadas a diferentes comunidades e regiões. O estudo deve considerar os contextos culturais, os instrumentos, as línguas, as danças e as fontes que documentam cada tradição.'
      },
      {
        heading: 'Pesquisa histórica responsável',
        text: 'Ao pesquisar uma tradição ou género musical, identifica a fonte, o autor, a data da publicação e o contexto. Distingue factos documentados de opiniões e interpretações.'
      }
    ],
    example: 'Ao estudar uma expressão musical de uma comunidade moçambicana, procura saber em que contexto é praticada, que instrumentos são utilizados e como é transmitida entre gerações.',
    activity: 'Escolhe uma expressão musical de Moçambique. Regista o nome, a comunidade ou região associada, os instrumentos, a função social e as fontes consultadas.',
    questions: [
      'A História da Música procura estudar...',
      'Uma pesquisa histórica responsável deve...'
    ],
    options: [
      ['A música em diferentes sociedades e épocas', 'Apenas músicas actuais', 'Somente os nomes das notas'],
      ['Consultar e identificar fontes', 'Inventar datas', 'Ignorar o contexto cultural']
    ],
    correct: [0, 0]
  }
]

function MusicIllustration({ topic }) {
  if (topic === 'Notas musicais' || topic === 'Leitura de partituras') {
    return (
      <div className="music-visual">
        <strong>Representação musical</strong>
        <svg viewBox="0 0 620 150" role="img" aria-label="Pauta musical com notas">
          {[35, 55, 75, 95, 115].map(y => (
            <line key={y} x1="35" y1={y} x2="585" y2={y}
              stroke="#786b5e" strokeWidth="1.5" />
          ))}
          <text x="48" y="103" fontSize="67" fill="#754c32">𝄞</text>
          {[130, 195, 260, 325, 390, 455, 520].map((x, i) => (
            <g key={x}>
              <ellipse cx={x} cy={[95, 85, 75, 65, 55, 45, 35][i]}
                rx="9" ry="6" fill="#493b30"
                transform={`rotate(-18 ${x} ${[95, 85, 75, 65, 55, 45, 35][i]})`} />
              <line x1={x + 8} y1={[95, 85, 75, 65, 55, 45, 35][i]}
                x2={x + 8} y2={[50, 40, 30, 20, 10, 10, 10][i]}
                stroke="#493b30" strokeWidth="2" />
            </g>
          ))}
        </svg>
        <p className="music-muted">
          A pauta tem cinco linhas. A posição das notas indica a sua altura.
        </p>
      </div>
    )
  }

  if (topic === 'Ritmo e compasso') {
    return (
      <div className="music-visual">
        <strong>Exemplo de pulso em quatro tempos</strong>
        <div className="music-beats">
          {[1, 2, 3, 4].map(number => (
            <div key={number}>
              <span>{number}</span>
              <strong>●</strong>
              <small>Palma</small>
            </div>
          ))}
        </div>
        <p className="music-muted">Conta: 1 – 2 – 3 – 4. Repete com regularidade.</p>
      </div>
    )
  }

  if (topic === 'Famílias de instrumentos') {
    return (
      <div className="music-visual">
        <strong>Instrumentos e produção sonora</strong>
        <div className="music-instruments">
          <div><span>🎸</span><b>Cordofones</b><small>Cordas vibram</small></div>
          <div><span>🎺</span><b>Aerofones</b><small>Ar vibra</small></div>
          <div><span>🥁</span><b>Membranofones</b><small>Membrana vibra</small></div>
          <div><span>🔔</span><b>Idiofones</b><small>Corpo vibra</small></div>
          <div><span>🎹</span><b>Electrofones</b><small>Circuitos electrónicos</small></div>
        </div>
      </div>
    )
  }

  if (topic === 'Elementos da música') {
    return (
      <div className="music-visual">
        <strong>Elementos musicais</strong>
        <div className="music-elements">
          {['Melodia', 'Ritmo', 'Harmonia', 'Timbre', 'Altura', 'Intensidade'].map(item => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="music-visual">
      <strong>Aprender música na prática</strong>
      <div className="music-symbols">
        <span>♪</span><span>♫</span><span>♬</span><span>𝄞</span>
      </div>
      <p className="music-muted">
        Observa, escuta, experimenta e cria. A aprendizagem musical combina
        conhecimento e prática.
      </p>
    </div>
  )
}

export default function Music() {
  const [selected, setSelected] = useState(0)
  const [answers, setAnswers] = useState({})
  const [corrected, setCorrected] = useState(false)
  const [notes, setNotes] = useState({})

  const topic = topics[selected]

  const score = topic.correct.reduce(
    (total, answer, index) =>
      total + (answers[index] === answer ? 1 : 0),
    0
  )

  function selectTopic(index) {
    setSelected(index)
    setAnswers({})
    setCorrected(false)
  }

  return (
    <section className="page-container music-page">
      <style>{`
        .music-page { color: #29251f; }
        .music-hero {
          background: linear-gradient(135deg,#29231e,#65432e);
          color: white; padding: 30px 23px;
          border-radius: 19px; margin-bottom: 25px;
        }
        .music-hero .eyebrow { color: #e7bd86; }
        .music-hero h1 { font-size: clamp(30px,5vw,43px); margin: 10px 0; }
        .music-hero p { color: #f0e5d9; line-height: 1.7; max-width: 700px; }
        .music-heading { margin: 25px 0 15px; }
        .music-heading h2 { font-size: 22px; margin-bottom: 7px; }
        .music-muted { color: #746d64; font-size: 13px; line-height: 1.7; }
        .music-topic-grid {
          display: grid; grid-template-columns: repeat(2,minmax(0,1fr));
          gap: 11px;
        }
        .music-topic {
          text-align: left; border: 1px solid #e6ddd2;
          background: white; padding: 15px; border-radius: 12px;
          color: #493b30; cursor: pointer; min-height: 82px;
        }
        .music-topic.active { border: 2px solid #805536; background: #f8f1e8; }
        .music-topic small {
          display: block; color: #a36c39; font-weight: 800;
          font-size: 10px; margin-bottom: 7px;
        }
        .music-topic strong { font-size: 14px; }
        .music-lesson {
          background: white; border: 1px solid #e9e0d6;
          border-radius: 15px; padding: 20px; margin-top: 22px;
        }
        .music-label {
          font-size: 10px; font-weight: 800; letter-spacing: 1px;
          color: #a36c39;
        }
        .music-lesson h2 { font-size: 25px; margin: 8px 0 15px; }
        .music-lesson h3 { font-size: 17px; margin: 22px 0 8px; }
        .music-lesson p { line-height: 1.8; }
        .music-subsection {
          padding: 12px 0; border-bottom: 1px solid #eee8e0;
        }
        .music-subsection strong { color: #63462f; }
        .music-visual {
          background: #f8f3ec; border: 1px solid #e9dfd2;
          border-radius: 13px; padding: 16px; margin: 19px 0;
          overflow: hidden;
        }
        .music-visual > strong { display: block; margin-bottom: 13px; }
        .music-visual svg { width: 100%; height: auto; }
        .music-beats {
          display: grid; grid-template-columns: repeat(4,1fr);
          gap: 8px; text-align: center;
        }
        .music-beats div {
          background: white; border-radius: 10px; padding: 12px 3px;
        }
        .music-beats span,.music-beats strong,.music-beats small { display: block; }
        .music-beats strong { font-size: 25px; color: #865b39; }
        .music-beats small { font-size: 11px; color: #746d64; }
        .music-instruments {
          display: grid; grid-template-columns: repeat(3,1fr); gap: 9px;
        }
        .music-instruments div {
          background: white; border-radius: 10px; padding: 12px 5px;
          text-align: center;
        }
        .music-instruments span,.music-instruments b,.music-instruments small {
          display: block;
        }
        .music-instruments span { font-size: 27px; }
        .music-instruments b { font-size: 12px; margin: 5px 0; }
        .music-instruments small { font-size: 10px; color: #746d64; }
        .music-elements {
          display: flex; flex-wrap: wrap; gap: 8px;
        }
        .music-elements span {
          background: white; border: 1px solid #e8ddd0;
          border-radius: 20px; padding: 9px 13px; font-size: 13px;
        }
        .music-symbols {
          display: flex; justify-content: space-around;
          align-items: center; font-size: 45px; color: #805536;
        }
        .music-example {
          background: #f2f5ed; border-left: 4px solid #78906a;
          padding: 14px; border-radius: 8px; margin: 16px 0;
        }
        .music-activity {
          background: #f8f3ec; padding: 16px; border-radius: 12px;
          margin: 20px 0;
        }
        .music-activity textarea {
          width: 100%; min-height: 90px; padding: 11px;
          border: 1px solid #d8d0c5; border-radius: 9px;
          box-sizing: border-box; font: inherit; margin-top: 9px;
          background: white; color: #29251f;
        }
        .music-question {
          padding: 14px 0; border-bottom: 1px solid #eee8e0;
        }
        .music-option {
          display: block; padding: 10px; border: 1px solid #e8dfd5;
          border-radius: 9px; margin-top: 7px; cursor: pointer;
          font-size: 14px;
        }
        .music-option input { margin-right: 8px; }
        .music-button {
          background: #754c32; color: white; border: 0;
          border-radius: 9px; padding: 11px 16px;
          font-weight: 700; margin: 12px 7px 0 0; cursor: pointer;
        }
        .music-button:disabled { opacity: .4; cursor: not-allowed; }
        .music-secondary { background: #eee7de; color: #493b30; }
        .music-result {
          background: #f2f5ed; padding: 13px;
          border-radius: 9px; margin-top: 13px;
        }
        @media(max-width:520px) {
          .music-topic-grid { grid-template-columns: 1fr; }
          .music-instruments { grid-template-columns: repeat(2,1fr); }
          .music-hero { padding: 23px 17px; }
          .music-lesson { padding: 15px; }
        }
      `}</style>

      <div className="music-hero">
        <span className="eyebrow">APRENDEJÁ • EXPRESSÃO MUSICAL</span>
        <h1>Música</h1>
        <p>
          Descobre a linguagem dos sons. Aprende os fundamentos musicais,
          reconhece instrumentos, interpreta partituras e experimenta criar
          as tuas próprias ideias musicais.
        </p>
      </div>

      <div className="music-heading">
        <h2>Conteúdos de aprendizagem</h2>
        <p className="music-muted">
          Escolhe um dos oito tópicos para estudar a matéria e realizar
          actividades práticas.
        </p>
      </div>

      <div className="music-topic-grid">
        {topics.map((item, index) => (
          <button
            key={item.title}
            className={`music-topic ${selected === index ? 'active' : ''}`}
            onClick={() => selectTopic(index)}
          >
            <small>TÓPICO {index + 1}</small>
            <strong>{item.title}</strong>
          </button>
        ))}
      </div>

      <article className="music-lesson">
        <span className="music-label">TÓPICO {selected + 1} • APRENDIZAGEM</span>
        <h2>{topic.title}</h2>

        <h3>1. Explicação</h3>
        <p>{topic.theory}</p>

        {topic.sections.map((section, index) => (
          <div className="music-subsection" key={section.heading}>
            <h3>{index + 2}. {section.heading}</h3>
            <p>{section.text}</p>
          </div>
        ))}

        <MusicIllustration topic={topic.title} />

        <div className="music-example">
          <strong>Exemplo</strong>
          <p>{topic.example}</p>
        </div>

        <div className="music-activity">
          <span className="music-label">ACTIVIDADE PRÁTICA</span>
          <h3>Experimenta o que aprendeste</h3>
          <p>{topic.activity}</p>
          <textarea
            value={notes[selected] || ''}
            onChange={event => setNotes(previous => ({
              ...previous,
              [selected]: event.target.value
            }))}
            placeholder="Regista aqui as tuas observações e descobertas..."
          />
        </div>

        <div>
          <span className="music-label">VERIFICA OS TEUS CONHECIMENTOS</span>
          <h3>Exercício de compreensão</h3>

          {topic.questions.map((question, index) => (
            <div className="music-question" key={question}>
              <strong>{index + 1}. {question}</strong>
              {topic.options[index].map((option, optionIndex) => (
                <label className="music-option" key={option}>
                  <input
                    type="radio"
                    name={`music-${selected}-${index}`}
                    checked={answers[index] === optionIndex}
                    onChange={() => {
                      setAnswers(previous => ({
                        ...previous,
                        [index]: optionIndex
                      }))
                      setCorrected(false)
                    }}
                  />
                  {option}
                </label>
              ))}
              {corrected && (
                <p className="music-muted">
                  {answers[index] === topic.correct[index]
                    ? 'Resposta correcta.'
                    : `Resposta correcta: ${topic.options[index][topic.correct[index]]}.`}
                </p>
              )}
            </div>
          ))}

          <button
            className="music-button"
            disabled={Object.keys(answers).length !== topic.questions.length}
            onClick={() => setCorrected(true)}
          >
            Corrigir exercício
          </button>

          <button
            className="music-button music-secondary"
            onClick={() => {
              setAnswers({})
              setCorrected(false)
            }}
          >
            Recomeçar
          </button>

          {corrected && (
            <div className="music-result">
              <strong>Resultado: {score} de {topic.questions.length} respostas correctas.</strong>
              <p>
                {score === topic.questions.length
                  ? 'Excelente! Demonstraste compreensão deste tópico.'
                  : 'Revê a matéria e tenta novamente.'}
              </p>
            </div>
          )}
        </div>

        <div>
          <button
            className="music-button music-secondary"
            disabled={selected === 0}
            onClick={() => selectTopic(selected - 1)}
          >
            Tópico anterior
          </button>
          <button
            className="music-button"
            disabled={selected === topics.length - 1}
            onClick={() => selectTopic(selected + 1)}
          >
            Próximo tópico
          </button>
        </div>
      </article>

      <div className="music-heading">
        <h2>Aprender música é praticar</h2>
        <p className="music-muted">
          Escuta com atenção, experimenta os sons, acompanha os ritmos,
          observa as notas e desenvolve a tua criatividade musical.
        </p>
      </div>
    </section>
  )
}
