import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import TableData from "@/components/shared/DataTable/DataTable";
import ConfirmationDeleteModal from "@/components/shared/Modal/ConfirmationDeleteModal/ConfirmationDeleteModal";
import { FormProvider, useForm } from "react-hook-form";
import { useBreadcrumbs } from "@/features/context/BreadcrumbContext";
import SearchInput from "@/components/shared/SearchInput";
import useDistrictList from "./useDistrictList";
import AddUpdateFormModal from "./districtFormModal/AddUpdateFormModal";

export default function DistrictList() {
  const { setBreadcrumbs } = useBreadcrumbs();

  useEffect(() => {
    setBreadcrumbs([
      { label: "Geography", href: "/" },
      {
        label: "City List",
        href: "",
      },
    ]);
  }, [setBreadcrumbs]);

  const {
    apidata,
    closeDeleteModal,
    setPaginationFilter,
    openModal,
    onDelete,
    modalData,
    isDeleteModalOpen,
    isChildData,
    addModal,
    handleAdd,
    handleDelete,
    paginationFilter,
    isLoading,
  } = useDistrictList();

  const methods = useForm();

  const [columnToggleOptions] = useState([
    { key: "srNo", label: "Sr No", visible: true },
    { key: "districtName", label: "District Name", visible: true },
    { key: "stateName", label: "State Name", visible: true },
    { key: "countryName", label: "Country Name", visible: true },
  ]);

  const visibleColumns = columnToggleOptions.reduce(
    (acc, col) => {
      if (col.visible) acc[col.key] = col.label;
      return acc;
    },
    {} as Record<string, string>
  );
  return (
    <FormProvider {...methods}>
      <div className="w-full px-2 overflow-x-auto sm:px-4 py-4">
        <div className="flex mb-5 justify-between items-center">
          <h1 className="font-semibold capitalize text-xl text-black">
            Districts
          </h1>
          <div className="flex justify-between items-center space-x-2 tb:space-x-4">
            <div>
              <SearchInput
                placeholder="Search..."
                searchValue={paginationFilter?.search || ""}
                setPaginationFilter={setPaginationFilter}
                className="w-80"
              />
            </div>
            <div className="flex items-center space-x-5 tb:space-x-7">
              <Button className="py-2 w-fit" onClick={handleAdd}>
                Add District
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-3 bg-[#f2f7f4] py-2 tb:py-4 tb:mt-6">
          {apidata && apidata.data.length > 0 ? (
            <TableData
              tableData={apidata?.data.map((item, index) => ({
                ...item,
                srNo: index + 1,
              }))}
              columns={visibleColumns}
              primaryKey="districtId"
              onEdit={(row) => openModal(row as unknown as DistrictData)}
              onDelete={(row) => onDelete(row as unknown as DistrictData)}
              isActionButton={() => true}
              paginationDetails={apidata}
              setPaginationFilter={setPaginationFilter}
              localStorageId="cityList"
              isLoading={isLoading}
              sortableColumns={["cityName", "stateName", "countryName"]}
            />
          ) : (
            <div className="flex items-center justify-center h-40">
              <p className="text-gray-500">No district found.</p>
            </div>
          )}
        </div>

        {addModal && (
          <AddUpdateFormModal
            isModalOpen={addModal}
            modalClose={closeDeleteModal}
            modalData={modalData}
          />
        )}
        {isDeleteModalOpen && (
          <ConfirmationDeleteModal
            modalData={modalData?.districtName ?? ""}
            isModalOpen={isDeleteModalOpen}
            modalClose={closeDeleteModal}
            onSubmit={handleDelete}
            isChildData={isChildData}
            title={"Delete District Name"}
            label={"District Name :"}
          />
        )}
      </div>
    </FormProvider>
  );
}
