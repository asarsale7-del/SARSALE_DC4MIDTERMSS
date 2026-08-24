import { Routes, Route } from 'react-router-dom'
import './App.css'
import NavBar from './NavBar.jsx'
import Home from './pages/Home.jsx'
import Events from './pages/Events.jsx'
import EventDetails from './pages/EventDetails.jsx'
import Register from './pages/Register.jsx'
import Confirmation from './pages/Confirmation.jsx'

function App(){
  return(
    <>
      <NavBar/>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/events" element={<Events />}/>
        <Route path="/events/:id" element={<EventDetails />}/>
        <Route path="/register" element={<Register />}/>
        <Route path="/confirmation" element={<Confirmation />}/>
      </Routes>
    </>
  )
}



//function App() {
  //return (
    //<div className="app">
      //<Header />
      //<StudentCard name="Angel Cruz" age={20} course="BSIT" isRegular={true} />
      //<StudentCard name="Mia Santos" age={19} course="BSIT" isRegular={false} />
      //<StudentCard name="Jhon Dela Cruz" age={21} course="BSIT" isRegular={true} />
      //<AttendanceCounter />
      //<DraftEditorStarter />
    //</div>
  //);
//}
  
export default App;