import React from 'react'
import Header from './components/header/header'
import Footer from './components/footer/footer'
import { Outlet } from 'react-router-dom'// jis component ko dynamically change karna ho uski jagah par outlet write karenge from react-router-dom

// what functions we used using react-router-dom
// 1. createBrowserRouter: it creates a router object. createBrowserRouter= Route definitions+features like loaders and actions+ nested routes
// 2. RouterProvider: it provides the router object to the application
// 3. Outlet: it is used to render the child routes in the parent component
// 4. NavLink: it is used to create a link that can be styled based on the current route also used to navigate
// 5. Link: it is used to create a link that does not refresh the page (means ab se link add karne ke liye <a> tag ki jagah par Link tag use karenge)      and yahi cheez navigation bar mein add karna ho to NavLink use karte hain
// 6. useParams: it is used to access the dynamic parameters from the URL
// 7. useLoaderData: it is used to access the data returned by the loader function
// 8. useRouteError: it is used to access the error returned by the errorElement



function Layout() {
  return (
    <div>
      <>
      <Header/>
      <Outlet/>
      <Footer/>
      </>
    </div>
  )
}

export default Layout
