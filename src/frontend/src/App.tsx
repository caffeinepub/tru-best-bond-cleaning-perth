import { Toaster } from "@/components/ui/sonner";
import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import Layout from "./components/Layout";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import BathroomKitchen from "./pages/services/BathroomKitchen";
import BondCleaning from "./pages/services/BondCleaning";
import CarpetCleaning from "./pages/services/CarpetCleaning";
import OvenCleaning from "./pages/services/OvenCleaning";
import WallWashing from "./pages/services/WallWashing";
import WindowCleaning from "./pages/services/WindowCleaning";

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Toaster position="top-right" />
      <Layout />
    </>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: About,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: Contact,
});

const bondCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/bond-cleaning",
  component: BondCleaning,
});

const carpetCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/carpet-cleaning",
  component: CarpetCleaning,
});

const ovenCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/oven-cleaning",
  component: OvenCleaning,
});

const wallWashingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/wall-washing",
  component: WallWashing,
});

const windowCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/window-cleaning",
  component: WindowCleaning,
});

const bathroomKitchenRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/bathroom-kitchen",
  component: BathroomKitchen,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  aboutRoute,
  contactRoute,
  bondCleaningRoute,
  carpetCleaningRoute,
  ovenCleaningRoute,
  wallWashingRoute,
  windowCleaningRoute,
  bathroomKitchenRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
