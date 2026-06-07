import './App.css'
import { BrowserRouter } from "react-router-dom";
import { Routes, Route } from "react-router-dom";
import Navbar from './Component/Navbar';
import Home from './Pages/Home';
import Courses from './Pages/Courses'
import About from './Pages/About';
import Contact from './Pages/Contact';



function App() {


  return (
    <>
    <BrowserRouter>
      <Navbar />
        <Routes>
            <Route path='/' element= {<Home />} />
            <Route path='/courses' element= {<Courses />} />
            <Route path='/about' element= {<About />} />
            <Route path='/contact' element= {<Contact />} />
            
        </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
