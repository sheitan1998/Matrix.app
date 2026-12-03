import React, { useState, useEffect, useRef, useMemo } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Crown, Star, Send, MessageCircle, Euro, Smile } from "lucide-react";
import { cn } from "@/lib/utils";
import TrixDonationDialog from "./TrixDonationDialog";
import TrixIcon from "@/components/TrixIcon";
import FloatingReactions from "./FloatingReactions";
import YouTubeNativeChat from "./YouTubeNativeChat";

const EMOJIS = ["😂", "❤️", "🔥", "👏", "😍", "🎉", "💯", "🤣", "😮", "👍", "💚", "🎮"];

function MessageItem({ m }) {
  if (m.type === "trix_donation") {
    const isEuro = m.euro_amount > 0;
    return (
      <div className={cn("rounded-lg p-3 shadow-lg", isEuro ? "bg-green-600 text-white" : "gradient-trix text-background")}>
        <div className="flex items-center justify-between">
          <span className="font-bold text-sm">{m.author_name}</span>
          {isEuro ? (
            <div className="flex items-center gap-1 font-mono font-black">
              <Euro className="w-4 h-4" />
              {m.euro_amount}
            </div>
          ) : (
            <div className="flex items-center gap-1 font-mono font-black">
              <TrixIcon size={16} />
              <span className="ml-0.5">{m.trix_amount}</span>
            </div>
          )}
        </div>
        {m.content && <p className="text-sm mt-1">{m.content}</p>}
      </div>
    );
  }

  return (
    <div className="text-sm leading-snug flex items-start gap-1.5">
      {m.author_avatar && (
        <img src={m.author_avatar} alt="" className="w-5 h-5 rounded-full mt-0.5 shrink-0" />
      )}
      <span className="flex-1">
        <span className="inline-flex items-center gap-1 mr-1.5 align-middle">
          {m.sub_tier === "vip" && <Crown className="w-3.5 h-3.5 text-trix" />}
          {m.sub_tier === "supporter" && <Star className="w-3.5 h-3.5 text-primary" />}
          {m.is_premium && <Crown className="w-3.5 h-3.5 text-premium" />}
          <span className={cn("font-semibold",
            m.sub_tier === "vip" ? "text-trix" :
            m.sub_tier === "supporter" ? "text-primary" :
            m.is_premium ? "text-premium" : "text-foreground"
          )}>
            {m.author_name || "Anon"}
          </span>
        </span>
        <span className="text-muted-foreground">: </span>
        <span>{m.content}</span>
      </span>
    </div>
  );
}

function LocalLiveChat({ video, channel, user, onUserUpdate }) {
  const [localMsgs, setLocalMsgs] = useState([]);
  const [text, setText] = useState("");
  const [donateOpen, setDonateOpen] = useState(false);
  const [showEmojis, setShowEmojis] = useState(false);
  const scrollRef = useRef(null);

  const messages = useMemo(() => {
    return [...localMsgs]
      .sort((a, b) => new Date(a.created_date || 0) - new Date(b.created_date || 0))
      .slice(-200);
  }, [localMsgs]);

  // Local chat messages (donations + platform messages)
  useEffect(() => {
    if (!video?.id) return;
    let active = true;
    const load = async () => {
      const list = await base44.entities.ChatMessage.filter({ video_id: video.id }, "-created_date", 80);
      if (!active) return;
      setLocalMsgs(list.reverse());
    };
    load();
    const unsubscribe = base44.entities.ChatMessage.subscribe((event) => {
      if (!active || event.data?.video_id !== video.id) return;
      if (event.type === "create" && event.data?.type !== "reaction") {
        setLocalMsgs((prev) => {
          if (prev.some((m) => m.id === event.data.id)) return prev;
          return [...prev, event.data];
        });
      }
    });
    return () => { active = false; unsubscribe(); };
  }, [video?.id]);

  // Auto-scroll on new messages
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const [userSub, setUserSub] = useState(null);
  useEffect(() => {
    if (!user || !channel?.id) return;
    base44.entities.Subscription.filter({ user_email: user.email, channel_id: channel.id }).then((l) => setUserSub(l[0] || null));
  }, [user, channel?.id]);

  const send = async () => {
    if (!text.trim() || !user || !video) return;
    const optimistic = {
      id: `opt-${Date.now()}`,
      video_id: video.id,
      author_email: user.email,
      author_name: user.full_name,
      author_avatar: user.avatar_url,
      content: text.trim(),
      type: "message",
      is_premium: !!user.is_premium,
      is_subscriber: !!userSub,
      sub_tier: userSub?.tier,
      created_date: new Date().toISOString(),
    };
    setLocalMsgs((prev) => [...prev, optimistic]);
    setText("");
    setShowEmojis(false);
    const saved = await base44.entities.ChatMessage.create(optimistic);
    setLocalMsgs((prev) => prev.map((m) => (m.id === optimistic.id ? saved : m)));
  };

  const addEmoji = (e) => {
    setText((t) => t + e);
    setShowEmojis(false);
  };

  return (
    <>
      <div className="flex flex-col h-full border border-border rounded-xl bg-card overflow-hidden relative">
        <div className="px-4 py-3 border-b border-border flex items-center gap-2">
          <MessageCircle className="w-4 h-4 text-muted-foreground" />
          <span className="font-semibold text-sm">Chat en direct</span>
          <span className="ml-auto flex items-center gap-1 text-[10px] text-green-400 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> LIVE
          </span>
        </div>

        {/* Floating reactions overlay */}
        <div className="absolute top-12 right-0 bottom-32 w-full pointer-events-none z-10">
          <FloatingReactions videoId={video?.id} />
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-thin px-3 py-3 space-y-2 min-h-0">
          {messages.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">Sois le premier à écrire 🎬</p>
          ) : (
            messages.map((m) => <MessageItem key={m.id} m={m} />)
          )}
        </div>

        {/* Emoji picker */}
        {showEmojis && (
          <div className="px-3 pb-2 flex flex-wrap gap-1.5 border-t border-border pt-2">
            {EMOJIS.map((e) => (
              <button key={e} onClick={() => addEmoji(e)} className="text-xl hover:scale-125 transition">{e}</button>
            ))}
          </div>
        )}

        <div className="p-3 border-t border-border space-y-2">
          <div className="flex gap-2">
            <button
              onClick={() => setShowEmojis((s) => !s)}
              className="p-2 rounded-lg hover:bg-secondary transition shrink-0"
            >
              <Smile className="w-5 h-5 text-muted-foreground" />
            </button>
            <Input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Envoie un message..."
              disabled={!user}
              className="bg-secondary/60 border-border"
            />
            <Button onClick={send} size="icon" className="bg-foreground text-background hover:bg-foreground/90 shrink-0">
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <Button
            onClick={() => setDonateOpen(true)}
            disabled={!user}
            className="w-full gradient-trix text-background font-bold hover:opacity-90 gap-1.5"
          >
            <TrixIcon size={16} />
            TRIX
          </Button>
        </div>
      </div>

      <TrixDonationDialog open={donateOpen} onOpenChange={setDonateOpen} video={video} channel={channel} user={user} onSent={onUserUpdate} />
    </>
  );
}

export default function LiveChat(props) {
  const { video } = props;
  if (video?._source === "youtube" && video?.is_live) {
    return <YouTubeNativeChat videoId={video.id} />;
  }
  return <LocalLiveChat {...props} />;
}
