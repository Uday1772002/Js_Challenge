function solution(D) {
  const orderedDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const jsDayMap = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // Initialize a dictionary to hold the sums
  const sums = {};
  orderedDays.forEach((day) => {
    sums[day] = null;
  });

  // 1. Aggregate sums for all present days from the input dictionary 'D'.
  for (const dateStr in D) {
    // Ensure we only process the object's own properties
    if (Object.hasOwnProperty.call(D, dateStr)) {
      const value = D[dateStr];
      // Append 'T00:00:00Z' to treat the date as UTC and avoid timezone-related errors.
      const date = new Date(dateStr + "T00:00:00Z");
      const dayName = jsDayMap[date.getUTCDay()];

      // Add the value to the corresponding day's sum.
      if (sums[dayName] === null) {
        sums[dayName] = value;
      } else {
        sums[dayName] += value;
      }
    }
  }

  // 2. Identify the indices of days that have data.
  const presentDayIndices = [];
  orderedDays.forEach((day, index) => {
    if (sums[day] !== null) {
      presentDayIndices.push(index);
    }
  });

  // 3. Interpolate values for the missing days (the gaps).
  // This loop processes each interval between two consecutive present days.
  for (let i = 0; i < presentDayIndices.length; i++) {
    const prevIndex = presentDayIndices[i];
    // Use modulo to wrap around from the last present day to the first one.
    const nextIndex = presentDayIndices[(i + 1) % presentDayIndices.length];

    // Calculate the number of days in the gap.
    const gapInDays = (nextIndex - prevIndex + 7) % 7;

    // If the days are adjacent, there's no gap to fill.
    if (gapInDays <= 1) {
      continue;
    }

    const prevDayName = orderedDays[prevIndex];
    const nextDayName = orderedDays[nextIndex];

    const prevValue = sums[prevDayName];
    const nextValue = sums[nextDayName];

    const totalValueDifference = nextValue - prevValue;
    // Calculate the constant daily increment to fill the gap linearly.
    const dailyIncrement = totalValueDifference / gapInDays;

    // Fill in each missing day within the current gap.
    for (let j = 1; j < gapInDays; j++) {
      const missingDayIndex = (prevIndex + j) % 7;
      const missingDayName = orderedDays[missingDayIndex];
      sums[missingDayName] = prevValue + j * dailyIncrement;
    }
  }

  return sums;
}
module.exports = solution;
