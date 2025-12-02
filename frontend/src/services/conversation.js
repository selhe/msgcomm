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

export async function getConversationsByUserId(userId) {
  const res = await api.get(`/conversations?user_id=${userId}`);
  return res.data;
}

export async function getConversationById(cid) {
  const res = await api.get(`/conversations/${cid}`);
  return res.data;
}
