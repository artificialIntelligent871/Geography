import { useDeleteBlockMutation } from "@/features/api/block";
import useGetBlockList from "@/features/api/block/useGetBlock";
import { useCallback, useState } from "react";

export default function useBlockList() {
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
    sortBy: "blockName",
    sortOrder: "asc",
  });

  const [modalData, setModalData] = useState<BlockData | undefined>();
  const [addModal, setAddModal] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isChildData, setIsChildData] = useState<string | undefined>();

  const { mutate: deleteBlock } = useDeleteBlockMutation();
  const { data: apidata, isLoading } = useGetBlockList({
    filter: paginationFilter,
  });

  const handleAdd = () => {
    setModalData({
      blockId: "",
      blockName: "",
      districtId: "",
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

  const openModal = useCallback((data: BlockData) => {
    setModalData(data);
    setAddModal(true);
    setIsChildData("");
  }, []);

  const onDelete = useCallback((data: BlockData) => {
    setIsDeleteModalOpen(true);
    setModalData(data);
    setIsChildData("");
  }, []);

  const handleDelete = async () => {
    if (modalData) {
      deleteBlock(modalData, {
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
