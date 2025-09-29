import Api from "@/features/utils/api.utils";
import Urls from "@/features/utils/urls.utils";
import { queryClient } from "@/queryClient";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "sonner";

export default function useDeleteLocality() {
  return useMutation({
    mutationKey: ["delete-locality"],
    mutationFn: async (data: LocalityData) => {
      const { data: resData } = await Api.delete<{ message: string }>({
        url: Urls.deleteLocality(data.localityId),
      });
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
