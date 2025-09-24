<script setup lang="ts">
import { usePlayersStore } from "@/store/players";
import { showApiResponseErrorIfAny } from "@/utils/showApiResponseErrorIfAny";
import {
  useIonRouter,
  IonAlert,
  IonCardContent,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  AlertInput,
} from "@ionic/vue";
import { ref, toRefs } from "vue";

const ionRouter = useIonRouter();
const playersStore = usePlayersStore();

const props = defineProps<{
  player: any;
}>();

const { player: propsPlayer } = toRefs(props);

const deletePlayerInProgress = ref(false);
const deletePlayer = async (id: number) => {
  deletePlayerInProgress.value = true;
  try {
    await playersStore.deletePlayer(id);

    ionRouter.push({ name: "players" });
  } catch (error) {
    await showApiResponseErrorIfAny(error, "Delete player failed");

    deletePlayerInProgress.value = false;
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
      await deletePlayer(props.player.id);
    },
  },
];

const editPlayerInProgress = ref(false);
const editPlayer = async (
  id: number,
  newName: string,
  newK: number,
  newN: number,
  newRating: number,
) => {
  editPlayerInProgress.value = true;
  try {
    await playersStore.editPlayer(id, newName, newK, newN, newRating);
    await playersStore.fetchPlayers();

    return true;
  } catch (error) {
    await showApiResponseErrorIfAny(error, "Edit player failed");
  } finally {
    editPlayerInProgress.value = false;
  }

  return false;
};

const editAlertButtons = [
  {
    text: "Cancel",
    role: "cancel",
  },
  {
    text: "OK",
    role: "confirm",
    handler: (a: any) => {
      const newName = a[0];
      const newK = a[1];
      const newN = a[2];
      const newRating = a[3];

      return editPlayer(props.player.id, newName, newK, newN, newRating);
    },
  },
];
const editAlertInputs: AlertInput[] = [
  {
    placeholder: "Name",
    value: propsPlayer.value.name,
  },
  {
    type: "number",
    placeholder: "K",
    value: propsPlayer.value.k,
    min: 1,
    max: 1000000,
  },
  {
    type: "number",
    placeholder: "N",
    value: propsPlayer.value.n,
    min: 1,
    max: 1000000,
  },
  {
    type: "number",
    placeholder: "Rating",
    value: propsPlayer.value.rating,
    min: 1,
    max: 1000000,
  },
];
</script>

<template>
  <ion-card :key="props.player.id">
    <ion-card-header>
      <ion-card-title>Name: {{ props.player.name }}</ion-card-title>
    </ion-card-header>

    <ion-card-content>
      <p>K: {{ props.player.k }}</p>
      <p>N: {{ props.player.n }}</p>
      <p>Rating: {{ props.player.rating }}</p>
    </ion-card-content>

    <ion-button
      :id="`edit-player-alert-trigger-${props.player.id}`"
      :disabled="editPlayerInProgress"
      >Edit</ion-button
    >
    <ion-alert
      :trigger="`edit-player-alert-trigger-${props.player.id}`"
      header="Please enter updated info"
      :buttons="editAlertButtons"
      :inputs="editAlertInputs"
    ></ion-alert>

    <ion-button
      :id="`delete-player-alert-trigger-${props.player.id}`"
      :disabled="deletePlayerInProgress"
      >Delete</ion-button
    >
    <ion-alert
      :trigger="`delete-player-alert-trigger-${props.player.id}`"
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
