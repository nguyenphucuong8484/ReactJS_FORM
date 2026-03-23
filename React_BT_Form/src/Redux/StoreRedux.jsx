import { configureStore, createSlice } from '@reduxjs/toolkit';

const sinhVienSlice = createSlice({
    name: 'quanLySinhVien',
    initialState: {
        danhSachSV: [],
        sinhVienSua: { masv: '', fullname: '', sodienthoai: '', email: '' }
    },
    reducers: {
        themSinhVien: (state, action) => {
          
            const index = state.danhSachSV.findIndex(sv => sv.masv === action.payload.masv);
            if (index !== -1) {
        
                state.danhSachSV[index] = action.payload;
            } else {
               
                state.danhSachSV.push(action.payload);
            }
          
            state.sinhVienSua = { masv: '', fullname: '', sodienthoai: '', email: '' };
        },
        xoaSinhVien: (state, action) => {
            state.danhSachSV = state.danhSachSV.filter(sv => sv.masv !== action.payload);
        },
        suaSinhVien: (state, action) => {
    
            state.sinhVienSua = action.payload;
        }
    }
});

export const { themSinhVien, xoaSinhVien, suaSinhVien } = sinhVienSlice.actions;

export const store = configureStore({
    reducer: {
        quanLySV: sinhVienSlice.reducer
    }
});