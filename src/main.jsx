import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

// RouterProvider används för att koppla vår router till React-applikationen. 
// Den gör att React Router kan läsa våra routes och visa rätt komponent 
// beroende på vilken URL användaren befinner sig på.
import { RouterProvider } from 'react-router'

// Importerar vår router där vi har definierat applikationens olika routes.
import router from './router.jsx'

createRoot(document.getElementById('root')).render(
  // StrictMode är ett hjälpverktyg från React som används under utveckling. 
  // Det hjälper oss att upptäcka potentiella problem i våra komponenter. 
  // I utvecklingsläge kan StrictMode medvetet köra vissa delar av 
  // komponenterna mer än en gång, exempelvis useEffect. 
  <StrictMode>
    {/* 
      RouterProvider aktiverar React Router för applikationen.
      Vi skickar in vår router genom prop:en "router".
    */}
    <RouterProvider router={router} />
  </StrictMode>,
)


