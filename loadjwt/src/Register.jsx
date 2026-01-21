import axios from 'axios';
import React, { useState } from 'react'
import { showError, showSuccess } from './Message';

export default function Register() {
    const [name,setname] = useState("");
    const [email,setemail] = useState("");
    const [password,setpassword] = useState("");
    const [confirm_password,setconfirm_password] = useState("");
    const submit = async (e)=>{
        e.preventDefault();
        try{
            const response = await axios.post('http://localhost:8000/api/register',{
                name:name,
                email:email,
                password:password,
                password_confirmation:confirm_password
            })
            if(response.status === 201){
               localStorage.setItem("SuccessMessage", response.data.message);
               window.location.href = "/login";
            }  
        }catch(err){
           if(err.response.status === 422){
             const errors = err.response.data.error;
             const message = Object.values(errors).join('\n');
             showError(message);
           }
        }
    }
    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-md-6 offset-md-3">
                        <h2 className="text-center mb-4">Register</h2>
                        <form onSubmit={submit}>
                            <div className="mb-3">
                                <label htmlFor="username" className="form-label">Name</label>
                                <input type="text" className="form-control" id="name" value={name} onChange={(e)=>setname(e.target.value)} placeholder="Enter Your Name" />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="email" className="form-label">Email</label>
                                <input type="email" className="form-control" id="email" value={email} onChange={(e)=>setemail(e.target.value)} placeholder="Enter Your Email Address" />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="password" className="form-label">Password</label>
                                <input type="password" className="form-control" id="password" value={password} onChange={(e)=>setpassword(e.target.value)} placeholder="Enter Your password" />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="password" className="form-label">Confim Passowrd</label>
                                <input type="password" className="form-control" id="confirm_password" value={confirm_password} onChange={(e)=>setconfirm_password(e.target.value)} placeholder="Enter Your Confirm Password" />
                            </div>
                            <button type="submit" className="btn btn-primary w-100">Register</button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
