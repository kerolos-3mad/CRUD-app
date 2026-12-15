import { useEffect, useState } from 'react'
import './Product.css'
import { Link } from 'react-router-dom'
import swal from 'sweetalert';



function Product() {
    const api = "http://localhost:3000/products"
    const [products, setProducts] = useState([])

    const getAllProducts = () => {
        fetch(api)
            .then((res) => res.json())
            .then((data) => setProducts(data))
    }
    useEffect(() => {
        getAllProducts()
    }, [])

    const deleteProduct = async (productID) => {
        const confirmed = await swal("Are you sure you want to delete this product?", {
            buttons: ["Cancel", "Yes"],
            dangerMode: true,
        })

        if (!confirmed) return

        const response = await fetch(`${api}/${productID}`, { method: "DELETE" })
        if (!response.ok) return

        getAllProducts()
    }

    return (
        <>
            <h1 className="p-3">Product Page</h1>
            <Link to="/products/add" className='btn btn-success mb-3'>add new product</Link>
            <div className="border rounded-3 overflow-auto">
                <table className="table table-striped mt-5">
                    <thead>
                        <tr>
                            <th scope="col">ID</th>
                            <th scope="col">Title</th>
                            <th scope="col">Price</th>
                            <th scope="col">description</th>
                            <th scope="col">Operations</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product, index) => (
                            <tr key={product.id}>
                                <th scope="row">{index + 1}</th>
                                <td>{product.title}</td>
                                <td>{product.price} $</td>
                                <td>{product.description.slice(0, 20)}...</td>
                                <td>
                                    <div className="product-actions">
                                        <button type="button" className="btn product-action product-action--delete" onClick={() => deleteProduct(product.id)}>Delete</button>
                                        <Link to={`/products/${product.id}`} className="btn product-action product-action--view">View</Link>
                                        <Link to={`/products/${product.id}/edit`} className="btn product-action product-action--add">edit</Link>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default Product

