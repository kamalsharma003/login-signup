// import React, {useEffect, useState
// } from "react";
// import { useNavigate } from "react-router-dom";
// import { handleError, handleSuccess } from "../utility";
// import { ToastContainer } from "react-toastify";

// function Home() {
//   const [loggedInUser, setLoggedInUser] = useStat('');
//   const [products, setProducts] = useState('');
//   const navigate = useNavigate();
//   useEffect(() =>{
//     setLoggedInUser(localStorage.getItem('loggedInUser'))
//   },[])

//   const handleLogged = (e) =>{
//     localStorage.removeItem('token');
//     localStorage.removeItem('loggedInUser')
//     handleSuccess('User Loggedout');
//     setTimeout(() =>{
//       navigate('/login');

//     },1000)
//   }
// }
// const fetchProducts = async () =>{
//   try {
//     const url = 'http://localhost:8080/products'
//     const headers ={
//       headers:{
//         'Authorization' : localStorage.getItem('token')
//       }
//     }
//     const respose = await fetch(url, headers);
//     const result = await response.json();
//     console.log(result);
//     setProducts(result);

//   } catch (err) {
//     handleError (err);
//   }
// }

// useEffect (() =>{
//   fetchProducts()
// },[])
// return (
//   <div>
//     <h1>{loggedInUser}</h1>
//     <button onChange={handleLogout}>Logout</button>
//     <div>
//       {
//         products && products?.map((itme) =>(
//           <ul>
//             <span>{itme.name}: {itme.price}</span>
//           </ul>

//         ))
//       }

//     </div>
//     <toastContainer/>
//   </div>
// )

// export default Home
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { handleError, handleSuccess } from '../utility';

const Home = () => {
    const [loggedInUser, setLoggedInUser] = useState('');
    const [products, setProducts] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        setLoggedInUser(localStorage.getItem('loggedInUser'));
        fetchProducts();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('loggedInUser');

        handleSuccess('User logged out');

        setTimeout(() => {
            navigate('/login');
        }, 1000);
    };

    const fetchProducts = async () => {
        try {
            const url = 'http://localhost:8080/products';

            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    Authorization: localStorage.getItem('token')
                }
            });

            const result = await response.json();

            setProducts(result);

        } catch (err) {
            handleError(err.message);
        }
    };

    return (
        <div className="container">
            <h1>Welcome {loggedInUser}</h1>

            <button onClick={handleLogout}>
                Logout
            </button>

            <h2>Products</h2>

            <ul>
                {products.map((item, index) => (
                    <li key={index}>
                        {item.name} - ₹{item.price}
                    </li>
                ))}
            </ul>

            <ToastContainer />
        </div>
    );
};

export default Home;