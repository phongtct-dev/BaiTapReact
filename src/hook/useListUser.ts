import type { userType } from "../types/addListType";
import { useStoreList } from "../stores/listStore";

export const useListUser = () => {
  // lấy store ra dùng

  const { listA, setListA } = useStoreList();

  const addFirstList = (name: string, sex: boolean): void => {
    const newValue: userType = {
      id: listA.length + 1,
      name: name,
      sex: sex,
    };

    setListA([newValue, ...listA]);
  };

  const addEndList = (name: string, sex: boolean): void => {
    const newValue: userType = {
      id: listA.length + 1,
      name: name,
      sex: sex,
    };

    setListA([...listA, newValue]);
  };

  return {
    listA,
    setListA,
    addFirstList,
    addEndList,
  };
};
