import { createSlice } from '@reduxjs/toolkit';

const token = localStorage.getItem('token');
const roles = JSON.parse(localStorage.getItem('roles') || '[]');

const authSlice = createSlice({
  name: 'auth',
  initialState: { token: token || null, roles: roles, username: null },
  reducers: {
    setCredentials(state, action) {
      state.token = action.payload.token;
      state.roles = action.payload.roles || [];
      state.username = action.payload.username || null;
      localStorage.setItem('token', action.payload.token);
      localStorage.setItem('roles', JSON.stringify(action.payload.roles || []));
    },
    logout(state) {
      state.token = null;
      state.roles = [];
      state.username = null;
      localStorage.removeItem('token');
      localStorage.removeItem('roles');
    }
  }
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
