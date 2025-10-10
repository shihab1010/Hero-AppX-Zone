import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router";
import Root from "./pages/Root/Root.jsx";
import Home from "./pages/Home/Home.jsx";
import AllApp from "./pages/AllApp/AllApp.jsx";
import NoAppFound from "./pages/NoAppFound/NoAppFound.jsx";
import AppDetails from "./pages/AppDetails/AppDetails.jsx";
import NoPageFound from "./pages/NoPageFound/NoPageFound.jsx";
import MyInstallation from "./pages/MyInstalation/MyInstallation.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <NoPageFound />,
    children: [
      {
        index: true,
        loader: () => fetch("/apps.json"),
        Component: Home,
      },
      {
        path: "/apps",
        loader: () => fetch("./apps.json"),
        Component: AllApp,
      },
      {
        path: "/apps/:id",
        loader: () => fetch("/apps.json"),
        Component: AppDetails,
        errorElement: <NoAppFound />,
      },
      {
        path: "/error",
        element: <NoAppFound />,
      },
      {
        path: "/installation",
        loader: () => fetch("/apps.json"),
        Component: MyInstallation,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
