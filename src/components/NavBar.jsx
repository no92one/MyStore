// Link används för att navigera mellan sidor i en React-applikation
// utan att webbläsaren laddar om hela sidan.
//
// Om vi istället hade använt en vanlig <a>-tagg:
// <a href="/calculator">Calculator</a>
// skulle webbläsaren göra en helt ny request och ladda om hela
// applikationen från början.
//
// Link låter istället React Router byta vilken komponent som visas
// utan att hela sidan behöver laddas om.
import { Link } from "react-router";

export default function NavBar() {
    return <div id="navBar">
        <Link to="/">Hompage</Link>
        <Link to="/calculator">Calculator</Link>
        <Link to="/products">Products</Link>
        <Link to="/create/products">Create Product</Link>
    </div>
}
