import { BrowserRouter, Routes, Route } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'

import Home from './pages/Home'
import About from './pages/About'
import Author from './pages/Author'
import Subjects from './pages/Subjects'
import Levels from './pages/Levels'
import Classes from './pages/Classes'

import Chemistry from './pages/Chemistry'
import Mathematics from './pages/Mathematics'
import MathematicsSecond from './pages/MathematicsSecond'
import MathematicsClasses from './pages/MathematicsClasses'
import MathematicsOther from './pages/MathematicsOther'
import Portuguese from './pages/Portuguese'
import Informatics from './pages/Informatics'
import VisualArts from './pages/VisualArts'
import Music from './pages/Music'

import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Challenge from './pages/Challenge'
import Premium from './pages/Premium'

function NotFound() {
  return (
    <section className="page-container">
      <h1>Página não encontrada</h1>
      <p>O endereço que procuras não existe.</p>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/autor" element={<Author />} />

          <Route path="/disciplinas" element={<Subjects />} />
          <Route path="/niveis" element={<Levels />} />
          <Route path="/niveis/:level" element={<Classes />} />
          <Route path="/disciplinas/quimica" element={<Chemistry />} />
          <Route path="/disciplinas/matematica/1" element={<Mathematics />} />
          <Route path="/disciplinas/matematica/2" element={<MathematicsSecond />} />
          <Route path="/disciplinas/matematica/:classNumber" element={<MathematicsOther />} />
          <Route path="/disciplinas/matematica" element={<MathematicsClasses />} />
          <Route path="/disciplinas/portugues" element={<Portuguese />} />
          <Route path="/disciplinas/informatica" element={<Informatics />} />
          <Route path="/disciplinas/artes-visuais" element={<VisualArts />} />
          <Route path="/disciplinas/musica" element={<Music />} />

          <Route path="/entrar" element={<Login />} />
          <Route path="/registar" element={<Register />} />
          <Route path="/conta" element={<Dashboard />} />
          <Route path="/desafio" element={<Challenge />} />
          <Route path="/premium" element={<Premium />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
