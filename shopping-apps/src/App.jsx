import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Bagstore from './components/Bagstore'
import Laptopstore from './components/Laptopstore'
import Shoestore from './components/Shoestore'
import Car from './components/Car'
import Home from './components/Home'
import NavBar from './components/NavBar'


function App() {

  return (
    <>
     <BrowserRouter>
        <NavBar />
          <Routes>
            <Route path="/bag" element={<Bagstore/>} />
            <Route path="/lap" element={<Laptopstore/>} />
            <Route path="/shoe" element={<Shoestore/>} />
            <Route path="/car" element={<Car/>} />
            <Route path="/" element={<Home/>}/>
          </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
