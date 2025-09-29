import { useDeleteLocality } from "@/features/api/locality";
import useGetLocalityList from "@/features/api/locality/useGetLocality";
import { useCallback, useState } from "react";

export default function useLocalityList() {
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
  });

  const [modalData, setModalData] = useState<LocalityData | undefined>();
  const [addLocalityModal, setAddLocalityModal] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isChildData, setIsChildData] = useState<string | undefined>();

  const { mutate: deleteLocality } = useDeleteLocality();
  const { data: localityData, isLoading } = useGetLocalityList({
    filter: paginationFilter,
  });

  const handleAdd = () => {
    setModalData({
      localityId: "",
      localityName: "",
      cityId: "",
      cityName: "",
      blockName: "",
      districtName: "",
      stateId: "",
      countryId: "",
      zipcode: "",
      blockId: "",
      districtId: "",
    });
    setAddLocalityModal(true);
    setIsChildData("");
  };

  const closeDeleteModal = () => {
    setModalData(undefined);
    setAddLocalityModal(false);
    setIsDeleteModalOpen(false);
    setIsChildData("");
  };

  const openModal = useCallback((data: LocalityData) => {
    setModalData(data);
    setAddLocalityModal(true);
    setIsChildData("");
  }, []);

  const onDelete = useCallback((data: LocalityData) => {
    setIsDeleteModalOpen(true);
    setModalData(data);
    setIsChildData("");
  }, []);

  const handleDeleteLocality = async () => {
    if (modalData) {
      deleteLocality(modalData, {
        onSuccess: () => {
          closeDeleteModal();
        },
      });
    }
  };

  return {
    localityData,
    setPaginationFilter,
    paginationFilter,
    handleAdd,
    modalData,
    addLocalityModal,
    closeDeleteModal,
    openModal,
    onDelete,
    isDeleteModalOpen,
    handleDeleteLocality,
    isChildData,
    isLoading,
  };
}
