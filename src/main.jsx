/* eslint-disable react-refresh/only-export-components */
import { createRoot } from "react-dom/client";
import { StrictMode, Suspense, lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";

const CreateEmployee = lazy(
  () => import("./pages/CreateEmployee/CreateEmployee.jsx"),
);
const EmployeeList = lazy(
  () => import("./pages/EmployeeList/EmployeeList.jsx"),
);

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <CreateEmployee />
      </Suspense>
    ),
  },
  {
    path: "/employee-list",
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
