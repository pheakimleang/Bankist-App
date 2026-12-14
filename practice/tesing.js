// // // note testing deposit & withdrawal
// // const deposit = movements.filter(mov => mov > 0);
// // console.log(deposit);
// // const withdrawal = movements.filter(mov => mov < 0);
// // console.log(withdrawal);
// // // note total
// // const total = movements.reduce((acu, value) => acu + value, 0);
// // console.log(total);

// // /////////////////////////////////////////////////
// // // note PIPELINE
// // const eurToUdd = 1.1;
// // const totalDepositUSD = movements
// //   .filter(mov => mov > 0)
// //   .map(mov => mov * eurToUdd)
// //   .reduce((accu, mov) => accu + mov, 0);
// // console.log(totalDepositUSD);

// // movements.reduce(function (acu, mov) {
// //   return acu + mov;
// // }, 0);
// // movements.reduce((accu, mov) => accu + mov);

// // movements.filter(function (mov) {
// //   return mov * 2;
// // });
// // movements.filter(mov => mov % 2 == 0);
// // // testing
// // console.log('TESTING');
// // movements.forEach(function (mov, i, value) {
// //   // console.log(mov, i);
// // });
// // let positive = [];
// // movements.forEach(function (mov) {
// //   if (mov > 0) {
// //     positive.push(mov);
// //   }
// // });
// // console.log(positive);
// //testing
// // console.log(movements);
// // const lastWithDrawal = movements.findLast(mov => mov < 0);
// // const lastDeposit = movements.findLastIndex(mov => mov > 0);
// // console.log(movements[lastDeposit]);
// // console.log(lastDeposit);
// // console.log(lastWithDrawal);

// // const lastestLargeMovementIndex = movements.findLastIndex(
// //   mov => Math.abs(mov) > 2000,
// // );
// // const largeDeposit = Math.max(...movements);
// // const smallestWithDrawal = Math.min(...movements);
// // console.log(`smallest withdrawal${smallestWithDrawal}`);
// // console.log(
// //   `your last large movements was ${movements.length - lastestLargeMovementIndex}
// // movement ago ${movements[lastestLargeMovementIndex]}`,
// // );
// // console.log(`largest deposit 2 ${largeDeposit}`);

// //testing
// // check it the array have spicefic value we find
// // return true false

// //testing
// // const interestRate = account1.interestRate;
// // console.log(movements);
// // console.log(movements.includes(-130));
// // console.log(movements.includes(130));

// // const positiveOnly = movements.filter(mov => mov > 0);

// // console.log(`positive only ${positiveOnly}`);
// // const interest = Number(
// //   movements
// //     .filter(mov => mov > 0)
// //     .map(mov => (mov * interestRate) / 100)
// //     .filter(mov => mov >= 1)
// //     .reduce((accu, pinterest) => accu + pinterest),
// // );
// // console.log(`total interest is ${interest}`);
// // console.log(typeof interest);

// // const anyDeposit = movements.some(mov => mov > 0);
// // console.log(`any deposit: ${anyDeposit}`);

// //testing
// // EVERY
// // console.log(movements.every(mov => mov > 0));
// // console.log(account4.movements.every(mov => mov > 0));

// // // seperate call back function
// // const deposit = mov => mov > 0;
// // console.log(movements.filter(deposit));
// // console.log(movements.every(deposit));
// // console.log(movements.some(deposit));
// //testing
// //remove the nested array and flat it
// //note flate
// // const arr = [[1, 2, 3], [4, 5, 6], 7, 8];
// // console.log(arr.flat());
// // const arrDeep = [[[1, 2], 3], [4, [5, 6]], 7, 8];
// // console.log(arrDeep.flat());
// // console.log(arrDeep.flat(2)); //2 level deeper
// // const accountMovements = accounts.map(acc => acc.movements);
// // console.log(accountMovements);
// // const total = accounts
// //   .map(acc => acc.movements)
// //   .flat()
// //   .reduce((accu, mov) => accu + mov, 0);
// // console.log(total);
// // //note flate map
// // const overalBalance = accounts
// //   .flatMap(acc => acc.movements)
// //   .reduce((accu, mov) => accu + mov, 0);
// // console.log(overalBalance);
// //note
// /*
// This time, Julia and Kate are studying the activity levels of different dog breeds.

// YOUR TASKS:
// 1. Store the the average weight of a "Husky" in a variable "huskyWeight"
// 2. Find the name of the only breed that likes both "running" and "fetch" ("dogBothActivities" variable)
// 3. Create an array "allActivities" of all the activities of all the dog breeds
// 4. Create an array "uniqueActivities" that contains only the unique activities (no activity repetitions). HINT: Use a technique with a special data structure that we studied a few sections ago.
// 5. Many dog breeds like to swim. What other activities do these dogs like? Store all the OTHER activities these breeds like to do, in a unique array called "swimmingAdjacent".
// 6. Do all the breeds have an average weight of 10kg or more? Log to the console whether "true" or "false".
// 7. Are there any breeds that are "active"? "Active" means that the dog has 3 or more activities. Log to the console whether "true" or "false".

// BONUS: What's the average weight of the heaviest breed that likes to fetch? HINT: Use the "Math.max" method along with the ... operator.

// TEST DATA:
// //note
// // const breeds = [
// //   {
// //     breed: 'German Shepherd',
// //     averageWeight: 32,
// //     activities: ['fetch', 'swimming'],
// //   },
// //   {
// //     breed: 'Dalmatian',
// //     averageWeight: 24,
// //     activities: ['running', 'fetch', 'agility'],
// //   },
// //   {
// //     breed: 'Labrador',
// //     averageWeight: 28,
// //     activities: ['swimming', 'fetch'],
// //   },
// //   {
// //     breed: 'Beagle',
// //     averageWeight: 12,
// //     activities: ['digging', 'fetch'],
// //   },
// //   {
// //     breed: 'Husky',
// //     averageWeight: 26,
// //     activities: ['running', 'agility', 'swimming'],
// //   },
// //   {
// //     breed: 'Bulldog',
// //     averageWeight: 36,
// //     activities: ['sleeping'],
// //   },
// //   {
// //     breed: 'Poodle',
// //     averageWeight: 18,
// //     activities: ['agility', 'fetch'],
// //   },
// // ];

// // //note
// // // 1
// // const hustkyWeight = breeds.find(
// //   breed => breed.breed === 'Husky',
// // ).averageWeight;
// // console.log(hustkyWeight);
// // // 2
// // const dogBothActivities = breeds.find(
// //   breed =>
// //     breed.activities.includes('running') && breed.activities.includes('fetch'),
// // ).breed;
// // console.log(dogBothActivities);
// // //3
// // const allActivities = breeds.map(breed => breed.activities).flat();
// // console.log(allActivities);
// // //4
// // const uniqueActivities = [...new Set(allActivities)];
// // console.log(uniqueActivities);
// // //5
// // const swimmingAdjacent = [
// //   ...new Set(
// //     breeds
// //       .filter(breed => breed.activities.includes('swimming'))
// //       .flatMap(breed => breed.activities)
// //       .filter(actv => actv !== 'swimming'),
// //   ),
// // ];
// // console.log(swimmingAdjacent);
// // //6
// // const avgWeight = breeds.some(breed => breed.averageWeight >= 10);
// // console.log(avgWeight);
// // //7
// // const active = breeds.some(breed => breed.activities.length >= 3);
// // console.log(active);
// // //8
// // const fetchWeights = breeds
// //   .filter(breed => breed.activities.includes('fetch'))
// //   .map(breed => breed.averageWeight);
// // const heavestFetchWeights = Math.max(...fetchWeights);
// // console.log(fetchWeights);
// // console.log(heavestFetchWeights);
// // //testing

// // const numbers = [35, 53, 642, 134, 613, 643];
// // const sortedArrayASC = numbers.toSorted((a, b) => a - b);
// // const sortedArrayDSC = numbers.toSorted((a, b) => b - a);
// // console.log('original: ' + numbers);
// // console.log(`ACS ${sortedArrayASC}`);
// // console.log(`DSC ${sortedArrayDSC}`);

// // //testing
// // const products = [
// //   { name: 'Laptop', category: 'electronics', price: 1200 },
// //   { name: 'Shirt', category: 'clothing', price: 30 },
// //   { name: 'Phone', category: 'electronics', price: 800 },
// // ];

// // const groupByName = Object.groupBy(products, item => item.name);
// // console.log(groupByName);
// // const elecPrices = products
// //   .filter(product => product.category.includes('electronics'))
// //   .map(product => product.price)
// //   .flat()
// //   .reduce((accu, price) => accu + price, 0);
// // console.log(elecPrices);
// console.log(1, 2, 3, 4, 5, 6, 7);
// console.log(new Array(1, 2, 3, 4, 5, 6, 7));

// const x = new Array(7);
// console.log(x);
// // x.map(() => 5);
// x.fill(3);
// console.log(x);
// //
// const y = Array.from({ length: 7 }, () => 2);
// console.log(y);
