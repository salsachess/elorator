<script setup lang="ts">
import { useAuthStore } from "@/store/auth";
import {
  useIonRouter,
  IonButtons,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
} from "@ionic/vue";

const authStore = useAuthStore();
const ionRouter = useIonRouter();

const initView = async () => {
  await authStore.signOut();

  ionRouter.push({ name: "sign-in" });
};

initView();
</script>

<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button color="primary"></ion-menu-button>
        </ion-buttons>
        <ion-title>Sign Out</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Sign Out</ion-title>
        </ion-toolbar>
      </ion-header>

      <div id="container">signing out...</div>
    </ion-content>
  </ion-page>
</template>

<style scoped>
#container {
  text-align: center;
}
</style>
