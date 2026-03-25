let fruits = ["apple", "banana", "cherry"];
fruits.push("orange"); // This will add "orange" to the end of the fruits array.
fruits.shift(); // This will remove the first element of the fruits array, which is "apple".
fruits.unshift("grape"); // This will add "grape" to the beginning of the fruits array.
console.log(fruits); // This will print the updated fruits array to the console, which should now be ["grape", "banana", "cherry", "orange"].

let colors = ["red", "blue", "green", "blue", "yellow"];
console.log(colors.includes("blue")); // This will print true to the console, because "blue" is an element in the colors array.
console.log(colors.indexOf("blue")); // This will print 1 to the console, because "blue" is an element in the colors array at index 1.
console.log(colors.lastIndexOf("blue")); // This will print 3 to the console, because the last occurrence of "blue" in the colors array is at index 3.

let teamA = ["Alice", "Bob"];
let teamB = ["Charlie", "Diana"];
let allTeams = teamA.concat(teamB); // This will create a new array called allTeams that combines the elements of teamA and teamB.
allTeams.splice(4,0, "Eve"); // This will add "Eve" to the allTeams array at index 4, without removing any elements.
console.log(allTeams); // This will print the updated allTeams array to the console, which should now be ["Alice", "Bob", "Charlie", "Diana", "Eve"].

let numbers = [10, 20, 30, 40, 50];
let middleNumbers = numbers.slice(1, 4); // This will create a new array called middleNumbers that contains the elements of the numbers array from index 1 to index 3 (not including index 4).
console.log(middleNumbers); // This will print the middleNumbers array to the console, which should be [20, 30, 40].
numbers.splice(3, 1, "60"); // This will remove 1 element at index 3 of the numbers array (which is 40) and add "60" at that index.
numbers.splice(4, 1, "70"); // This will add "70" to the numbers array at index 4, without removing any elements.
console.log(middleNumbers); // This will print the middleNumbers array to the console again, which should still be [30, 40], because the slice method creates a new array that is not affected by changes to the original numbers array.
console.log(numbers); // This will print the updated numbers array to the console, which should now be [10, 20, 30, "60", "70", 50].

let scores = [85, 70, 95, 60, 75];
scores.sort((a,b) => a - b); // This will sort the scores array in ascending order using a comparison function that subtracts b from a.
scores.reverse(); // This will reverse the order of the elements in the scores array, which will result in a descending order.
console.log(scores); // This will print the sorted and reversed scores array to the console, which should now be [95, 85, 75, 70, 60].