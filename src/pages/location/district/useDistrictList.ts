import {
  deleteDistrictMutation,
  useGetDistrictList,
} from "@/features/api/district";
import { useCallback, useState } from "react";

export default function useDistrictList() {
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

  const [modalData, setModalData] = useState<DistrictData | undefined>();
  const [addModal, setAddModal] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isChildData, setIsChildData] = useState<string | undefined>();

  const { mutate: deleteDistrict } = deleteDistrictMutation();
  const { data: apidata, isLoading } = useGetDistrictList({
    filter: paginationFilter,
  });

  const handleAdd = () => {
    setModalData({
      districtId: "",
      districtName: "",
      stateId: "",
      countryId: "",
    });
    setAddModal(true);
    setIsChildData("");
  };

  const closeDeleteModal = () => {
    setModalData(undefined);
    setAddModal(false);
    setIsDeleteModalOpen(false);
    setIsChildData("");
  };

  const openModal = useCallback((data: DistrictData) => {
    setModalData(data);
    setAddModal(true);
    setIsChildData("");
  }, []);

  const onDelete = useCallback((data: DistrictData) => {
    setIsDeleteModalOpen(true);
    setModalData(data);
    setIsChildData("");
  }, []);

  const handleDelete = async () => {
    if (modalData) {
      deleteDistrict(modalData, {
        onSuccess: () => {
          closeDeleteModal();
        },
      });
    }
  };

  return {
    apidata,
    setPaginationFilter,
    paginationFilter,
    handleAdd,
    modalData,
    addModal,
    closeDeleteModal,
    openModal,
    onDelete,
    isDeleteModalOpen,
    handleDelete,
    isChildData,
    isLoading,
  };
}
