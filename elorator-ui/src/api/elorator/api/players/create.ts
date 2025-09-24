import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runCreatePlayerApi = (
  name: string,
  k: number,
  n: number,
  rating: number,
): ApiResultType => {
  const createPlayerApiInfo = apiInfo.players.Create as ApiInfoType;

  const axiosResponse = runUseAxios(createPlayerApiInfo, [
    {
      [createPlayerApiInfo.params.name]: name,
      [createPlayerApiInfo.params.k]: k,
      [createPlayerApiInfo.params.n]: n,
      [createPlayerApiInfo.params.rating]: rating,
    },
  ]);

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
