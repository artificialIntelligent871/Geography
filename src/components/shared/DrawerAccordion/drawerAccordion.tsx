import { useNavigate } from "react-router-dom";
import type { FC } from "react";
import type { LucideIcon } from "lucide-react";

interface ChildItem {
  label: string;
  link: string;
  moduleKey: string;
  permission: string;
}

interface NavItem {
  icon?: LucideIcon;
  label?: string;
  link?: string;
  items?: ChildItem[];
  moduleKey?: string | string[];
  permission?: string;
}

interface DrawerAccordionProps {
  item: NavItem;
  isOpen: boolean;
  changeActiveIndex: () => void;
  postOnClick?: () => void;
  user: unknown;
}

const DrawerAccordion: FC<DrawerAccordionProps> = ({ item }) => {
  const navigate = useNavigate();

  const onClick = () => {
    if (item?.link) return navigate(item.link);
  };

  const Icon = item.icon;

  return (
    <div className="w-full overflow-hidden py-1 px-4 text-gray-700">
      <button
        className="flex items-center justify-between w-full py-1 text-left focus:outline-none text-sm hover:text-primary font-medium py-2 rounded-lg"
        onClick={onClick}
      >
        <div className="flex flex-1 items-center">
          <div className="w-6 flex items-center justify-center mr-3">
            {Icon && <Icon className="w-5 h-5" />} {/* Lucide icon here */}
          </div>
          <span className="whitespace-nowrap overflow-hidden text-ellipsis hover:underline">
            {item?.label}
          </span>
        </div>
      </button>
    </div>
  );
};

export default DrawerAccordion;
