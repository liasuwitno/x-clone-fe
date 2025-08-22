export default function RightSidebar() {
  return (
    <div className="w-72 p-4 hidden lg:block">
      <div className="bg-gray-900 rounded-xl p-4">
        <h2 className="font-bold text-xl mb-3">Trending</h2>
        <ul className="space-y-2">
          <li>#ReactJS</li>
          <li>#BelajarCoding</li>
          <li>#XClone</li>
        </ul>
      </div>
      
      <div className="bg-gray-900 rounded-xl p-4 mt-4">
        <h2 className="font-bold text-xl mb-3">Who to follow</h2>
        <div className="flex items-center justify-between mb-2">
          <span>@putu</span>
          <button className="bg-white text-black rounded-full px-3 py-1 text-sm font-bold">
            Follow
          </button>
        </div>
        <div className="flex items-center justify-between">
          <span>@ayu</span>
          <button className="bg-white text-black rounded-full px-3 py-1 text-sm font-bold">
            Follow
          </button>
        </div>
      </div>
    </div>
  );
}
