import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isAuth:false,
    user:null,
    loginAt:null,
    email:''
}

export const authSlice = createSlice({
    name:'authSlice',
    initialState,
    reducers:{
        setAuth:(state,action)=>
        {
            const payload = action.payload;
            if(payload===null)
            {
                state.isAuth = false
                state.user = null;
                state.loginAt = null;
                return;
            }
            else
                state.isAuth = true

            const user = payload.user ? payload.user : payload;
            state.user = user;
            state.loginAt = payload.loginAt || state.loginAt || Date.now();
        },
        setEmail:(state,action)=>
        {
            const email = action.payload;
            state.email = email;
        }
    }
})

export const {setAuth,setEmail} = authSlice.actions;
export default authSlice.reducer;

