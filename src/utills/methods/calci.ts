import { Alert } from "react-native";

export function compareMatchHeight(max: string, min: string): boolean {
    console.log(max, min, "===max and min");
  
    // Function to convert a string like "4'1" into a decimal number
    const toDecimal = (str: string): number => {
      // Remove spaces and any trailing double quote
      str = str.trim().replace(/"$/, '');  // Remove the trailing double quote if present
  
      // Check if the input matches the expected format: "feet'inches"
      const regex = /^(\d+)'(\d+)$/;
      const match = str.match(regex);
  
      if (!match) {
        console.error(`Invalid format: ${str}`);
        return NaN; // Invalid format, return NaN
      }
  
      const feet = Number(match[1]);
      const inches = Number(match[2]);
  
      // Check if the conversion was successful
      if (isNaN(feet) || isNaN(inches)) {
        console.error(`Failed to parse feet or inches: ${str}`);
        return NaN;
      }
  
      // Convert inches to decimal and return total feet
      return feet + inches / 12;
    };
  
    // Convert both strings to decimal numbers
    const maxDecimal = toDecimal(max);
    const minDecimal = toDecimal(min);
  
    // If either value is NaN, return false since comparison is invalid
    if (isNaN(maxDecimal) || isNaN(minDecimal)) {
      return false;
    }
  
    // Compare the decimal values
    return maxDecimal >= minDecimal;
  }
  

  export const compareIncomeRange = (incomeMin: string, incomeMax: string) => {
    console.log('Comparing Income:', incomeMin, incomeMax);
  
    // Function to parse income and convert to numeric value
    const parseIncome = (income: string): number => {
      const numericValue = income.replace(/[^\d\.]/g, '').trim(); // Remove all non-numeric characters
      const unit = income.toLowerCase().replace(/[0-9\s]/g, '').trim(); // Extract the unit (like lakh)
  
      let value = parseFloat(numericValue);
      
      if (unit === 'lakh' || unit === 'lakhs') {
        value *= 100000; // Convert lakh to the actual value (1 Lakh = 100000)
      } else if (unit === 'thousand' || unit === 'thousands') {
        value *= 1000; // Convert thousand to the actual value (1 Thousand = 1000)
      }
  
      console.log(`Parsed Value: ${value}`);
      return value;
    };
  
    // Parse both incomes into numeric values
    const parsedIncomeMin = parseIncome(incomeMin);
    const parsedIncomeMax = parseIncome(incomeMax);
  
    console.log('Parsed Min Income:', parsedIncomeMin);
    console.log('Parsed Max Income:', parsedIncomeMax);
  
    if(parsedIncomeMax <= parsedIncomeMin){
        return true
    }else{
        return false
    }
    
  };
    


  const handleMinIncomeChange = (itemValue: string) => {
    setsearchCriteria((prevState) => {
      const newState = { ...prevState, incomeMin: itemValue };
      console.log('Updated Min Income:', newState.incomeMin);
      compareIncomeRange(newState.incomeMin, newState.incomeMax); // Compare when min income changes
      return newState;
    });
  };

  // Function to handle the change of maximum income
  const handleMaxIncomeChange = (itemValue: string) => {
   const comparedBool= compareIncomeRange(searchCriteria.incomeMin, searchCriteria.incomeMax);
    console.log(comparedBool,"===getcompareIncomeRange")
    if(comparedBool){
      setsearchCriteria((prevState) => {
        const newState = { ...prevState, incomeMax: itemValue };
        console.log('Updated Max Income:', newState.incomeMax);
        compareIncomeRange(newState.incomeMin, newState.incomeMax); // Compare when max income changes
        return newState;
      });
    }else{
      Alert.alert('Max income should higher than slected min income')
    }
    
  };


  export const extractNumericValue = (value: string): number => {
    if (!value) return 0;
  
    // Remove "Rs.", commas, and spaces
    let numericString = value.replace(/Rs\.|\s|,/g, '');
  
    // Handle "Lakh" and "Crore" explicitly
    if (numericString.includes('Lakh')) {
      numericString = numericString.replace('Lakh', '');
      return parseFloat(numericString) * 100000; // Convert "Lakh" to absolute number
    } else if (numericString.includes('Crore')) {
      numericString = numericString.replace('Crore', '');
      return parseFloat(numericString) * 10000000; // Convert "Crore" to absolute number
    }
  
    // Default case: plain numeric string
    return parseFloat(numericString);
  };
  