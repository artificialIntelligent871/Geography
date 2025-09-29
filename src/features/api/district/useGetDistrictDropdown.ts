import Api from "@/features/utils/api.utils";
import Urls from "@/features/utils/urls.utils";
import { useQuery } from "@tanstack/react-query";

export default function useGetdistrictDropdown(stateId?: string) {
  const query = useQuery({
    queryKey: ["get-district-dropdown", stateId],
    queryFn: async () => {
      const { data: resData } = await Api.post<{ data: DistrictData[] }>({
        url: Urls.dropdownDistrict(),
        data: { stateId: stateId || null },
      });
      return resData;
    },
  });

  return query;
}
