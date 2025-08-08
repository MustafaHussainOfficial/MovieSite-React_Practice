import { useState } from 'react'
import MovieCard from './MovieCard'
import NavBar from './NavBar'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/home.jsx'
import Favorites from './pages/favorites.jsx'

function App() {
 
  

  return (
    <>


    <NavBar />
    
    <main >
      <Routes>
        <Route path='/' element = {<Home />} />
        <Route path='/favorites' element = {<Favorites />} />
      </Routes>
    </main>
      
    </>
  )
}

export default App
