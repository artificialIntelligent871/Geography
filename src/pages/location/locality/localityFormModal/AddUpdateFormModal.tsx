// LocalityFormModal.tsx
import { Controller, FormProvider, useForm } from "react-hook-form";
import ModalData from "@/components/shared/Modal/ModalData";
import FormInputField from "@/components/shared/Form/FormInput/FormInputField";
import FormSelect from "@/components/shared/Form/FormSelect";
import useLocalityFormModal from "./useAddUpdateFormModal";

interface LocalityModalProps {
  isModalOpen: boolean;
  modalClose: () => void;
  modalData: LocalityData | undefined;
}

const LocalityFormModal: React.FC<LocalityModalProps> = ({
  isModalOpen,
  modalClose,
  modalData,
}) => {
  const methods = useForm();

  const {
    register,
    errors,
    onSubmit,
    handleModalClose,
    stateOptions,
    control,
    countryOptions,
    countryId,
    districtOptions,
    blockOptions,
    cityOptions,
    stateId,
    districtId,
    blockId,
  } = useLocalityFormModal({ modalClose, modalData });

  return (
    <FormProvider {...methods}>
      <ModalData
        isModalOpen={isModalOpen}
        modalTitle={modalData?.localityId ? "Edit Locality" : "Add Locality"}
        modalClose={handleModalClose}
        buttons={[
          {
            btnText: "Submit",
            buttonCss: "py-1.5 px-5",
            btnClick: onSubmit,
          },
        ]}
      >
        <div>
          <Controller
            name="countryId"
            control={control}
            rules={{ required: "Select a Country" }}
            render={({ field }) => (
              <FormSelect
                {...field}
                label="Country"
                options={countryOptions}
                placeholder="Select Country"
                error={errors.countryId}
                isMandatory
              />
            )}
          />

          <Controller
            name="stateId"
            control={control}
            rules={{ required: "Select a State" }}
            render={({ field }) => (
              <FormSelect
                {...field}
                label="State"
                options={stateOptions}
                placeholder="Select State"
                error={errors.stateId}
                isMandatory
                disabled={!countryId}
              />
            )}
          />

          <Controller
            name="districtId"
            control={control}
            rules={{ required: "Select a District" }}
            render={({ field }) => (
              <FormSelect
                {...field}
                label="District"
                options={districtOptions}
                placeholder="Select District"
                error={errors.districtId}
                isMandatory
                disabled={!stateId}
              />
            )}
          />

          <Controller
            name="blockId"
            control={control}
            rules={{ required: "Select a Block" }}
            render={({ field }) => (
              <FormSelect
                {...field}
                label="Block"
                options={blockOptions}
                placeholder="Select Block"
                error={errors.blockId}
                isMandatory
                disabled={!districtId}
              />
            )}
          />

          <Controller
            name="cityId"
            control={control}
            rules={{ required: "Select a City" }}
            render={({ field }) => (
              <FormSelect
                {...field}
                label="City"
                options={cityOptions}
                placeholder="Select City"
                error={errors.cityId}
                isMandatory
                disabled={!blockId}
              />
            )}
          />

          <FormInputField
            id="localityName"
            {...register("localityName", { required: "Enter Locality Name" })}
            error={errors?.localityName}
            label="Locality Name"
            placeholder="Enter locality name"
            containerClass="mt-0 tb:mt-0"
            className="text-lg"
            isMandatory
          />

          <FormInputField
            id="zipCode"
            {...register("zipcode", { required: "Enter Zip Code" })}
            error={errors?.zipcode}
            label="Zip Code"
            placeholder="Enter zip code"
            containerClass="mt-4"
            className="text-lg"
            isMandatory
          />
        </div>
      </ModalData>
    </FormProvider>
  );
};

export default LocalityFormModal;
