// import {Navigate, Route, Routes} from 'react-router-dom'

// import "react-toastify/dist/ReactToastify.css";
// import React from 'react'
// import Login from './pages/Login'
// import Signup from './pages/Signup'
// import Home from './pages/Home'

// const App = () => {
//   return (
//     <div className='App'>
//       <Routes>
//         <Route path = "/" element={< Navigate to ="/login"/>}/>
//         <Route path = "/login" element={<Login/>}/>
//         <Route path = "/home" element={< Home/>}/>
//         <Route path = "/signup" element={< Signup/>}/>
//       </Routes>
      
      
      
//     </div>
//   )
// }

// export default App

import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';

import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';

const App = () => {
    return (
        <div className="App">
            <Routes>
                <Route path="/" element={<Navigate to="/login" />} />

                <Route path="/login" element={<Login />} />

                <Route path="/signup" element={<Signup />} />

                <Route path="/home" element={<Home />} />
            </Routes>
        </div>
    );
};

export default App;
