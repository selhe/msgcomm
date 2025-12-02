import { api, API_URL } from "./api";

export async function getMessagesByConversation(cid) {
  const res = await api.get(`/conversations/${cid}/messages`);
  return res.data;
}

export async function fetchMessages(conversationId) {
  const res = await fetch(
    `${API_URL}/conversations/${conversationId}/messages`
  );
  return await res.json();
}

export async function sendMessageByConversationAndUserId(
  cid,
  senderId,
  content,
  type
) {
  if (!senderId || !content) {
    throw "Needs a sender id and content";
  }

  const message = {
    sender_id: senderId,
    content: content,
    type: type,
  };

  const res = await api.post(`/conversations/${cid}/messages`, message);
  return res.data;
}
