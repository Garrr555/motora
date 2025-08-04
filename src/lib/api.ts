import axios from "axios";

export const api = axios.create({
  baseURL: "https://dummyjson.com",
});

export const abstractApi = axios.create({
  baseURL: "https://emailvalidation.abstractapi.com/v1/",
});
