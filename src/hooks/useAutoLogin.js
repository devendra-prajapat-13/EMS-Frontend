import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { setAuth } from "../store/auth-slice";

export const useAutoLogin = () =>
{
    const [loading,setLoading] = useState(true);
    const dispatch = useDispatch();
    useEffect(()=>{
        (async()=>
        {
            try{
                const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/api/auth/refresh`,{
                    withCredentials:true,
                });
                if(res.status===200)
                {
                    if(res.data.success)
                    {
                        const storedLoginAt = localStorage.getItem('loginAt');
                        const loginAt = res.data.workSummary?.loginTime
                            ? new Date(res.data.workSummary.loginTime).getTime()
                            : storedLoginAt ? Number(storedLoginAt) : Date.now();
                        if (!storedLoginAt || res.data.workSummary?.loginTime) localStorage.setItem('loginAt', loginAt);
                        dispatch(setAuth({ user: res.data.user, loginAt }));
                    }
                    setLoading(false)
                }
                else
                    setLoading(false)

            }
            catch(err)
            {
                console.log(err)
                setLoading(false)
            }

        })();
    }, [dispatch])
    return loading;
}
