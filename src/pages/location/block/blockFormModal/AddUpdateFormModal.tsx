import { Controller, FormProvider, useForm } from "react-hook-form";
import ModalData from "@/components/shared/Modal/ModalData";
import FormInputField from "@/components/shared/Form/FormInput/FormInputField";
import FormSelect from "@/components/shared/Form/FormSelect";
import useFormModal from "./useAddUpdateFormModal";

interface ModalProps {
  isModalOpen: boolean;
  modalClose: () => void;
  modalData: BlockData | undefined;
}

const AddUpdateFormModal: React.FC<ModalProps> = ({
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
    stateId,
  } = useFormModal({ modalClose, modalData });

  return (
    <FormProvider {...methods}>
      <ModalData
        isModalOpen={isModalOpen}
        modalTitle={modalData?.blockId ? "Edit Block" : "Add Block"}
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
            rules={{ required: "Select a country" }}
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
            rules={{ required: "Select a state" }}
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
            rules={{ required: "Select a district" }}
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

          <FormInputField
            id="blockName"
            {...register("blockName", { required: "Enter Block Name" })}
            error={errors?.blockName}
            label="Block Name"
            placeholder="Enter Block name"
            containerClass="mt-0 tb:mt-0"
            className="text-lg"
            isMandatory
          />
        </div>
      </ModalData>
    </FormProvider>
  );
};

export default AddUpdateFormModal;
