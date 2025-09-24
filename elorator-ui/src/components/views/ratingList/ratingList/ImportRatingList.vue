<script setup lang="ts">
import { useRatingListStore } from "@/store/ratingList";
import { showApiResponseErrorIfAny } from "@/utils/showApiResponseErrorIfAny";
import { IonTextarea, IonButton, IonCol } from "@ionic/vue";
import { ref, watch } from "vue";

const props = defineProps<{
  ratingListId: any;
}>();

const emit = defineEmits<{
  (event: "imported"): void;
}>();

const ratingListStore = useRatingListStore();

const importRatingListText = ref("");

const importInProgress = ref(false);
const importRatingList = async () => {
  if (importRatingListText.value.trim() === "") {
    return;
  }

  importInProgress.value = true;
  try {
    const importResult = await ratingListStore.importRatingList(
      props.ratingListId,
      importRatingListText.value,
    );

    importRatingListText.value = importResult.result.join("\n");

    emit("imported");
  } catch (error) {
    await showApiResponseErrorIfAny(error, "Import rating list failed");
  } finally {
    importInProgress.value = false;
  }
};

const importTextareaVisibility = ref(false);
const showImportTextarea = () => {
  importTextareaVisibility.value = true;
};

watch(importTextareaVisibility, () => {
  console.log("ok1");
});

const cancel = () => {
  importTextareaVisibility.value = false;
  importRatingListText.value = "";
};
</script>

<template>
  <ion-col>
    <ion-button v-if="!importTextareaVisibility" @click="showImportTextarea()"
      >Import</ion-button
    >
    <template v-else>
      <ion-textarea
        v-model="importRatingListText"
        placeholder="Import Ratinglist"
        :disabled="importInProgress"
        fill="outline"
        :auto-grow="true"
        label=""
      ></ion-textarea>
      <ion-button @click="cancel()" fill="clear">Cancel</ion-button>
      <ion-button v-if="importTextareaVisibility" @click="importRatingList()"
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
