import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import React, { useEffect, useState } from 'react'

const DashboardView = () => {
  const localData = localStorage.getItem("localData");
  const itemData = JSON.parse(localData);
  const navigate = useNavigate();
  const [columns, setColumns] = useState([]);
  const [records, setRecords] = useState([]);

  useEffect(()=>{
      if(localStorage.length === 0){
          navigate('/');
      }else{
        const name = itemData.name;
        const email = itemData.email;
      }
  });

  const logoutHandler = async (e)=>{
      const token = itemData.token;
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      await axios.post('http://127.0.0.1:8000/api/auth/logout')
      .then((response)=>{
          localStorage.clear();
          navigate('/');
      }).catch((error)=>{
          console.log(error);
          setError(error.response.data.message);
      })
  }
  return (
    <div className='container'>
      <div className='row'>
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">Navbar</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div className="navbar-nav">
              <a className="nav-link active" aria-current="page" href="#">Home</a>
              <a className="nav-link" href="#">Features</a>
              <a className="nav-link" href="#">Pricing</a>
              <a className="nav-link btn" onClick={logoutHandler}>Logout</a>
            </div>
          </div>
        </div>
      </nav>
      </div>
      <table>
        <thead>
          <tr>
            {columns.map((c,i)=>(
              <th key={i}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {
            records.map((d,i)=>(
              <tr key={i}>
                <td>{d.name}</td>
                <td>{d.type}</td>
                <td>{d.price}</td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  )
}

export default DashboardView