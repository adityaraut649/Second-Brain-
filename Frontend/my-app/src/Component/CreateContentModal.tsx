import { useState } from "react";
import { CrossIcon } from "../icons/CrossIcon";
import { addContent } from "../Services/contentApi";

interface CreateContentModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function CreateContentModal({
  open,
  onClose,
  onSuccess,
}: CreateContentModalProps) {
  const [title, setTitle] = useState("Title");
  const [link, setLink] = useState("");
  const [type, setType] = useState<"youtube" | "twitter">("youtube");
  const [tags, setTags] = useState("");
  if (!open) return null;

  return (
    <div
      className="w-full h-full fixed top-0 left-0 bg-black/40 z-10 flex justify-center items-center"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl p-6 w-full max-w-md shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-gray-800">Add Content</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 cursor-pointer"
          >
            <CrossIcon />
          </button>
        </div>

        {/* Form */}
        <div className="flex flex-col gap-4">
          {/* Type Toggle */}
          <div className="flex gap-2">
            <button
              onClick={() => setType("youtube")}
              className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                type === "youtube"
                  ? "bg-purple-600 text-white border-purple-600"
                  : "bg-white text-gray-600 border-gray-200 hover:border-purple-300"
              }`}
            >
              YouTube
            </button>
            <button
              onClick={() => setType("twitter")}
              className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                type === "twitter"
                  ? "bg-purple-600 text-white border-purple-600"
                  : "bg-white text-gray-600 border-gray-200 hover:border-purple-300"
              }`}
            >
              Twitter
            </button>
          </div>
          {/* Title */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Title</label>
            <input
              type="text"
              placeholder="Enter title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-purple-400"
            />
          </div>
          {/* Link */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Link</label>
            <input
              type="url"
              placeholder="Paste link here"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-purple-400"
            />
          </div>

          {/* Tags */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Tags</label>

            <input
              type="text"
              placeholder="productivity, coding, react"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-purple-400"
            />
          </div>
          {/* Submit */}
          <button
            onClick={async () => {
              try {
                await addContent(
                  title,
                  link,
                  type,
                  tags.split(",").map((tag) => tag.trim()),
                );

                console.log("Content Added");
                onSuccess();
                onClose();
              } catch (error) {
                console.log(error);
              }
            }}
            className="w-full bg-purple-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors cursor-pointer mt-2"
          >
            Add Content
          </button>
        </div>
      </div>
    </div>
  );
}
