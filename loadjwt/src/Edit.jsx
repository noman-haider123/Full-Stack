import { useEffect, useState } from 'react'
import { useParams } from 'react-router';
import { showError } from './Message';
import axios from 'axios';

export default function Edit() {
    const [ProductName, setProductName] = useState("");
    const [ProductDescription, setProductDescription] = useState("");
    const [ProductPrice, setProductPrice] = useState("");
    const [ProductImage, setProductImage] = useState("");
    const [NewProductImage, setNewProductImage] = useState(null);
    const { id } = useParams();
    const getdata = async () => {
        try {
            const response = await axios.get(`http://localhost:8000/api/edit/${id}`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                }
            })
            if (response.status === 200) {
                setProductName(response.data.product.Product_Name);
                setProductDescription(response.data.product.Product_Description);
                setProductPrice(response.data.product.Product_Price);
                setProductImage(response.data.product.Product_Image);
            }
        }
        catch (err) {
            if (err.response.status === 401) {
                window.location.href = "/login";
                localStorage.removeItem('token');
                localStorage.removeItem('userinfo');
            }
            showError(err);
        }
    }
    useEffect(() => {
        if(id){
        getdata();
        }
    }, [id])
    const submit = async (e) => {
        e.preventDefault();
        try{
            const formData = new FormData();
            formData.append('name', ProductName);
            formData.append('description', ProductDescription);
            formData.append('price', ProductPrice);
            if(NewProductImage){
                formData.append('image', NewProductImage);
            }
            const response = await axios.post(`http://localhost:8000/api/update/${id}`, formData, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                }
            });
            if (response.status === 201) {
                localStorage.setItem("SuccessMessage", response.data.message);
                window.location.href = "/dashboard";
            }
        } catch(err){
            if (err.response.status === 422) {
                const errors = err.response.data.error;
                const message = Object.values(errors).join('\n');
                showError(message);
            }
            else if (err.response.status === 401) {
                window.location.href = "/login";
                localStorage.removeItem('token');
                localStorage.removeItem('userinfo');
            }
        }
    }
    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-md-6 offset-md-3">
                        <h2 className="text-center mb-4">Update Product</h2>
                        <form onSubmit={submit}>
                            <div className="mb-3">
                                <label htmlFor="product_name" className="form-label">Product Name</label>
                                <input type="text" className="form-control" id="product_name" value={ProductName} onChange={(e) => setProductName(e.target.value)} placeholder="Enter Product Name" />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="product_description" className="form-label">Product Description</label>
                                <textarea className="form-control" id="product_description" rows="3" value={ProductDescription} onChange={(e) => setProductDescription(e.target.value)} placeholder="Enter Product Description"></textarea>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="product_price" className="form-label">Product Price</label>
                                <input type="number" className="form-control" id="product_price" value={ProductPrice} onChange={(e) => setProductPrice(e.target.value)} placeholder="Enter Product Price" />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="product_image" className="form-label">Product Image</label>
                                {ProductImage && (
                                    <div className="mb-3">
                                        <img
                                            src={ProductImage}
                                            className='img-fluid'
                                            width={200}
                                            height={100}
                                        // alt={`${Product_Image}`}
                                        />
                                    </div>
                                )}
                            </div>
                            <div className="mb-3">
                                <label htmlFor="product_image" className="form-label">Product Image</label>
                                <input type="file" className="form-control" onChange={(e) => setNewProductImage(e.target.files[0])} id="product_image" />
                            </div>
                            <button type="submit" className="btn btn-primary w-100">Update Product</button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
