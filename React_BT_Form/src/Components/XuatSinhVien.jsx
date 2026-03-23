import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { xoaSinhVien, suaSinhVien } from '../Redux/StoreRedux';

const XuatSinhVien = () => {
    const { danhSachSV } = useSelector(state => state.quanLySV);
    const dispatch = useDispatch();

    return (
        <div className='container'>
            <table className='table table-bordered mt-3'>
                <thead className='table-dark text-light'>
                    <tr>
                        <th>Mã Sinh Viên</th>
                        <th>Họ Tên</th>
                        <th>Số Điện thoại</th>
                        <th>Email</th>
                        <th>Thao tác</th>
                    </tr>
                </thead>
                <tbody>
                    {danhSachSV.map((sv, index) => (
                        <tr key={index}>
                            <td>{sv.masv}</td>
                            <td>{sv.fullname}</td>
                            <td>{sv.sodienthoai}</td>
                            <td>{sv.email}</td>
                            <td>
                                <button className='btn btn-danger me-2' onClick={() => dispatch(xoaSinhVien(sv.masv))}>Xóa</button>
                                <button className='btn btn-primary' onClick={() => dispatch(suaSinhVien(sv))}>Sửa</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
export default XuatSinhVien;