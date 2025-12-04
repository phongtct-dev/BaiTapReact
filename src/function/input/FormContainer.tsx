import React from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import LoginFormUI from './LoginFormUI';
import type { LoginFormValues } from './types'; //  Sử dụng kiểu dữ liệu

// 1. Định nghĩa giá trị khởi tạo với kiểu dữ liệu
const loginInitialValues: LoginFormValues = { email: '',  password: '' };

// 2. Định nghĩa Schema Validation
const loginValidationSchema = Yup.object().shape({
  email: Yup.string().email('Email không hợp lệ').required('Bắt buộc'),
  password: Yup.string().min(6, 'Tối thiểu 6 ký tự').required('Bắt buộc'),
});

const FormContainer: React.FC = () => (
  // 3. Truyền kiểu dữ liệu FormValues vào generic của Formik
  <Formik<LoginFormValues>
    initialValues={loginInitialValues}
    validationSchema={loginValidationSchema}
    
    // Tham số 'values' bây giờ có kiểu là LoginFormValues
    onSubmit={(values, ) => {
      console.log('TSX Data:', values);
    }}
  >
    {/* 4. Render Props: formikProps tự động có kiểu FormikProps<LoginFormValues> */}
    {formikProps => (
        <LoginFormUI formik={formikProps} /> 
    )}
  </Formik>
);

export default FormContainer;