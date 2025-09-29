import Api from "@/features/utils/api.utils";
import Urls from "@/features/utils/urls.utils";
import { useQuery } from "@tanstack/react-query";

export default function useGetLocalityDropdown(cityId?: string) {
  return useQuery({
    queryKey: ["get-locality-dropdown", cityId],
    queryFn: async () => {
      const { data: resData } = await Api.post<{ data: LocalityData[] }>({
        url: Urls.dropdownLocality(),
        data: { cityId: cityId || null },
      });
      return resData;
    },
  });
}
