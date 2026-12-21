import { Outlet } from "react-router-dom";
import DemoBanner from "../Components/DemoBanner";

export default function Root() {
  return (
    <>
      <DemoBanner />
      <Outlet />
    </>
  );
}
