import authReducer from '@/features/auth/redux/authSlice';
import { combineReducers } from '@reduxjs/toolkit';

const rootReducer = combineReducers({
  auth: authReducer,
  // Add other feature reducers here as you build them
  // properties: propertiesReducer,
  // user: userReducer,
});

export default rootReducer;