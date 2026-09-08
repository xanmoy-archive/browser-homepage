"use client";

import Image from "next/image";

import type {
  QuickLink as QuickLinkType,
} from "@/types/homepage";

interface QuickLinkProps {
  link: QuickLinkType;
}

export default function QuickLink({
  link,
}: QuickLinkProps) {
  return (
    <a
      href={link.url}
      className="quick-link"
      title={link.name}
      aria-label={`Open ${link.name}`}
    >
      <div className="quick-link-icon">
        {link.icon ? (
          <Image
            src={link.icon}
            alt={link.name}
            width={32}
            height={32}
            className="quick-link-image"
          />
        ) : (
          <span>
            {link.name.charAt(0).toUpperCase()}
          </span>
        )}
      </div>

      <span className="quick-link-name">
        {link.name}
      </span>
    </a>
  );
}