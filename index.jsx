import { createRoot } from "react-dom/client";
import App from "./app.jsx";
import Contact from "./components/contact.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/home.jsx" ;
import Details from './components/productDetails.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children:[
      {
    path: "/",
    element: (
      <>
        <Home />
      </>
    ),
  },
      {
    path: "/contact",
    element: (
      <>
        <Contact />
      </>
    ),
  },
      {
    path: "/:details",
    element: (
      <>
        < Details />
      </>
    ),
  },
    ]
  },
  
]);
const root = createRoot(document.querySelector("#root"));

root.render(
  <>
     
    <RouterProvider router={router} />
  </>
);
