import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { router } from './Routes/Routes.jsx'
import { RouterProvider } from 'react-router'
import Authprovider from './Context/Authprovider.jsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
const queryClient = new QueryClient();
import 'aos/dist/aos.css'; 
import Aos from 'aos'


Aos.init();

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <QueryClientProvider client={queryClient}>
   <Authprovider>
     <div className='open-sans-font'>
      <RouterProvider router={router} />
     </div>
   </Authprovider>
   </QueryClientProvider>
  </StrictMode>
)
