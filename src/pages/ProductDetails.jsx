import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import './Product.css'

function ProductDetails() {
    const { productID } = useParams()
    const [product, setProduct] = useState(null)

    useEffect(() => {
        fetch(`http://localhost:3000/products/`)
            .then((res) => {
                if (!res.ok) throw new Error('Failed to load product')
                return res.json()
            })
            .then((data) => setProduct(data))
            .catch((error) => {
                console.error(error)
                setProduct(null)
            })
    }, [productID])

    if (!product) {
        return <h1>Loading or product not found</h1>
    }

    return (
        <>
            <img
                className="product-details-image"
                src={product.image}
                alt={product.title}
            />
            <h1>{product.title}</h1>
            <p>{product.description}</p>
            <p>Price: {product.price} $</p>
        </>
    )
}

export default ProductDetails