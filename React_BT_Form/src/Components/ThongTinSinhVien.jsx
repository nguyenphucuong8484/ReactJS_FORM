import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { themSinhVien } from '../Redux/StoreRedux';

const ThongTinSinhVien = () => {
    const dispatch = useDispatch();
    const { sinhVienSua } = useSelector(state => state.quanLySV);

    const [values, setValues] = useState({
        masv: '', fullname: '', sodienthoai: '', email: ''
    });


    useEffect(() => {
        setValues(sinhVienSua);
    }, [sinhVienSua]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setValues({ ...values, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
     
        if(!values.masv || !values.fullname) return alert("Vui lòng nhập đủ thông tin!");
        
        dispatch(themSinhVien(values));
  
        setValues({ masv: '', fullname: '', sodienthoai: '', email: '' });
    };

    return (
        <div className='container mt-4'>
            <p className='bg-dark text-light p-2 fs-3'>Thông Tin Sinh Viên</p>
            <form onSubmit={handleSubmit}>
                <div className='row'>
                    <div className='col-md-6 my-2'>
                        <label className="form-label fw-bold">Mã SV</label>
                        <input className='form-control' name='masv' value={values.masv} onChange={handleChange} disabled={sinhVienSua.masv !== ''} />
                    </div>
                    <div className='col-md-6 my-2'>
                        <label className="form-label fw-bold">Họ tên</label>
                        <input className='form-control' name='fullname' value={values.fullname} onChange={handleChange} />
                    </div>
                    <div className='col-md-6 my-2'>
                        <label className="form-label fw-bold">Số Điện Thoại</label>
                        <input className='form-control' name='sodienthoai' value={values.sodienthoai} onChange={handleChange} />
                    </div>
                    <div className='col-md-6 my-2'>
                        <label className="form-label fw-bold">Email</label>
                        <input className='form-control' name='email' value={values.email} onChange={handleChange} />
                    </div>
                </div>
                <button type="submit" className='btn btn-success mt-3'>
                    {sinhVienSua.masv !== '' ? 'Cập nhật sinh viên' : 'Thêm sinh viên'}
                </button>
            </form>
        </div>
    );
}
export default ThongTinSinhVien;