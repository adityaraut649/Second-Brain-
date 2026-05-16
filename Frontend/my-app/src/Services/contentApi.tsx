import { api } from "./api";

export const register = (username: string, email: string, password: string) =>
  api.post("/register", { username, email, password });

export const login = (email: string, password: string) =>
  api.post("/login", { email, password });

export const addContent = (
  title: string,
  link: string,
  contentType: string,
  tags: string[],
) => api.post("/newContent", { title, link, contentType, tags }); // ✅ no headers needed

export const getContent = () => api.get("/content");

export const deleteContent = (contentId: string) =>
  api.delete(`/deleteContent/${contentId}`);

export const shareBrain = (share: boolean) => api.post("/share", { share });

export const getSharedBrain = (shareLink: string) =>
  api.get(`/share/${shareLink}`);
