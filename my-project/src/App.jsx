
import React from 'react'
import {BrowserRouter as Router,Route,Routes} from "react-router-dom";
import HomeMain from './component/main/HomeMain'
import Navbar from './component/common/Navbar';
import PageMain from './component/main/PageMain';
import BlogMain from './component/main/BlogMain';
import Hooks from './Hooks';
import Footer from './component/common/Footer';
import ShopMain from './component/main/ShopMain';
import First from './component/page/home/First';

const App = () => {
  return (


    <>

    <Navbar/>
    <Routes>
      <Route path="/" element={<HomeMain/>}/>
      <Route path="/pages" element={<PageMain/>}/>
      <Route path="/blog" element={<BlogMain/>}/>
      <Route path="/contact" element={<Hooks/>}/>
      <Route path="/shop" element={<ShopMain/>}/>
      <Route path="/port" element={<First/>}/>


    </Routes>
    <Footer/>

    
    
    
    </>
  )
}

export default App
