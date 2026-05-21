function average(numbers) {
    if (numbers.length === 0) {
      throw new Error("Array cannot be empty");
    }
  
    const sum = numbers.reduce((total, num) => total + num, 0);
  
    return sum / numbers.length;
  }
  
  module.exports = {
    average
  };