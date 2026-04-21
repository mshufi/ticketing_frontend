import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const LoginView = () => {
    const [email,setEmail] = useState("");
    const [password, setPassword] = useState("");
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

    const loginHandler = async (e) =>{
        e.preventDefault()
        const data = ({email:email,password:password});
        await axios.post('http://127.0.0.1:8000/api/auth/login',data)
        .then((response)=>{
            navigate('/dashboard');
            const localData = ({name:name,email:email,token:response.data.data.token});
            localStorage.setItem("localData",JSON.stringify(localData));
            //console.log(response.data.data.token);
        }).catch((error)=>{
            console.log(error);
            setError(error.response.data.message);
        })
    }
  return (
    <div>
        <div className='container border'>
            <div className='border border-dark rounded p-3 bg-light ms-auto me-auto row'>
                <div className='text-center mb-3'>
                    <h4>Ticketing Apps Login</h4>
                </div>
                <div className='col col-lg-4 ms-auto me-auto border border-secondary p-2 rounded bg-info'>
                    <div className='text-danger fw-bold p-1'>{errors}</div>
                    <form onSubmit={loginHandler}>
                        <div className='mb-3'>
                            <label className='form-label fw-bold' htmlFor="email">Email</label>
                            <input className='w-100 form-control' type="email" name="email" id="email" placeholder='name@example.com' required onChange={(e)=>setEmail(e.target.value)} />
                        </div>
                        <div className='mb-3'>
                            <label className='form-label fw-bold' htmlFor="password">Password</label>
                            <input className='w-100 form-control' type="password" name="password" id="password" required onChange={(e)=>setPassword(e.target.value)} />
                        </div>
                        <div className='mb-3'>
                            <input className='w-100 btn btn-primary' type="submit" name="submit" id="submit" value="LOGIN" />
                        </div>
                        <div className='text-center'>
                            <span className='fs-7 text-light'>
                                <a href="/register" className='text-light nav-link'>
                                    Not a member? Signup Now
                                </a>
                            </span>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default LoginView