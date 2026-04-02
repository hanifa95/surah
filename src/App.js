import './App.css';
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Surahs from './pages/surahs';
import Details from './pages/details';


function App() {
  return (
    <div>
     <BrowserRouter>
     <Routes>
      <Route path='/' element={<Surahs/>}></Route>
      <Route path="/details/:name" element={<Details/>}></Route>
     </Routes>
     </BrowserRouter>
    </div>
  );
}

export default App;
