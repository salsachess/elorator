import { alertController } from "@ionic/core";

export const showError = async (message: string, subHeader = "") => {
  const alert = await alertController.create({
    header: "Alert",
    subHeader,
    message,
    buttons: ["OK"],
  });

  await alert.present();
};
