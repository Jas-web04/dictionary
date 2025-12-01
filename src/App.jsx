// import Header from "./components/header";
import './css/main.css'
import './css/style.css'

import DictionaryHome from './pages/dictionary_home';
import About from './pages/about';
import Favorite from './pages/favorite';
import DepositPage from './pages/deposit_page';
import Navbar from './components/navbar';
import { Routes ,Route, BrowserRouter as Router } from 'react-router-dom';

function App() {
  return (
    <>
     
      <Router>
         <Navbar />
        <Routes>
            <Route index element={<DictionaryHome /> } exact/>
            <Route path="about" element={<About />}/>
            <Route  path='deposit' element={<DepositPage />} />
            <Route  path='favorites' Component={Favorite}/>
        </Routes>
      
      </Router>

    </>
  );
}

export default App;
