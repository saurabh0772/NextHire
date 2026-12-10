import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { updateProfileApi } from '@/features/profile/profile.api';

export const updateProfile = createAsyncThunk(
    'auth/updateProfile',
    async (formData, { rejectWithValue }) => {
        try {
            return await updateProfileApi(formData);
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: null,
        token: null,
        loading: false,
        error: null,
    },
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload?.user || action.payload;
            if (action.payload?.token) {
                state.token = action.payload.token;
            } else if (action.payload === null) {
                state.token = null;
            }
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(updateProfile.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
            })
            .addCase(updateProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || action.error.message;
            });
    },
});

export const { setUser, setLoading } = authSlice.actions;
export default authSlice.reducer;

