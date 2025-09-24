<script setup lang="ts">
import { useAuthStore } from "@/store/auth";
import { showApiResponseErrorIfAny } from "@/utils/showApiResponseErrorIfAny.js";
import {
  useIonRouter,
  IonButtons,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonInput,
  IonButton,
} from "@ionic/vue";
import { ref } from "vue";

const authStore = useAuthStore();
const ionRouter = useIonRouter();

const email = ref("");
const password = ref("");

const doSignUp = async () => {
  try {
    await authStore.signUp(email.value, password.value);

    ionRouter.push("/settings");
  } catch (error: any) {
    await showApiResponseErrorIfAny(error, "Sign up failed");
  }
};
</script>

<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button color="primary"></ion-menu-button>
        </ion-buttons>
        <ion-title>Sign Up</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Sign Up</ion-title>
        </ion-toolbar>
      </ion-header>

      <div id="container">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Sing Up</ion-card-title>
            <ion-card-subtitle>create account</ion-card-subtitle>
          </ion-card-header>

          <ion-card-content>
            <ion-input
              v-model="email"
              label="Email"
              label-placement="floating"
              fill="outline"
              placeholder="Email"
            ></ion-input>
            <br />
            <ion-input
              v-model="password"
              type="password"
              label="Password"
              label-placement="floating"
              fill="outline"
              placeholder="Password"
            ></ion-input>

            <ion-button @click="doSignUp()">Sign Up</ion-button>
            <ion-button fill="clear">Cancel</ion-button>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  </ion-page>
</template>

<style scoped>
#container {
  text-align: center;
}
</style>
