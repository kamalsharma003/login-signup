

//       import React, { useState } from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import { ToastContainer } from 'react-toastify'
// import { handleError, handleSuccess } from '../utility'

// const Login = () => {
// const [loginInfo, setLoginInfo] = useState({
    
//     email:'', 
//     password:''
// })
// const Navigate = useNavigate();
// const handleChange = (e) =>{
//     const {name, value} = e.target;
//     console.log(name , value)
//     const copyLoginInfo = { ...loginInfo};
//     copyLoginInfo[name] = value;
//     setLoginInfo(copyLoginInfo)
// }
// console.log('loginInfo ->', loginInfo)
// const handleLogin = async (e) =>{
//     e.preventDefault();
//     const {name, email, password}= loginInfo;
//     if( !email || !password){
//         handleError("All fields are required");
// return;

//     }
//     try {

//         const url = "http://localhost:8080/auth/login"
//         const response = await fetch(url,{
//             method:'POST',
//             headers: {
//                 'content-type': 'application/json'
//             },
//             body:JSON.stringify(loginInfo)
//         });
//         const result = await response.json();
//         const {success, message, jwtToken, name,error} = result;
//         if(success){
//             handleSuccess(message);
//             localStorage.setItem('token', jwtToken)
//             localStorage.setItem('loggedInUser', name)
//             setTimeout (() =>{
//                 Navigate('/Signup')

//             }, 1000);
//         }
//         console.log(result)
//     } catch (err){
//         handleError(err);
//     }
// }


        

//   return (
//     <div className='container'>
//         <h1>Login</h1>
//         <form onSubmit={handleLogin}>
//             <div>
//                 <label htmlFor="name">
//                     Name
//                 </label>
//                 <input
//                 onChange={handleChange}
//                  type="text"
//                  name='name'
//                  autoFocus
//                  placeholder='Enter your name'
//                  />
//             </div>
//                <div>
//                 <label htmlFor="email">
//                     Email
//                 </label>
//                 <input
//                 onChange={handleChange}
//                  type="text"
//                  name='email'
                
//                  placeholder='Enter your email'
//                  />
//             </div>
//                <div>
//                 <label htmlFor="password">
//                     Password
//                 </label>
//                 <input
//                 onChange={handleChange}
//                  type="password"
//                  name='password'
                
//                  placeholder='Enter your password'
//                  />
//             </div>
//             <button>login</button>
//             <span>
//                 don't have an acount ?
//                 <Link to ='/login'>Login</Link>
//             </span>
//         </form>
//         <ToastContainer/>

      
//     </div>
//   )
// }


      
    
  

// export default Login

// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { ToastContainer } from 'react-toastify';
// import { handleError, handleSuccess } from '../utility';

// const Login = () => {
//     const [loginInfo, setLoginInfo] = useState({
//         email: '',
//         password: ''
//     });

//     const navigate = useNavigate();

//     const handleChange = (e) => {
//         const { name, value } = e.target;

//         setLoginInfo({
//             ...loginInfo,
//             [name]: value
//         });
//     };

//     const handleLogin = async (e) => {
//         e.preventDefault();

//         const { email, password } = loginInfo;

//         if (!email || !password) {
//             handleError('All fields are required');
//             return;
//         }

//         try {
//             const url = 'http://localhost:8080/auth/login';

//             const response = await fetch(url, {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json'
//                 },
//                 body: JSON.stringify(loginInfo)
//             });

//             const result = await response.json();
//             const { success, message, jwtToken, name } = result;

//             if (success) {
//                 handleSuccess(message);

//                 localStorage.setItem('token', jwtToken);
//                 localStorage.setItem('loggedInUser', name);

//                 setTimeout(() => {
//                     navigate('/');
//                 }, 1000);
//             } else {
//                 handleError(message);
//             }

//             console.log(result);
//         } catch (err) {
//             handleError(err.message);
//         }
//     };

//     return (
//         <div className="container">
//             <h1>Login</h1>

//             <form onSubmit={handleLogin}>
//                 <div>
//                     <label htmlFor="email">Email</label>
//                     <input
//                         id="email"
//                         type="email"
//                         name="email"
//                         value={loginInfo.email}
//                         onChange={handleChange}
//                         autoFocus
//                         placeholder="Enter your email"
//                     />
//                 </div>

//                 <div>
//                     <label htmlFor="password">Password</label>
//                     <input
//                         id="password"
//                         type="password"
//                         name="password"
//                         value={loginInfo.password}
//                         onChange={handleChange}
//                         placeholder="Enter your password"
//                     />
//                 </div>

//                 <button type="submit">Login</button>

//                 <span>
//                     Don't have an account?{' '}
//                     <Link to="/signup">Signup</Link>
//                 </span>
//             </form>

//             <ToastContainer />
//         </div>
//     );
// };

// export default Login;

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { handleError, handleSuccess } from '../utility';

const Login = () => {
    const [loginInfo, setLoginInfo] = useState({
        email: '',
        password: ''
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;

        setLoginInfo({
            ...loginInfo,
            [name]: value
        });
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        const { email, password } = loginInfo;

        if (!email || !password) {
            handleError('All fields are required');
            return;
        }

        try {
            const url = 'http://localhost:8080/auth/login';

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(loginInfo)
            });

            const result = await response.json();

            const {
                success,
                message,
                jwtToken,
                name
            } = result;

            if (success) {
                handleSuccess(message);

                localStorage.setItem('token', jwtToken);
                localStorage.setItem('loggedInUser', name);

                setTimeout(() => {
                    navigate('/home');
                }, 1000);
            } else {
                handleError(message);
            }

        } catch (err) {
            handleError(err.message);
        }
    };

    return (
        <div className="container">
            <h1>Login</h1>

            <form onSubmit={handleLogin}>

                <div>
                    <label htmlFor="email">Email</label>

                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={loginInfo.email}
                        onChange={handleChange}
                        autoFocus
                        placeholder="Enter your email"
                    />
                </div>

                <div>
                    <label htmlFor="password">Password</label>

                    <input
                        id="password"
                        type="password"
                        name="password"
                        value={loginInfo.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                    />
                </div>

                <button type="submit">
                    Login
                </button>

                <span>
                    Don't have an account?{' '}
                    <Link to="/signup">Signup</Link>
                </span>

            </form>

            <ToastContainer />
        </div>
    );
};

export default Login;
