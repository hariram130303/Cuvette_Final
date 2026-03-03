import { createSlice } from '@reduxjs/toolkit'

// Simple slice as placeholder. If you have RTK Query set up, replace with the apiSlice config.
// Kept small to avoid coupling during refactor.
const initialState = { status: 'idle', data: null, error: null }

const apiSlice = createSlice({
  name: 'api',
  initialState,
  reducers: {
    requestStart(state) { state.status = 'loading'; state.error = null },
    requestSuccess(state, action) { state.status = 'succeeded'; state.data = action.payload },
    requestFailed(state, action) { state.status = 'failed'; state.error = action.payload },
  }
})

export const { requestStart, requestSuccess, requestFailed } = apiSlice.actions
export default apiSlice.reducer
