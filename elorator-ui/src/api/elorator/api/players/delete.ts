import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runDeletePlayerApi = (id: number): ApiResultType => {
  const deletePlayerApiInfo = apiInfo.players.Delete as ApiInfoType;

  const axiosResponse = runUseAxios(
    deletePlayerApiInfo,
    [],
    [
      {
        [deletePlayerApiInfo.urlParams.id]: id,
      },
    ],
  );

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
