export const motivationalQuotes = [
  { text: "Your body is a reflection of your lifestyle.", author: "Unknown" },
  { text: "Take care of your body. It's the only place you have to live.", author: "Jim Rohn" },
  { text: "The pain you feel today will be the strength you feel tomorrow.", author: "Arnold Schwarzenegger" },
  { text: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln" },
  { text: "You don't have to be extreme, just consistent.", author: "Unknown" },
  { text: "Small daily improvements over time lead to stunning results.", author: "Robin Sharma" },
  { text: "The only bad workout is the one that didn't happen.", author: "Unknown" },
  { text: "Health is not about the weight you lose, but about the life you gain.", author: "Josh Axe" },
  { text: "Strive for progress, not perfection.", author: "Unknown" },
  { text: "Your body can stand almost anything. It's your mind you have to convince.", author: "Unknown" },
  { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Strength does not come from physical capacity. It comes from an indomitable will.", author: "Mahatma Gandhi" },
  { text: "A healthy outside starts from the inside.", author: "Robert Urich" },
  { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
  { text: "Every morning you have two choices: continue to sleep with your dreams, or wake up and chase them.", author: "Unknown" },
  { text: "Your health is an investment, not an expense.", author: "Unknown" },
  { text: "Do something today that your future self will thank you for.", author: "Sean Patrick Flanery" },
  { text: "It never gets easier, you just get stronger.", author: "Unknown" },
  { text: "The greatest wealth is health.", author: "Virgil" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "The body achieves what the mind believes.", author: "Napoleon Hill" },
  { text: "Wake up with determination. Go to bed with satisfaction.", author: "Unknown" },
  { text: "Don't count the days. Make the days count.", author: "Muhammad Ali" },
  { text: "You are one workout away from a good mood.", author: "Unknown" },
  { text: "Motivation gets you started. Habit keeps you going.", author: "Jim Ryun" },
  { text: "If it doesn't challenge you, it won't change you.", author: "Fred DeVito" },
  { text: "The first wealth is health.", author: "Ralph Waldo Emerson" },
  { text: "It's not about having time, it's about making time.", author: "Unknown" },
  { text: "Be stronger than your strongest excuse.", author: "Unknown" },
]

export function getDailyQuote(date: Date = new Date()): typeof motivationalQuotes[number] {
  const dayOfYear = Math.floor(
    (date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24)
  )
  return motivationalQuotes[dayOfYear % motivationalQuotes.length]
}
