// 1. Định nghĩa kiểu dữ liệu cho giá trị form
export interface LoginFormValues {
  email: string;
  password: string;
}

// 2. Định nghĩa kiểu dữ liệu cho props của Custom Input

export interface TextFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  // Thêm các props HTML input khác nếu cần
}