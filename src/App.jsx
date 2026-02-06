import { use, useState } from "react";
import { useStore } from "./store/useStore";
import { useEffect } from "react";
export default function App() {
  const { posts, loading, fetchPosts, removePost, addPost } = useStore();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    await addPost({ title, body, userId: 1 });
    setTitle("");
    setBody("");
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <header className="flex justify-between items-center mb-10 pb-5 border-b border-gray-800">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
          Blog Admin
        </h1>
        <div className="bg-gray-800 px-4 py-2 rounded-full text-sm">
          Всего постов:{" "}
          <span className="text-indigo-400 font-bold">{posts.length}</span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <section className="bg-gray-900 p-6 rounded-2xl border border-gray-800 h-fit">
          <h2 className="text-xl font-semibold mb-4">Создать публикацию</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-indigo-500 outline-none"
              type="text"
              placeholder="Enter title post..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-indigo-500 outline-none"
              type="text"
              placeholder="Enter body text post..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
            <button className="w-full bg-indigo-600 p-3 rounded-lg font-bold hover:bg-indigo-500 transition-all">
              Опубликовать
            </button>
          </form>
        </section>
        <section className="lg:col-span-2 space-y-4">
          {loading ? (
            <p>Загрузка данных...</p>
          ) : (
            posts.map((post) => (
              <div
                key={post.id}
                className="p-5 bg-gray-900 rounded-xl border border-gray-800 flex justify-between items-center group hover:border-indigo-500 transition-all"
              >
                <div>
                  <h3 className="font-bold text-lg">{post.title}</h3>
                  <p className="text-gray-400 text-sm line-clamp-1">
                    {post.body}
                  </p>
                </div>
                <button
                  onClick={() => removePost(post.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                >
                  Удалить
                </button>
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  );
}
