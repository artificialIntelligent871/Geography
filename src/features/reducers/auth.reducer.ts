import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define the initial state
const initialState: AuthState = {
  token: null,
  user: null,
  isLoading: false,
  isAuthenticated: false,
  userPermission: {},
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuth: (state, action: PayloadAction<AuthState>) => {
      state.token = action.payload.token;
      state.isLoading = action.payload.isLoading;
      state.isAuthenticated = action.payload.isAuthenticated;
    },
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
    },
    setUserPermission: (state, action: PayloadAction<PermissionsResponse>) => {
      state.userPermission = action.payload;
    },
    logout: () => initialState,
  },
});

// Export actions and reducer
export const { setAuth, setUserPermission, setUser, logout } =
  authSlice.actions;
export default authSlice.reducer;
