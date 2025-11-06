import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { AuthLayout } from './components/AuthLayout'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Category } from './pages/Category'
import './App.css'

function App() {
  return (
    <Routes>
      {/* Routes SANS banner */}
      <Route element={<AuthLayout />}>
        <Route path='/login' element={<Login />}/>
        <Route path='/register' element={<Register />}/>
      </Route>
      {/* Routes AVEC banner */}
      <Route element={<Layout />}>
        <Route path='/' element={<Home />}/>
        <Route path='/about' element={<About />}/>
        <Route path='/contact' element={<Contact />}/>
        <Route path='/category' element={<Category />}/>
      </Route>
    </Routes>
  )
}

export default App