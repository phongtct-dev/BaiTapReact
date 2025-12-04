import { Button, Box } from '@mui/material'; // Import các thành phần MUI
import  {MuiTextField} from "./MuiTextField";

 export const UseFormUi = ({formik}) => {
    const { handleSubmit, isSubmitting } = formik;

    return (
        <Box component="form" //Tức là MUI <Box> sẽ render thành:<form></form>
        onSubmit={handleSubmit}>
      <h2>Đăng Nhập (MUI UI)</h2>
      
      {/* 1. Sử dụng Custom Input Component */}
      <MuiTextField 
        name="email" 
        label="Email" 
        type="email" 
      />
      
      <MuiTextField 
        name="password" 
        label="Mật khẩu" 
        type="password" 
      />
      
      {/* 2. Nút Submit MUI */}
      <Button 
        type="submit" 
        fullWidth 
        disabled={isSubmitting} // Dùng trạng thái Formik để disable
      >
        {isSubmitting ? 'Đang Xử Lý...' : 'Đăng Nhập'}
      </Button>
    </Box>
  );

}

