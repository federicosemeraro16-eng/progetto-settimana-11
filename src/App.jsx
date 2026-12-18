import Layout from "./components/Layout"
import { Routes, Route} from 'react-router'
import Home from "./components/Home"
import Search from "./components/Search"
import Preferred from "./components/Preferred"
import NotFound from "./components/NotFound"


function App() {


  return (
    
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="search" element={<Search />} />
          <Route path="preferred" element={<Preferred />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
  
    
  )
}

export default App
