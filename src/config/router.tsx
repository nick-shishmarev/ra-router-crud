import { createBrowserRouter } from "react-router";
import Layout from "../components/Layout/Layout";
import { HomePage } from "../pages/HomePage";
import { NewPage } from "../pages/NewPage";
import { ShowPage } from "../pages/ShowPage";
import { NotFoundPage } from "../pages/NotFoundPage";

export const  router= createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/posts",
        index: true,
        element: <HomePage />,
      },
      {
        path: "/posts/new",
        element: <NewPage />,
      },
      {
        path: "/posts/:id",
        element: <ShowPage />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      }
    ]
  }
])