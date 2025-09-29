import { deleteCityMutation, useGetCityList } from "@/features/api/city";
import { useCallback, useState } from "react";

export default function useCityList() {
  const [paginationFilter, setPaginationFilter] = useState<
    PaginationFilter & {
      sortBy?: string;
      sortOrder?: "asc" | "desc";
    }
  >({
    currentPage: 1,
    pageSize: 10,
    status: 1,
    search: "",
    sortBy: "cityName",
    sortOrder: "asc",
  });

  const [modalData, setModalData] = useState<CityData | undefined>();
  const [addCityModal, setAddCityModal] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isChildData, setIsChildData] = useState<string | undefined>();

  const { mutate: deleteCity } = deleteCityMutation();
  const { data: cityData, isLoading } = useGetCityList({
    filter: paginationFilter,
  });

  const handleAdd = () => {
    setModalData({
      cityId: "",
      cityName: "",
      blockId: "",
      blockName: "",
      stateId: "",
      countryId: "",
    });
    setAddCityModal(true);
    setIsChildData("");
  };

  const closeDeleteModal = () => {
    setModalData(undefined);
    setAddCityModal(false);
    setIsDeleteModalOpen(false);
    setIsChildData("");
  };

  const openModal = useCallback((data: CityData) => {
    setModalData(data);
    setAddCityModal(true);
    setIsChildData("");
  }, []);

  const onDelete = useCallback((data: CityData) => {
    setIsDeleteModalOpen(true);
    setModalData(data);
    setIsChildData("");
  }, []);

  const handleDeleteCity = async () => {
    if (modalData) {
      deleteCity(modalData, {
        onSuccess: () => {
          closeDeleteModal();
        },
      });
    }
  };

  return {
    cityData,
    setPaginationFilter,
    paginationFilter,
    handleAdd,
    modalData,
    addCityModal,
    closeDeleteModal,
    openModal,
    onDelete,
    isDeleteModalOpen,
    handleDeleteCity,
    isChildData,
    isLoading,
  };
}
