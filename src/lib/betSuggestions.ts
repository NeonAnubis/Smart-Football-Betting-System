// Sample bet suggestion generator for entertainment purposes
const teams = [
  "Manchester United",
  "Liverpool",
  "Chelsea",
  "Arsenal",
  "Manchester City",
  "Barcelona",
  "Real Madrid",
  "Bayern Munich",
  "PSG",
  "Juventus",
  "AC Milan",
  "Inter Milan",
  "Atletico Madrid",
  "Borussia Dortmund",
  "Tottenham",
]

const outcomes = [
  "to win",
  "to score over 2.5 goals",
  "both teams to score",
  "to win with clean sheet",
  "to score first",
  "to win by 2+ goals",
  "draw",
  "under 3.5 goals",
]

const reasons = [
  "based on recent form and home advantage",
  "considering their strong defensive record",
  "given their attacking prowess this season",
  "looking at head-to-head statistics",
  "taking into account injury reports",
  "analyzing their recent goal-scoring patterns",
  "considering the importance of this fixture",
  "based on historical performance in similar matches",
]

export function generateBetSuggestion(userQuery: string): string {
  const queryLower = userQuery.toLowerCase()

  // Extract team names mentioned in the query
  const mentionedTeams = teams.filter((team) =>
    queryLower.includes(team.toLowerCase())
  )

  // Generate 3-4 suggestions
  const numSuggestions = Math.floor(Math.random() * 2) + 3 // 3 or 4
  const suggestions: string[] = []

  for (let i = 0; i < numSuggestions; i++) {
    const team =
      mentionedTeams.length > 0 && Math.random() > 0.3
        ? mentionedTeams[Math.floor(Math.random() * mentionedTeams.length)]
        : teams[Math.floor(Math.random() * teams.length)]

    const outcome = outcomes[Math.floor(Math.random() * outcomes.length)]
    const reason = reasons[Math.floor(Math.random() * reasons.length)]
    const confidence = Math.floor(Math.random() * 20) + 65 // 65-85%

    suggestions.push(
      `${i + 1}. **${team}** ${outcome} - ${confidence}% confidence\n   ${reason}`
    )
  }

  const responseIntro = mentionedTeams.length > 0
    ? `Great question about ${mentionedTeams.join(" and ")}! Here are my betting suggestions:`
    : "Based on current form and statistics, here are my betting suggestions:"

  return `${responseIntro}\n\n${suggestions.join("\n\n")}\n\n💡 **Remember**: These are entertainment suggestions only. Always bet responsibly and within your means!`
}
