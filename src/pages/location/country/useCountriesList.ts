import {
  deleteCountryMutation,
  useGetCountryList,
} from "@/features/api/country";
import { useCallback, useState } from "react";

export default function useCountriesList() {
  const [addCountryModal, setAddCountryModal] = useState(false);
  const [modalData, setModalData] = useState<CountryData>({} as CountryData);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const [isChildData, setIsChildData] = useState<string | undefined>();
  const [paginationFilter, setPaginationFilter] = useState<PaginationFilter>({
    currentPage: 1,
    pageSize: 10,
    search: "",
  });
  const { mutate: deleteCountry } = deleteCountryMutation();

  const { data: countryList, isLoading } = useGetCountryList({
    filter: paginationFilter,
  });

  const closeDeleteModal = (): void => {
    setModalData({ countryId: "", countryName: "" });
    setAddCountryModal(false);
    setIsChildData("");
    setIsDeleteModalOpen(false);
  };

  const handleAddCountry = () => {
    setModalData({ countryId: "", countryName: "" });
    setAddCountryModal(true);
    setIsChildData("");
  };

  const openModal = useCallback((data = { countryId: "", countryName: "" }) => {
    setAddCountryModal(true);
    setModalData(data);
    setIsChildData("");
  }, []);

  const onDelete = useCallback((data: CountryData) => {
    setIsDeleteModalOpen(true);
    setModalData(data);
    setIsChildData("");
  }, []);

  const confirmDelete = async () => {
    deleteCountry(modalData, {
      onSuccess: () => {
        closeDeleteModal();
      },
    });
  };

  return {
    countryList,
    isLoading,
    closeDeleteModal,
    setPaginationFilter,
    openModal,
    onDelete,
    addCountryModal,
    handleAddCountry,
    modalData,
    isDeleteModalOpen,
    confirmDelete,
    isChildData,
    paginationFilter,
  };
}
