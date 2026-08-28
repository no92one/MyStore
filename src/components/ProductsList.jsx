export default function ProductsList({ products }) {

    return <>
        {
            products.map(p => {
                return <div key={p.id}>
                    <h3>{p.name}</h3>
                </div>
            })
        }
    </>
}
