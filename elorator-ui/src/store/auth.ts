import { runSignUpApi } from "@/api/elorator/api/auth/register";
import { runSignInApi } from "@/api/elorator/api/auth/login";
import { defineStore } from "pinia";
import { Preferences } from "@capacitor/preferences";
import { runFetchUserApi } from "@/api/elorator/api/auth/user";

interface UserType {
  email: string;
  id: number;
  name: string | null;
}
interface AuthStoreStateType {
  isAuthenticated: boolean;
  accessToken: string;
  isReady: boolean;
  user: {
    email: string;
    id: number;
    name: string | null;
  } | null;
}

export const useAuthStore = defineStore("auth", {
  state: (): AuthStoreStateType => ({
    isAuthenticated: false,
    accessToken: "",
    isReady: false,
    user: null,
  }),

  actions: {
    async signUp(email: string, password: string) {
      const signUpData = await runSignUpApi(email, password).result;

      this.setAuthenticated(signUpData);
    },

    async signIn(username: string, password: string) {
      const signInData = await runSignInApi(username, password).result;

      this.setAuthenticated(signInData);
    },

    async fetchUser() {
      this.isReady = false;
      try {
        this.user = await runFetchUserApi().result;
        this.isAuthenticated = true;
      } catch (error) {
        this.user = null;
        this.isAuthenticated = false;

        throw error;
      } finally {
        this.isReady = true;
      }
    },

    async setNotAuthenticated() {
      this.user = null;
      this.isAuthenticated = false;
      this.isReady = true;
    },

    async setAuthenticated(userData: { access_token: string; user: UserType }) {
      this.accessToken = userData.access_token;
      await Preferences.set({
        key: "access_token",
        value: userData.access_token,
      });

      this.user = userData.user;
      this.isAuthenticated = true;
    },

    async signOut() {
      await Preferences.set({
        key: "access_token",
        value: "",
      });
      this.setNotAuthenticated();
    },
  },
});
