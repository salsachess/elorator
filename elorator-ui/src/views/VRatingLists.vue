<script setup lang="ts">
import { showApiResponseErrorIfAny } from "@/utils/showApiResponseErrorIfAny.js";
import RatingListCard from "@/components/views/ratingLists/RatingListCard.vue";
import { useRatingListStore } from "@/store/ratingList";
import {
  IonButtons,
  IonButton,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
} from "@ionic/vue";
import { watch, computed, ref } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const ratingListStore = useRatingListStore();

const createInitialInProgress = ref(false);
const createInitial = async () => {
  createInitialInProgress.value = true;
  try {
    await ratingListStore.createInitial();
    await fetchRatingLists();
  } catch (error) {
    await showApiResponseErrorIfAny(error, "Create initial failed");
  } finally {
    createInitialInProgress.value = false;
  }
};

const fetchRatingListsInProgress = ref(false);
const fetchRatingLists = async () => {
  fetchRatingListsInProgress.value = true;
  try {
    await ratingListStore.fetchRatingLists();
  } catch (error) {
    await showApiResponseErrorIfAny(error, "Fetch rating lists failed");
  } finally {
    fetchRatingListsInProgress.value = false;
  }
};

const thereAreNoRatingLists = computed(() => {
  return (
    ratingListStore.ratingLists !== null &&
    ratingListStore.ratingLists.length === 0
  );
});

watch(
  () => route.name,
  () => {
    fetchRatingLists();
  },
  { immediate: true },
);
</script>

<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button color="primary"></ion-menu-button>
        </ion-buttons>
        <ion-title>Rating Lists</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Rating Lists</ion-title>
        </ion-toolbar>
      </ion-header>

      <div id="container">
        <ion-button
          v-if="thereAreNoRatingLists"
          :disabled="createInitialInProgress"
          @click="createInitial()"
          >Create Initial</ion-button
        >

        <br />

        <template v-if="ratingListStore.ratingLists === null"
          >loading...</template
        >
        <template
          v-if="
            ratingListStore.ratingLists !== null &&
            ratingListStore.ratingLists.length === 0
          "
          >No rating list yet</template
        >
        <template
          v-else
          v-for="ratingList in ratingListStore.ratingLists"
          :key="ratingList.id"
        >
          <rating-list-card :rating-list="ratingList"></rating-list-card>
        </template>
      </div>
    </ion-content>
  </ion-page>
</template>

<style scoped>
#container {
  text-align: center;
}
</style>
