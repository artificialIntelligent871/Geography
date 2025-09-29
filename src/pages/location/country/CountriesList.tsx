import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import TableData from "@/components/shared/DataTable/DataTable";
import useCountriesList from "./useCountriesList";
import CountryFormModal from "./countryFormModal/CountryFormModal";
import ConfirmationDeleteModal from "@/components/shared/Modal/ConfirmationDeleteModal/ConfirmationDeleteModal";
import { FormProvider, useForm } from "react-hook-form";
import { useBreadcrumbs } from "@/features/context/BreadcrumbContext";
import SearchInput from "@/components/shared/SearchInput";

export default function CountriesList() {
  const { setBreadcrumbs } = useBreadcrumbs();

  useEffect(() => {
    setBreadcrumbs([
      { label: "Geography", href: "/" },
      {
        label: "Country List",
        href: "",
      },
    ]);
  }, [setBreadcrumbs]);

  const {
    countryList,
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
    isLoading,
  } = useCountriesList();
  const methods = useForm();

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [columnToggleOptions, _setColumnToggleOptions] = useState([
    { key: "srNo", label: "Sr No", visible: true },
    { key: "countryName", label: "Country Name", visible: true },
  ]);

  // Filter visible columns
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
            Countries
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
              <Button className="py-2 w-fit" onClick={handleAddCountry}>
                Add Country
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-3 bg-[#f2f7f4] py-2 tb:py-4 tb:mt-6">
          {countryList && countryList.data.length > 0 ? (
            <TableData
              tableData={countryList?.data.map((item, index) => ({
                ...item,
                srNo: index + 1,
                status: "active", // Add a default status
              }))}
              columns={visibleColumns}
              primaryKey="countryId"
              onEdit={(row) => openModal(row)}
              onDelete={(row) => onDelete(row)}
              isActionButton={() => true}
              paginationDetails={countryList}
              setPaginationFilter={setPaginationFilter}
              localStorageId="countryList"
              isLoading={isLoading}
              sortableColumns={["countryName"]}
            />
          ) : (
            <div className="flex items-center justify-center h-64">
              <p className="text-gray-500">No countries found.</p>
            </div>
          )}
        </div>

        {addCountryModal && (
          <CountryFormModal
            isModalOpen={addCountryModal}
            modalClose={closeDeleteModal}
            modalData={modalData}
          />
        )}
        {isDeleteModalOpen && (
          <ConfirmationDeleteModal
            title={"Delete Country Name"}
            label={"Country Name :"}
            modalData={modalData?.countryName}
            isModalOpen={isDeleteModalOpen}
            modalClose={closeDeleteModal}
            onSubmit={confirmDelete}
            isChildData={isChildData}
          />
        )}
      </div>
    </FormProvider>
  );
}
