import { Link } from "react-router";

export default function NavBar() {
    return <>
        <div>
            <Link to="/">Hompage</Link>
            <Link to="/calculator">Calculator</Link>
        </div>
    </>
}
