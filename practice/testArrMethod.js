//testing array method();
//filter()
const scores = [72, 88, 95, 64, 40, 20, 34, 50];
const passing = scores.filter(score => score >= 50);
console.log(passing); //[ 72, 88, 95, 64, 50 ]
//map()
const curved = passing.map(score => score * 2);
console.log(curved); //[ 144, 176, 190, 128, 100 ]
//reduce()
const sum = scores.reduce((accu, score) => accu + score);
console.log(`Total: ${sum}`); //Total: 463
//find()
const topScore = scores.find(score => score >= 90);
console.log(`Top Score: ${topScore}`); //Top Score: 95
//some()
const hasPerfect = scores.some(score => score === 100); //false
const message1 = hasPerfect ? 'has perfect score' : "don't have perfect score";
console.log(message1);
//every()
const allPositive = scores.every(score => score > 0);
const message2 = allPositive ? 'All positive' : 'Not all positive';
console.log(message2);
console.log('='.repeat(50));

//testing mutated & non-mutate array methods
// sort(), reverse(), splice()
const scores2 = [72, 88, 95, 64, 40, 20, 34, 50];
console.log(`original arrays 1: [ ${scores2} ]`);
console.log('='.repeat(50));
//sort() mutated
console.log('SORT()');
const sortArray = scores2.sort();
console.log(`original arrays 1: [ ${scores2} ]`); //original
console.log(sortArray); //mutated
//reverse() mutated
console.log('REVERSE()');
const reverseArray = scores2.reverse();
console.log(`original arrays 1: [ ${scores2} ]`); //original
console.log(reverseArray);
//splice
console.log('SPLICE()');
const spliceArray = scores2.splice(1, 7);
console.log(`original arrays 1: [ ${scores2} ]`); //original
console.log(spliceArray);
//splice
console.log('REPLACE-ONE()');
const replaceOneArray = (scores2[1] = 100);
console.log(`original arrays 1: [ ${scores2} ]`); //original
console.log(replaceOneArray);
//testing non-mutated
console.log('='.repeat(50));
const scores3 = [72, 88, 95, 64, 40, 20, 34, 50];
console.log(`original arrays 2: [ ${scores3} ]`);
console.log('='.repeat(50));
//toSorted()
console.log('TO-SHORT()');
const toShortArray = scores3.toSorted();
console.log(`original arrays 2: [ ${scores3} ]`);
console.log(toShortArray);
//toReverse()
console.log('TO-REVERSE()');
const toReverseArray = scores3.toReversed();
console.log(`original arrays 2: [ ${scores3} ]`);
console.log(toReverseArray);
//toSpliced()
console.log('TO-SPLICED()');
const toSplicedArray = scores3.toSpliced(1, 7);
console.log(`original arrays 2: [ ${scores3} ]`);
console.log(toSplicedArray);
//WITH()
console.log('WITH()');
const replaceWith = scores3.with(0, 100);
console.log(`original arrays 2: [ ${scores3} ]`);
console.log(replaceWith);
