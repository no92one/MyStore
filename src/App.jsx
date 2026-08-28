import { Outlet } from "react-router";
import NavBar from "./components/NavBar.jsx";

export default function App() {
    return <>
        <header>
            <NavBar />
        </header>
        <main>
            <Outlet />
        </main>
        <footer>
            <p>Contact MyStore at MyStore@email.com</p>
        </footer>
    </>
}
