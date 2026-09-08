"use client";

import { useState } from "react";

import QuickLink from "./QuickLink";

import type {
  QuickLink as QuickLinkType,
} from "@/types/homepage";

const defaultLinks: QuickLinkType[] = [
  {
    id: "github",
    name: "GitHub",
    url: "https://github.com",
    icon: "https://cdn-icons-png.flaticon.com/512/25/25231.png",
  },
  {
    id: "gmail",
    name: "Gmail",
    url: "https://mail.google.com",
    icon: "https://mailmeteor.com/logos/assets/PNG/Gmail_Logo_512px.png",
  },
  {
    id: "youtube",
    name: "YouTube",
    url: "https://youtube.com",
    icon: "https://cdn-icons-png.flaticon.com/512/1384/1384060.png",
  },
  {
    id: "reddit",
    name: "Reddit",
    url: "https://reddit.com",
    icon: "https://cdn-icons-png.flaticon.com/512/1409/1409938.png",
  },
];

export default function QuickLinks() {
  const [links] = useState(defaultLinks);

  return (
    <div className="quick-links">
      {links.map((link) => (
        <QuickLink
          key={link.id}
          link={link}
        />
      ))}

      {/* <button
        className="quick-link add-link"
        type="button"
        aria-label="Add shortcut"
      >
        <div className="quick-link-icon">
          +
        </div>

        <span className="quick-link-name">
          Add
        </span>
      </button> */}
    </div>
  );
}