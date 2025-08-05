
export function convertToLocalDate(date) {
  const dateObj = new Date(date);
  const now = new Date();
  const diffMs = now - dateObj;
  const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHrs / 24);
  const diffMonths = Math.floor(diffDays / 30);
  const diffYears = Math.floor(diffMonths / 12);

  if (diffHrs < 24) {
    return `${Math.abs(diffHrs)} hours ago`;
  } else if (diffDays < 30) {
    return `${Math.abs(diffDays)} days ago`;
  } else if (diffMonths < 12) {
    return `${Math.abs(diffMonths)} months ago`;
  } else {
    return `${Math.abs(diffYears)} years ago`;
  }
}
