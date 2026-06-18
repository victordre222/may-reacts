import{ StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Box from './Box'
import Header from './Header'
import "./terminal.css"
import Dra1 from './Dra1'
import Reactshooks from './Reactshooks'
import Table from './Table'
import Api from './Api'
import Food from './Food'
import Fastfood from './Fastfood'
import { BrowserRouter, Routes } from 'react-router-dom'




createRoot(document.getElementById('root')).render(
  <StrictMode>

    
    {/* <Header/> */}
    {/* <Box/> */}
     {/* <Dra1/>/ */}
     {/* <Reactshooks/> */}
     {/* <Api/>/ */}
     {/* <Food/>/ */}
     <BrowserRouter>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/About' element={<About/>}/>
      <Route path='/Service' element={<Service/>}/>

     </Routes>
     </BrowserRouter>
       

    
  </StrictMode>,
)
  