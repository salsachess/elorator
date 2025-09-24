<script setup lang="ts">
import { saveAs } from "file-saver";
import { useRoute } from "vue-router";
import { useRatingListStore } from "@/store/ratingList";
import { showError } from "@/utils/showError";
import {
  useIonRouter,
  IonAlert,
  IonButton,
  IonGrid,
  IonRow,
  IonCol,
  AlertInput,
} from "@ionic/vue";
import { watch, computed, ref } from "vue";
import PlayerActions from "./ratingList/PlayerActions.vue";
import ImportRatingList from "./ratingList/ImportRatingList.vue";
import { showApiResponseErrorIfAny } from "@/utils/showApiResponseErrorIfAny";

const props = defineProps<{
  ratingListId: any;
}>();

const route = useRoute();
const ionRouter = useIonRouter();
const ratingListStore = useRatingListStore();

const fetchRatingList = async () => {
  try {
    await ratingListStore.fetchRatingList(props.ratingListId);
  } catch (error) {
    await showApiResponseErrorIfAny(error, "Fetch rating list failed");
  }
};

const addPlayer = async (playerId: number) => {
  await ratingListStore.addPlayerToList(props.ratingListId, playerId);
  await fetchRatingList();
};

const addPlayerInputs = computed<AlertInput[]>(
  () =>
    ratingListStore.playersNotInList?.map((player) => ({
      label: `${player.name}(r: ${player.rating}, k: ${player.k}, n: ${player.n})`,
      type: "radio",
      value: player.id,
    })) ?? [],
);
const addPlayerButtons = [
  {
    text: "Cancel",
    role: "cancel",
  },
  {
    text: "OK",
    role: "confirm",
    handler: (playerId: number) => {
      addPlayer(playerId);
    },
  },
];

const initView = async () => {
  ratingListStore.clearRatingListData();
  if (!props.ratingListId) {
    showError("No rating list id provided");

    return;
  }

  fetchRatingList();
};

initView();

const updateDataAfterPlayersChanged = () => {
  fetchRatingList();
};

const showGames = () => {
  ionRouter.push({
    name: "rating-list-games",
    params: { id: props.ratingListId },
  });
};

const clcResults = computed(() => {
  return ratingListStore.ratingList.players.map((player: any) => {
    const clcResult = ratingListStore.ratingListClcResult[player.id];

    if (!clcResult) {
      return {
        id: player.id,
        name: player.name,
        r: "-",
        n: "-",
        dR: "-",
        dN: "-",
        ra: "-",
        score: "-",
        perc: "-",
        k: "-",
      };
    }

    return {
      id: player.id,
      name: player.name,
      rating: clcResult.rating ?? "-",
      n: clcResult.n ?? "-",
      dR: clcResult.dR ?? "-",
      dN: clcResult.dN ?? "-",
      ra: clcResult.ra ?? "-",
      score: clcResult.score ?? "-",
      perc: clcResult.perc ?? "-",
      k: clcResult.k ?? "-",
    };
  });
});

const createNewRatingListInProgress = ref(false);
const createNewRatingList = async () => {
  createNewRatingListInProgress.value = true;
  try {
    const ratingList = await ratingListStore.createNewRatingList(
      props.ratingListId,
    );

    ionRouter.push({
      name: "rating-list",
      params: { id: ratingList.id },
    });
  } catch (error) {
    await showApiResponseErrorIfAny(error, "Create new rating list failed");
  } finally {
    createNewRatingListInProgress.value = false;
  }
};

const exportRatingListInProgress = ref(false);
const exportRatingList = async () => {
  exportRatingListInProgress.value = true;
  try {
    const ratingListCsvData = await ratingListStore.exportRatingList(
      props.ratingListId,
      showDetailedRL.value,
    );

    const blob = new Blob([ratingListCsvData.result], {
      type: "text/plain;charset=utf-8",
    });
    saveAs(
      blob,
      `rating-list-${ratingListStore.ratingList.id}-${ratingListStore.ratingList.name}.csv`,
    );
  } catch (error) {
    await showApiResponseErrorIfAny(error, "Export rating list failed");
  } finally {
    exportRatingListInProgress.value = false;
  }
};

const isTheLatest = () => {
  if (!ratingListStore.latestRatingList) {
    return false;
  }

  return ratingListStore.latestRatingList.id === props.ratingListId;
};

watch(
  () => route.name,
  () => {
    fetchRatingList();
  },
);

const showDetailedRL = ref(false);
</script>

<template>
  <template v-if="ratingListStore.ratingList === null"> loading... </template>
  <template v-else>
    <ion-button
      v-show="
        ratingListStore.playersNotInList !== null &&
        ratingListStore.playersNotInList.length > 0
      "
      id="add-player"
      >Add Player</ion-button
    >

    <ion-alert
      trigger="add-player"
      header="Add Player"
      :buttons="addPlayerButtons"
      :inputs="addPlayerInputs"
    ></ion-alert>
    <import-rating-list
      :ratingListId="props.ratingListId"
      @imported="updateDataAfterPlayersChanged"
    ></import-rating-list>

    <ion-button @click="showGames()">Games</ion-button>

    <ion-button @click="showDetailedRL = !showDetailedRL">
      {{ showDetailedRL ? "show brief info" : "show detailed info" }}
    </ion-button>

    <ion-button
      v-if="isTheLatest()"
      :disabled="createNewRatingListInProgress"
      @click="createNewRatingList()"
      >New Rating List</ion-button
    >

    <ion-button
      :disabled="exportRatingListInProgress"
      @click="exportRatingList()"
      >Export -
      {{
        showDetailedRL
          ? "detailed(name, rating, k, n, dR, dN, ra, score, perc)"
          : "brief(name, rating, k, n)"
      }}</ion-button
    >
    <ion-popover trigger="export-button-hover-trigger" trigger-action="hover">
      <ion-content class="ion-padding"> </ion-content>
    </ion-popover>

    <ion-grid>
      <ion-row>
        <ion-col>Name</ion-col>
        <ion-col>r</ion-col>
        <ion-col>dR</ion-col>
        <ion-col>dN</ion-col>
        <ion-col v-if="showDetailedRL">n</ion-col>
        <ion-col v-if="showDetailedRL">ra</ion-col>
        <ion-col v-if="showDetailedRL">score</ion-col>
        <ion-col v-if="showDetailedRL">perc</ion-col>
        <ion-col v-if="showDetailedRL">k</ion-col>
        <ion-col>actions</ion-col>
      </ion-row>

      <ion-row
        v-if="
          !ratingListStore.ratingList || !ratingListStore.ratingListClcResult
        "
      >
        <ion-col>loading</ion-col>
      </ion-row>
      <ion-row v-else-if="ratingListStore.ratingList.players.length === 0">
        <ion-col>No players yet</ion-col>
      </ion-row>
      <ion-row v-else v-for="clcResult in clcResults" :key="clcResult.id">
        <ion-col>{{ clcResult.name }}</ion-col>
        <ion-col>{{ clcResult.rating }}</ion-col>
        <ion-col>{{ clcResult.dR }}</ion-col>
        <ion-col>{{ clcResult.dN }}</ion-col>
        <ion-col v-if="showDetailedRL">{{ clcResult.n }}</ion-col>
        <ion-col v-if="showDetailedRL">{{ clcResult.ra }}</ion-col>
        <ion-col v-if="showDetailedRL">{{ clcResult.score }}</ion-col>
        <ion-col v-if="showDetailedRL">{{ clcResult.perc }}</ion-col>
        <ion-col v-if="showDetailedRL">{{ clcResult.k }}</ion-col>
        <player-actions
          @removed="updateDataAfterPlayersChanged"
          :ratingListId="props.ratingListId"
          :player="clcResult"
        ></player-actions>
      </ion-row>
    </ion-grid>
  </template>
</template>

<style scoped>
#container {
  text-align: center;
}
</style>
