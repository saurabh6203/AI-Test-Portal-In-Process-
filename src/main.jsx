import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import Home from './General/Home.jsx'
import ContactUs from './General/ContactUs.jsx'
import AboutUs from './General/AboutUs.jsx'


createRoot(document.getElementById('root')).render(
 <StrictMode>
  <BrowserRouter>
    <Routes>
      <Route path='/Home' element={<Home/>} />
      <Route path='/AboutUs' element={<AboutUs/>} />
      <Route path='/ContactUs' element={<ContactUs/>} />
    </Routes>
  </BrowserRouter>
 </StrictMode>
)
