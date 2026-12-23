import React from "react";
import VoteLeaderboards from "./VoteLeaderboards";

export default function ServerVoteLeaderboards({ serverId, refreshKey = 0 }) {
  return <VoteLeaderboards targetId={serverId} refreshKey={refreshKey} />;
}