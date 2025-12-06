import { useMutation } from "@tanstack/react-query";
import { AsyncStorageService } from "../utills/asyncstorage";
import { APIURL } from "../environment/apiConfig";

const fetchSortedUsers = async ({ sortBy, range }: { 
  sortBy: string; 
  range: string;
}) => {
  console.log('sortBy:', sortBy);
  console.log('range:', range);
  
  const User = await AsyncStorageService.getUser();

  console.log('User =======>>>>>>>', User);
  console.log('User id =======>>>>>>>', User.userData.userId);
  

  // console.log('User.id =====>>>>', User.userId);
  const response = await fetch(
    `${APIURL}/auth/user/sortby?sortBy=${sortBy}&range=${range.toLowerCase()}&userId=${User.userData.userId}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${User.token}`,
      },
      // body: JSON.stringify(userIdsSortBy),
    }
  );

  console.log('Response===============>', response);
  

  if (!response.ok) throw new Error("Failed to fetch sorted users");

  return response.json();
};

export const useSortUsers = () => {
  const sortUser = useMutation({
    mutationFn: fetchSortedUsers,
  });

  return {sortUser}
};
