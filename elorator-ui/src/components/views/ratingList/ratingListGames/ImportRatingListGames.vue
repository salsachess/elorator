<script setup lang="ts">
import { useRatingListStore } from "@/store/ratingList";
import { showApiResponseErrorIfAny } from "@/utils/showApiResponseErrorIfAny";
import { IonTextarea, IonButton, IonCol } from "@ionic/vue";
import { ref } from "vue";

const props = defineProps<{
  ratingListId: any;
}>();

const emit = defineEmits<{
  (event: "imported"): void;
}>();

const ratingListStore = useRatingListStore();

const importRatingListGamesText = ref("");

const importInProgress = ref(false);
const importRatingListGames = async () => {
  if (importRatingListGamesText.value.trim() === "") {
    return;
  }

  importInProgress.value = true;
  try {
    const importResult = await ratingListStore.importRatingListGames(
      props.ratingListId,
      importRatingListGamesText.value,
    );

    importRatingListGamesText.value = importResult.result.join("\n");

    emit("imported");
  } catch (error) {
    await showApiResponseErrorIfAny(error, "Import rating list games failed");
  } finally {
    importInProgress.value = false;
  }
};

const importTextareaVisibility = ref(false);

const showImportTextarea = () => {
  importTextareaVisibility.value = true;
};

const cancel = () => {
  importTextareaVisibility.value = false;
  importRatingListGamesText.value = "";
};
</script>

<template>
  <ion-col>
    <ion-button v-if="!importTextareaVisibility" @click="showImportTextarea()"
      >Import</ion-button
    >
    <template v-else>
      <ion-textarea
        v-model="importRatingListGamesText"
        placeholder="Import Ratinglist Games"
        :disabled="importInProgress"
        fill="outline"
        :auto-grow="true"
        label=""
      ></ion-textarea>
      <ion-button @click="cancel()" fill="clear">Cancel</ion-button>
      <ion-button
        v-if="importTextareaVisibility"
        @click="importRatingListGames()"
        >Import</ion-button
      >
      <br />
    </template>
  </ion-col>
</template>

<style scoped>
#container {
  text-align: center;
}
</style>
