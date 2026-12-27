import { useState } from 'react'

import './App.css'
import Saluto from './components/Saluto'
import CardUtente from './components/CardUtente'
import MenuRistorante from './components/MenuRistorante'
import Termostato from './components/Termostato'
import CampoRicerca from './components/CampoRicerca'
import MessaggioSegreto from './components/MessaggioSegreto'
import AggiornaTitolo from './components/AggiornaTitolo'
import GalleriaFoto from './components/GalleriaFoto'
import ModuloContati from './components/ModuloContati'
import BlogApp from './components/BlogApp'

function App() {
  

  return (
    <>
      <Saluto title = "Benvenuto nel mio componente react"/>
      <CardUtente nome = 'Marco' email= 'marco@example.com' imgUrl = 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimg.freepik.com%2Fpremium-vector%2Fvector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9_719432-858.jpg&f=1&nofb=1&ipt=5f0eeb60ff5f1ab2d3af8043e5df8a0372dd691a946c45a3d1c32448f5232289&ipo=images'/>
      <MenuRistorante/>
      <Termostato/>
      <CampoRicerca/>
      <MessaggioSegreto/>
      <AggiornaTitolo/>
      <GalleriaFoto/>
      <ModuloContati/>
      <BlogApp/>
    </>
  )
}

export default App
