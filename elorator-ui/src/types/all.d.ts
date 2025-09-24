export interface ApiInfoType {
  path: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  public: boolean;
  params: { [key: string]: string };
  urlParams: { [key: string]: string };
}

export interface ApiResultType {
  abort: any;
  result: Promise<any>;
}
