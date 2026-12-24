import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'

import './index.css'
// import App from './App.tsx'
import HomePage from './Pages/HomePage'
import ProfilesPages from './Pages/Profilespages'
import NotFound from './Pages/NotFound'
import ProfilePages from './Pages/ProfilePages'

const router = createBrowserRouter([{
  path: '/',
  element:<HomePage/>,
  errorElement:<div className='bg-red-500 h-screen'>wabyishe</div>
},
{
  path:"/profiles",
  element:<ProfilesPages/>,
  children:[
  {
    path:"/profiles/:profilesID",
    element:<ProfilePages/>
  }
  ]
},
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

