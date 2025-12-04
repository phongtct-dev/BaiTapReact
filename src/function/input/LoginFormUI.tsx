import React from 'react';
import type { FormikProps } from 'formik'; // Import kiểu FormikProps
import TextField from './TextField';
import type { LoginFormValues } from './types'; // Import kiểu dữ liệu form

// Định nghĩa kiểu dữ liệu cho props 
interface LoginFormUIProps {
  formik: FormikProps<LoginFormValues>;
}

const LoginFormUI: React.FC<LoginFormUIProps> = ({ formik }) => {
  const { handleSubmit} = formik;

  return (
    // 1. Bao bọc form HTML và gắn handleSubmit
    <form onSubmit={handleSubmit} className="login-form">
      <h3>Đăng Nhập (TSX UI)</h3>
      
      {/* 2. Sử dụng component TextField đã định kiểu */}
      <TextField 
        label="Email" 
        name="email" 
        type="email" 
        placeholder="Nhập email"
      />
      
      <TextField 
        label="Mật khẩu" 
        name="password" 
        type="password" 
        placeholder="Nhập mật khẩu"
      />
      
      <button type="submit" >
      </button>
    </form>
  );
};

export default LoginFormUI;