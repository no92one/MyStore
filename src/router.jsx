import { createBrowserRouter } from "react-router";
import App from "./App.jsx";
import Calculator from "./pages/Calculator.jsx";
import Home from "./pages/Home.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "/calculator",
                element: <Calculator />
            }
        ]
    },
]);

export default router