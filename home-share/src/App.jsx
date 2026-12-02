import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Dashbord from './pages/Dashbord'
import Expenses from './pages/Expenses'
import Member from './pages/Member';
import MonthlyShare from './pages/MonthlyShare';
import Setting from './pages/Setting';
import Logout from './pages/Logout';
import Login from './pages/Login';
function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Dashbord/>}/>
      <Route path='/expenses' element={<Expenses/>}/>
      <Route path='/members' element={<Member/>}/>
      <Route path='/monthly' element={<MonthlyShare/>}/>
      <Route path='/settings' element={<Setting/>}/>
      <Route path='/logout' element={<Logout/>}/>
      <Route path='/login' element={<Login/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App;
