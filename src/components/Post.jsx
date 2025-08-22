import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faComment, 
  faRetweet, 
  faHeart, 
  faBookmark, 
  faShare, 
  faChartBar // untuk views
} from "@fortawesome/free-solid-svg-icons";

export default function Post({ name, username, content }) {
  return (
    <div className="border-b border-gray-700 p-4 flex space-x-3">
      {/* Foto profil */}
      <div className="w-12 h-12 rounded-full bg-gray-500"></div>
      
      {/* Isi tweet */}
      <div className="flex-1">
        <div className="flex items-center space-x-2">
          <span className="font-bold">{name}</span>
          <span className="text-gray-500">@{username}</span>
        </div>
        <p className="text-gray-200">{content}</p>
        
        {/* Action buttons */}
        <div className="flex justify-between items-center text-gray-500 text-lg mt-3 px-2">
          {/* Reply */}
          <span className="cursor-pointer hover:text-blue-400">
            <FontAwesomeIcon icon={faComment} size="lg" />
          </span>

          {/* Repost */}
          <span className="cursor-pointer hover:text-green-400">
            <FontAwesomeIcon icon={faRetweet} size="lg" />
          </span>

          {/* Like */}
          <span className="cursor-pointer hover:text-pink-400">
            <FontAwesomeIcon icon={faHeart} size="lg" />
          </span>

          {/* Views */}
          <span className="cursor-pointer hover:text-blue-400">
            <FontAwesomeIcon icon={faChartBar} size="lg" />
          </span>

          {/* Bookmark + Share (ditempel kanan) */}
          <div className="flex space-x-4">
            <span className="cursor-pointer hover:text-yellow-400">
              <FontAwesomeIcon icon={faBookmark} size="lg" />
            </span>
            <span className="cursor-pointer hover:text-blue-400">
              <FontAwesomeIcon icon={faShare} size="lg" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
