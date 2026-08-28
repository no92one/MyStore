import ProductsList from "./components/ProductsList.jsx";
import CreateProductsForm from "./components/CreateProductsForm.jsx";
import { useEffect, useState } from "react";
import Products from "./tools/Products.js";

export default function App() {
    const ProductsAPI = new Products()
    const [products, setProducts] = useState([])

    async function getProducts() {
        const { response, result } = await ProductsAPI.getAll()
        
        if (response.ok) {
            setProducts(result)
        } else {
            console.log("Fetching products failed!")
        }
    }

    useEffect(() => {
        getProducts()
    }, [])

    return <>
        <h1>Welcome to MyStore!</h1>

        <h2>Create new products</h2>
        <CreateProductsForm setProducts={setProducts} />

        <h2>Products</h2>
        <ProductsList products={products} />

    </>
}
