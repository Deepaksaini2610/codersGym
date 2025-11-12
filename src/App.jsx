import React from 'react'
import Navigaton from './Pages/Nav/Navigaton'
import { BrowserRouter,Route,Routes } from 'react-router-dom';
const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element ={<Navigaton/>}/>
          <Route path='Blogs' />
          <Route path='Pricing'/>
          <Route path='Trainer'/>
          <Route path='Program'/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App