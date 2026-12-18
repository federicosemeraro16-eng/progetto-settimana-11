import Layout from "./components/Layout"
import { Routes, Route} from 'react-router'
import Home from "./components/Home"
import Search from "./components/Search"
import Preferred from "./components/Preferred"


function App() {


  return (
    
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="search" element={<Search />} />
          <Route path="preferred" element={<Preferred />} />
          <Route path="*" element={<h2>Pagina non trovata</h2>} />
        </Route>
      </Routes>
  
    
  )
}

export default App
