import { useForm } from "react-hook-form";
import { useEffect } from "react";
import useGetStateDropdown from "@/features/api/state/useGetStateDropdown";
import { useGetCountryDropdown } from "@/features/api/country";
import useGetdistrictDropdown from "@/features/api/district/useGetDistrictDropdown";
import { useAddBlockMutation } from "@/features/api/block";

interface UseFormModalProps {
  modalClose: () => void;
  modalData: BlockData | undefined;
}

export default function useFormModal({
  modalClose,
  modalData,
}: UseFormModalProps) {
  const { mutate: addBlock } = useAddBlockMutation();

  const {
    reset,
    handleSubmit,
    register,
    control,
    formState: { errors },
    watch,
  } = useForm({
    values: modalData,
  });

  const countryId = watch("countryId");
  const stateId = watch("stateId");

  const { data: country } = useGetCountryDropdown();
  const { data: stateList } = useGetStateDropdown(countryId);
  const { data: districtList } = useGetdistrictDropdown(stateId);

  const countryOptions = [
    { label: "Please select Country", value: "", disabled: true },
    ...(country?.data ?? []).map((item) => ({
      label: item.countryName,
      value: item.countryId,
    })),
  ];

  const stateOptions = [
    { label: "Please select State", value: "", disabled: true },
    ...(stateList?.data ?? []).map((item) => ({
      label: item.stateName,
      value: item.stateId,
    })),
  ];

  const districtOptions = [
    { label: "Please select District", value: "", disabled: true },
    ...(districtList?.data ?? []).map((item) => ({
      label: item.districtName,
      value: item.districtId,
    })),
  ];

  const onSubmit = handleSubmit((data) => {
    addBlock(data, {
      onSuccess: () => {
        handleModalClose();
      },
    });
  });

  const handleModalClose = () => {
    reset();
    modalClose();
  };

  useEffect(() => {
    reset(modalData);
  }, [modalData, reset]);

  return {
    countryOptions,
    stateOptions,
    districtOptions,
    countryId,
    stateId,
    control,
    register,
    errors,
    onSubmit,
    handleModalClose,
  };
}
