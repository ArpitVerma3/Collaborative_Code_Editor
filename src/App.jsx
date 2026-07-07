import './App.css';
import HomePage from './components/home';
import EditPage from './components/editorPage';
import { Route, Routes } from 'react-router-dom';

function App() {
  
  return (
    <>
     <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/editor/:roomId" element={<EditPage/>}/>
     </Routes>
    </>
  )
}

export default App
