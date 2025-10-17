import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './assets/Header';
import Home from './assets/Home';
import Signup from './assets/Signup';
import Signin from './assets/Signin';
import CartItems from './assets/CartItems';
import Footer from './assets/Footer';
import Dashboard from './user/Dashboard';
import { AdminRoute } from './assets/AdminRoute';
import AdminDashboard from './admin/AdminDashboard';
import CreateProduct from './admin/CreateProduct';
import Products from './admin/Products';
import Users from './admin/Users';
import { PrivateRoute } from './assets/PrivateRoute';
import CreateCategories from './admin/CreateCategories';
import UpdateProduct from './admin/UpdateProduct';
import Search from './assets/Search';

function App() {
  return (
   <div className='auto-root d-flex flex-column vh-100'>
     <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={< Home />} />
        <Route path="/Signup" element={< Signup />} />
        <Route path="/Signin" element={< Signin />} />
        <Route path="/Cart" element={< CartItems />} />
        <Route path="/search" element={< Search />} />
        
        <Route path='/Dashboard' element={<PrivateRoute />}>
          <Route path='user' element={<Dashboard />} />
        </Route>
        <Route path='/Dashboard' element={<AdminRoute />}>
          <Route path='admin' element={<AdminDashboard />} />
          <Route path='admin/categories' element={<CreateCategories />} />
          <Route path='admin/createproduct' element={<CreateProduct />} />
          <Route path='admin/products' element={<Products />} />
          <Route path='admin/update-product/:slug' element={<UpdateProduct />} />
          <Route path='admin/users' element={<Users />} />
        </Route>

      </Routes>
      <Footer />
    </BrowserRouter>
   </div>
  )
}

export default App
