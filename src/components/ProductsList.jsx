import { Link } from "react-router"

// products tas emot som en prop från parent-komponenten, i vårt fall Home.
export default function ProductsList({ products }) {

    return <section id="products-list">
        {
            /*
                map() går igenom alla produkter i arrayen
                och skapar HTML-element för varje produkt.
            */
            products.map(p => {
                /* 
                    key används av React för att kunna identifiera
                    varje element i listan på ett unikt sätt.
                    Det hjälper React att avgöra vilket element som
                    har lagts till, tagits bort eller förändrats när
                    listan renderas om.
                */
                return <div key={p.id}>
                    <Link to={`/product/${p.id}`} >{p.name}</Link>
                </div>
            })
        }
    </section>
}
