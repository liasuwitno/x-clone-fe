import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faHouse, 
  faBell, 
  faEnvelope, 
  faUser, 
  faBookmark, 
  faUsers, 
  faEllipsisH, 
  faHashtag, 
  faStar, 
  faBuilding
} from "@fortawesome/free-solid-svg-icons";
import { faXTwitter } from "@fortawesome/free-brands-svg-icons"; // logo X

export default function Sidebar() {
  return (
    <div className="h-screen w-64 bg-black text-white flex flex-col p-4">
      {/* Logo X */}
      <div className="mb-6">
        <FontAwesomeIcon icon={faXTwitter} size="2x" />
      </div>

      {/* Menu */}
      <nav className="flex flex-col gap-6 text-lg">
        <a href="#" className="flex items-center gap-3 hover:text-gray-400">
          <FontAwesomeIcon icon={faHouse} /> Home
        </a>
        <a href="#" className="flex items-center gap-3 hover:text-gray-400">
          <FontAwesomeIcon icon={faHashtag} /> Explore
        </a>
        <a href="#" className="flex items-center gap-3 hover:text-gray-400">
          <FontAwesomeIcon icon={faBell} /> Notifications
        </a>
        <a href="#" className="flex items-center gap-3 hover:text-gray-400">
          <FontAwesomeIcon icon={faEnvelope} /> Messages
        </a>
        <a href="#" className="flex items-center gap-3 hover:text-gray-400">
          <FontAwesomeIcon icon={faStar} /> Grok
        </a>
        <a href="#" className="flex items-center gap-3 hover:text-gray-400">
          <FontAwesomeIcon icon={faBookmark} /> Bookmarks
        </a>
        <a href="#" className="flex items-center gap-3 hover:text-gray-400">
          <FontAwesomeIcon icon={faUsers} /> Communities
        </a>
        <a href="#" className="flex items-center gap-3 hover:text-gray-400">
          <FontAwesomeIcon icon={faStar} /> Premium
        </a>
        <a href="#" className="flex items-center gap-3 hover:text-gray-400">
          <FontAwesomeIcon icon={faBuilding} /> Verified Orgs
        </a>
        <a href="#" className="flex items-center gap-3 hover:text-gray-400">
          <FontAwesomeIcon icon={faUser} /> Profile
        </a>
        <a href="#" className="flex items-center gap-3 hover:text-gray-400">
          <FontAwesomeIcon icon={faEllipsisH} /> More
        </a>
      </nav>

      {/* Post button */}
      <button className="mt-6 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-full">
        Post
      </button>
    </div>
  );
}
