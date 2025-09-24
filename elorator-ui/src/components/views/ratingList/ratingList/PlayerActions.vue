<script setup lang="ts">
import { useRatingListStore } from "@/store/ratingList";
import { showApiResponseErrorIfAny } from "@/utils/showApiResponseErrorIfAny";
import { IonAlert, IonButton, IonCol } from "@ionic/vue";
import { ref } from "vue";

const props = defineProps<{
  ratingListId: any;
  player: any;
}>();

const emit = defineEmits<{
  (event: "removed"): void;
}>();

const ratingListStore = useRatingListStore();

const removePlayerFromListInProgress = ref(false);
const removePlayerFromList = async () => {
  removePlayerFromListInProgress.value = true;
  try {
    await ratingListStore.removePlayerFromList(
      props.ratingListId,
      props.player.id,
    );
  } catch (error) {
    await showApiResponseErrorIfAny(error, "Remove player failed");
  } finally {
    removePlayerFromListInProgress.value = false;
  }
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
      await removePlayerFromList();
      emit("removed");
    },
  },
];
</script>

<template>
  <ion-col>
    <ion-button
      :id="`remove-player-alert-trigger-${props.ratingListId}-${props.player.id}`"
      :disabled="removePlayerFromListInProgress"
      >Delete</ion-button
    >
    <ion-alert
      :trigger="`remove-player-alert-trigger-${props.ratingListId}-${props.player.id}`"
      header="Are You Sure?"
      :buttons="deleteAlertButtons"
    ></ion-alert>
  </ion-col>
</template>

<style scoped>
#container {
  text-align: center;
}
</style>
