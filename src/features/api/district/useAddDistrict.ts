import Api from "@/features/utils/api.utils";
import Urls from "@/features/utils/urls.utils";
import { queryClient } from "@/queryClient";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "sonner";

export default function useAddDistrict() {
  const addCityMutation = useMutation({
    mutationKey: ["add-district"],
    mutationFn: async (data: DistrictData) => {
      const isUpdate = !!data.districtId;
      const payload = {
        districtName: data.districtName,
        stateId: data.stateId,
        ...(isUpdate && { districtId: data.districtId }),
      };

      const config = {
        url: isUpdate ? Urls.updateDistrict() : Urls.addDistrict(),
        data: payload,
      };

      const { data: resData } = isUpdate
        ? await Api.post<{ message: string }>(config)
        : await Api.post<{ message: string }>(config);

      return resData;
    },
    onSuccess: (res) => {
      toast.success(res.message);
      queryClient.resetQueries({ queryKey: ["get-district-list"] });
    },
    onError: (error: AxiosError<{ message?: string }>) => {
      toast.error(error.response?.data?.message);
    },
  });

  return addCityMutation;
}
