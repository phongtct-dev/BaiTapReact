import  {FormContainer} from "../../../components/layout/userFormContainer"
import {ShowList} from "../../../components/layout/showListUser"

export const FormLayout = () => {

    return (
        <div
        style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh"}}
        >
        <ShowList />
        <FormContainer>
     
        </FormContainer>
        </div>
        
    )
}