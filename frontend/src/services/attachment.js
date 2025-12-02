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

export async function sendAttachmentByMessageId(files, messageId) {
  if (!files) return;

  for (const file of files) {
    const fileData = new FormData();
    fileData.append("file", file);

    try {
      await api.post(`/messages/${messageId}/attachments`, fileData);
    } catch (error) {
      throw error;
    }
  }
}

export async function sendAttachment(files, messageId) {
  for (const file of files) {
    const fileData = new FormData();
    fileData.append("file", file);

    await fetch(
      "http://localhost:5000/api/messages/" + messageId + "/attachments",
      {
        method: "POST",
        body: fileData,
      }
    );
  }
}
