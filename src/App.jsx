import ProductsList from "./components/ProductsList.jsx";
import CreateProductsForm from "./components/CreateProductsForm.jsx";

export default function App() {

    return <>
        <h1>Welcome to MyStore!</h1>

        <h2>Create new products</h2>
        <CreateProductsForm />

        <h2>Products</h2>
        <ProductsList />

    </>
}
