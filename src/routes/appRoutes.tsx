// import {
//   BrowserRouter as Router,
//   Route,
//   Routes,
//   Navigate,
// } from "react-router-dom";
// import { lazy, Suspense } from "react";
// import GeographyRoutes from "./geographyRoutes";
// import { useSelector } from "react-redux";
// import { getToken } from "@/features/selectors/auth.selector";

// const Login = lazy(() => import("../pages/auth/login"));

// const AppRoutes = () => {
//   const token = useSelector(getToken);

//   console.log(token, "<==token");

//   return (
//     <Router>
//       <Suspense fallback={<div>Loading...</div>}>
//         <Routes>
//           {token ? (
//             <Route path="/*" element={<GeographyRoutes />} />
//           ) : (
//             <>
//               <Route path="/login" element={<Login />} />
//               <Route path="*" element={<Navigate to="/login" replace />} />
//             </>
//           )}
//         </Routes>
//       </Suspense>
//     </Router>
//   );
// };

// export default AppRoutes;

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useSelector } from "react-redux";
import { getToken } from "@/features/selectors/auth.selector";
import { lazy, Suspense } from "react";

const Login = lazy(() => import("../pages/auth/login"));
const GeographyRoutes = lazy(() => import("./geographyRoutes"));

const AppRoutes = () => {
  const token = useSelector(getToken);

  return (
    <Router>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          {token ? (
            <Route path="/*" element={<GeographyRoutes />} />
          ) : (
            <>
              <Route path="/login" element={<Login />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </>
          )}
        </Routes>
      </Suspense>
    </Router>
  );
};

export default AppRoutes;
