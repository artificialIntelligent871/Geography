// useLocalityFormModal.ts
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { useGetCountryDropdown } from "@/features/api/country";
import useGetStateDropdown from "@/features/api/state/useGetStateDropdown";
import useGetdistrictDropdown from "@/features/api/district/useGetDistrictDropdown";
import useGetBlockDropdown from "@/features/api/block/useGetBlockDropdown";
import useGetCityDropdown from "@/features/api/city/useGetCityDropdown";
import { useAddLocality } from "@/features/api/locality";

interface UseLocalityFormModalProps {
  modalClose: () => void;
  modalData: LocalityData | undefined;
}

export default function useLocalityFormModal({
  modalClose,
  modalData,
}: UseLocalityFormModalProps) {
  const { mutate: addLocality } = useAddLocality();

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
  const districtId = watch("districtId");
  const blockId = watch("blockId");

  const { data: country } = useGetCountryDropdown();
  const { data: stateList } = useGetStateDropdown(countryId);
  const { data: districtList } = useGetdistrictDropdown(stateId);
  const { data: blockList } = useGetBlockDropdown(districtId);
  const { data: cityList } = useGetCityDropdown(blockId);

  const countryOptions = [
    { label: "Please select country", value: "", disabled: true },
    ...(country?.data ?? []).map((item) => ({
      label: item.countryName,
      value: item.countryId,
    })),
  ];

  const stateOptions = [
    { label: "Please select state", value: "", disabled: true },
    ...(stateList?.data ?? []).map((item) => ({
      label: item.stateName,
      value: item.stateId,
    })),
  ];

  const districtOptions = [
    { label: "Please select district", value: "", disabled: true },
    ...(districtList?.data ?? []).map((item) => ({
      label: item.districtName,
      value: item.districtId,
    })),
  ];

  const blockOptions = [
    { label: "Please select block", value: "", disabled: true },
    ...(blockList?.data ?? []).map((item) => ({
      label: item.blockName,
      value: item.blockId,
    })),
  ];

  const cityOptions = [
    { label: "Please select city", value: "", disabled: true },
    ...(cityList?.data ?? []).map((item) => ({
      label: item.cityName,
      value: item.cityId,
    })),
  ];

  const onSubmit = handleSubmit((data) => {
    addLocality(data, {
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
    register,
    control,
    errors,
    onSubmit,
    handleModalClose,
    countryOptions,
    stateOptions,
    districtOptions,
    blockOptions,
    cityOptions,
    countryId,
    stateId,
    districtId,
    blockId,
  };
}
