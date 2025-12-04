

export interface userType  {   
    id : number;
    name: string;
    sex: boolean;
}

export interface listUserType{
    listA: userType[];
    setListA: (newList : userType[]) => void; 
}

