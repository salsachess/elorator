<script setup lang="ts">
import {
  IonApp,
  IonContent,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonMenu,
  IonMenuToggle,
  IonNote,
  IonRouterOutlet,
  IonSplitPane,
} from "@ionic/vue";
import { computed } from "vue";
import {
  footballOutline,
  footballSharp,
  headsetOutline,
  headsetSharp,
  heartOutline,
  heartSharp,
  mailOutline,
  mailSharp,
  paperPlaneOutline,
  paperPlaneSharp,
} from "ionicons/icons";
import { useAuthStore } from "@/store/auth";
import { Preferences } from "@capacitor/preferences";
import { useRoute, useRouter } from "vue-router";
import { logOutSharp, logOutOutline } from "ionicons/icons";
import { ref } from "vue";

const router = useRouter();
const authStore = useAuthStore();
const route = useRoute();

const appPages = [
  {
    title: "Sign In",
    name: "sign-in",
    public: true,
    iosIcon: mailOutline,
    mdIcon: mailSharp,
  },
  {
    title: "Sign Up",
    name: "sign-up",
    public: true,
    iosIcon: paperPlaneOutline,
    mdIcon: paperPlaneSharp,
  },
  {
    title: "Rating Lists",
    name: "rating-lists",
    public: false,
    iosIcon: headsetOutline,
    mdIcon: headsetSharp,
  },
  {
    title: "Players",
    name: "players",
    public: false,
    iosIcon: footballOutline,
    mdIcon: footballSharp,
  },
  {
    title: "Settings",
    name: "settings",
    public: false,
    iosIcon: heartOutline,
    mdIcon: heartSharp,
  },
  {
    title: "Sign Out",
    name: "sign-out",
    public: false,
    iosIcon: logOutOutline,
    mdIcon: logOutSharp,
  },
];

const actualPages = computed(() =>
  appPages.filter((p) => {
    if (authStore.isAuthenticated && !p.public) {
      return true;
    }

    if (!authStore.isAuthenticated && p.public) {
      return true;
    }

    return false;
  }),
);

const userEmail = computed(() => {
  if (authStore.user === null) {
    return "";
  }

  return authStore.user.email;
});

const isReady = ref(false);
const initPage = async () => {
  isReady.value = false;
  const { value: accessToken } = await Preferences.get({ key: "access_token" });
  if (!accessToken) {
    await authStore.setNotAuthenticated();
    await router.push("/sign-in");
    isReady.value = true;

    return;
  }

  authStore.accessToken = accessToken;
  try {
    await authStore.fetchUser();
  } finally {
    if (!authStore.isAuthenticated && route.name !== "sign-in") {
      await router.push("/sign-in");
    }
    isReady.value = true;
  }
};

initPage();
</script>

<template>
  <ion-app>
    <div v-if="!isReady || !authStore.isReady">loading...</div>
    <ion-split-pane v-else content-id="main-content">
      <ion-menu content-id="main-content" type="overlay">
        <ion-content>
          <ion-list id="inbox-list">
            <ion-list-header>Elorator</ion-list-header>
            <ion-note>{{ userEmail }}</ion-note>

            <ion-menu-toggle
              :auto-hide="false"
              v-for="(p, i) in actualPages"
              :key="i"
            >
              <ion-item
                router-direction="root"
                :router-link="{ name: p.name }"
                lines="none"
                :detail="false"
                class="hydrated"
                :class="{ selected: route.name === p.name }"
              >
                <ion-icon
                  aria-hidden="true"
                  slot="start"
                  :ios="p.iosIcon"
                  :md="p.mdIcon"
                ></ion-icon>
                <ion-label>{{ p.title }}</ion-label>
              </ion-item>
            </ion-menu-toggle>
          </ion-list>
        </ion-content>
      </ion-menu>
      <ion-router-outlet id="main-content"></ion-router-outlet>
    </ion-split-pane>
  </ion-app>
</template>

<style scoped>
ion-item {
  cursor: pointer;
}

ion-menu ion-content {
  --background: var(--ion-item-background, var(--ion-background-color, #fff));
}

ion-menu.md ion-content {
  --padding-start: 8px;
  --padding-end: 8px;
  --padding-top: 20px;
  --padding-bottom: 20px;
}

ion-menu.md ion-list {
  padding: 20px 0;
}

ion-menu.md ion-note {
  margin-bottom: 30px;
}

ion-menu.md ion-list-header,
ion-menu.md ion-note {
  padding-left: 10px;
}

ion-menu.md ion-list#inbox-list {
  border-bottom: 1px solid var(--ion-color-step-150, #d7d8da);
}

ion-menu.md ion-list#inbox-list ion-list-header {
  font-size: 22px;
  font-weight: 600;

  min-height: 20px;
}

ion-menu.md ion-list#labels-list ion-list-header {
  font-size: 16px;

  margin-bottom: 18px;

  color: #757575;

  min-height: 26px;
}

ion-menu.md ion-item {
  --padding-start: 10px;
  --padding-end: 10px;
  border-radius: 4px;
}

ion-menu.md ion-item.selected {
  --background: rgba(var(--ion-color-primary-rgb), 0.14);
}

ion-menu.md ion-item.selected ion-icon {
  color: var(--ion-color-primary);
}

ion-menu.md ion-item ion-icon {
  color: #616e7e;
}

ion-menu.md ion-item ion-label {
  font-weight: 500;
}

ion-menu.ios ion-content {
  --padding-bottom: 20px;
}

ion-menu.ios ion-list {
  padding: 20px 0 0 0;
}

ion-menu.ios ion-note {
  line-height: 24px;
  margin-bottom: 8px;
}

ion-menu.ios ion-item {
  --padding-start: 16px;
  --padding-end: 16px;
  --min-height: 50px;
}

ion-menu.ios ion-item.selected ion-icon {
  color: var(--ion-color-primary);
}

ion-menu.ios ion-item ion-icon {
  font-size: 24px;
  color: #73849a;
}

ion-menu.ios ion-list#labels-list ion-list-header {
  margin-bottom: 8px;
}

ion-menu.ios ion-list-header,
ion-menu.ios ion-note {
  padding-left: 16px;
  padding-right: 16px;
}

ion-note {
  display: inline-block;
  font-size: 16px;

  color: var(--ion-color-medium-shade);
}

ion-item.selected {
  --color: var(--ion-color-primary);
}
</style>
