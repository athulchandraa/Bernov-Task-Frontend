import { Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './pages/Login'
import Registration from './pages/Registration'
import AdminDashboard from './pages/AdminDashboard'
import AddTask from './pages/AddTask'
import User from './pages/User'






function App() {

  return (
    <>
    <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/register' element={<Registration/>}/>
      <Route path='/admin' element={<AdminDashboard/>}/>
      <Route path='/add-task' element={<AddTask/>}/>
      <Route path='/user-dashboard' element={<User/>}/>
    </Routes>

    </>
  )
}

export default App
