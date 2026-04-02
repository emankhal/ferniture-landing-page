
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './componant/Home/Home';
import Layout from './componant/Layout/Layout';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children:[{ path: "/", element: <Home/> }]
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />

    </>
   
  )
}

export default App
