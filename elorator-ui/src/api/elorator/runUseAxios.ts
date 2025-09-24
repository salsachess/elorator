import type { AxiosRequestConfig } from "axios";

import qs from "qs";
import axios from "axios";
import { UseAxiosReturn, useAxios } from "@vueuse/integrations/useAxios";
import { ApiInfoType } from "@/types/all";
import { until } from "@vueuse/shared";
import { useAuthStore } from "@/store/auth";

interface RunUseAxiosParamsType {
  [key: string]: string | number | boolean | any[];
}

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,

  transformResponse: [
    function (data) {
      if (typeof data === "string") {
        try {
          return JSON.parse(data);
        } catch (e) {
          /* Ignore */
        }
      }

      return data;
    },
  ],
});

const getRequestUrl = (
  url: string,
  apiInfo: ApiInfoType,
  params: RunUseAxiosParamsType[] = [],
) => {
  const mergedParams = Object.assign({}, ...params);
  let finalUrl = url;

  if (apiInfo.urlParams !== undefined) {
    Object.keys(apiInfo.urlParams).forEach((key) => {
      finalUrl = finalUrl.replace(
        `:${key}`,
        mergedParams[apiInfo.urlParams[key]],
      );
    });
  }

  return finalUrl;
};

const getRequestParams = (
  apiInfo: ApiInfoType,
  params: RunUseAxiosParamsType[] = [],
) => {
  const mergedParams = Object.assign({}, ...params);

  const requestParams: AxiosRequestConfig = {
    method: apiInfo.method,
  };

  if (apiInfo.method === "POST" || apiInfo.method === "PUT") {
    requestParams["headers"] = {
      "Content-Type": "application/x-www-form-urlencoded",
    };
    requestParams["data"] = qs.stringify(mergedParams);
  } else if (apiInfo.method === "GET") {
    requestParams["params"] = mergedParams;

    if (/firefox|fxios/i.test(window.navigator.userAgent)) {
      requestParams["responseType"] = "text";
    }
  }

  return requestParams;
};

export const runUseAxios = (
  apiInfo: ApiInfoType,
  params: RunUseAxiosParamsType[] = [],
  urlParams: RunUseAxiosParamsType[] = [],
) => {
  const apiPathPrefix = import.meta.env.VITE_API_PATH_PREFIX;

  if (!apiInfo.public) {
    const authStore = useAuthStore();

    axiosInstance.defaults.headers.common[
      "Authorization"
    ] = `Bearer ${authStore.accessToken}`;
  }

  return useAxios(
    getRequestUrl(apiPathPrefix + apiInfo.path, apiInfo, urlParams),
    getRequestParams(apiInfo, params),
    axiosInstance,
    { immediate: true },
  );
};

export const runApi = async (runResult: UseAxiosReturn<any>) => {
  const { data: jelasticResponseData, isFinished, error } = runResult;

  await until(isFinished).toBe(true);

  if (error.value !== undefined) {
    throw error.value;
  }

  return jelasticResponseData.value;
};
