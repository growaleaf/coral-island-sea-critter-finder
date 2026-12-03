const CRITTERS = [
  {
    "name": "Arrow crab",
    "num": 1,
    "depth": "10–20 m",
    "seasonLabel": "Spring, Winter",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "timeOfDay": "Night",
    "rarity": "Common",
    "basePrice": 30
  },
  {
    "name": "Common starfish",
    "num": 2,
    "depth": "10–20 m",
    "seasonLabel": "All seasons",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "timeOfDay": "All day",
    "rarity": "Common",
    "basePrice": 30
  },
  {
    "name": "Tigertail seahorse",
    "num": 3,
    "depth": "10–20 m",
    "seasonLabel": "Spring, Fall, Winter",
    "seasons": [
      "Spring",
      "Fall",
      "Winter"
    ],
    "timeOfDay": "Night",
    "rarity": "Common",
    "basePrice": 30
  },
  {
    "name": "Jayakar’s seahorse",
    "num": 4,
    "depth": "20–30 m",
    "seasonLabel": "Spring, Fall",
    "seasons": [
      "Spring",
      "Fall"
    ],
    "timeOfDay": "All day",
    "rarity": "Common",
    "basePrice": 30
  },
  {
    "name": "Skunk cleaner shrimp",
    "num": 5,
    "depth": "20–30 m",
    "seasonLabel": "All seasons",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "timeOfDay": "All day",
    "rarity": "Common",
    "basePrice": 30
  },
  {
    "name": "Whelk",
    "num": 6,
    "depth": "20–30 m",
    "seasonLabel": "Spring, Summer",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "timeOfDay": "All day",
    "rarity": "Common",
    "basePrice": 30
  },
  {
    "name": "Giraffe seahorse",
    "num": 7,
    "depth": "40–50 m",
    "seasonLabel": "All seasons",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "timeOfDay": "All day",
    "rarity": "Common",
    "basePrice": 35
  },
  {
    "name": "Hermit crab",
    "num": 8,
    "depth": "20–30 m",
    "seasonLabel": "All seasons",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "timeOfDay": "All day",
    "rarity": "Common",
    "basePrice": 30
  },
  {
    "name": "Mauve stinger jellyfish",
    "num": 9,
    "depth": "10–20 m",
    "seasonLabel": "Summer, Fall",
    "seasons": [
      "Summer",
      "Fall"
    ],
    "timeOfDay": "Night",
    "rarity": "Common",
    "basePrice": 30
  },
  {
    "name": "Cannonball jellyfish",
    "num": 10,
    "depth": "10–20 m",
    "seasonLabel": "Spring, Summer, Fall",
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "timeOfDay": "All day",
    "rarity": "Common",
    "basePrice": 30
  },
  {
    "name": "Upside-down jellyfish",
    "num": 11,
    "depth": "10–20 m",
    "seasonLabel": "All seasons",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "timeOfDay": "Day",
    "rarity": "Common",
    "basePrice": 30
  },
  {
    "name": "White-spotted jellyfish",
    "num": 12,
    "depth": "20–30 m",
    "seasonLabel": "Fall, Winter",
    "seasons": [
      "Fall",
      "Winter"
    ],
    "timeOfDay": "Night",
    "rarity": "Common",
    "basePrice": 30
  },
  {
    "name": "Horseshoe crab",
    "num": 13,
    "depth": "40–50 m",
    "seasonLabel": "Spring, Summer",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "timeOfDay": "Night",
    "rarity": "Common",
    "basePrice": 35
  },
  {
    "name": "Sexy shrimp",
    "num": 14,
    "depth": "40–50 m",
    "seasonLabel": "All seasons",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "timeOfDay": "Day",
    "rarity": "Common",
    "basePrice": 35
  },
  {
    "name": "Blue starfish",
    "num": 15,
    "depth": "50–60 m",
    "seasonLabel": "Spring, Summer, Fall",
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "timeOfDay": "Night",
    "rarity": "Common",
    "basePrice": 40
  },
  {
    "name": "Sea anemone",
    "num": 16,
    "depth": "50–60 m",
    "seasonLabel": "All seasons",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "timeOfDay": "All day",
    "rarity": "Common",
    "basePrice": 40
  },
  {
    "name": "Yeti crab",
    "num": 17,
    "depth": "10–20 m",
    "seasonLabel": "Spring, Summer",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "timeOfDay": "Night",
    "rarity": "Common",
    "basePrice": 30
  },
  {
    "name": "Flowerhat jellyfish",
    "num": 18,
    "depth": "20–30 m",
    "seasonLabel": "Spring, Summer, Winter",
    "seasons": [
      "Spring",
      "Summer",
      "Winter"
    ],
    "timeOfDay": "Night",
    "rarity": "Uncommon",
    "basePrice": 70
  },
  {
    "name": "Eight-armed sea star",
    "num": 19,
    "depth": "20–30 m",
    "seasonLabel": "All seasons",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "timeOfDay": "Day",
    "rarity": "Uncommon",
    "basePrice": 70
  },
  {
    "name": "Pom-pom crab",
    "num": 20,
    "depth": "10–20 m",
    "seasonLabel": "Spring, Summer",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "timeOfDay": "All day",
    "rarity": "Uncommon",
    "basePrice": 65
  },
  {
    "name": "Sea slug",
    "num": 21,
    "depth": "10–20 m",
    "seasonLabel": "All seasons",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "timeOfDay": "All day",
    "rarity": "Uncommon",
    "basePrice": 65
  },
  {
    "name": "Bloodbelly comb jellyfish",
    "num": 22,
    "depth": "50–60 m",
    "seasonLabel": "All seasons",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "timeOfDay": "All day",
    "rarity": "Uncommon",
    "basePrice": 95
  },
  {
    "name": "Cauliflower jellyfish",
    "num": 23,
    "depth": "40–50 m",
    "seasonLabel": "Summer, Fall",
    "seasons": [
      "Summer",
      "Fall"
    ],
    "timeOfDay": "All day",
    "rarity": "Uncommon",
    "basePrice": 75
  },
  {
    "name": "Blue crab",
    "num": 24,
    "depth": "40–50 m",
    "seasonLabel": "Spring, Summer, Fall",
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "timeOfDay": "Night",
    "rarity": "Uncommon",
    "basePrice": 75
  },
  {
    "name": "Harlequin shrimp",
    "num": 25,
    "depth": "50–60 m",
    "seasonLabel": "Summer, Winter",
    "seasons": [
      "Summer",
      "Winter"
    ],
    "timeOfDay": "Night",
    "rarity": "Uncommon",
    "basePrice": 95
  },
  {
    "name": "Sunflower sea star",
    "num": 26,
    "depth": "50–60 m",
    "seasonLabel": "Spring, Summer",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "timeOfDay": "All day",
    "rarity": "Uncommon",
    "basePrice": 95
  },
  {
    "name": "Brisingida starfish",
    "num": 27,
    "depth": "20–30 m",
    "seasonLabel": "Fall, Winter",
    "seasons": [
      "Fall",
      "Winter"
    ],
    "timeOfDay": "All day",
    "rarity": "Uncommon",
    "basePrice": 70
  },
  {
    "name": "Red knob starfish",
    "num": 28,
    "depth": "50–60 m",
    "seasonLabel": "Summer, Winter",
    "seasons": [
      "Summer",
      "Winter"
    ],
    "timeOfDay": "All day",
    "rarity": "Uncommon",
    "basePrice": 95
  },
  {
    "name": "Hedgehog seahorse",
    "num": 29,
    "depth": "40–50 m",
    "seasonLabel": "All seasons",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "timeOfDay": "All day",
    "rarity": "Uncommon",
    "basePrice": 75
  },
  {
    "name": "Mantis shrimp",
    "num": 30,
    "depth": "20–30 m",
    "seasonLabel": "Spring, Winter",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "timeOfDay": "All day",
    "rarity": "Rare",
    "basePrice": 150
  },
  {
    "name": "Blue lobster",
    "num": 31,
    "depth": "10–20 m",
    "seasonLabel": "Fall, Winter",
    "seasons": [
      "Fall",
      "Winter"
    ],
    "timeOfDay": "Night",
    "rarity": "Rare",
    "basePrice": 135
  },
  {
    "name": "Atolla jellyfish",
    "num": 32,
    "depth": "40–50 m",
    "seasonLabel": "Spring, Summer, Fall",
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "timeOfDay": "All day",
    "rarity": "Rare",
    "basePrice": 160
  },
  {
    "name": "Crown-of-thorns starfish",
    "num": 33,
    "depth": "40–50 m",
    "seasonLabel": "Spring, Summer, Winter",
    "seasons": [
      "Spring",
      "Summer",
      "Winter"
    ],
    "timeOfDay": "All day",
    "rarity": "Rare",
    "basePrice": 160
  },
  {
    "name": "Shiho’s seahorse",
    "num": 34,
    "depth": "50–60 m",
    "seasonLabel": "Fall, Winter",
    "seasons": [
      "Fall",
      "Winter"
    ],
    "timeOfDay": "All day",
    "rarity": "Rare",
    "basePrice": 205
  },
  {
    "name": "Giant isopod",
    "num": 35,
    "depth": "50–60 m",
    "seasonLabel": "Summer, Fall",
    "seasons": [
      "Summer",
      "Fall"
    ],
    "timeOfDay": "Day",
    "rarity": "Rare",
    "basePrice": 205
  },
  {
    "name": "Fuchsia flatworm",
    "num": 36,
    "depth": "40–50 m",
    "seasonLabel": "Summer, Fall, Winter",
    "seasons": [
      "Summer",
      "Fall",
      "Winter"
    ],
    "timeOfDay": "Day",
    "rarity": "Rare",
    "basePrice": 160
  },
  {
    "name": "Ruby seadragon",
    "num": 37,
    "depth": "20–30 m",
    "seasonLabel": "Summer, Winter",
    "seasons": [
      "Summer",
      "Winter"
    ],
    "timeOfDay": "Day",
    "rarity": "Rare",
    "basePrice": 150
  },
  {
    "name": "Stone crab",
    "num": 38,
    "depth": "50–60 m",
    "seasonLabel": "Spring, Fall, Winter",
    "seasons": [
      "Spring",
      "Fall",
      "Winter"
    ],
    "timeOfDay": "Night",
    "rarity": "Rare",
    "basePrice": 205
  },
  {
    "name": "Venus’s flower basket",
    "num": 39,
    "depth": "10–20 m",
    "seasonLabel": "Spring, Fall, Winter",
    "seasons": [
      "Spring",
      "Fall",
      "Winter"
    ],
    "timeOfDay": "All day",
    "rarity": "Super Rare",
    "basePrice": 300
  },
  {
    "name": "Pink meanie jellyfish",
    "num": 40,
    "depth": "50–60 m",
    "seasonLabel": "Winter",
    "seasons": [
      "Winter"
    ],
    "timeOfDay": "All day",
    "rarity": "Super Rare",
    "basePrice": 450
  },
  {
    "name": "Calico lobster",
    "num": 41,
    "depth": "20–30 m",
    "seasonLabel": "Summer, Fall, Winter",
    "seasons": [
      "Summer",
      "Fall",
      "Winter"
    ],
    "timeOfDay": "Night",
    "rarity": "Super Rare",
    "basePrice": 330
  },
  {
    "name": "Split-colored lobster",
    "num": 42,
    "depth": "40–50 m",
    "seasonLabel": "Spring, Winter",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "timeOfDay": "Night",
    "rarity": "Super Rare",
    "basePrice": 360
  },
  {
    "name": "Leafy seadragon",
    "num": 43,
    "depth": "50–60 m",
    "seasonLabel": "Fall",
    "seasons": [
      "Fall"
    ],
    "timeOfDay": "Day",
    "rarity": "Super Rare",
    "basePrice": 450
  },
  {
    "name": "Cotton candy lobster",
    "num": 44,
    "depth": "50–60 m",
    "seasonLabel": "Fall",
    "seasons": [
      "Fall"
    ],
    "timeOfDay": "Night",
    "rarity": "Legendary",
    "basePrice": 720
  },
  {
    "name": "Chambered nautilus",
    "num": 45,
    "depth": "40–50 m",
    "seasonLabel": "Spring",
    "seasons": [
      "Spring"
    ],
    "timeOfDay": "Day",
    "rarity": "Legendary",
    "basePrice": 575
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = CRITTERS;
}
