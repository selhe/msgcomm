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
  if (!senderId) {
    throw "Needs a sender id";
  }

  if (type == "text" && !content) {
    throw "Content is needed with type text messages";
  }

  const message = {
    sender_id: senderId,
    content: content,
    type: type,
  };

  const res = await api.post(`/conversations/${cid}/messages`, message);
  return res.data;
}
