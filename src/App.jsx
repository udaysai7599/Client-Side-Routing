import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useState, useEffect } from "react"

import Home from "./pages/Home"
import About from "./pages/About"

import DirectorContainer from "./pages/DirectorContainer"
import DirectorList from "./pages/DirectorList"
import DirectorCard from "./pages/DirectorCard"
import DirectorForm from "./pages/DirectorForm"
import MovieCard from "./pages/MovieCard"
import MovieForm from "./pages/MovieForm"

const App = () => {
  const [directors, setDirectors] = useState([])

  useEffect(() => {
    fetch("/directors")
      .then(res => res.json())
      .then(data => setDirectors(data))
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        <Route path="/directors" element={<DirectorContainer directors={directors} />}>
          <Route index element={<DirectorList directors={directors} />} />
          <Route path="new" element={<DirectorForm />} />
          <Route path=":directorId" element={<DirectorCard directors={directors} />}>
            <Route path="movies/new" element={<MovieForm directors={directors} />} />
            <Route path="movies/:movieId" element={<MovieCard directors={directors} />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
