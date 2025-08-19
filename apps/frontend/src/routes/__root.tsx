import { Outlet, createRootRoute, redirect } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { TanstackDevtools } from "@tanstack/react-devtools";

import Header from "../components/Header";

export const Route = createRootRoute({
  // component: () => (
  //   <>
  //     {/* <Header /> */}
  //     <Outlet />
  //     <TanstackDevtools
  //       config={{
  //         position: 'bottom-left',
  //       }}
  //       plugins={[
  //         {
  //           name: 'Tanstack Router',
  //           render: <TanStackRouterDevtoolsPanel />,
  //         },
  //       ]}
  //     />
  //   </>
  // ),
  beforeLoad: ({ location }) => {
    const token = localStorage.getItem("token");

    // let users access /login even without token
    if (!token && location.pathname !== "/Login") {
      throw redirect({ to: "/Login" });
    }

    // if already logged in, redirect away from login page
    if (token && location.pathname === "/") {
      throw redirect({ to: "/tasks" });
    }
  },
  component: () => <Outlet />,
});
