import React from "react";
import ChildYouTubePlayer from "@/components/parental/child/video/ChildYouTubePlayer";
import ChildFilePlayer from "@/components/parental/child/video/ChildFilePlayer";

export default function ChildVideoPlayer({ item, onEnded, onBack }) {
  if (item.fileSrc) {
    return <ChildFilePlayer item={item} onEnded={onEnded} onBack={onBack} />;
  }
  return <ChildYouTubePlayer item={item} onEnded={onEnded} onBack={onBack} />;
}