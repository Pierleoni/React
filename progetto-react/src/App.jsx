// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
import AggiornaTitolo from "./components/Esercizi Agosto/AggiornaTitolo"
import MenuRistorante from "./components/Esercizi Agosto/MenuRistorante"
import Termostato from "./components/Esercizi Agosto/Termostato"
import CampoRicerca from './components/Esercizi Agosto/CampoRicerca'
import MessaggioSegreto from './components/Esercizi Agosto/MessaggioSegreto'
import ModuloContatti from './components/Esercizi Agosto/ModuloContatti'
import GuineaPigsContainers from './components/codecademy/ProggrammingPatterns/container/GuineaPigsContainers'
import StyleDemo from './components/codecademy/Lo styling in React/StyleDemo'
import UseRefComponent from './components/codecademy/useRef/UseRefComponent'
import UseState, { AnotherCount, LastCounter, ToogleButton, UsingUseRef } from './components/codecademy/useRef/useRefVsUseState'
import Product from './components/codecademy/useRef/Product'
import LoginPage from './components/codecademy/useRef/LoginPage'
import CounterWithState from './ReactChallenge/1.Counter/CounterWithState'
import CounterWithoutState from './ReactChallenge/1.Counter/CounterWithoutState'
import Chronometer from './ReactChallenge/07 Choronometer/Chronometer'




function App() {
  // const [count, setCount] = useState(0)
  return (
    <>
      <MenuRistorante />
      <Termostato></Termostato>
      <CampoRicerca /><br />
      <MessaggioSegreto/><br />
      <ModuloContatti/>
      <br /><AggiornaTitolo />

      <GuineaPigsContainers/>
      <StyleDemo />
      <br />
      <br /><UseRefComponent />
      <br /><UseState/>
      <br /><UsingUseRef/>
      <br /><ToogleButton/>
      <br /><AnotherCount/>
      <br /><LastCounter/>
      <br /><Product/>
      <br /><LoginPage/>
      <br /><CounterWithState/>
      <br /><CounterWithoutState/>
      <br /><Chronometer/>
      
    </>
  )
}

export default App
