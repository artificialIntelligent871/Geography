import Api from "@/features/utils/api.utils";
import Urls from "@/features/utils/urls.utils";
import { useQuery } from "@tanstack/react-query";

export default function useGetCityDropdown(blockId?: string) {
  const query = useQuery({
    queryKey: ["get-city-dropdown", blockId],
    queryFn: async () => {
      const { data: resData } = await Api.post<{ data: CityData[] }>({
        url: Urls.dropdownCity(),
        data: { blockId: blockId || null },
      });
      return resData;
    },
  });

  return query;
}
