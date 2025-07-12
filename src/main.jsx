import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { router } from './Routes/Routes.jsx'
import { RouterProvider } from 'react-router'
import Authprovider from './Context/Authprovider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <Authprovider>
     <RouterProvider router={router} />
   </Authprovider>
  </StrictMode>,
)
