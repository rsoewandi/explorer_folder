const API_BASE = "http://localhost:4000/api/folders";

const folderCache = new Map();

export async function getFolders() {
  if (folderCache.has("root")) {
    return folderCache.get("root");
  }

  const res = await fetch(API_BASE);
  if (!res.ok) throw new Error("Failed to fetch folders");
  const data = await res.json();
  folderCache.set("root", data);
  return data;
}

export async function getChildren(folderId) {
  if (folderCache.has(folderId)) {
    return folderCache.get(folderId);
  }

  const res = await fetch(`${API_BASE}/${folderId}/children`);
  if (!res.ok) throw new Error("Failed to fetch children");
  const data = await res.json();
  folderCache.set(folderId, data);
  return data;
}
