import * as Yup from "yup";

export const fromSchema = Yup.object({
    name: Yup.string()
            .required("không được để rổng"),
    sex: Yup.boolean()   
})