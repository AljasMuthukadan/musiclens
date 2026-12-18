export function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "0:00";
  }

  // Calculate minutes and remaining seconds
  // Use Math.floor to get whole minutes and seconds
  const minutes = Math.floor(seconds / 60);
  // Use modulo operator to get the remaining seconds after extracting minutes
  const remaining = Math.floor(seconds % 60);
  // console.log(`formatTime: seconds=${seconds}, minutes=${minutes}, remaining=${remaining}`);
  // Format the time as "minutes:seconds", ensuring seconds are always two digits
  return `${minutes}:${String(remaining).padStart(2, "0")}`;
}