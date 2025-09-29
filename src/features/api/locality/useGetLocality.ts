import Api from "@/features/utils/api.utils";
import Urls from "@/features/utils/urls.utils";
import { useQuery } from "@tanstack/react-query";

interface Response {
  data: LocalityData[];
  currentPage: number;
  pageSize: number;
  totalCount: number;
  totalPage: number;
  hasMore: boolean;
  status: number;
}

export default function useGetLocalityList({
  filter,
}: {
  filter: PaginationFilter;
}) {
  return useQuery({
    queryKey: ["get-locality-list", filter],
    queryFn: async () => {
      const { data: resData } = await Api.post<Response>({
        url: Urls.getLocalityList(),
        data: filter,
      });
      return resData;
    },
    enabled: !!filter,
  });
}
