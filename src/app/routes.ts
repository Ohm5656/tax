import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Dashboard } from "./components/Dashboard";
import { Strategies } from "./components/Strategies";
import { Simulation } from "./components/Simulation";
import { Insights } from "./components/Insights";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      { path: "strategies", Component: Strategies },
      { path: "simulation", Component: Simulation },
      { path: "insights", Component: Insights },
    ],
  },
]);
