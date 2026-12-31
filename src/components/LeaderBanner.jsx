export default function LeaderBanner({ leader }) {
    return <h2 className="leader-banner">🏆 Leader: {leader?.name ?? "No votes yet"}</h2>
}
