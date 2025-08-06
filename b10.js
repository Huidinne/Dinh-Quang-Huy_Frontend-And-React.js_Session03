"use strict";
function hasDuplicateChars(word) {
    for (let i = 0; i < word.length; i++) {
        for (let j = i + 1; j < word.length; j++) {
            if (word[i] === word[j]) {
                return true;
            }
        }
    }
    return false;
}
function longestUniqueWord(sentence) {
    const words = sentence.split(" ");
    let longest = "";
    for (let i = 0; i < words.length; i++) {
        const word = words[i];
        if (word && !hasDuplicateChars(word)) {
            if (word.length > longest.length) {
                longest = word;
            }
        }
    }
    return longest;
}
const sentence = "hello world apple banana orange pumpkin cucumber";
console.log(longestUniqueWord(sentence));
