import Api from "@/features/utils/api.utils";
import Urls from "@/features/utils/urls.utils";
import { useQuery } from "@tanstack/react-query";

export default function useGetBlockDropdown(districtId?: string) {
  const query = useQuery({
    queryKey: ["get-block-dropdown", districtId],
    queryFn: async () => {
      const { data: resData } = await Api.post<{ data: BlockData[] }>({
        url: Urls.dropdownBlock(),
        data: { districtId: districtId || null },
      });
      return resData;
    },
  });

  return query;
}
