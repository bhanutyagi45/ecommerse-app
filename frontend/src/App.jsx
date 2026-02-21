import React from 'react'
import {Routes,Route} from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Collection from './Pages/Collection';
import Product from './Pages/Product';
import PlaceOrder from './Pages/PlaceOrder';
import Login from './Pages/Login';
import Order from './Pages/Orders';
import Cart from './Pages/Cart';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import SearchBar from './Components/SearchBar';

  import { ToastContainer, toast } from 'react-toastify';
import Verify from './Pages/Verify';

const App = () => {
  return (
    
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] '>
      <ToastContainer />
      <Navbar />
      <SearchBar />
     <Routes>
       <Route   path='/'element={<Home />} />
       <Route   path='/about'element={<About/>} />
       <Route   path='/contact'element={<Contact />} />
       <Route   path='/collection'element={<Collection/>} />
       <Route   path='/product/:productId'element={<Product/>} />
       <Route   path='/place-order'element={<PlaceOrder />} />
       <Route   path='/login'element={<Login />} />
       <Route   path='/orders'element={<Order />} />
       <Route   path='/cart'element={<Cart />} />
       <Route   path='/verify'element={<Verify />} />
     </Routes>
     <Footer />
    </div>
  )
}

export default App