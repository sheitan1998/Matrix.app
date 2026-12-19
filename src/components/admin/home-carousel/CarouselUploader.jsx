import React, { useState } from "react";
import { Loader2, Upload } from "lucide-react";
import { toast } from "sonner";
import { uploadToR2 } from "@/lib/r2Upload";
import { describeRequestError } from "@/lib/requestError";

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const VIDEO_TYPES = ["video/mp4", "video/webm"];
const IMAGE_EXT = /\.(jpe?g|png|webp)$/i;
const VIDEO_EXT = /\.(mp4|webm)$/i;
const MAX_IMAGE = 8 * 1024 * 1024;
const MAX_VIDEO = 25 * 1024 * 1024;

function classify(file) {
  const type = String(file.type || "").toLowerCase();
  const name = String(file.name || "");
  if (IMAGE_TYPES.includes(type) || IMAGE_EXT.test(name)) return "image";
  if (VIDEO_TYPES.includes(type) || VIDEO_EXT.test(name)) return "video";
  return null;
}

function formatSize(bytes) {
  return `${(Number(bytes || 0) / (1024 * 1024)).toFixed(1)} Mo`;
}

export default function CarouselUploader({ onUploaded }) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState("");

  const handleFiles = async (event) => {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    if (!files.length) return;

    const accepted = [];
    for (const file of files) {
      const kind = classify(file);
      if (!kind) {
        toast.error(`${file.name} : format non supporté.`, {
          description: "Formats acceptés : JPG, PNG, WebP, MP4 ou WebM.",
        });
        continue;
      }
      if (!file.size) {
        toast.error(`${file.name} : fichier vide.`);
        continue;
      }
      const limit = kind === "video" ? MAX_VIDEO : MAX_IMAGE;
      if (file.size > limit) {
        toast.error(`${file.name} : fichier trop lourd.`, {
          description: `${formatSize(file.size)} — ${kind === "video" ? "25 Mo" : "8 Mo"} maximum.`,
        });
        continue;
      }
      accepted.push({ file, kind });
    }
    if (!accepted.length) return;

    setUploading(true);
    const uploaded = [];
    const failures = [];
    try {
      for (let index = 0; index < accepted.length; index += 1) {
        setProgress(`${index + 1}/${accepted.length}`);
        const { file, kind } = accepted[index];
        try {
          const url = await uploadToR2(file, "home-carousel");
          uploaded.push({ url, type: kind, name: file.name });
        } catch (error) {
          failures.push(`${file.name} : ${describeRequestError(error, "PUT stockage R2")}`);
        }
      }
      if (uploaded.length) onUploaded(uploaded);
      if (failures.length) {
        toast.error(`${failures.length} fichier(s) non importé(s).`, {
          description: failures.join(" • "),
        });
      }
    } finally {
      setUploading(false);
      setProgress("");
    }
  };

  return (
    <div
      className="rounded-2xl border border-dashed border-white/15 p-4 flex flex-col sm:flex-row sm:items-center gap-3"
      style={{ background: "rgba(15,10,25,0.5)" }}
    >
      <div className="flex-1 min-w-0">
        <p className="text-sm font-black text-white">Ajouter des médias</p>
        <p className="text-[10px] text-white/40 leading-relaxed">
          JPG, PNG, WebP, MP4 ou WebM. Les vidéos sont lues en muet. Images 8 Mo max, vidéos 25 Mo max.
        </p>
      </div>
      <label
        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-black text-white cursor-pointer shrink-0"
        style={{ background: "linear-gradient(135deg,#7c3aed,#a855f7)", opacity: uploading ? 0.6 : 1 }}
      >
        {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
        {uploading ? `Import ${progress}` : "Importer"}
        <input
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
          className="hidden"
          disabled={uploading}
          onChange={handleFiles}
        />
      </label>
    </div>
  );
}