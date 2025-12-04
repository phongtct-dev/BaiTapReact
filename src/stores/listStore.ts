import { create } from "zustand";
import type {listUserType} from "../types/addListType"

export const useStoreList = create<listUserType> ((set) => ({

    listA :[],

    setListA: (newValue) => 
        set({
            listA: newValue
        })
}));