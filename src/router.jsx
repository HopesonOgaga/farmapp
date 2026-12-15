import { createBrowserRouter } from "react-router-dom";
import { ScrollToTopLayout } from "./components/ScrollToTopLayout";
import Index from "./pages";




export const router = createBrowserRouter([
  {
    element: <ScrollToTopLayout />,
    children:[
        {
            path:'/',
            element:<Index></Index>
            
        }
    ]
  },
]);