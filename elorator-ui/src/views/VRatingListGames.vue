<script setup lang="ts">
import RatingListGames from "@/components/views/ratingList/RatingListGames.vue";
import { showError } from "@/utils/showError";
import {
  IonButtons,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
} from "@ionic/vue";
import { useRoute } from "vue-router";

const route = useRoute();

const { id: ratingListIdFromRouteParams } = route.params;

let ratingListId = 0;
if (typeof ratingListIdFromRouteParams === "string") {
  ratingListId = parseInt(ratingListIdFromRouteParams);
}

if (!ratingListId) {
  showError("No rating list id provided");
}
</script>

<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button color="primary"></ion-menu-button>
        </ion-buttons>
        <ion-title>Rating List Games</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Rating List Games</ion-title>
        </ion-toolbar>
      </ion-header>

      <div id="container">
        <rating-list-games :rating-list-id="ratingListId"></rating-list-games>
      </div>
    </ion-content>
  </ion-page>
</template>

<style scoped>
#container {
  text-align: center;
}
</style>
