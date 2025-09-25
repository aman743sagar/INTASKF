import './App.css';
import { Routes, Route } from 'react-router-dom';
import Login from './Pages/Login';
import SingUp from './Pages/SingUp';
import Profile from './Pages/Profile';
import Dashbord from './Pages/Dashbord';
import Navbar from './Component/Navbar.jsx';
import AddTask from './Component/AddTask.jsx';
import TaskDetail from './Pages/TaskDetail.jsx';

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<SingUp />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/dashboard' element={<Dashbord />} />
        <Route path='addtask' element={<AddTask/>}/>
        <Route path='/taskdetail/:id' element={<TaskDetail/>}/>
         <Route path="*" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;
