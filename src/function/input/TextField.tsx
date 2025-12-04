import React from 'react';
import { useField } from 'formik';
import FormError from './FormError';
import type {TextFieldProps} from './types'; // Import kiểu đã định nghĩa

const TextField: React.FC<TextFieldProps> = ({ label, ...props }) => {
  
  // 1. Gắn kết Formik: 
  const [field] = useField(props); 
  
  return (
    <div className="form-group">
      <label htmlFor={props.name}>{label}</label>
      
 
      <input 
        className="form-control"
        {...field}  // name, value, onChange, onBlur
        {...props}  // type, placeholder
      />
      
  
      <FormError name={props.name} /> 
    </div>
  );
};

export default TextField;