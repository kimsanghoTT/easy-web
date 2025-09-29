import { Route, Routes } from 'react-router-dom';
import Header from './component/layout/header';
import Footer from './component/layout/footer';
import Home from './component/home/home';
import Games from './component/games/games';
import Tips from './component/tips/tips';
import GameDetail from './component/gameDetail/gameDetail';

function App() {
  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path="/games" element={<Games/>}/>
      <Route path='/games/:id' element={<GameDetail/>}/>
      <Route path='/tips' element={<Tips/>}/>
    </Routes>
    <Footer/>
    </>
  );
}

export default App;
