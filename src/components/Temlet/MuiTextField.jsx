import { useField } from 'formik';
import {TextField as MUITextField } from '@mui/material';
export  const MuiTextField = ({ name, label , ...otherProps }) => {

    // logic kết nối field và trạng thái lỗi meta 
    const [field, meta] = useField(name);

    // 2. cấu hình props cho MuiTextField 
    const configTextField ={
         
    ...field, //kết nối handlers và valuaes từ formik
    ...otherProps, // gắn các props Mui/Html còn lại ( label , type ....)

    /// cài đặt mui cơ bản 
    fullWidth: true,//cho input chiếm 100% chiều ngang
    variant: "outlined",//variant="outlined"
    label: label,//tiêu đề ô input

    };



    // xử lí lỗi , logic điều kiện
        //meta.touched → form input đã được chạm/blur (người dùng đã tương tác)
        //meta.error → Formik phát hiện input đang có lỗi (theo Yup hoặc validation)
    if (meta.touched && meta.error){
        // nếu đã chạm vào và có lỗi , bật error của mui
        configTextField.error = true;

        //Truyền chuỗi lỗi của Formik vào helperText của MUI
        configTextField.helperText = meta.error
    }


    // 4. Render component MUI
        return (
            <MuiTextField {...configTextField} />
        );

       
}
