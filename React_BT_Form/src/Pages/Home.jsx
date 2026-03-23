import React from 'react'
import ThongTinSinhVien from '../Components/ThongTinSinhVien'
import XuatSinhVien from '../Components/XuatSinhVien'

const Home = () => {
  return (
    <div className='container py-5'>
        <h1 className='text-center mb-4 text-primary'>QUẢN LÝ SINH VIÊN</h1>
    
        <section className='mb-5'>
            <ThongTinSinhVien />
        </section>

        <hr />

       
        <section className='mt-5'>
            <h3 className='mb-3'>Danh sách sinh viên hiện tại</h3>
            <XuatSinhVien />
        </section>
    </div>
  )
}

export default Home