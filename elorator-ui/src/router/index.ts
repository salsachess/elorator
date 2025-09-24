import { createRouter, createWebHistory } from "@ionic/vue-router";
import { RouteRecordRaw } from "vue-router";
import { useAuthStore } from "@/store/auth";

const routes: Array<RouteRecordRaw> = [
  {
    path: "",
    redirect: "/rating-lists",
  },
  {
    path: "/sign-up",
    name: "sign-up",
    component: () => import("../views/auth/SignUp.vue"),
  },
  {
    path: "/sign-in",
    name: "sign-in",
    component: () => import("../views/auth/SignIn.vue"),
  },
  {
    path: "/rating-lists",
    name: "rating-lists",
    component: () => import("../views/VRatingLists.vue"),
  },
  {
    path: "/rating-lists/:id",
    name: "rating-list",
    component: () => import("../views/VRatingList.vue"),
  },
  {
    path: "/rating-lists/:id/games",
    name: "rating-list-games",
    component: () => import("../views/VRatingListGames.vue"),
  },
  {
    path: "/players",
    name: "players",
    component: () => import("../views/VPlayers.vue"),
  },
  {
    path: "/settings",
    name: "settings",
    component: () => import("../views/VSettings.vue"),
  },
  {
    path: "/sign-out",
    name: "sign-out",
    component: () => import("../views/VSignOut.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

router.beforeEach(async (to) => {
  const authStore = useAuthStore();

  if (
    authStore.isReady &&
    !authStore.isAuthenticated &&
    to.name !== "sign-in" &&
    to.name !== "sign-up"
  ) {
    return { name: "sign-in" };
  }
});

export default router;
