
//
// 🏆 BILLY THE CHEF - ACHIEVEMENTS SYSTEM
//

// Where earned achievements are saved
const STORAGE_KEY = "billy-achievements";

// All available achievements
export const achievementList = [
  {
    id: "first-steps",
    name: "First Steps",
    emoji: "👣",
    description: "Complete your first cooking lesson!"
  },
  {
    id: "safety-star",
    name: "Safety Star",
    emoji: "⭐",
    description: "Complete the Kitchen Safety lesson!"
  },
  {
    id: "measuring-pro",
    name: "Measuring Pro",
    emoji: "🥄",
    description: "Complete the Measuring Ingredients lesson!"
  },
  {
    id: "pizza-chef",
    name: "Pizza Chef",
    emoji: "🍕",
    description: "Finish making a pizza recipe!"
  },
  {
    id: "taco-master",
    name: "Taco Master",
    emoji: "🌮",
    description: "Finish making a taco recipe!"
  },
  {
    id: "super-chef",
    name: "Super Chef",
    emoji: "👑",
    description: "Complete all four cooking lessons!"
  }
];

// Get all achievements the user has earned
export function getAchievements() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return [];
    }

    const achievements = JSON.parse(saved);

    if (Array.isArray(achievements)) {
      return achievements;
    }

    return [];
  } catch (error) {
    console.error("Error loading achievements:", error);
    return [];
  }
}

// Unlock a new achievement
export function unlockAchievement(achievementId) {
  if (!achievementId) {
    return false;
  }

  const earnedAchievements = getAchievements();

  // Don't unlock the same badge twice
  if (earnedAchievements.includes(achievementId)) {
    return false;
  }

  earnedAchievements.push(achievementId);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(earnedAchievements)
  );

  console.log("🏆 Achievement unlocked:", achievementId);

  return true;
}

// Check whether an achievement has been unlocked
export function isAchievementUnlocked(achievementId) {
  const earnedAchievements = getAchievements();

  return earnedAchievements.includes(achievementId);
}

// Count earned achievements
export function getAchievementCount() {
  return getAchievements().length;
}

// Get the total number of available achievements
export function getTotalAchievements() {
  return achievementList.length;
}
