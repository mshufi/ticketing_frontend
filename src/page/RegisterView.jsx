import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const RegisterView = () => {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [cpassword,setCpassword] = useState("");
  const [errors, setError] = useState("");
  const navigate = useNavigate();
  
    const cekLocalData = localStorage.getItem("localData");
    const cekItemData = JSON.parse(cekLocalData);

    useEffect(()=>{
        if(localStorage.length != 0){
            const token = cekItemData.token;
            if(token){
                navigate('/dashboard');
            }
        }
    });

  const registerHandler = async (e) =>{
    e.preventDefault();
    if(password != cpassword){
        setError("Password didnt Match");
    }else{
        const data = ({name:name,email:email,password:password});
        await axios.post('http://127.0.0.1:8000/api/auth/register',data)
        .then(()=>{
            navigate('/');
        }).catch((error)=>{
            setError(error.response.data.message);
        })
    }
  }
  return (
    <div className='container'>
      <div className='container'>
        <div className='row'>
            <div className='border border-dark rounded p-3 bg-light ms-auto me-auto row'>
                <div className='text-center mb-3'>
                    <h4>Register</h4>
                </div>
                <div className='col col-lg-4 ms-auto me-auto border border-secondary p-2 rounded bg-info'>
                    <div className='text-danger fw-bold p-1'>{errors}</div>
                    <form onSubmit={registerHandler}>
                        <div className='mb-3'>
                            <label className='form-label fw-bold' htmlFor="name">Name</label>
                            <input className='w-100 form-control' type="text" name="name" id="name" onChange={(e)=>setName(e.target.value)} required />
                        </div>
                        <div className='mb-3'>
                            <label className='form-label fw-bold' htmlFor="email">Email</label>
                            <input className='w-100 form-control' type="email" name="email" id="email" placeholder='name@example.com' onChange={(e)=>setEmail(e.target.value)} required />
                        </div>
                        <div className='mb-3'>
                            <label className='form-label fw-bold' htmlFor="password">Password</label>
                            <input className='w-100 form-control' type="password" name="password" id="password" onChange={(e)=>setPassword(e.target.value)} required />
                        </div>
                        <div className='mb-3'>
                            <label className='form-label fw-bold' htmlFor="confirm_password">Confirm Password</label>
                            <input className='w-100 form-control' type="password" name="confirm_password" id="confirm_password" onChange={(e)=>setCpassword(e.target.value)} required />
                        </div>
                        <div className='mb-1'>
                            <input className='w-100 btn btn-primary' type="submit" name="submit" id="submit" value="SUBMIT"/>
                        </div>
                        <div className='mb-3'>
                            <input className='w-100 btn btn-danger' type="reset" name="reset" id="reset" value="CANCEL" />
                        </div>
                        <div className='text-center'>
                            <span className='fs-7 text-light'>
                                <a href="/" className='text-light nav-link'>
                                    Back to Login
                                </a>
                            </span>
                        </div>
                    </form>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default RegisterView