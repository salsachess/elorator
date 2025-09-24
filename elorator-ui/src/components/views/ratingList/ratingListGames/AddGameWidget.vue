<script setup lang="ts">
import { useRatingListStore } from "@/store/ratingList";
import {
  IonInput,
  IonItem,
  IonList,
  IonContent,
  IonModal,
  IonButton,
  IonGrid,
  IonCol,
  IonSelect,
  IonRow,
  IonSelectOption,
} from "@ionic/vue";
import { computed, ref } from "vue";

const props = defineProps<{
  ratingListId: any;
}>();

const emit = defineEmits<{
  (event: "saved"): void;
  (event: "cancel"): void;
}>();

const ratingListStore = useRatingListStore();

const defaultGameData = {
  whitePlayerId: 0,
  blackPlayerId: 0,
  result: 0.5,
  playerIdsFilter: [],
};

const games = ref<
  {
    whitePlayerId: number;
    blackPlayerId: number;
    result: number;
    playerIdsFilter: number[];
  }[]
>([{ ...defaultGameData }]);

const setPlayer1 = (player1Id: number, i: number) => {
  games.value[i].whitePlayerId = player1Id;
};

const setPlayer2 = (player2Id: any, i: number) => {
  games.value[i].blackPlayerId = player2Id;
};

const setResults = (result: any, i: number) => {
  games.value[i].result = result;
};

const addGame = () => {
  games.value.push({ ...defaultGameData });
};

const removeGame = (i: number) => {
  games.value.splice(i, 1);
};

const swapPlayers = (i: number) => {
  const player1Id = games.value[i].whitePlayerId;
  games.value[i].whitePlayerId = games.value[i].blackPlayerId;
  games.value[i].blackPlayerId = player1Id;
};

const nextResult = (i: number) => {
  if (games.value[i].result > 0.6) {
    games.value[i].result = 0.5;
  } else if (games.value[i].result < 0.4) {
    games.value[i].result = 1;
  } else {
    games.value[i].result = 0;
  }
};

const cancel = () => {
  emit("cancel");
};

const addMatchDialog = ref<any | null>(null);
const addMatchDialogDismiss = () => {
  if (!addMatchDialog.value) {
    return;
  }

  addMatchDialog.value.$el.dismiss();
};

const addTournamentDialog = ref<any | null>(null);
const addTournamentDialogDismiss = () => {
  if (!addTournamentDialog.value) {
    return;
  }

  addTournamentDialog.value.$el.dismiss();
};

let matchPlayer1Id = 0;
const setMatchPlayer1 = (player1Id: number) => {
  matchPlayer1Id = player1Id;
};

let matchPlayer2Id = 0;
const setMatchPlayer2 = (player2Id: number) => {
  matchPlayer2Id = player2Id;
};

let matchNumberOfGames = 0;
const setMatchNumberOfGames = (number: string | null | undefined) => {
  if (!number) {
    matchNumberOfGames = 0;

    return;
  }

  matchNumberOfGames = parseInt(number);
};

const addMatchAndDismiss = () => {
  for (let i = 0; i < matchNumberOfGames; i += 2) {
    games.value.push({
      whitePlayerId: matchPlayer1Id,
      blackPlayerId: matchPlayer2Id,
      result: 0.5,
      playerIdsFilter: [],
    });
    if (i + 1 >= matchNumberOfGames) {
      break;
    }
    games.value.push({
      whitePlayerId: matchPlayer2Id,
      blackPlayerId: matchPlayer1Id,
      result: 0.5,
      playerIdsFilter: [],
    });
  }

  addMatchDialogDismiss();
};

const saveGames = async () => {
  await ratingListStore.addGames(
    props.ratingListId,
    games.value.filter(
      (game) => game.blackPlayerId > 0 && game.whitePlayerId > 0,
    ),
  );

  emit("saved");
};

// add tournament
const defaultTournamentPlayersData = {
  playerId: 0,
};

const tournamentPlayers = ref<
  {
    playerId: number;
  }[]
>([{ ...defaultTournamentPlayersData }, { ...defaultTournamentPlayersData }]);

const setTournamentPlayer = (playerId: number, i: number) => {
  tournamentPlayers.value[i].playerId = playerId;
};

let tournamentNumberOfGames = 0;
const setTournamentNumberOfGames = (number: string | null | undefined) => {
  if (!number) {
    tournamentNumberOfGames = 0;

    return;
  }

  tournamentNumberOfGames = parseInt(number);
};

const tournamentNumberOfPlayers = ref(2);
const tournamentNumberOfPlayersEl = ref();
const setTournamentNumberOfPlayers = (ev: any) => {
  const number = parseInt(ev.target.value);

  let filteredValue = number;
  if (!filteredValue || filteredValue < 2) {
    filteredValue = 2;
  }

  if (filteredValue > ratingListStore.ratingList.players.length) {
    filteredValue = ratingListStore.ratingList.players.length;
  }

  tournamentNumberOfPlayers.value = filteredValue;

  const inputCmp = tournamentNumberOfPlayersEl.value;
  if (inputCmp !== undefined) {
    inputCmp.$el.value = filteredValue;
  }

  if (tournamentPlayers.value.length < filteredValue) {
    for (let i = tournamentPlayers.value.length; i < filteredValue; i++) {
      tournamentPlayers.value.push({ ...defaultTournamentPlayersData });
    }
  } else if (tournamentPlayers.value.length > filteredValue) {
    tournamentPlayers.value.splice(filteredValue);
  }
};

const addTournamentAndDismiss = () => {
  for (let i = 0; i < tournamentNumberOfGames; i += 1) {
    games.value.push({
      whitePlayerId: 0,
      blackPlayerId: 0,
      result: 0.5,
      playerIdsFilter: tournamentPlayers.value.map((player) => player.playerId),
    });
  }

  addTournamentDialogDismiss();
};

const filteredPlayers = (playerIdsFilter: number[]) => {
  if (!ratingListStore.ratingList) {
    return [];
  }

  return ratingListStore.ratingList.players.filter(
    (player: any) =>
      playerIdsFilter.length === 0 || playerIdsFilter.includes(player.id),
  );
};

const areAllPlayersSetForTournament = computed(() => {
  const playerIds = tournamentPlayers.value.map((player) => player.playerId);
  const uniquePlayerIds = [...new Set(playerIds)];

  return (
    uniquePlayerIds.length === tournamentPlayers.value.length &&
    tournamentPlayers.value.filter((player) => player.playerId === 0).length ===
      0
  );
});

const sortedPlayers = (players: any) => {
  return players.sort((a: any, b: any) => {
    if (a.name < b.name) {
      return -1;
    }

    if (a.name > b.name) {
      return 1;
    }

    return 0;
  });
};
</script>

<template>
  <ion-grid>
    <ion-row v-for="(game, i) in games" :key="i">
      <ion-col>
        <ion-select
          :fill="game.playerIdsFilter.length > 0 ? 'solid' : 'outline'"
          label="player1"
          label-placement="stacked"
          interface="popover"
          @ionChange="setPlayer1($event.detail.value, i)"
          placeholder="Select One"
          :value="game.whitePlayerId"
        >
          <ion-select-option
            v-for="player in sortedPlayers(
              filteredPlayers(game.playerIdsFilter),
            )"
            :key="player.id"
            :value="player.id"
            >{{ player.name }}</ion-select-option
          >
        </ion-select>
      </ion-col>
      <ion-col>
        <ion-select
          :fill="game.playerIdsFilter.length > 0 ? 'solid' : 'outline'"
          label="player2"
          label-placement="stacked"
          interface="popover"
          @ionChange="setPlayer2($event.detail.value, i)"
          placeholder="Select One"
          :value="game.blackPlayerId"
        >
          <ion-select-option
            v-for="player in sortedPlayers(
              filteredPlayers(game.playerIdsFilter),
            )"
            :key="player.id"
            :value="player.id"
            >{{ player.name }}</ion-select-option
          >
        </ion-select>
      </ion-col>
      <ion-col>
        <ion-select
          :fill="game.playerIdsFilter.length > 0 ? 'solid' : 'outline'"
          label="result"
          label-placement="stacked"
          interface="popover"
          @ionChange="setResults($event.detail.value, i)"
          placeholder="Select One"
          :value="game.result"
        >
          <ion-select-option
            v-for="(result, j) in [1, 0.5, 0]"
            :key="j"
            :value="result"
            >{{ result }}</ion-select-option
          >
        </ion-select>
      </ion-col>
      <ion-col>
        <ion-button @click="removeGame(i)">Remove</ion-button>
        <ion-button @click="swapPlayers(i)">Swap Players</ion-button>
        <ion-button @click="nextResult(i)">Next Result</ion-button>
      </ion-col>
    </ion-row>
  </ion-grid>
  <ion-button @click="addGame()">Add Game</ion-button>
  <ion-button id="open-add-match-dialog">Add Match</ion-button>
  <ion-modal ref="addMatchDialog" trigger="open-add-match-dialog">
    <div class="wrapper">
      <h1 class="ion-padding">Add Match</h1>

      <ion-list lines="none">
        <ion-item>
          <ion-select
            fill="outline"
            label="player1"
            label-placement="stacked"
            interface="popover"
            @ionChange="setMatchPlayer1($event.detail.value)"
            placeholder="Select One"
          >
            <ion-select-option
              v-for="player in sortedPlayers(
                ratingListStore.ratingList.players,
              )"
              :key="player.id"
              :value="player.id"
              >{{ player.name }}</ion-select-option
            >
          </ion-select>
        </ion-item>
        <ion-item>
          <ion-select
            fill="outline"
            label="player2"
            label-placement="stacked"
            interface="popover"
            @ionChange="setMatchPlayer2($event.detail.value)"
            placeholder="Select One"
          >
            <ion-select-option
              v-for="player in ratingListStore.ratingList.players"
              :key="player.id"
              :value="player.id"
              >{{ player.name }}</ion-select-option
            >
          </ion-select>
        </ion-item>
        <ion-item>
          <ion-input
            label="Number of games"
            type="number"
            placeholder="0"
            @ionInput="setMatchNumberOfGames($event.detail.value)"
          ></ion-input>
        </ion-item>
        <ion-item>
          <ion-button @click="addMatchDialogDismiss()">Cancel</ion-button>
          <ion-button @click="addMatchAndDismiss()">Add</ion-button>
        </ion-item>
      </ion-list>
    </div>
  </ion-modal>
  <br />

  <ion-button id="open-add-tournament-dialog">Add Tournament</ion-button>
  <ion-modal ref="addTournamentDialog" trigger="open-add-tournament-dialog">
    <div class="wrapper">
      <h1 class="ion-padding">Add Tournament</h1>

      <ion-content>
        <ion-list lines="none">
          <ion-item v-for="(_, i) in tournamentPlayers" :key="i">
            <ion-select
              fill="outline"
              label="player"
              label-placement="stacked"
              interface="popover"
              @ionChange="setTournamentPlayer($event.detail.value, i)"
              placeholder="Select One"
            >
              <ion-select-option
                v-for="player in sortedPlayers(
                  ratingListStore.ratingList.players,
                )"
                :key="player.id"
                :value="player.id"
                >{{ player.name }}</ion-select-option
              >
            </ion-select>
          </ion-item>
          <ion-item>
            <ion-input
              label="Number of games"
              type="number"
              placeholder="0"
              @ionInput="setTournamentNumberOfGames($event.detail.value)"
            ></ion-input>
          </ion-item>
          <ion-item>
            <ion-input
              label="Number of players"
              type="number"
              placeholder="2"
              :value="tournamentNumberOfPlayers"
              ref="tournamentNumberOfPlayersEl"
              @ionInput="setTournamentNumberOfPlayers($event)"
            ></ion-input>
          </ion-item>
          <ion-item>
            <ion-button @click="addTournamentDialogDismiss()"
              >Cancel</ion-button
            >
            <ion-button
              :disabled="!areAllPlayersSetForTournament"
              @click="addTournamentAndDismiss()"
              >Add</ion-button
            >
          </ion-item>
        </ion-list>
      </ion-content>
    </div>
  </ion-modal>
  <br />

  <ion-button @click="cancel()">Cancel</ion-button>
  <ion-button @click="saveGames()">Save Games</ion-button>
</template>

<style scoped>
#container {
  text-align: center;
}

ion-select {
  padding: 10px;
}

ion-modal .wrapper {
  height: 80%;
}
</style>
