

import { createSlice } from '@reduxjs/toolkit';



const initialState = {
  user: null,
  isAuthorized: false,
  temproryToken : null
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
    },
  
    removeUser: (state) => {
      state.user = null;
    },
    setIsAuthorized: (state, action) => {
      state.isAuthorized = action.payload;
    },

    setTemproryToken : (state , action) =>{
        state.temproryToken = action.payload;
    }
  },
});

export const { updateUser, setIsAuthorized, removeUser ,setTemproryToken } = userSlice.actions;

export const userReducer = userSlice.reducer;
