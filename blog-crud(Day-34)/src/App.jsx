import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import PageNotFound from './pages/PageNotFound'
import { ToastContainer } from 'react-toastify'
import PrivateComponent from './components/PrivateComponent'


const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path='*' element={<PageNotFound />} />
        <Route path='/' element={<PrivateComponent />}>
          <Route path='' element={<Home />} />
          <Route path='profile' element={<Profile />} />
        </Route>
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
      </Routes>
      <ToastContainer />
    </Router>
  )
}

export default App
