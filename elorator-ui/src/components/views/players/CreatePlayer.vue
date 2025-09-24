<script setup lang="ts">
import { usePlayersStore } from "@/store/players";
import { showApiResponseErrorIfAny } from "@/utils/showApiResponseErrorIfAny.js";
import {
  IonInput,
  IonCardContent,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
} from "@ionic/vue";
import { ref } from "vue";

const emit = defineEmits<{
  (event: "cancel"): void;
}>();

const playersStore = usePlayersStore();

const name = ref("");
const k = ref("");
const n = ref("");
const rating = ref("");

const createPlayer = async () => {
  try {
    await playersStore.createPlayer(
      name.value,
      parseInt(k.value),
      parseInt(n.value),
      parseInt(rating.value),
    );

    emit("cancel");
  } catch (error: any) {
    await showApiResponseErrorIfAny(error, "Create player failed");
  }
};

const cancel = () => {
  emit("cancel");
};
</script>

<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>Create Player</ion-card-title>
    </ion-card-header>

    <ion-card-content>
      <ion-input
        v-model="name"
        label="Name"
        label-placement="floating"
        fill="outline"
        placeholder="Name"
      ></ion-input>
      <br />
      <ion-input
        v-model="k"
        label="K"
        label-placement="floating"
        fill="outline"
        placeholder="K"
      ></ion-input>
      <br />
      <ion-input
        v-model="n"
        label="N"
        label-placement="floating"
        fill="outline"
        placeholder="N"
      ></ion-input>
      <br />
      <ion-input
        v-model="rating"
        label="Rating"
        label-placement="floating"
        fill="outline"
        placeholder="Rating"
      ></ion-input>

      <ion-button @click="createPlayer()">Create</ion-button>
      <ion-button @click="cancel()" fill="clear">Cancel</ion-button>
    </ion-card-content>
  </ion-card>
</template>

<style scoped>
#container {
  text-align: center;
}
</style>
