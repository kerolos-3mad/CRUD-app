import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const API_URL = "http://localhost:3000/products";

function EditProduct() {
    const { productId } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        axios
            .get(`${API_URL}/${productId}`)
            .then((res) => {
                setTitle(res.data.title);
                setPrice(res.data.price);
                setDescription(res.data.description ?? "");
            })
            .catch(() => setError("Product not found"))
            .finally(() => setLoading(false));
    }, [productId]);

    const formSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSaving(true);

        try {
            await axios.patch(`${API_URL}/${productId}`, {
                title: title.trim(),
                price: Number(price),
                description: description.trim(),
            });
            navigate("/products");
        } catch {
            setError("Failed to update product.");
            setSaving(false);
        }
    };

    if (loading) return <p className="text-center p-5">Loading...</p>;

    return (
        <div className="add-product p-3">
            <h1>Edit Product</h1>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={formSubmit}>
                <div className="mb-3">
                    <label htmlFor="productTitle" className="form-label">Title</label>
                    <input
                        type="text"
                        className="form-control"
                        id="productTitle"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="productPrice" className="form-label">Price</label>
                    <input
                        type="number"
                        className="form-control"
                        id="productPrice"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        min="0"
                        step="0.01"
                        required
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="productDescription" className="form-label">Description</label>
                    <textarea
                        className="form-control"
                        id="productDescription"
                        rows={3}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

                <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? "Saving..." : "Save Changes"}
                </button>
            </form>
        </div>
    );
}

export default EditProduct;