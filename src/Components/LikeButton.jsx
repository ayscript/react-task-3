import { useState } from "react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);
  return (
    <div className="like">
      <button onClick={() => setLiked(prev => !prev)} className={liked ? "liked" : ""}>
        {liked ? "❤️ Liked (1 like)" : "🤍 Like (0 likes)"}
      </button>
    </div>
  );
}
