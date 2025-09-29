import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import DrawerAccordion from "../DrawerAccordion";
import logoImg from "@/assets/logo1.jpg";
import { getUserDetail } from "@/features/selectors/auth.selector";
import { logout } from "@/features/reducers/auth.reducer";
import { LogOutIcon } from "lucide-react";

const FullNavBar = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const user = useSelector(getUserDetail);

  const handleAccordionToggle = (index: number) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? -1 : index));
  };

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="flex flex-col w-[260px] h-screen bg-white border-r">
      {/* Logo */}
      <div
        onClick={() => {
          navigate("/administrator-panel");
        }}
        className="p-4 border-b cursor-pointer"
      >
        <img src={logoImg} alt="logo" className="w-[98%] mx-auto" />
      </div>

      {/* Menu Items */}
      <nav className="flex-1 overflow-y-auto px-2 space-y-1 py-4 scrollbar-none">
        {data?.map((item, index) => (
          <DrawerAccordion
            key={index}
            item={item}
            isOpen={activeIndex === index}
            changeActiveIndex={() => handleAccordionToggle(index)}
            postOnClick={() => {}}
            user={user}
          />
        ))}
      </nav>
      <div
        onClick={handleLogout}
        className="flex text-center px-4 py-4 shadow-sm mt-auto cursor-pointer mb-4 bg-primary text-white font-bold"
      >
        <LogOutIcon />
        <p className="ml-4">Log out</p>
      </div>
    </div>
  );
};

export default FullNavBar;
