// import React, { useState } from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import { ToastContainer } from 'react-toastify'
// import { handleError, handleSuccess } from '../utility'

// const Signup = () => {
// const [loginInfo, setLoginInfo] = useState({
//     name: '',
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
// const handleSignup = async (e) =>{
//     e.preventDefault();
//     const {name, email, password}= loginInfo;
//     if(!name || !email || !password){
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
//         const {success, message} = result;
//         if(success){
//             handleSuccess(message);
//             setTimeout (() =>{
//                 Navigate('/hogin')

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
//         <form onSubmit={handleSignup}>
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
//             <button>signup</button>
//             <span>
//                 Already have an acount ?
//                 <Link to ='/login'>Login</Link>
//             </span>
//         </form>
//         <ToastContainer/>

      
//     </div>
//   )
// }

// export default Signup
// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { ToastContainer } from 'react-toastify';
// import { handleError, handleSuccess } from '../utility';

// const Signup = () => {
//     const [signupInfo, setSignupInfo] = useState({
//         name: '',
//         email: '',
//         password: ''
//     });

//     const navigate = useNavigate();

//     const handleChange = (e) => {
//         const { name, value } = e.target;

//         const copySignupInfo = { ...signupInfo };
//         copySignupInfo[name] = value;

//         setSignupInfo(copySignupInfo);
//     };

//     console.log('signupInfo ->', signupInfo);

//     const handleSignup = async (e) => {
//         e.preventDefault();

//         const { name, email, password } = signupInfo;

//         if (!name || !email || !password) {
//             handleError('All fields are required');
//             return;
//         }

//         try {
//             const url = 'http://localhost:8080/auth/signup';

//             const response = await fetch(url, {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json'
//                 },
//                 body: JSON.stringify(signupInfo)
//             });

//             const result = await response.json();
//             const { success, message } = result;

//             if (success) {
//                 handleSuccess(message);

//                 setTimeout(() => {
//                     navigate('/login');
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
//             <h1>Signup</h1>

//             <form onSubmit={handleSignup}>
//                 <div>
//                     <label htmlFor="name">Name</label>
//                     <input
//                         type="text"
//                         name="name"
//                         value={signupInfo.name}
//                         onChange={handleChange}
//                         autoFocus
//                         placeholder="Enter your name"
//                     />
//                 </div>

//                 <div>
//                     <label htmlFor="email">Email</label>
//                     <input
//                         type="email"
//                         name="email"
//                         value={signupInfo.email}
//                         onChange={handleChange}
//                         placeholder="Enter your email"
//                     />
//                 </div>

//                 <div>
//                     <label htmlFor="password">Password</label>
//                     <input
//                         type="password"
//                         name="password"
//                         value={signupInfo.password}
//                         onChange={handleChange}
//                         placeholder="Enter your password"
//                     />
//                 </div>

//                 <button type="submit">Signup</button>

//                 <span>
//                     Already have an account?{' '}
//                     <Link to="/login">Login</Link>
//                 </span>
//             </form>

//             <ToastContainer />
//         </div>
//     );
// };

// export default Signup;

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { handleError, handleSuccess } from '../utility';

const Signup = () => {
    const [signupInfo, setSignupInfo] = useState({
        name: '',
        email: '',
        password: ''
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;

        setSignupInfo({
            ...signupInfo,
            [name]: value
        });
    };

    const handleSignup = async (e) => {
        e.preventDefault();

        const { name, email, password } = signupInfo;

        if (!name || !email || !password) {
            handleError('All fields are required');
            return;
        }

        try {
            const url = 'http://localhost:8080/auth/signup';

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(signupInfo)
            });

            const result = await response.json();
            const { success, message } = result;

            if (success) {
                handleSuccess(message);

                setSignupInfo({
                    name: '',
                    email: '',
                    password: ''
                });

                setTimeout(() => {
                    navigate('/login');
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
            <h1>Signup</h1>

            <form onSubmit={handleSignup}>

                <div>
                    <label htmlFor="name">Name</label>
                    <input
                        id="name"
                        type="text"
                        name="name"
                        value={signupInfo.name}
                        onChange={handleChange}
                        autoFocus
                        placeholder="Enter your name"
                    />
                </div>

                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={signupInfo.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                    />
                </div>

                <div>
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        value={signupInfo.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                    />
                </div>

                <button type="submit">Signup</button>

                <span>
                    Already have an account?{' '}
                    <Link to="/login">Login</Link>
                </span>

            </form>

            <ToastContainer />
        </div>
    );
};

export default Signup;


