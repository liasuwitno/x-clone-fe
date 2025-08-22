import Sidebar from "./components/Sidebar";
import Feed from "./components/Feed";
import RightSidebar from "./components/RightSidebar";

function App() {
  return (
    <div className="bg-black text-white w-screen h-screen flex justify-center">
      {/* Sidebar kiri */}
      <div className="w-[20%] border-r border-gray-700">
        <Sidebar />
      </div>

      {/* Feed tengah */}
      <div className="w-[50%] border-r border-gray-700 overflow-y-scroll">
        <Feed />
      </div>

      {/* Right sidebar */}
      <div className="w-[30%]">
        <RightSidebar />
      </div>
    </div>
  );
}

export default App;
