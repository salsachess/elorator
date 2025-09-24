<script setup lang="ts">
import { useRatingListStore } from "@/store/ratingList";
import { showApiResponseErrorIfAny } from "@/utils/showApiResponseErrorIfAny";
import {
  IonAlert,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
} from "@ionic/vue";
import { ref } from "vue";

const ratingListStore = useRatingListStore();

const props = defineProps<{
  ratingList: any;
}>();

const deleteRatingListInProgress = ref(false);
const deleteRatingList = async (id: number) => {
  deleteRatingListInProgress.value = true;
  try {
    await ratingListStore.deleteRatingList(id);
  } catch (error) {
    await showApiResponseErrorIfAny(error, "Delete rating list failed");
  } finally {
    deleteRatingListInProgress.value = false;
  }
};

const ratingListRouterLink = () => {
  return {
    name: "rating-list",
    params: {
      id: props.ratingList.id,
    },
  };
};

const deleteAlertButtons = [
  {
    text: "Cancel",
    role: "cancel",
  },
  {
    text: "OK",
    role: "confirm",
    handler: async () => {
      await deleteRatingList(props.ratingList.id);
    },
  },
];
</script>

<template>
  <ion-card :key="props.ratingList.id">
    <ion-card-header>
      <ion-card-title>{{ props.ratingList.name }}</ion-card-title>
    </ion-card-header>

    <ion-button fill="clear" :router-link="ratingListRouterLink()"
      >View</ion-button
    >
    <ion-button
      fill="clear"
      :id="`delete-rating-list-alert-trigger-${props.ratingList.id}`"
      >Delete</ion-button
    >
    <ion-alert
      :trigger="`delete-rating-list-alert-trigger-${props.ratingList.id}`"
      header="Are You Sure?"
      :buttons="deleteAlertButtons"
    ></ion-alert>
  </ion-card>
</template>

<style scoped>
#container {
  text-align: center;
}
</style>
