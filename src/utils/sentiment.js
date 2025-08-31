const positive = [
  "happy","great","awesome","good","love","fun","joy","excellent","cool","nice","delight","celebrate","amazing"
];
const negative = [
  "sad","bad","angry","hate","terrible","upset","boring","cry","awful","worse","mean","hurt"
];

export function analyzeSentence(sentence) {
  const text = (sentence || "").toLowerCase();
  let score = 0;

  positive.forEach(w => { if (text.includes(w)) score += 1; });
  negative.forEach(w => { if (text.includes(w)) score -= 1; });

  let label = "Neutral";
  if (score > 0) label = "Positive";
  else if (score < 0) label = "Negative";

  return {
    score,
    label,
    emoji: label === "Positive" ? "😊" : label === "Negative" ? "😡" : "😐"
  };
}
