import { Router } from "@vaadin/router";

import "./pages/home/home";
import "./pages/product-page/product-page";
import "./pages/login/login"

window.addEventListener("DOMContentLoaded", () => {
  const outlet = document.querySelector("#app");

  if (!outlet) return;

  const router = new Router(outlet);

  router.setRoutes([
    {
      path: "/",
      component: "home-page",
    },
    {
      path: "/producto/:id",
      component: "product-page",
    },
    {
      path: "/login",
      component: "login-page",
    },
  ]);
});
