import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Product from './pages/Product.jsx';
import Users from './pages/Users.jsx';
import Github from './pages/Github.jsx';
import Logout from './pages/Logout.jsx';
import Settings from './pages/Settings.jsx';
import Notification from './pages/Notification.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
  },
  {
    path: '/product',
    element: <Product />,
  },
  {
    path: '/users', 
    element: <Users />,
  },
  {
    path: '/github',
    element: <Github />,
  },
  {
    path: '/logout',
    element: <Logout/>,
  },
  {
    path: '/settings',
    element: <Settings/>,
  },
  {
    path: '/notification',
    element: <Notification/>,
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
