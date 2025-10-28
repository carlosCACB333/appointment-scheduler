import { Outlet } from "react-router";

export const AppLayut = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Outlet />
    </div>
  );
};
