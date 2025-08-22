import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './components/home/home.jsx'
import About from './components/about/about.jsx'
import Contact from "./components/contact us/contact.jsx"
import ErrorPage from "./components/error page/errorPage.jsx"
import User from './components/user/user.jsx'
import Github, { githubInfoLoader } from './components/Github/github.jsx'

// const router= createBrowserRouter([//it creates a router object. createBrowserRouter= Route definitions+features like loaders and actions+ nested routes
//   {
//     path: '/',
//     element: <Layout/>,
//     errorElement: <ErrorPage/>, // Fallback if route not found
//     children: [//it is an array of objects
//       {
//         path: '',
//         element: <Home/>//this will be used as outlet in Layout.jsx
//       },
//       {
//         path: 'home',
//         element: <Home/>//this will be used as outlet in Layout.jsx
//       },
//       {
//         path: 'about',
//         element: <About/>//this will be used as outlet in Layout.jsx
//       },
//       {
//         path: 'contact',
//         element: <Contact/>//this will be used as outlet in Layout.jsx
//       },
//     ]
//   }
// ]);

const router= createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout/>} errorElement={<ErrorPage/>}>
      <Route path='' element={<Home/>}></Route>
      <Route path='home' element={<Home/>}></Route>
      <Route path='about' element={<About/>}></Route>
      <Route path='contact' element={<Contact/>}></Route>
      <Route path='/user/:userid' element={<User/>}></Route>
      <Route 
      loader={githubInfoLoader}
      path='github' 
      element={<Github/>}></Route>
    </Route>
  )
)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
