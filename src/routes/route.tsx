import { createHashRouter } from "react-router-dom";
import AppWrapper from "@/layout/WrapperLayout";
import { RouteErrorFallback } from "@/error/ErrorFallback";
import allRoutes from "@/pages";
import NotFound from "./NotFound";

const CoreComponent = {
  element: <AppWrapper />,
  children: [
    ...allRoutes,
    {
      path: "*",
      element: <NotFound />,
    },
  ],
};
const BasicComponent = {
  path: "/",
  ...CoreComponent,
  errorElement: <RouteErrorFallback />,
};
export const router = createHashRouter([BasicComponent]);
