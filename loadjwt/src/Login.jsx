import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { showError, showSuccess } from './Message';
export default function Login() {
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    const submit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8000/api/login', {
                email: email,
                password: password
            });
            if (response.status === 200) {
                localStorage.setItem("token", response.data.token);
                localStorage.setItem('userinfo', JSON.stringify({
                    name: response.data.name,
                    email: response.data.email
                }))
               localStorage.setItem("SuccessMessage", response.data.message);
               window.location.href = "/dashboard";
            }
        } catch (err) {
            if (err.response.status === 422) {
                const errors = err.response.data.error;
                const message = Object.values(errors).join('\n');
                showError(message);
            }
            else if (err.response.status === 401) {
                showError(err.response.data.error);
            }
        }
    }
    useEffect(() => {
        const SuccessMessage = localStorage.getItem('SuccessMessage');
        if (SuccessMessage) {
            showSuccess(SuccessMessage);
            setTimeout(() => {
                localStorage.removeItem('SuccessMessage');
            }, 5000);
        }
    },[])
    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-md-6 offset-md-3">
                        <h2 className="text-center mb-4">Login</h2>
                        <form onSubmit={submit}>
                            <div className="mb-3">
                                <label htmlFor="email" className="form-label">Email</label>
                                <input type="email" className="form-control" id="email" value={email} onChange={(e) => setemail(e.target.value)} placeholder="Enter Your Email Address" />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="password" className="form-label">Password</label>
                                <input type="password" className="form-control" id="password" value={password} onChange={(e) => setpassword(e.target.value)} placeholder="Enter Your password" />
                            </div>
                            <button type="submit" className="btn btn-primary w-100">Login</button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
