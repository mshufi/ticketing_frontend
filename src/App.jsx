import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Login from './page/LoginView';
import Register from './page/RegisterView';
import Dashboard from './page/DashboardView';
import {BrowserRouter, Routes, Route} from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login />}></Route>
        <Route path='/register' element={<Register />}></Route>
        <Route path='/dashboard' element={<Dashboard />}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
