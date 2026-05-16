/**
 * Calculates age from a birth date string
 * @param birthDate ISO date string (YYYY-MM-DD)
 * @returns number representing age
 */
export const calculateAge = (birthDate: string): number => {
  if (!birthDate) return 0;
  const birth = new Date(birthDate);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) {
    age--;
  }
  return age;
};

/**
 * Checks if a birthday is within the next 7 days
 * @param birthDate ISO date string (YYYY-MM-DD)
 * @returns boolean
 */
export const isBirthdaySoon = (birthDate: string): boolean => {
  if (!birthDate) return false;
  const birth = new Date(birthDate);
  const now = new Date();
  
  // Set current date to midnight for accurate comparison
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  // Get birthday this year
  const thisYearBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
  
  // If birthday already passed this year, check next year
  if (thisYearBirthday < today) {
    thisYearBirthday.setFullYear(today.getFullYear() + 1);
  }
  
  const diffTime = thisYearBirthday.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  // Returns true if birthday is today or within the next 7 days
  return diffDays >= 0 && diffDays <= 7;
};

/**
 * Gets days remaining until the next birthday
 * @param birthDate ISO date string (YYYY-MM-DD)
 * @returns number of days
 */
export const getDaysUntilBirthday = (birthDate: string): number => {
  if (!birthDate) return 999;
  const birth = new Date(birthDate);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  const thisYearBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
  
  if (thisYearBirthday < today) {
    thisYearBirthday.setFullYear(today.getFullYear() + 1);
  }
  
  const diffTime = thisYearBirthday.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

/**
 * Gets the avatar color based on birthday proximity
 * @param birthDate ISO date string
 * @param defaultColor Optional default color (hex)
 * @returns string (hex color)
 */
export const getAvatarColor = (birthDate: string, defaultColor = '#4A235A'): string => {
  if (isBirthdaySoon(birthDate)) {
    return '#EAB308'; // Yellow
  }
  return defaultColor;
};
