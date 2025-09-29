import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { addCityMutation } from "@/features/api/city";
import useGetStateDropdown from "@/features/api/state/useGetStateDropdown";
import { useGetCountryDropdown } from "@/features/api/country";
import useGetBlockDropdown from "@/features/api/block/useGetBlockDropdown";
import useGetdistrictDropdown from "@/features/api/district/useGetDistrictDropdown";

interface UseCityFormModalProps {
  modalClose: () => void;
  modalData: CityData | undefined;
}

export default function useCityFormModal({
  modalClose,
  modalData,
}: UseCityFormModalProps) {
  const { mutate: addCity } = addCityMutation();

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

  const { data: country } = useGetCountryDropdown();
  const { data: stateList } = useGetStateDropdown(countryId);
  const { data: districtList } = useGetdistrictDropdown(stateId);
  const { data: blockList } = useGetBlockDropdown(districtId);

  const countryOptions = [
    {
      label: "Please select country",
      value: "",
      disabled: true,
    },
    ...(country?.data ?? []).map((item) => ({
      label: item.countryName,
      value: item.countryId,
    })),
  ];

  const stateOptions = [
    {
      label: "Please select state",
      value: "",
      disabled: true,
    },
    ...(stateList?.data ?? []).map((item) => ({
      label: item.stateName,
      value: item.stateId,
    })),
  ];

  const districtOptions = [
    {
      label: "Please select district",
      value: "",
      disabled: true,
    },
    ...(districtList?.data ?? []).map((item) => ({
      label: item.districtName,
      value: item.districtId,
    })),
  ];

  const blockOptions = [
    {
      label: "Please select block",
      value: "",
      disabled: true,
    },
    ...(blockList?.data ?? []).map((item) => ({
      label: item.blockName,
      value: item.blockId,
    })),
  ];

  const onSubmit = handleSubmit((data) => {
    addCity(data, {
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
    stateOptions,
    register,
    errors,
    onSubmit,
    handleModalClose,
    control,
    countryOptions,
    countryId,
    districtOptions,
    blockOptions,
    stateId,
    districtId,
  };
}
