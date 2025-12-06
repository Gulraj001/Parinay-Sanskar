import { MatrimonialReligionAndCaste } from "./MatrimonialReligionAndCaste";


// Assuming the structure of MatrimonialReligionAndCaste
interface Caste {
  name: string;
}

interface Religion {
  name: string;
  castes: Caste[];
}

interface MatrimonialReligionAndCaste {
  religion: Religion[];
}

// Sample data for MatrimonialReligionAndCaste

// Extract available religions
export const availableReligionsdata = MatrimonialReligionAndCaste.religion.map((val) => val.name);

// Extract castes for the selected religions
export function getSelectedReligionsCastes(religionsToFind: any) {
  // console.log("Selected Religions:", religionsToFind);

  const filteredReligions = MatrimonialReligionAndCaste.religion.filter(r =>
      religionsToFind.some(rel => rel.trim().toLowerCase() === r.name.trim().toLowerCase())
  );

  // console.log("Filtered Religions:", filteredReligions);

  const allCastes = filteredReligions.flatMap(r => r.castes?.map(c => c.name.trim()) || []);

  // console.log("All Castes (Before Removing Duplicates):", allCastes);

  const uniqueCastes = [...new Set(allCastes)];

  // console.log("Unique Castes (After Removing Duplicates):", uniqueCastes);

  return uniqueCastes; 
}