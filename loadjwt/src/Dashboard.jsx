import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { showError, showSuccess } from './Message';
import DataTable from 'react-data-table-component';
import { Link } from 'react-router';
export default function Dashboard() {
  const [user, setuser] = useState(null);
  const [products, setproducts] = useState([]);
  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.get('http://localhost:8000/api/logout', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      if (response.status === 200) {
        localStorage.removeItem('token');
        localStorage.removeItem('userinfo');
        localStorage.setItem("SuccessMessage", response.data.message);
        window.location.href = "/login";
      }
    } catch (error) {
      showError(error);
      if (error.response.status === 401) {
        window.location.href = "/login";
      }
    }
  }
  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/index', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        }
      })
      if (response.status === 200) {
        setproducts(response.data.products);
      }
    } catch (err) {
      if (err.response.status === 401) {
        window.location.href = "/login";
        localStorage.removeItem('token');
        localStorage.removeItem('userinfo');
      }
      showError(err);
    }
  }
  const CreateProduct = () => {
    window.location.href = '/create';
  }
   const DeleteProduct = async (id) => {
    if(!window.confirm("Are you sure to delete this product?")) return;
    try {
      const response = await axios.get(`http://localhost:8000/api/destroy/${id}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      if (response.status === 200) {
        localStorage.setItem("SuccessMessage", response.data.message);
        window.location.reload();
      }
    } catch (err) {
      if (err.response.status === 401) {
        window.location.href = "/login";
        localStorage.removeItem('token');
        localStorage.removeItem('userinfo');
      }
    }
  }
  
  useEffect(() => {
    const userdetails = JSON.parse(localStorage.getItem('userinfo'));
    if (userdetails) {
      setuser(userdetails);
    }
    const SuccessMessage = localStorage.getItem('SuccessMessage');
    if (SuccessMessage) {
      showSuccess(SuccessMessage);
      setTimeout(() => {
        localStorage.removeItem('SuccessMessage');
      }, 5000);
    }
    fetchProducts();
  }, [])
 
  const columns = [
    {
      name: "#",
      selector: (row, index) => index + 1,
      width: "60px"
    },
    {
      name: "Product Name",
      selector: row => row.Product_Name,
      sortable: true
    },
    {
      name: "Product Description",
      selector: row => row.Product_Description,
      sortable: true
    },
    {
      name: "Product Price",
      selector: row => row.Product_Price,
      sortable: true
    },
    {
      name: "Product Image",
      cell: row => (
        <img
          src={row.Product_Image}
          alt={row.Product_Name}
          width="80"
          className="img-fluid"
        />
      ),
      sortable: true
    },
    {
      name: "Edit",
      cell: row => (
        <Link to={`/edit/${row.id}`} className="btn btn-sm btn-secondary">Edit</Link>
      )
    },
    {
      name: "Delete",
      cell: row => (
        <button className="btn btn-sm btn-danger" onClick={()=>DeleteProduct(row.id)}>Delete</button>
      )
    }
  ];
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            {user &&
              <>
                <h2 className="text-center mb-4">{user.name}</h2>
                <h2 className="text-center mb-4">{user.email}</h2>
                <button className='btn btn-primary mx-3' onClick={handleLogout}>Logout</button>
                <button className='btn btn-secondary' onClick={CreateProduct}>Create Product</button>
              </>
            }
            <DataTable
              columns={columns}
              data={products}
              pagination
              highlightOnHover
              striped
              responsive
              className="mt-4"
            />
          </div>
        </div>
      </div>
    </>
  )
}
