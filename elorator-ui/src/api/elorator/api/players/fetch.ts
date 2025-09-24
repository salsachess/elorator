import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runFetchPlayersApi = (): ApiResultType => {
  const fetchPlayersApiInfo = apiInfo.players.Fetch as ApiInfoType;

  const axiosResponse = runUseAxios(fetchPlayersApiInfo);

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
