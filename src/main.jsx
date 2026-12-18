import { createRoot } from "react-dom/client";
import { StrictMode, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import { lazy } from "react";
// import CreateEmployee from "./pages/CreateEmployee/CreateEmployee.jsx";
// import EmployeeList from "./pages/EmployeeList/EmployeeList.jsx";

const CreateEmployee = lazy(
  () => import("./pages/CreateEmployee/CreateEmployee.jsx"),
);
const EmployeeList = lazy(
  () => import("./pages/EmployeeList/EmployeeList.jsx"),
);

const router = createBrowserRouter([
  {
    path: "/",
    // element: <CreateEmployee />,
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <CreateEmployee />
      </Suspense>
    ),
  },
  {
    path: "/employee-list",
    // element: <EmployeeList />,
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <EmployeeList />
      </Suspense>
    ),
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
