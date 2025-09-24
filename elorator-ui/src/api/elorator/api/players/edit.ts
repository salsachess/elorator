import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runEditPlayerApi = (
  id: number,
  name: string,
  k: number,
  n: number,
  rating: number,
): ApiResultType => {
  const editPlayerApiInfo = apiInfo.players.Edit as ApiInfoType;

  const axiosResponse = runUseAxios(
    editPlayerApiInfo,
    [
      {
        [editPlayerApiInfo.params.name]: name,
        [editPlayerApiInfo.params.k]: k,
        [editPlayerApiInfo.params.n]: n,
        [editPlayerApiInfo.params.rating]: rating,
      },
    ],
    [
      {
        [editPlayerApiInfo.urlParams.id]: id,
      },
    ],
  );

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
