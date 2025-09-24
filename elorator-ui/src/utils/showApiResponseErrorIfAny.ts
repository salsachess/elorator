import { showError } from "./showError";

export const showApiResponseErrorIfAny = async (
  error: any,
  subHeader: string,
) => {
  if (![400, 401].includes(error?.response?.data?.statusCode)) {
    throw error;
  }

  // todo refactor response?.data?.message ?? [];
  let messages = error.response?.data?.message ?? [];

  if (typeof messages === "string") {
    messages = [messages];
  }

  const message = messages.join(", ");

  if (!message) {
    return;
  }

  await showError(message, subHeader);
};
