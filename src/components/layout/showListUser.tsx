

import {useListUser} from "../../hook/useListUser"
import {Box} from "@mui/material"
export const ShowList = () => {
    const { listA } = useListUser();


    return (

        <Box sx ={{ background :"pink",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
         }} >
      { (
        <ul>
          {listA.map((user) => (
            <li key={user.id}
            style={{color: "blue"}}
            >
              {user.id}. {user.name} - {user.sex ? "Nam" : "Nữ"}
            </li>
          ))}
        </ul>
      )}
    
        </Box>
       
    )
}