// Nvidia's daily closes around its ten-for-one split (Yahoo Finance chart API, read 2027-01-01 17:06 UTC, data/raw/NVDA.json).
// Yahoo gives them adjusted for the split; before 10 June 2024 they are multiplied back by 10 to show the price as it traded.
export const NV_DAYS = ["3 jun", "4 jun", "5 jun", "6 jun", "7 jun", "10 jun", "11 jun", "12 jun", "13 jun", "14 jun"];
export const NV_CLOSE = [1150.0, 1164.37, 1224.4, 1209.98, 1208.88, 121.79, 120.91, 125.2, 129.61, 131.88];
// Last close of 2026 (31 Dec), and the two splits: four for one (20 July 2021) and ten for one (10 June 2024).
export const NV_LAST = 134.85;
export const NV_FACTOR = 40;
