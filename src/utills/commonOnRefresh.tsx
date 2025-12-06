import { QueryClient } from "@tanstack/react-query";

const queryClient = new QueryClient(); // Create a query client instance

// Define the common refreshing function
export const commonOnRefresh = (
  setRefreshing: React.Dispatch<React.SetStateAction<boolean>>,
  queryKey: string | undefined
) => {
  setRefreshing(true);
  setTimeout(() => {
    setRefreshing(false);
    queryClient.invalidateQueries([queryKey]);
  }, 2000);
};
