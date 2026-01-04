import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Button from './components/Button'
import Sharadhi from './components/Sharadhi'
import View from './pages/View'
import Form from'./components/Form'
import Add from'./pages/Add'
import Edit from'./pages/Edit'
import { Category } from '@mui/icons-material'
import { ToastContainer } from 'react-toastify'

function App() {
  const [count, setCount] = useState(0)


  return (
      <div>
      <ToastContainer/>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<View/>}/>
        <Route path="/add" element={<Add/>}/>
          <Route path="/edit/:id" element={<Edit/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
