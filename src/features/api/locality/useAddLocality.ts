import Api from "@/features/utils/api.utils";
import Urls from "@/features/utils/urls.utils";
import { queryClient } from "@/queryClient";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "sonner";

export default function useAddLocality() {
  return useMutation({
    mutationKey: ["add-locality"],
    mutationFn: async (data: LocalityData) => {
      const isUpdate = !!data.localityId;

      const payload = {
        localityName: data.localityName,
        cityId: data.cityId,
        zipcode: data.zipcode,
        ...(isUpdate && { localityId: data.localityId }),
      };

      const config = {
        url: isUpdate ? Urls.updateLocality() : Urls.addLocality(),
        data: payload,
      };

      const { data: resData } = await Api.post<{ message: string }>(config);
      return resData;
    },
    onSuccess: (res) => {
      toast.success(res.message);
      queryClient.resetQueries({ queryKey: ["get-locality-list"] });
    },
    onError: (error: AxiosError<{ message?: string }>) => {
      toast.error(error.response?.data?.message);
    },
  });
}
