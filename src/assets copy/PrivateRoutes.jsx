// import { useEffect, useState } from "react"
// import { useAuth } from "../context/auth"
// import { Outlet } from "react-router-dom"

// export const  PrivateRoutes=()=>{
//     const [ok, setOk]=useState(false)
//     const [auth, setAuth]=useAuth()
//     useEffect(()=>{
//         const authCheck=()=>{
//             fetch('http://localhost:3233/auth/user-login',{
//                 headers:{
//                     'authorization':auth?.token
//                 }
//             }).then((res1)=>{
//                 res1.json().then((res2)=>{
//                     if(res1.ok){
//                         setOk(true)
//                     }
//                     else{
//                         setOk(false)
//                     }
//                 })
//             })
//         }
//         if(auth.token)
//             authCheck()
//     },[auth.token])
//     return ok?<Outlet/>:null 
// }
import { useEffect, useState } from "react";
import { useAuth } from "../context/auth";
import { Outlet, Navigate } from "react-router-dom";

export const PrivateRoutes = () => {
  const [ok, setOk] = useState(null); // null = loading, true/false = checked
  const [auth] = useAuth();

  useEffect(() => {
    const authCheck = async () => {
      try {
        const res = await fetch("http://localhost:3233/auth/user-login", {
          headers: {
            authorization: auth?.token,
          },
        });

        if (res.ok) {
          setOk(true);
        } else {
          setOk(false);
        }
      } catch (err) {
        console.error("Auth check failed:", err);
        setOk(false);
      }
    };

    if (auth.token) {
      authCheck();
    } else {
      setOk(false);
    }
  }, [auth.token]);

  if (ok === null) {
    return <div>Loading...</div>; // 👈 Show a loader/spinner
  }

  return ok ? <Outlet /> : <Navigate to="/Signin" replace />;
};
