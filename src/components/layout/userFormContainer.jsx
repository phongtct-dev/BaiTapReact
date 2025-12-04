
import { Formik} from "formik";
import { fromSchema } from "../../utils/formSchema";
import { useListUser } from "../../hook/useListUser";
import {userInitialValues} from "../../types/userInitialValues";
import {UseFormUi} from "../Temlet/MuiUserFormUI"



export const FormContainer = () => {

  const { addFirstList } = useListUser();
  return (
    // Cấu hình Formik logic
  <Formik
    initialValues={userInitialValues}
    validationSchema={fromSchema}



    onSubmit={(values, { setSubmitting }) => {
    addFirstList(values.name, values.sex);
    setSubmitting(false);
    }}
  >
    {/* Dùng Render Props để nhận formikProps và truyền xuống UI */}
    {formikProps => (
        <UseFormUi formik={formikProps} /> 
    )}
  </Formik>
  )
};




