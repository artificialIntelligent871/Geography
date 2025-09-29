import Api from "@/features/utils/api.utils";
import Urls from "@/features/utils/urls.utils";
import { queryClient } from "@/queryClient";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "sonner";

export default function useAddBlock() {
  const addBlockMutation = useMutation({
    mutationKey: ["add-block"],
    mutationFn: async (data: BlockData) => {
      const isUpdate = !!data.blockId;
      const payload = {
        blockName: data.blockName,
        districtId: data.districtId,
        ...(isUpdate && { blockId: data.blockId }),
      };

      const config = {
        url: isUpdate ? Urls.updateBlock() : Urls.addBlock(),
        data: payload,
      };

      const { data: resData } = await Api.post<{ message: string }>(config);

      return resData;
    },
    onSuccess: (res) => {
      toast.success(res.message);
      queryClient.resetQueries({ queryKey: ["get-block-list"] });
    },
    onError: (error: AxiosError<{ message?: string }>) => {
      toast.error(error.response?.data?.message);
    },
  });

  return addBlockMutation;
}
