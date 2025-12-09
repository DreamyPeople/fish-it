const fishList = [
  { "name": "1x1x1x1 Shark", "rarity": 2500000, "image": "1x1x1x1_shark.png" },
  { "name": "Blob Shark", "rarity": 250000, "image": "blob_shark.png" },
  { "name": "Skeleton Narwhal", "rarity": 600000, "image": "skeleton_narwhal.png" },
  { "name": "Great Whale", "rarity": 950000, "image": "great_whale.png" },
  { "name": "Panther Eel", "rarity": 650000, "image": "panther_eel.png" },
  { "name": "Worm Fish", "rarity": 3000000, "image": "worm_fish.png" },
  { "name": "Robot Kraken", "rarity": 3500000, "image": "robot_kraken.png" },
  { "name": "Thin Armor Shark", "rarity": 300000, "image": "thin_armor_shark.png" },
  { "name": "Monster Shark", "rarity": 2500000, "image": "monster_shark.png" },
  { "name": "Frostborn Shark", "rarity": 500000, "image": "frostborn_shark.png" },
  { "name": "Giant Squid", "rarity": 800000, "image": "giant_squid.png" },
  { "name": "Eerie Shark", "rarity": 250000, "image": "eerie_shark.png" },
  { "name": "Megalodon", "rarity": 4000000, "image": "megalodon.png" },
  { "name": "Ghost Shark", "rarity": 500000, "image": "ghost_shark.png" },
  { "name": "Orca", "rarity": 1500000, "image": "orca.png" },
  { "name": "Ghost Worm", "rarity": 1000000, "image": "ghost_worm.png" },
  { "name": "Queen Crab", "rarity": 800000, "image": "queen_crab.png" },
  { "name": "King Crab", "rarity": 1200000, "image": "king_crab.png" },
  { "name": "Crystal Crab", "rarity": 750000, "image": "crystal_crab.png" },
  { "name": "Scare", "rarity": 3000000, "image": "scare.png" },
  { "name": "Elshark Gran Maja", "rarity": 4000000, "image": "elshark_gran_maja.png" },
  { "name": "ElRetro Gran Maja", "rarity": 4000000, "image": "elretro_gran_maja.png" },
  { "name": "Gladiator Shark", "rarity": 1000000, "image": "gladiator_shark.png" },
  { "name": "Mosasaur Shark", "rarity": 800000, "image": "mosasaur_shark.png" },
  { "name": "Bone Whale", "rarity": 2000000, "image": "bone_whale.png" },
  { "name": "King Jelly", "rarity": 1500000, "image": "king_jelly.png" },
  { "name": "Cryoshade Glider", "rarity": 450000, "image": "cryoshade_glider.png" },
  { "name": "Depthseeker Ray", "rarity": 1200000, "image": "depthseeker_ray.png" },
  { "name": "Lochness Monster", "rarity": 3000000, "image": "lochness_monster.png" }
];

fishList.sort((a, b) => {
  const nameA = a.name.toUpperCase(); // Ignore case
  const nameB = b.name.toUpperCase(); // Ignore case
  if (nameA < nameB) return -1;
  if (nameA > nameB) return 1;
  return 0;

});
