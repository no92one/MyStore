import ProductsList from "../components/ProductsList.jsx";
import CreateProductsForm from "../components/CreateProductsForm.jsx";
import { useEffect, useState } from "react";

export default function Home() {
    // products innehåller listan med produkter som ska visas på sidan.
    // State ligger i Home eftersom både CreateProductsForm och
    // ProductsList behöver arbeta med samma produktdata.
    const [products, setProducts] = useState([])

    // Hämtar alla produkter från vårt API.
    async function getProducts() {

        // Skickar en GET-request till API:t.
        // Vite-proxyn skickar sedan /api/products vidare
        // till vår json-server.
        const response = await fetch("/api/products")

        // Omvandlar JSON-svaret från servern till ett
        // vanligt JavaScript-värde.
        const result = await response.json()

        // response.ok är true om servern svarade med
        // en lyckad HTTP-status, exempelvis 200.
        if (response.ok) {

            // Sparar produkterna från servern i state.
            // När state ändras renderas komponenten.
            setProducts(result)
        } else {
            console.log("Fetching products failed!")
        }
    }

    // useEffect används här för att hämta produkterna
    // när Home-komponenten visas första gången.
    // Den tomma dependency-arrayen [] betyder att effekten
    // ska köras 1 gång när komponenten renderas.
    useEffect(() => {
        getProducts()
    }, [])

    return <main id="home-page">
        <h1>Welcome to MyStore!</h1>

        <h2>Create new products</h2>
        {/*
            Vi skickar setProducts till formuläret.
            Det gör att CreateProductsForm kan uppdatera
            produktlistan efter att en ny produkt har skapats.
        */}
        <CreateProductsForm setProducts={setProducts} />

        <h2>Products</h2>
        {/*
            ProductsList behöver bara läsa produktinformationen.
            När products-state förändras kommer ProductsList
            automatiskt att renderas om med den nya datan.
        */}
        <ProductsList products={products} />

    </main>
}
