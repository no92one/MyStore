// Outlet används av React Router för att visa den child-route
// som matchar den aktuella URL:en.
import { Outlet } from "react-router";
import NavBar from "./components/NavBar.jsx";

export default function App() {
    return <>
        {/* 
            header ligger utanför Outlet och kommer därför
            att visas på alla sidor som använder App som layout.
        */}
        <div id="page-content">
            <header>
                <NavBar />
            </header>

            {/*
                Outlet fungerar som en plats där React Router
                renderar den aktuella child-routen.
                
                Exempel:
                "/"            -> <Home />
                "/calculator"  -> <Calculator />
                
                Både Home och Calculator kommer alltså att visas
                här inne beroende på vilken URL användaren besöker.
                */}
            <Outlet />
        </div>

        {/*
            Även footern ligger utanför Outlet och visas därför
            på alla sidor som renderas genom App.
        */}
        <footer>
            <p>Contact MyStore at MyStore@email.com</p>
        </footer>
    </>
}
