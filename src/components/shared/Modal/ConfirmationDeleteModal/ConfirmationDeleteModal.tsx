import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import ModalData from "../ModalData";

interface DeleteModalProps {
  modalData: string;
  label: string;
  title: string;
  isModalOpen: boolean;
  modalClose: () => void;
  onSubmit: () => void;
  isChildData?: string | undefined;
}

const ConfirmationDeleteModal: React.FC<DeleteModalProps> = ({
  title,
  label,
  modalData,
  isModalOpen,
  modalClose,
  onSubmit,
  isChildData,
}) => {
  return (
    <div>
      <ModalData
        isModalOpen={isModalOpen}
        modalTitle={title}
        modalClose={modalClose}
        buttons={[
          {
            btnText: "Cancel",
            buttonCss: "py-1.5 px-5",
            btnClick: modalClose,
          },
          {
            btnText: "Submit",
            buttonCss: "py-1.5 px-5",
            btnClick: onSubmit,
          },
        ]}
      >
        <div>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="truncate max-w-[500px] cursor-default">
                  <span className="font-semibold mr-1">{label}</span>
                  {modalData}
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <span>{modalData}</span>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          {isChildData && (
            <div className="border-t mt-2 pt-2">
              <span className="font-bold text-black break-words">
                {isChildData}
              </span>
            </div>
          )}
        </div>
      </ModalData>
    </div>
  );
};

export default ConfirmationDeleteModal;
