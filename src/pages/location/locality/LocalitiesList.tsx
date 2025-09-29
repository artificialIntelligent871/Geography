import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import TableData from "@/components/shared/DataTable/DataTable";
import ConfirmationDeleteModal from "@/components/shared/Modal/ConfirmationDeleteModal/ConfirmationDeleteModal";
import { FormProvider, useForm } from "react-hook-form";
import { useBreadcrumbs } from "@/features/context/BreadcrumbContext";
import SearchInput from "@/components/shared/SearchInput";
import AddUpdateFormModal from "./localityFormModal/AddUpdateFormModal";
import useLocalityList from "./useLocalitiesList";

export default function LocalityList() {
  const { setBreadcrumbs } = useBreadcrumbs();

  useEffect(() => {
    setBreadcrumbs([
      { label: "Geography", href: "/" },
      { label: "Locality List", href: "" },
    ]);
  }, [setBreadcrumbs]);

  const {
    localityData,
    closeDeleteModal,
    setPaginationFilter,
    openModal,
    onDelete,
    modalData,
    isDeleteModalOpen,
    isChildData,
    addLocalityModal,
    handleAdd,
    handleDeleteLocality,
    paginationFilter,
    isLoading,
  } = useLocalityList();

  const methods = useForm();

  const [columnToggleOptions] = useState([
    { key: "srNo", label: "Sr No", visible: true },
    { key: "localityName", label: "Locality Name", visible: true },
    { key: "cityName", label: "City Name", visible: true },
    { key: "blockName", label: "Block Name", visible: true },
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
            Localities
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
                Add Locality
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-3 bg-[#f2f7f4] py-2 tb:py-4 tb:mt-6">
          {localityData && localityData.data.length > 0 ? (
            <TableData
              tableData={localityData.data.map((item, index) => ({
                ...item,
                srNo: index + 1,
              }))}
              columns={visibleColumns}
              primaryKey="localityId"
              onEdit={(row) => openModal(row as unknown as LocalityData)}
              onDelete={(row) => onDelete(row as unknown as LocalityData)}
              isActionButton={() => true}
              paginationDetails={localityData}
              setPaginationFilter={setPaginationFilter}
              localStorageId="localityList"
              isLoading={isLoading}
              sortableColumns={["localityName", "cityName"]}
            />
          ) : (
            <div className="flex items-center justify-center h-40">
              <p className="text-gray-500">No localities found.</p>
            </div>
          )}
        </div>

        {addLocalityModal && (
          <AddUpdateFormModal
            isModalOpen={addLocalityModal}
            modalClose={closeDeleteModal}
            modalData={modalData}
          />
        )}

        {isDeleteModalOpen && (
          <ConfirmationDeleteModal
            modalData={modalData?.localityName ?? ""}
            isModalOpen={isDeleteModalOpen}
            modalClose={closeDeleteModal}
            onSubmit={handleDeleteLocality}
            isChildData={isChildData}
            title="Delete Locality"
            label="Locality Name:"
          />
        )}
      </div>
    </FormProvider>
  );
}
