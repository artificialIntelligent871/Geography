import { Breadcrumbs } from "@/components/shared/BreadCrumbs/breadcrumbs";
import VerticalNavBar from "@/components/shared/VerticalNavBar/VerticalNavBar";
import { useSidebarTheme } from "@/features/auth/useSidebarTheme";
import { navigationData } from "@/features/utils/navigation.data";
import { useCallback, useState } from "react";
import { Outlet } from "react-router-dom";
import { useBreadcrumbs } from "@/features/context/BreadcrumbContext";
import { MenuIcon } from "lucide-react";

const DashboardLayout = () => {
  const [open, setOpen] = useState(true);
  const { breadcrumbs } = useBreadcrumbs();

  const toggleDrawer = useCallback((e: { preventDefault: () => void }) => {
    e?.preventDefault();
    setOpen((prev) => !prev);
  }, []);

  return (
    <div className="flex h-screen bg-gray-200 gap-x-4">
      <div
        className={`${
          open ? "w-[260px]" : "hidden sm:block sm:w-16"
        } bg-white rounded-tr-2xl transition-all duration-300`}
      >
        <VerticalNavBar
          isExpanded={open}
          data={navigationData}
          onToggleExpanded={() => setOpen(true)}
        />
      </div>
      <div className="flex flex-col flex-1 overflow-hidden gap-y-4">
        <div className="h-16 flex items-center justify-between px-6 rounded-2xl mt-2 mx-4 sm:ml-0 bg-primary">
          <div className="text-xl font-semibold flex items-center gap-x-2">
            <div
              onClick={toggleDrawer}
              className="w-6 flex items-center justify-center mr-3 cursor-pointer text-white"
            >
              <MenuIcon />
            </div>
            <Breadcrumbs items={breadcrumbs} />
          </div>
        </div>
        <main className="flex-1 overflow-auto px-6 -mb-4 bg-[#f2f7f4] mr-4 h-[calc(100vh-200px)">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
