<script setup lang="ts">
import CPlayer from "@/components/views/players/CPlayer.vue";
import CreatePlayer from "@/components/views/players/CreatePlayer.vue";
import { usePlayersStore } from "@/store/players";
import { showApiResponseErrorIfAny } from "@/utils/showApiResponseErrorIfAny";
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
import { computed, ref } from "vue";

const playersStore = usePlayersStore();

const fetchPlayersInProgress = ref(false);
const fetchPlayers = async () => {
  fetchPlayersInProgress.value = true;
  try {
    await playersStore.fetchPlayers();
  } catch (error) {
    await showApiResponseErrorIfAny(error, "Fetch players failed");
  } finally {
    fetchPlayersInProgress.value = false;
  }
};

const createPlayerMode = ref(false);
const activateCreatePlayerMode = () => {
  createPlayerMode.value = true;
};
const deactivateCreatePlayerMode = () => {
  createPlayerMode.value = false;
};

const sortedPlayers = computed(() => {
  if (!playersStore.players) {
    return [];
  }

  const players = [...playersStore.players];

  return players.sort((a, b) => {
    return a.id > b.id ? 1 : -1;
  });
});

const initView = () => {
  fetchPlayers();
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
        <ion-title>Players</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Players</ion-title>
        </ion-toolbar>
      </ion-header>

      <div id="container">
        <ion-button v-if="!createPlayerMode" @click="activateCreatePlayerMode()"
          >Create Player</ion-button
        >
        <create-player
          v-if="createPlayerMode"
          @cancel="deactivateCreatePlayerMode()"
        ></create-player>

        <br />

        <template v-if="playersStore.players === null">loading...</template>
        <template v-else-if="playersStore.players.length === 0"
          >no rating lists yet</template
        >
        <template v-else v-for="player in sortedPlayers" :key="player.id">
          <c-player :player="player"></c-player>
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
