import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'

const curriculum = {
  3: {
    units: [
      ['Números naturais', 'Leitura, escrita e comparação de números.', 'O número 345 tem 3 centenas, 4 dezenas e 5 unidades.', '345 = 300 + 40 + 5', 'Quantas centenas tem 582?', '5', 'Decompõe 234.', '200 + 30 + 4'],
      ['Operações fundamentais', 'A multiplicação representa adições repetidas.', '4 × 3 = 12', '5 × 2 = 10', 'Quanto é 6 × 4?', '24', 'Quanto é 30 ÷ 5?', '6'],
      ['Grandezas e medidas', 'O metro mede comprimento e o litro mede capacidade.', '1 m = 100 cm', '1 L representa um litro.', 'Quantos centímetros tem 2 metros?', '200', 'Qual é a unidade de massa?', 'kg']
    ]
  },
  4: {
    units: [
      ['Números e operações', 'Trabalhamos números naturais e operações com números maiores.', '245 + 132 = 377', '500 − 275 = 225', 'Quanto é 325 + 125?', '450', 'Quanto é 700 − 350?', '350'],
      ['Multiplicação e divisão', 'A multiplicação e a divisão ajudam a resolver problemas de quantidades.', '24 × 3 = 72', '84 ÷ 4 = 21', 'Quanto é 12 × 5?', '60', 'Quanto é 96 ÷ 8?', '12'],
      ['Geometria e medidas', 'Os polígonos são figuras planas formadas por segmentos de recta.', 'Um triângulo tem 3 lados.', 'Um quadrado tem 4 lados iguais.', 'Quantos lados tem um pentágono?', '5', 'Quantos lados tem um hexágono?', '6']
    ]
  },
  5: {
    units: [
      ['Números naturais e decimais', 'Os números decimais representam partes de uma unidade.', '2,5 = 2 unidades e 5 décimas.', '3,75 tem 3 unidades e 75 centésimas.', 'Quanto é 2,5 + 1,5?', '4', 'Qual é maior: 0,8 ou 0,5?', '0,8'],
      ['Fracções', 'Uma fracção representa partes iguais de um todo.', '1/2 representa metade.', '3/4 representa três de quatro partes.', 'Quanto é 1/2 de 10?', '5', 'Quantas partes tem o denominador de 3/5?', '5'],
      ['Medidas e geometria', 'O perímetro é a soma dos lados de uma figura.', 'Quadrado de lado 4 cm: perímetro 16 cm.', 'Rectângulo 5 cm por 3 cm: perímetro 16 cm.', 'Perímetro de um quadrado de lado 6 cm?', '24', 'Qual é a unidade de área?', 'm2']
    ]
  },
  6: {
    units: [
      ['Números inteiros e operações', 'Os números inteiros incluem números positivos, negativos e zero.', '−3 é menor que 2.', '−2 + 5 = 3', 'Quanto é −4 + 7?', '3', 'Qual é maior: −1 ou −5?', '−1'],
      ['Fracções e percentagens', 'A percentagem representa uma quantidade em cada 100.', '50% = 50/100 = 1/2.', '25% de 200 = 50.', 'Quanto é 10% de 300?', '30', 'Quanto é 50% de 80?', '40'],
      ['Geometria', 'A área mede a superfície de uma figura.', 'Área do rectângulo = comprimento × largura.', '5 × 4 = 20 cm2.', 'Área de um rectângulo 6 por 3?', '18', 'Quantos graus tem um ângulo recto?', '90']
    ]
  },
  7: {
    units: [
      ['Números racionais', 'Os números racionais podem ser escritos como fracções.', '1/2 = 0,5.', '3/4 = 0,75.', 'Escreve 1/4 em decimal.', '0,25', 'Quanto é 1/2 + 1/2?', '1'],
      ['Proporcionalidade e percentagem', 'Duas grandezas são directamente proporcionais quando variam na mesma razão.', 'Se 2 cadernos custam 40 MT, 4 custam 80 MT.', '20% de 150 = 30.', '10% de 200?', '20', 'Se 3 livros custam 90 MT, quanto custa 1?', '30'],
      ['Álgebra e geometria', 'Uma expressão algébrica utiliza números e letras.', 'x + 3 = 8, então x = 5.', '2x = 12, então x = 6.', 'Resolve x + 4 = 10.', '6', 'Resolve 3x = 15.', '5']
    ]
  },
  8: {
    units: [
      ['Potências e raízes', 'Uma potência representa uma multiplicação repetida.', '2³ = 2 × 2 × 2 = 8.', '√25 = 5.', 'Quanto é 3²?', '9', 'Qual é a raiz quadrada de 64?', '8'],
      ['Equações e funções', 'Uma equação é uma igualdade com uma ou mais incógnitas.', '2x + 2 = 10, logo x = 4.', '5x = 25, logo x = 5.', 'Resolve 2x = 18.', '9', 'Resolve x − 7 = 3.', '10'],
      ['Geometria e estatística', 'A média aritmética é a soma dos valores dividida pelo número de valores.', 'Média de 2, 4 e 6 = 4.', 'Um triângulo tem soma dos ângulos internos de 180°.', 'Média de 3, 5 e 7?', '5', 'Soma dos ângulos de um triângulo?', '180']
    ]
  },
  9: {
    units: [
      ['Números reais', 'Os números reais incluem racionais e irracionais.', '√2 é irracional.', '√49 = 7.', 'Qual é a raiz quadrada de 121?', '11', '√3 é racional ou irracional?', 'irracional'],
      ['Equações e sistemas', 'Uma equação do primeiro grau tem incógnita de expoente 1.', '3x + 6 = 15, então x = 3.', '2x − 4 = 8, então x = 6.', 'Resolve 4x = 28.', '7', 'Resolve x + 9 = 20.', '11'],
      ['Geometria e trigonometria', 'O teorema de Pitágoras aplica-se a triângulos rectângulos.', '3² + 4² = 5².', 'A hipotenusa é o maior lado do triângulo rectângulo.', 'Quanto é 3² + 4²?', '25', 'Qual é o lado oposto ao ângulo recto?', 'hipotenusa']
    ]
  },
  10: {
    units: [
      ['Funções', 'Uma função associa cada valor de entrada a um único valor de saída.', 'Se f(x) = 2x, então f(3) = 6.', 'Se f(x) = x + 4, então f(2) = 6.', 'Se f(x) = 3x, calcula f(4).', '12', 'Se f(x) = x + 5, calcula f(3).', '8'],
      ['Trigonometria', 'Seno, cosseno e tangente relacionam ângulos e lados de triângulos rectângulos.', 'sen 30° = 0,5.', 'cos 60° = 0,5.', 'Quanto é sen 30°?', '0,5', 'Quanto é cos 60°?', '0,5'],
      ['Estatística e geometria', 'A mediana é o valor central de uma lista ordenada.', 'Na lista 2, 4, 6, a mediana é 4.', 'A área do círculo é πr².', 'Mediana de 3, 5, 7?', '5', 'Área de um círculo de raio 2?', '4pi']
    ]
  },
  11: {
    units: [
      ['Funções e sucessões', 'Uma sucessão é uma sequência ordenada de números.', '2, 4, 6, 8 aumenta de 2 em 2.', 'Numa função linear f(x)=3x, f(2)=6.', 'Qual é o próximo termo: 5, 10, 15?', '20', 'Calcula f(3) se f(x)=2x.', '6'],
      ['Trigonometria e geometria analítica', 'A trigonometria estuda relações entre ângulos e lados.', 'sen²x + cos²x = 1.', 'A distância entre pontos pode ser calculada pelo teorema de Pitágoras.', 'Quanto é sen²x + cos²x?', '1', 'Qual é a distância entre (0,0) e (3,4)?', '5'],
      ['Probabilidade e estatística', 'A probabilidade mede a possibilidade de um acontecimento.', 'Ao lançar uma moeda, a probabilidade de sair cara é 1/2.', 'A média é a soma dividida pela quantidade.', 'Probabilidade de obter 6 num dado justo?', '1/6', 'Média de 4, 6 e 8?', '6']
    ]
  },
  12: {
    units: [
      ['Limites e continuidade', 'O limite descreve o valor para o qual uma função tende.', 'Quando x se aproxima de 2 em f(x)=x+1, o limite é 3.', 'Uma função contínua não apresenta interrupção no ponto considerado.', 'Limite de x+2 quando x tende para 3?', '5', 'Limite de 2x quando x tende para 4?', '8'],
      ['Derivadas e aplicações', 'A derivada representa a taxa de variação instantânea de uma função.', 'Se f(x)=x², então f\\u0027(x)=2x.', 'A derivada de 3x é 3.', 'Derivada de x² em x=3?', '6', 'Derivada de 5x?', '5'],
      ['Probabilidade, estatística e revisão', 'A variância mede a dispersão dos valores em relação à média.', 'A probabilidade varia entre 0 e 1.', 'A média de 2, 4 e 6 é 4.', 'Média de 5, 10 e 15?', '10', 'Probabilidade de um evento impossível?', '0']
    ]
  }
}

export default function MathematicsOther() {
  const { classNumber } = useParams()
  const data = curriculum[classNumber]
  const [unitIndex, setUnitIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState({})

  if (!data) return <section className="page-container"><h1>Classe em preparação</h1><Link to="/disciplinas/matematica">Voltar</Link></section>

  const unit = data.units[unitIndex]
  const exercises = [
    [unit[4], unit[5]],
    [unit[6], unit[7]]
  ]

  return (
    <section className="page-container math-class">
      <span className="eyebrow">APRENDEJÁ • MATEMÁTICA</span>
      <h1>Matemática — {classNumber}.ª Classe</h1>
      <p>Estuda a matéria, acompanha os exemplos e pratica os exercícios.</p>
      <p><Link to="/disciplinas/matematica">← Escolher outra classe</Link></p>

      <h2>Unidades de aprendizagem</h2>
      <div className="math-unit-list">
        {data.units.map((item, index) => (
          <button key={item[0]} className={unitIndex === index ? 'active' : ''} onClick={() => { setUnitIndex(index); setChecked({}) }}>
            {index + 1}. {item[0]}
          </button>
        ))}
      </div>

      <article className="math-lesson">
        <h2>{unit[0]}</h2>
        <h3>Teoria</h3>
        <p>{unit[1]}</p>
        <h3>Exemplos resolvidos</h3>
        <p>{unit[2]}</p>
        <p>{unit[3]}</p>
        <h3>Exercícios práticos</h3>
        {exercises.map((exercise, index) => (
          <div className="math-exercise" key={index}>
            <p><strong>{index + 1}. {exercise[0]}</strong></p>
            <input value={answers[`${unitIndex}-${index}`] || ''} onChange={e => { setAnswers(old => ({ ...old, [`${unitIndex}-${index}`]: e.target.value })); setChecked(old => ({ ...old, [`${unitIndex}-${index}`]: undefined })) }} placeholder="Escreve a tua resposta" />
            <button onClick={() => setChecked(old => ({ ...old, [`${unitIndex}-${index}`]: String(answers[`${unitIndex}-${index}`] || '').trim().toLowerCase() === exercise[1].toLowerCase() }))}>Verificar resposta</button>
            {checked[`${unitIndex}-${index}`] === true && <p className="math-correct">Resposta correcta!</p>}
            {checked[`${unitIndex}-${index}`] === false && <p className="math-wrong">Tenta novamente.</p>}
          </div>
        ))}
      </article>
    </section>
  )
}
