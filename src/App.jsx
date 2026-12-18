import Layout from "./components/Layout"
import { Routes, Route } from 'react-router'
import Home from "./components/Home"
import Search from "./components/Search"
import Preferred from "./components/Preferred"
import NotFound from "./components/NotFound"
import Artist from "./components/Artist"


function App() {


  return (

    <Routes>
      <Route element={<Layout />}>
        <Route path="artista/:nome" element={<Artist />} />
        <Route index element={<Home />} />
        <Route path="search" element={<Search />} />
        <Route path="preferred" element={<Preferred />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>


  )
}

export default App
