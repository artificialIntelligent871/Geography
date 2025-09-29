import Api from "@/features/utils/api.utils";
import Urls from "@/features/utils/urls.utils";
import { useQuery } from "@tanstack/react-query";

export default function useGetDashbaordStats() {
  const query = useQuery({
    queryKey: ["get-dashbaord-stats"],
    queryFn: async () => {
      const { data: resData } = await Api.post<DashboardCountResponse>({
        url: Urls.dashbaordStats(),
      });
      return resData;
    },
  });
  return query;
}
