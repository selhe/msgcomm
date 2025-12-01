import { api } from "./api";

export async function createConversation(itemId, buyerId, sellerId) {
  const newConversation = {
    item_id: itemId,
    buyer_id: buyerId,
    seller_id: sellerId,
  };
  const res = await api.post("/conversations", newConversation);
  return res.data;
}
