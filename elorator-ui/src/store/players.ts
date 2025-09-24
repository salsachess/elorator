import { runCreatePlayerApi } from "@/api/elorator/api/players/create";
import { runEditPlayerApi } from "@/api/elorator/api/players/edit";
import { runDeletePlayerApi } from "@/api/elorator/api/players/delete";
import { runFetchPlayersApi } from "@/api/elorator/api/players/fetch";
import { defineStore } from "pinia";

interface AuthStoreStateType {
  players: any[] | null;
}

export const usePlayersStore = defineStore("players", {
  state: (): AuthStoreStateType => ({
    players: null,
  }),

  actions: {
    async fetchPlayers() {
      try {
        this.players = await runFetchPlayersApi().result;
      } catch (error) {
        this.players = null;

        throw error;
      }
    },

    async createPlayer(name: string, k: number, n: number, rating: number) {
      await runCreatePlayerApi(name, k, n, rating).result;

      await this.fetchPlayers();
    },

    async editPlayer(
      id: number,
      name: string,
      k: number,
      n: number,
      rating: number,
    ) {
      await runEditPlayerApi(id, name, k, n, rating).result;

      await this.fetchPlayers();
    },

    async deletePlayer(id: number) {
      await runDeletePlayerApi(id).result;

      await this.fetchPlayers();
    },
  },
});
