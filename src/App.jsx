import { Route, Routes } from 'react-router-dom'
import Login from './Login';
import Note from './Note';
import './App.css'


function App() {

  return (
    <>
     <Routes>
      <Route path='/' element= {<Login/>} />
      <Route path="/Notes" element={<Note/>} />
     </Routes>
    </>
  )
}

export default App
