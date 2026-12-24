export type MediaPlatform = "youtube" | "tiktok" | "instagram";

export interface ParsedEmbed {
  platform: MediaPlatform;
  embedUrl: string;
  sourceUrl: string;
  isVertical: boolean;
}

export function detectAndBuildEmbed(rawUrl: string): ParsedEmbed | null {
  const url = rawUrl.trim();
  if (!url) return null;

  // 1. YouTube (watch?v=, youtu.be/, shorts/, embed/)
  const ytPatterns = [
    /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const regex of ytPatterns) {
    const match = url.match(regex);
    if (match?.[1]) {
      const isShorts = url.includes("/shorts/");
      return {
        platform: "youtube",
        embedUrl: `https://www.youtube.com/embed/${match[1]}?rel=0`,
        sourceUrl: url,
        isVertical: isShorts,
      };
    }
  }

  // 2. TikTok (tiktok.com/@user/video/1234567890)
  const ttMatch = url.match(/tiktok\.com\/(?:@[^/]+\/video|embed\/v2)\/(\d+)/);
  if (ttMatch?.[1]) {
    return {
      platform: "tiktok",
      embedUrl: `https://www.tiktok.com/embed/v2/${ttMatch[1]}`,
      sourceUrl: url,
      isVertical: true,
    };
  }

  // 3. Instagram (instagram.com/reel/CODE or instagram.com/p/CODE)
  const igMatch = url.match(/instagram\.com\/(reel|p|tv)\/([a-zA-Z0-9_-]+)/);
  if (igMatch?.[1] && igMatch?.[2]) {
    const kind = igMatch[1] === "tv" ? "p" : igMatch[1];
    return {
      platform: "instagram",
      embedUrl: `https://www.instagram.com/${kind}/${igMatch[2]}/embed`,
      sourceUrl: url,
      isVertical: true,
    };
  }

  return null;
}

export function getPlatformLabel(platform: MediaPlatform): string {
  switch (platform) {
    case "youtube":
      return "YouTube";
    case "tiktok":
      return "TikTok";
    case "instagram":
      return "Instagram";
  }
}
