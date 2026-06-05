// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"
function Reversed(name) {
    let result = "";
    for (let i = name.length - 1; i >= 0; i--) {
        result = result + name[i];
    }
    return result;
}
console.log(Reversed("javascript"))


// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false
function Palindrome(text) {
    for (let i = 0, j = text.length - 1; i < j; i++, j--) {
        if (text[i] !== text[j]) {
            return false
        }
    }
    return true
}
console.log(Palindrome("madam"))
console.log(Palindrome("hello"))
// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9

function maxNumber(numbers) {
    let max= numbers[0]
    for (let i = 1; i < numbers.length; i++) {
        if(max<numbers[i]){
           max= numbers[i]
        }
    }
       return max 
}
console.log(maxNumber([1,5,3,9,2,10]))

// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120

function calculation (n) {
let result=1
    for (let i = 1; i <=n; i++) {
        result=result*i 
    }
    return result
    
}
console.log(calculation(5))


// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)

function primeNumber (num) {
    for (let i = 2; i < num; i++) {
        if (num %i==0){
            return  false
        }
    }
    return true 
}
console.log(primeNumber(7))
console.log(primeNumber(10))


// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

function removeDuplicates(arr) {
    let result = []
    let resultLength = 0

    for (let i = 0; i < arr.length; i++) {
    let found = false
    for (let j = 0; j < resultLength; j++) {
    if (arr[i] === result[j]) {
        found = true
        break
      }
    }
    if (!found) {
      result[resultLength] = arr[i]
      resultLength++
    }
  }

return result
}
console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]))

// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55
function missingNumber(arr) {
    let sum = 0
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i]
    }
    let total = 0

    for (let i = 1; i <= 100; i++) {
        total += i
    }
    return total - sum
}
let arr = []

for (let i = 1; i <= 100; i++) {
    if (i !==55) {
        arr[arr.length] = i
    }
}
console.log(missingNumber(arr))






// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"
function capitaliz(input) {
    let result = ""
    let firstnext = true

    for (let i = 0; i < input.length; i++) {
        if (firstnext && input[i]!== " ") {
           result += input[i].toUpperCase()
            firstnext = false
        } 
        else
             {
            result += input[i]
        }
        if (input[i] === " ") {
         firstnext = true
        }
    }
    return result
}

console.log(capitaliz("hello world from javascript"))







// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false
function Anagram(s1, s2) {
    if (s1.length !== s2.length) {
        return false
    }
    for (let i = 0; i < s1.length; i++) {
        let found = false

        for (let j = 0; j < s2.length; j++) {
            if (s1[i] === s2[j]) {
                found = true
                break
            }
        }
        if (!found) {
            return false
        }
    }
    return true
}
console.log(Anagram("listen", "silent"))
console.log(Anagram("hello", "world"))


// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]
function chunkArray(arr, size) {
    let result = []
    let n = 0
    let m = 0
    result[n] = []
    for (let i = 0; i < arr.length; i++) {
        result[n][m] = arr[i]
        m++
        if (m === size) {
            n++;
            result[n] = []
            m = 0
        }
    }
    return result
}
console.log(chunkArray( [1, 2, 3, 4, 5, 6, 7], 3))

// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]
function pairOfNumbers (arrays,target) {
    let sum=0
    for (let i = 0; i < arrays.length; i++) {
    
        for (let j = i+1; j < arrays.length; j++) {
            if (arrays[i]+arrays[j]==target) {
                return [arrays[i],arrays[j]]
            }
        }
    }
    return null
}
console.log(pairOfNumbers( [10, 5, 2, 7, 8, 3], 10))

// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]
function rotateLeft(arr, n) {
    let result = []
    for (let i = n; i < arr.length; i++) {
        result[result.length] = arr[i]
    }
    for (let i = 0; i < n; i++) {
        result[result.length] = arr[i]
    }
    return result
}
console.log(rotateLeft([1, 2, 3, 4, 5], 2))





// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]

function Intersection(arr1, arr2) {
    let result = []
    let resultLength = 0

    for (let i = 0; i < arr1.length; i++) {
        let found = false

        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                found = true
                break
            }
        }

        if (found) {
            result[resultLength] = arr1[i]
            resultLength++
        }
    }

    return result
}

console.log(Intersection([1, 2, 3, 4], [3, 4, 5, 6]))

// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }









// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]

function flatten(arr) {
    let result = []
    let resultLength = 0
    for (let i = 0; i < arr.length; i++) {
        if (arr[i][0] !== undefined) {
            for (let j = 0; j < arr[i].length; j++) {
                result[resultLength] = arr[i][j]
                resultLength++
            }
        } else {
            result[resultLength] = arr[i]
            resultLength++
        }
    }

    return result
}
console.log(flatten([1, [2, 3], [4, 5]]))

// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"
function longestWord(text) {
    let maxWord = ""
    let maxLength = 0
    let word = ""
    let wordLength = 0
    for (let i = 0; i < text.length; i++) {
        if (text[i] !== " ") {
            word += text[i]
            wordLength++
        } 
        else {
            if (wordLength > maxLength) {
                maxLength = wordLength
                maxWord = word
            }
            word = ""
            wordLength = 0
        }
    }
    if (wordLength > maxLength) {
        maxWord = word
    }
    return maxWord
}
console.log(longestWord("The quick brown fox jumped over the lazy dog"))







// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'

function mostFrequent(arr) {
    let maxelement = arr[0]
    let maxcount = 0

    for (let i = 0; i < arr.length; i++) {
        let count = 0
        for (let j = 0; j < arr.length; j++) {
            if (arr[i] === arr[j]) {
                count++;
            }
        }
        if (count > maxcount) {
            maxcount = count
            maxelement = arr[i]
        }
    }
    return maxelement
}

console.log(mostFrequent([1, 2, 3, 2, 2, 4, 5, 2]))





// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)






// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)
function firstNonRepeating(str) {
    for (let i = 0; i < str.length; i++) {
        let count = 0
        for (let j = 0; j < str.length; j++) {
            if (str[i] === str[j]) {
                count++
            }
        }
        if (count === 1) {
            return str[i]
        }
    }

    return null
}
console.log(firstNonRepeating("swiss"))
console.log(firstNonRepeating("aabbcc"))








// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]
function difference(arr1, arr2) {
    let res = []
    let reslength = 0
    for (let i = 0; i < arr1.length; i++) {
        let found = false
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                found = true
                break
            }
        }
        if (!found) {
            res[reslength] = arr1[i]
            reslength++
        }
    }
    for (let i = 0; i < arr2.length; i++) {
        let found = false

        for (let j = 0; j < arr1.length; j++) {
            if (arr2[i] === arr1[j]) {
                found = true
                break
            }
        }
        if (!found) {
            res[reslength] = arr2[i]
            reslength++
        }
    }
    return res
}
console.log(difference([1, 2, 3], [3, 4, 5]))