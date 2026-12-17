const BASE_URL = "https://jsonplaceholder.typicode.com";

export async function fetchUsers() {
  const res = await fetch(`${BASE_URL}/users`);
  if (!res.ok) throw new Error("Не вдалося завантажити користувачів");
  return res.json();
}

export async function fetchPosts(userId) {
  const res = await fetch(`${BASE_URL}/posts?userId=${userId}`);
  if (!res.ok) throw new Error("Не вдалося завантажити пости");
  return res.json();
}

export async function fetchComments(postId) {
  const res = await fetch(`${BASE_URL}/comments?postId=${postId}`);
  if (!res.ok) throw new Error("Не вдалося завантажити коментарі");
  return res.json();
}
