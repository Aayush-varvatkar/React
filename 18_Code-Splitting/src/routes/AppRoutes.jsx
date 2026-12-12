import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from '../layouts/MainLayout';
import App from '../App';
import { getUsers } from "../apis/UserApi";

import { lazy } from 'react';



import Contact from '../Pages/Contact';             // IN this method.. the component loads immediately when website opened..
import { Suspense } from 'react';

let About = lazy(()=> import('../Pages/About'));   // Loads Components when the user navigates to About page..


const AppRoutes = () => {

    let router = createBrowserRouter([
        {
            path: '/',
            element: <MainLayout/>,
            children: [
                {
                    path: "",
                    element: <App/>
                },
                {
                    path: "/About",
                    loader: getUsers,
                    hydrateFallbackElement: <h1>Loading user Data.. </h1>, // Executes during loading of page..
                    element: <Suspense fallback={<h1>About Loading </h1>}>
                        <About/>
                    </Suspense>
                },
                {
                   path: "/Contact",
                    element: <Contact/> 
                }
            ]
        }

    ])






  return <RouterProvider router = {router} />
}

export default AppRoutes