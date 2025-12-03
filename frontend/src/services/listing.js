import { api } from "./api";

export async function getListingById(itemId){
   const res = await api.get(`/listings/${itemId}`);
  return res.data;
}