import { useState } from "react";
import { BrainIcon } from "../icons/BrainIcon";
import { TwitterIcon } from "../icons/TwitterIcon";
import { YoutubeIcon } from "../icons/YouTubeIcon";

const navItems = [
  { label: "Tweets", icon: <TwitterIcon />, key: "tweets" },
  { label: "Videos", icon: <YoutubeIcon />, key: "videos" },
];

interface SidebarProps {
  onSelect?: (key: string) => void;
}

export function Sidebar({ onSelect }: SidebarProps) {
  const [active, setActive] = useState("tweets");

  const handleClick = (key: string) => {
    setActive(key);
    onSelect?.(key);
  };

  return (
    <div className="h-screen w-48 bg-white border-r border-gray-100 flex flex-col px-4 py-6 fixed left-0 top-0">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-8 px-2">
        <BrainIcon />
        <span className="font-semibold text-gray-800 text-sm">
          Second Brain
        </span>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1">
        {navItems.map(({ label, icon, key }) => (
          <button
            key={key}
            onClick={() => handleClick(key)}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer w-full text-left ${
              active === key
                ? "bg-purple-50 text-purple-600"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <span
              className={active === key ? "text-purple-600" : "text-gray-400"}
            >
              {icon}
            </span>
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}
