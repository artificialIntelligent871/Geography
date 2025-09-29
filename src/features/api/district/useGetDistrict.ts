import Api from "@/features/utils/api.utils";
import Urls from "@/features/utils/urls.utils";
import { useQuery } from "@tanstack/react-query";

interface Response {
  data: DistrictData[];
  currentPage: number;
  pageSize: number;
  totalCount: number;
  totalPage: number;
  hasMore: boolean;
  status: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export default function useGetDistrictList({
  filter,
}: {
  filter: PaginationFilter;
}) {
  const query = useQuery({
    queryKey: ["get-district-list", filter],
    queryFn: async () => {
      const { data: resData } = await Api.post<Response>({
        url: Urls.getDistrictList(),
        data: filter,
      });

      return resData;
    },
    enabled: !!filter,
  });

  return query;
}
