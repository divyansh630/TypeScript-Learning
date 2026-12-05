function placements(company: "google" | "microsoft" | 0) {
  if (company === "google" || company === "microsoft") {
    return `you choose - #${company}`;
  }
  return `${company}`;
}

console.log(placements("google"));
