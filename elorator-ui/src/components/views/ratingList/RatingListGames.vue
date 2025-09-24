<script setup lang="ts">
import { useRatingListStore } from "@/store/ratingList";
import { showError } from "@/utils/showError";
import {
  IonCheckbox,
  useIonRouter,
  IonButton,
  IonGrid,
  IonRow,
  IonCol,
} from "@ionic/vue";
import { computed, ref, watchEffect } from "vue";
import ImportRatingListGames from "./ratingListGames/ImportRatingListGames.vue";
import AddGameWidget from "./ratingListGames/AddGameWidget.vue";
import GameActions from "./ratingListGames/GameActions.vue";
import { showApiResponseErrorIfAny } from "@/utils/showApiResponseErrorIfAny";

const props = defineProps<{
  ratingListId: any;
}>();

const ionRouter = useIonRouter();
const ratingListStore = useRatingListStore();

const fetchRatingList = async () => {
  try {
    await ratingListStore.fetchRatingList(props.ratingListId);
  } catch (error) {
    await showApiResponseErrorIfAny(error, "Fetch rating list failed");
  }
};

const initView = async () => {
  ratingListStore.clearRatingListData();
  if (!props.ratingListId) {
    showError("No rating list id provided");

    return;
  }

  fetchRatingList();
};

initView();

const updateDataAfterGamesChanged = () => {
  fetchRatingList();
};

const showPlayers = () => {
  ionRouter.push({
    name: "rating-list",
    params: { id: props.ratingListId },
  });
};

const addGameWidgetVisibility = ref(false);
const showAddGameWidget = () => {
  addGameWidgetVisibility.value = true;
};
const hideAddGameWidget = () => {
  addGameWidgetVisibility.value = false;
};
const hideAddGameWidgetAndUpdateGamesList = () => {
  updateDataAfterGamesChanged();

  hideAddGameWidget();
};

const allGames = ref<any[]>([]);
watchEffect(() => {
  if (!ratingListStore.ratingList) {
    return;
  }

  allGames.value = ratingListStore.ratingList.games.map((game: any) => {
    return {
      ...game,
      checked: false,
    };
  });
});

const allChecked = ref(false);

const toggleAllChecked = () => {
  allGames.value.forEach((game) => {
    game.checked = allChecked.value;
  });
};

const toggleOneChecked = (game: any) => {
  game.checked = !game.checked;
  allChecked.value = allGames.value.every((game) => game.checked);
};

const numberOfChecked = computed(
  () => allGames.value.filter((game) => game.checked).length,
);

const bulkDeleteAlertButtons = [
  {
    text: "Cancel",
    role: "cancel",
  },
  {
    text: "OK",
    role: "confirm",
    handler: async () => {
      await bulkDeleteGame();
    },
  },
];

const bulkDeleteGameInProgress = ref(false);
const bulkDeleteGame = async () => {
  bulkDeleteGameInProgress.value = true;

  try {
    for (const game of allGames.value.filter((game) => game.checked)) {
      await ratingListStore.deleteGame(props.ratingListId, game.id);
    }
    await fetchRatingList();
  } catch (error) {
    await showApiResponseErrorIfAny(error, "Delete game failed");
  } finally {
    bulkDeleteGameInProgress.value = false;
  }
};
</script>

<template>
  <template v-if="ratingListStore.ratingList === null"> loading... </template>
  <template v-else>
    <add-game-widget
      :ratingListId="props.ratingListId"
      v-if="addGameWidgetVisibility"
      @saved="hideAddGameWidgetAndUpdateGamesList()"
      @cancel="hideAddGameWidget()"
    ></add-game-widget>

    <br /><br />

    <ion-button v-if="!addGameWidgetVisibility" @click="showAddGameWidget()"
      >Add Game</ion-button
    >
    <import-rating-list-games
      :ratingListId="props.ratingListId"
      @imported="updateDataAfterGamesChanged"
    ></import-rating-list-games>

    <ion-button @click="showPlayers()">Players</ion-button>

    <ion-grid>
      <ion-row>
        <ion-col class="align-container">
          <ion-checkbox
            v-model="allChecked"
            @ion-change="toggleAllChecked()"
            label-placement="end"
          >
          </ion-checkbox>
          <ion-button
            :disabled="numberOfChecked === 0 || bulkDeleteGameInProgress"
            id="bulk-delete-game-alert-trigger"
            >Delete selected({{ numberOfChecked }})</ion-button
          >

          <ion-alert
            trigger="bulk-delete-game-alert-trigger"
            :header="`Are You Sure?${
              bulkDeleteGameInProgress ? ' (in progress)' : ''
            }`"
            :buttons="bulkDeleteAlertButtons"
          ></ion-alert>
        </ion-col>
        <ion-col>player1</ion-col>
        <ion-col>player2</ion-col>
        <ion-col>result</ion-col>
        <ion-col>actions</ion-col>
      </ion-row>

      <ion-row
        v-if="
          !ratingListStore.ratingList.games ||
          ratingListStore.ratingList.games.length === 0
        "
      >
        <ion-col>no games yet</ion-col>
      </ion-row>
      <ion-row v-else v-for="game in allGames" :key="game.id">
        <ion-col
          ><ion-checkbox
            :checked="game.checked"
            @ion-change="toggleOneChecked(game)"
          ></ion-checkbox
        ></ion-col>
        <ion-col>{{ game.whitePlayer.name }}</ion-col>
        <ion-col>{{ game.blackPlayer.name }}</ion-col>
        <ion-col>{{ game.result }}</ion-col>
        <game-actions
          @need-update="updateDataAfterGamesChanged"
          :ratingListId="props.ratingListId"
          :game="game"
        ></game-actions>
      </ion-row>
    </ion-grid>
  </template>
</template>

<style scoped>
#container {
  text-align: center;
}
.align-container {
  display: grid;
  grid-template-columns: auto auto;
  align-items: center;
  column-gap: 10px;
}
</style>
