import { lazy, Suspense } from "react";
import AppShell from "./layout/AppShell";
import { pages } from "./config/site";

const modules = {
  home: lazy(() => import("./pages/Home")),
  about: lazy(() => import("./pages/About")),
  contact: lazy(() => import("./pages/Contact")),
  works: lazy(() => import("./pages/Works")),
};

export const routes = [
  {
    element: <AppShell />,
    children: pages.map((page) => {
      const Page = modules[page.id];
      const element = (
        <Suspense fallback={null}>
          <Page />
        </Suspense>
      );

      if (page.path === "/") {
        return { index: true, element };
      }

      return { path: page.path.slice(1), element };
    }),
  },
];
