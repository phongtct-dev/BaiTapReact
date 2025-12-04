import React from 'react';
import { ErrorMessage } from 'formik';

// Định nghĩa props cho FormError
interface FormErrorProps {
  name: string;
}

const FormError: React.FC<FormErrorProps> = ({ name }) => {
  return (
    <ErrorMessage name={name}>
      {errorMessage => (
        <div 
          className="error-message" 
          style={{ color: '#dc3545',
             fontSize: '0.85rem' }}
        >
          ❗️ {errorMessage}
        </div>
      )}
    </ErrorMessage>
  );
};

export default FormError;