import { ShareIcon } from "../icons/ShareIcon";
import { TwitterIcon } from "../icons/TwitterIcon";
import { YoutubeIcon } from "../icons/YouTubeIcon";
import TrashIcon from "../icons/TrashIcon";

interface CardProps {
  title: string;
  id: string;
  link: string;
  type: "twitter" | "youtube";
  tags?: string[];
  onShare?: () => void;
  onDelete?: () => void;
}

export function Card({
  title,
  link,
  type,
  tags = [],
  onShare,
  onDelete,
}: CardProps) {
  return (
    <div className="bg-white rounded-2xl p-5 w-72 shadow-sm border border-gray-200 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between text-gray-500">
        <div className="flex items-center gap-2 text-sm font-medium">
          {type === "youtube" ? <YoutubeIcon /> : <TwitterIcon />}
          <span className="text-gray-700">{title}</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onShare}
            className="hover:text-purple-600 transition-colors cursor-pointer"
          >
            <ShareIcon />
          </button>
          <button
            onClick={onDelete}
            className="hover:text-red-500 transition-colors cursor-pointer"
          >
            <TrashIcon />
          </button>
        </div>
      </div>

      {/* Embed Content */}
      <div>
        {type === "youtube" && (
          <iframe
            className="w-full rounded-lg aspect-video"
            src={
              link.includes("youtu.be")
                ? `https://www.youtube.com/embed/${link.split("/").pop()?.split("?")[0]}`
                : link.replace("watch?v=", "embed/")
            }
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}
        {type === "twitter" && (
          <blockquote className="twitter-tweet">
            <a href={link.replace("x.com", "twitter.com")} />
          </blockquote>
        )}
      </div>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="bg-purple-300 text-purple-600 text-xs font-medium px-3 py-1 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
