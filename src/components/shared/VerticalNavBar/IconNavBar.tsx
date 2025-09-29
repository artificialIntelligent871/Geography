import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { LocationIcon, LogoutIcon } from "../Icons";
import type { LucideIcon } from "lucide-react";
import logoImg from "@/assets/logo_png1.png";

interface ChildItem {
  label: string;
  link: string;
}

interface MenuItemProps {
  icon: LucideIcon;
  label: string;
  items?: ChildItem[];
  link?: string;
  onToggleFullMenu?: () => void;
}

const MenuItem: React.FC<MenuItemProps> = ({
  icon: Icon,
  label,
  items,
  link,
  onToggleFullMenu,
}) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const iconRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    if (iconRef.current) {
      const rect = iconRef.current.getBoundingClientRect();
      setTooltipPosition({
        top: rect.top,
        left: rect.right + 8,
      });
    }
    setIsHovered(true);
  };

  const handleClick = () => {
    const hasChildren = items && items.length > 0;
    onToggleFullMenu?.();
    if (!hasChildren && link) {
      navigate(link);
    }
  };

  return (
    <div
      className="relative z-[9998]"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        ref={iconRef}
        className="px-4 py-3 cursor-pointer transition-colors duration-200 text-gray-700 hover:text-primary text-center"
        onClick={handleClick}
      >
        <Icon className="w-6 h-6 mx-auto" />
      </div>

      {isHovered && (
        <div
          className="fixed bg-white shadow-lg rounded-md px-3 py-2 z-[99999] whitespace-nowrap border"
          style={{
            top: `${tooltipPosition.top}px`,
            left: `${tooltipPosition.left}px`,
          }}
        >
          <div className="text-sm font-medium text-primary">{label}</div>
        </div>
      )}
    </div>
  );
};

interface FullNavBarProps {
  data: {
    icon: LucideIcon;
    label: string;
    link?: string;
    items?: ChildItem[];
  }[];
}

interface IconHoverVerticalNavProps extends FullNavBarProps {
  onToggleExpanded?: () => void;
}

const IconHoverVerticalNav: React.FC<IconHoverVerticalNavProps> = ({
  data,
  onToggleExpanded,
}) => {
  return (
    <div className="h-screen text-primary w-16 z-[9998] flex flex-col relative bg-white shadow-lg">
      <div className="flex justify-center items-center p-4 mb-4">
        {/* <div className="w-12 h-12 text-primary">
          <LocationIcon />
        </div> */}
        <img src={logoImg} alt="logo" className="w-[100%] mx-auto" />
      </div>

      <div className="flex-1 overflow-y-auto py-2">
        {data.map((item, index) => (
          <MenuItem
            key={index}
            icon={item.icon}
            label={item.label}
            items={item.items}
            link={item.link}
            onToggleFullMenu={onToggleExpanded}
          />
        ))}
      </div>

      <div className="flex justify-center items-center p-4 mt-auto">
        <div className="w-12 h-12 text-primary">
          <LogoutIcon />
        </div>
      </div>
    </div>
  );
};

export default React.memo(IconHoverVerticalNav);
