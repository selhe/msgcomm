const API_BASE = "http://127.0.0.1:5000/api";

export async function fetchConversations() {
  const res = await fetch(`${API_BASE}/conversations`);
  return await res.json();
}

export async function fetchMessages(conversationId) {
  const res = await fetch("http://localhost:5000/api/conversations/${conversationId}/messages");
  return await res.json();
}

export async function sendMessage(conversationId, senderId, content) {
  const res = await fetch(`${API_BASE}/conversations/${conversationId}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      body: JSON.stringify({ sender_id: senderId, content }),
    })
  });

  return res.json();
}

export async function createConversation(itemId, buyerId, sellerId) {
  const res = await fetch(`${API_BASE}/conversations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      item_id: itemId,
      buyer_id: buyerId,
      seller_id: sellerId
    })
  });

  return await res.json();
}
