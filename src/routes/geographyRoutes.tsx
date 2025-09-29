// import { Navigate, Route, Routes } from "react-router-dom";
// import DashboardLayout from "@/features/layouts/DashboardLayout/dashboardLayout";
// import { lazy } from "react";

// const Dashboard = lazy(() => import("../pages/homePage/HomePage"));
// const CountriesList = lazy(
//   () => import("../pages/location/country/CountriesList")
// );
// const StatesList = lazy(() => import("../pages/location/state/StatesList"));
// const CitiesList = lazy(() => import("../pages/location/city/CitiesList"));
// const DistrictList = lazy(
//   () => import("../pages/location/district/DistrictList")
// );
// const BlockList = lazy(() => import("../pages/location/block/BlockList"));
// const LocalitiesList = lazy(
//   () => import("../pages/location/locality/LocalitiesList")
// );

// export default function GeographyRoutes() {
//   return (
//     <Routes>
//       <Route index element={<Navigate to="/geograpy" replace />} />
//       <Route path="/geograpy" element={<DashboardLayout />}>
//         <Route index Component={Dashboard} />
//         <Route path="countries" Component={CountriesList} />
//         <Route path="states" Component={StatesList} />
//         <Route path="districts" Component={DistrictList} />
//         <Route path="blocks" Component={BlockList} />
//         <Route path="cities" Component={CitiesList} />
//         <Route path="localities" Component={LocalitiesList} />
//       </Route>
//     </Routes>
//   );
// }

import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "@/features/layouts/DashboardLayout/dashboardLayout";
import { lazy } from "react";

const Dashboard = lazy(() => import("../pages/homePage/HomePage"));
const CountriesList = lazy(
  () => import("../pages/location/country/CountriesList")
);
const StatesList = lazy(() => import("../pages/location/state/StatesList"));
const DistrictList = lazy(
  () => import("../pages/location/district/DistrictList")
);
const BlockList = lazy(() => import("../pages/location/block/BlockList"));
const CitiesList = lazy(() => import("../pages/location/city/CitiesList"));
const LocalitiesList = lazy(
  () => import("../pages/location/locality/LocalitiesList")
);

export default function GeographyRoutes() {
  return (
    <Routes>
      <Route index element={<Navigate to="/geograpy" replace />} />
      <Route path="/geograpy" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="countries" element={<CountriesList />} />
        <Route path="states" element={<StatesList />} />
        <Route path="districts" element={<DistrictList />} />
        <Route path="blocks" element={<BlockList />} />
        <Route path="cities" element={<CitiesList />} />
        <Route path="localities" element={<LocalitiesList />} />
      </Route>
      <Route path="*" element={<Navigate to="/geograpy" replace />} />
    </Routes>
  );
}
