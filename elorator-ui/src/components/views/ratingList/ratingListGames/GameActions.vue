<script setup lang="ts">
import { useRatingListStore } from "@/store/ratingList";
import { showApiResponseErrorIfAny } from "@/utils/showApiResponseErrorIfAny";
import { IonAlert, IonButton, IonCol } from "@ionic/vue";
import { ref } from "vue";

const props = defineProps<{
  ratingListId: any;
  game: any;
}>();

const emit = defineEmits<{
  (event: "need-update"): void;
}>();

const ratingListStore = useRatingListStore();

const deleteGameInProgress = ref(false);
const deleteGame = async () => {
  deleteGameInProgress.value = true;

  try {
    await ratingListStore.deleteGame(props.ratingListId, props.game.id);
    emit("need-update");
  } catch (error) {
    await showApiResponseErrorIfAny(error, "Delete Game failed");
  } finally {
    deleteGameInProgress.value = false;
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
      await deleteGame();
    },
  },
];

const switchPlayersInProgress = ref(false);
const switchPlayers = async () => {
  switchPlayersInProgress.value = true;

  try {
    await ratingListStore.switchPlayers(props.ratingListId, props.game.id);
    emit("need-update");
  } catch (error) {
    await showApiResponseErrorIfAny(error, "Switch players failed");
  } finally {
    switchPlayersInProgress.value = false;
  }
};

const nextResultInProgress = ref(false);
const nextResult = async () => {
  nextResultInProgress.value = true;

  try {
    await ratingListStore.nextResult(props.ratingListId, props.game.id);
    emit("need-update");
  } catch (error) {
    await showApiResponseErrorIfAny(error, "Next result failed");
  } finally {
    nextResultInProgress.value = false;
  }
};
</script>

<template>
  <ion-col>
    <ion-button
      :disabled="
        deleteGameInProgress || switchPlayersInProgress || nextResultInProgress
      "
      @click="nextResult()"
      >Next Result</ion-button
    >
    <ion-button
      :disabled="
        deleteGameInProgress || switchPlayersInProgress || nextResultInProgress
      "
      @click="switchPlayers()"
      >Switch Players</ion-button
    >
    <ion-button
      :id="`delete-game-alert-trigger-${props.game.id}`"
      :disabled="
        deleteGameInProgress || switchPlayersInProgress || nextResultInProgress
      "
      >Delete</ion-button
    >
    <ion-alert
      :trigger="`delete-game-alert-trigger-${props.game.id}`"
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
