import './App.css';
import HomePage from './components/home';
import EditPage from './components/editorPage';
import { Route, Routes } from 'react-router-dom';
import {Toaster} from 'react-hot-toast';

function App() {
  
  return (
    <>
    <Toaster position='top-center'></Toaster>
     <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/editor/:roomId" element={<EditPage/>}/>
     </Routes>
    </>
  )
}

export default App
