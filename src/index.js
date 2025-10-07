import React, { Children } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
// import App from './App';
import App1 from './App1';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
// import Home from './Component/Home';
import About from './Component/About';
import Contactus from './Component/Contactus';
// import Reg from './Component/Reg';
import Login from './Component/Login';
import Nav from './Component/Nav';
import Productd from './Component/Productd';
import Error from './Component/Error';
import About2 from './Component/About2';
import ThemeProvider from './Context/ThemeContext';
import { ThemeContext } from './Context/ThemeContext';




const Home = React.lazy(()=>import('./Component/Home'));

const Reg = React.lazy(()=>import('./Component/Reg'));

const router = createBrowserRouter([
    {
        index: "/",
        element: <Nav />,
        children: [
            { index: true, element: <React.Suspense><Home /></React.Suspense> },
            { path: '/home', element: <Home /> },
            { path: '/about', element: <About /> },
            { path: '/about2', element: <About2 /> },
            { path: '/contactus', element: <Contactus /> },
            { path: '/login', element: <Login /> },
            { path: '/reg', element: <React.Suspense><Reg /></React.Suspense> },
            {path: "/product/:pid",element:<Productd/>},
            {path:"*",element:<Home/>}
        ],
        // errorElement:<Error/>
    },

]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <ThemeContext.Provider>
        <RouterProvider router ={router}/>
</ThemeContext.Provider>
    
    
);


reportWebVitals();
