import Post from "./Post";

export default function Feed() {
  const posts = [
    { name: "Lia", username: "liabelajar", content: "Halo semua 👋 ini first tweet clone ku!" },
    { name: "Arya", username: "aryafarm", content: "Lagi di sawah 🌾, indah banget pemandangannya." },
    { name: "Ayu", username: "ayugreen", content: "Semangat belajar React bareng Lia 🚀" },
  ];

  return (
    <div className="flex-1 border-r border-gray-700">
      <div className="sticky top-0 bg-black p-4 border-b border-gray-700 font-bold text-xl">
        Home
      </div>
      {posts.map((post, index) => (
        <Post key={index} {...post} />
      ))}
    </div>
  );
}
