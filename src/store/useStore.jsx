import { create } from "zustand";
import { persist } from "zustand/middleware";
import axios from "axios";

export const useStore = create(
  persist(
    (set, get) => ({
      posts: [],
      loading: false,

      // Загрузка данных с проверкой
      fetchPosts: async () => {
        // Если в LocalStorage уже есть посты, не качаем их заново
        // Это позволяет твоим созданным постам "выжить"
        if (get().posts.length > 0) return;

        set({ loading: true });
        try {
          const res = await axios.get("https://jsonplaceholder.typicode.com/posts?_limit=6");
          set({ posts: res.data });
        } catch (error) {
          console.error("Ошибка API", error);
        } finally {
          set({ loading: false });
        }
      },

      // Добавление поста
      addPost: async (newPost) => {
        try {
          // Имитируем запрос к серверу
          const res = await axios.post("https://jsonplaceholder.typicode.com/posts", newPost);
          
          // Важно: сервер всегда возвращает ID: 101 для новых постов. 
          // Чтобы React не ругался на одинаковые ключи, добавим уникальности
          const postWithUniqueId = { ...res.data, id: Date.now() };

          set((state) => ({
            posts: [postWithUniqueId, ...state.posts],
          }));
          return true;
        } catch (e) {
          return false;
        }
      },

      // Удаление поста
      removePost: (id) => {
        set((state) => ({
          posts: state.posts.filter((p) => p.id !== id),
        }));
      },
    }),
    {
      name: "my-blog-storage", // Имя ключа в LocalStorage
    }
  )
);