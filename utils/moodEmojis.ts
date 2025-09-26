export const getMoodEmoji = (mood: string): string => {
  const moodEmojis: Record<string, string> = {
    Happy: "😊",
    Stressed: "😰",
    Neutral: "😐",
    Excited: "🤩",
    Tired: "😴",
    Anxious: "😟",
    Relaxed: "😌",
  }

  return moodEmojis[mood] || "😐"
}
