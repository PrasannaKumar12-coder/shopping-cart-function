import { StrictMode, lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { Routes, Route, BrowserRouter } from 'react-router-dom';

// Lazy imports
const Home = lazy(() => import('./Routes/home/home.js'));
const NotFound = lazy(() => import('./Routes/NotFound.js'));
const ProductPage = lazy(() => import('./Routes/product/product.js'));
const CartPage = lazy(() => import('./Routes/cart/cart.js'));

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <StrictMode>
    <BrowserRouter>
      <Suspense fallback={<h2>Loading...</h2>}>
        <Routes>
          <Route path='/home' element={<Home/>}/>
          <Route path='/product/:id' element={<ProductPage/>}/>
          <Route path='/cart' element={<CartPage/>}/>
          <Route path='/cart/:id' element={<CartPage/>}/>
          
          <Route path='*' element={<NotFound/>}/>
        </Routes>
      </Suspense>
    </BrowserRouter>
  </StrictMode>
);
