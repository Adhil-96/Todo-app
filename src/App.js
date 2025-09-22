import { BrowserRouter, NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import './App.css';
import StopWatch from './Components/StopWatch';
import Timer2 from './Components/Timer2';
import Todo from './Components/Todo';
import Timer3 from './Components/Timer3';
import Stopwatch2 from './Components/Stopwatch2';
import Todo2 from './Components/Todo2';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        
        <Routes>
          <Route path='/' element={<Buttons/>}/>
          <Route path='/todo-app' element={<Todo2 />} />
          <Route path='/stopwatch' element={<Stopwatch2/>} />
          <Route path='/timer' element={<Timer3/>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

function Buttons() {
  const navigate=useNavigate();
  return (
    <div className='home-page'>
      <button className="app-btn" onClick={()=>navigate('/todo-app')}>TODO APP</button>
      <button className="app-btn" onClick={()=>navigate('/stopwatch')}>STOP WATCH</button>
      <button className="app-btn" onClick={()=>navigate('/timer')}>TIMER</button>
    </div>
  )
}

export default App;
