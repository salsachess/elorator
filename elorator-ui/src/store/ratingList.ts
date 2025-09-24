import { defineStore } from "pinia";
import { runFetchRatingListsApi } from "@/api/elorator/api/ratingLists/fetchAll";
import { runCreateInitialApi } from "@/api/elorator/api/ratingLists/createInitial";
import { runDeleteRatingListApi } from "@/api/elorator/api/ratingLists/delete";
import { runFetchRatingListApi } from "@/api/elorator/api/ratingLists/fetchOne";
import { runFetchPlayersNotInListApi } from "@/api/elorator/api/ratingLists/players/fetchPlayersNotInList";
import { runAddPlayerToListApi } from "@/api/elorator/api/ratingLists/players/addPlayerToList";
import { runRemovePlayerFromListApi } from "@/api/elorator/api/ratingLists/players/removePlayerFromList";
import { runImportRatingListApi } from "@/api/elorator/api/ratingLists/import";
import { runImportRatingListGamesApi } from "@/api/elorator/api/ratingLists/importGames";
import { runDeleteGameApi } from "@/api/elorator/api/ratingLists/games/deleteGame";
import { runAddGamesApi } from "@/api/elorator/api/ratingLists/games/addGames";
import { runSwitchPlayersApi } from "@/api/elorator/api/ratingLists/games/switchPlayers";
import { runNextResultApi } from "@/api/elorator/api/ratingLists/games/nextResult";
import { runClcApi } from "@/api/elorator/api/ratingLists/clc";
import { runCreateNewRatingListApi } from "@/api/elorator/api/ratingLists/players/createNewRatingList";
import { runExportRatingListApi } from "@/api/elorator/api/ratingLists/players/exportRatingList";

interface AuthStoreStateType {
  ratingLists: any[] | null;
  ratingList: any | null;
  ratingListAbort: any | null;
  ratingListClcResult: any | null;
  playersNotInList: any[] | null;
  latestRatingList: any | null;
}

export const useRatingListStore = defineStore("ratingList", {
  state: (): AuthStoreStateType => ({
    ratingLists: null,
    ratingList: null,
    ratingListAbort: null,
    ratingListClcResult: null,
    playersNotInList: null,
    latestRatingList: null,
  }),

  actions: {
    async fetchRatingLists() {
      try {
        this.ratingLists = await runFetchRatingListsApi().result;
        if (!this.ratingLists || this.ratingLists.length === 0) {
          this.latestRatingList = null;

          return;
        }

        this.latestRatingList = this.ratingLists.reduce((prev, curr) => {
          return prev.createdAt > curr.createdAt ? prev : curr;
        });
      } catch (error) {
        this.ratingLists = null;

        throw error;
      }
    },

    async createInitial() {
      await runCreateInitialApi().result;
      await this.fetchRatingLists();
    },

    async deleteRatingList(id: number) {
      await runDeleteRatingListApi(id).result;
      await this.fetchRatingLists();
    },

    async fetchRatingList(id: number) {
      if (!this.ratingLists) {
        await this.fetchRatingLists();
      }

      if (this.ratingListAbort) {
        this.ratingListAbort();
      }

      try {
        const fetchRatingListApiData = runFetchRatingListApi(id);

        this.ratingListAbort = fetchRatingListApiData.abort;
        this.ratingList = await fetchRatingListApiData.result;

        this.ratingList.games.sort((a: any, b: any) => {
          return b.id - a.id;
        });
        this.ratingList.players.sort((a: any, b: any) => {
          return b.id - a.id;
        });

        this.fetchRatingListPlayersNotInList(id);
        this.clc(id);
      } catch (error) {
        this.clearRatingListData();

        throw error;
      }
    },

    clearRatingListData() {
      this.ratingList = null;
      this.playersNotInList = null;
    },

    async fetchRatingListPlayersNotInList(id: number) {
      try {
        this.playersNotInList = await runFetchPlayersNotInListApi(id).result;
      } catch (error) {
        this.playersNotInList = null;

        throw error;
      }
    },

    async addPlayerToList(id: number, playerId: number) {
      await runAddPlayerToListApi(id, playerId).result;
    },

    async removePlayerFromList(id: number, playerId: number) {
      await runRemovePlayerFromListApi(id, playerId).result;
    },

    async createNewRatingList(id: number) {
      const newRatingList = await runCreateNewRatingListApi(id).result;
      await this.fetchRatingLists();

      return newRatingList;
    },

    async exportRatingList(id: number, shouldBeLongFormat: boolean) {
      return await runExportRatingListApi(id, shouldBeLongFormat).result;
    },

    async importRatingList(id: number, importCsv: string) {
      return await runImportRatingListApi(id, importCsv).result;
    },

    async importRatingListGames(id: number, importCsv: string) {
      return await runImportRatingListGamesApi(id, importCsv).result;
    },

    async deleteGame(id: number, gameId: number) {
      await runDeleteGameApi(id, gameId).result;
    },

    async addGames(id: number, games: any[]) {
      await runAddGamesApi(id, games).result;
    },

    async switchPlayers(id: number, gameId: number) {
      await runSwitchPlayersApi(id, gameId).result;
    },

    async nextResult(id: number, gameId: number) {
      await runNextResultApi(id, gameId).result;
    },

    async clc(id: number) {
      const ratingListClcResultData = await runClcApi(id).result;

      this.ratingListClcResult = ratingListClcResultData.reduce(
        (acc: any, curr: any) => {
          acc[curr.playerId] = curr;

          return acc;
        },
        {},
      );
    },
  },
});
