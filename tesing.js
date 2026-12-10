// // note testing deposit & withdrawal
// const deposit = movements.filter(mov => mov > 0);
// console.log(deposit);
// const withdrawal = movements.filter(mov => mov < 0);
// console.log(withdrawal);
// // note total
// const total = movements.reduce((acu, value) => acu + value, 0);
// console.log(total);

// /////////////////////////////////////////////////
// // note PIPELINE
// const eurToUdd = 1.1;
// const totalDepositUSD = movements
//   .filter(mov => mov > 0)
//   .map(mov => mov * eurToUdd)
//   .reduce((accu, mov) => accu + mov, 0);
// console.log(totalDepositUSD);

// movements.reduce(function (acu, mov) {
//   return acu + mov;
// }, 0);
// movements.reduce((accu, mov) => accu + mov);

// movements.filter(function (mov) {
//   return mov * 2;
// });
// movements.filter(mov => mov % 2 == 0);
// // testing
// console.log('TESTING');
// movements.forEach(function (mov, i, value) {
//   // console.log(mov, i);
// });
// let positive = [];
// movements.forEach(function (mov) {
//   if (mov > 0) {
//     positive.push(mov);
//   }
// });
// console.log(positive);
//testing
// console.log(movements);
// const lastWithDrawal = movements.findLast(mov => mov < 0);
// const lastDeposit = movements.findLastIndex(mov => mov > 0);
// console.log(movements[lastDeposit]);
// console.log(lastDeposit);
// console.log(lastWithDrawal);

// const lastestLargeMovementIndex = movements.findLastIndex(
//   mov => Math.abs(mov) > 2000,
// );
// const largeDeposit = Math.max(...movements);
// const smallestWithDrawal = Math.min(...movements);
// console.log(`smallest withdrawal${smallestWithDrawal}`);
// console.log(
//   `your last large movements was ${movements.length - lastestLargeMovementIndex}
// movement ago ${movements[lastestLargeMovementIndex]}`,
// );
// console.log(`largest deposit 2 ${largeDeposit}`);

//testing
// check it the array have spicefic value we find
// return true false

//testing
// const interestRate = account1.interestRate;
// console.log(movements);
// console.log(movements.includes(-130));
// console.log(movements.includes(130));

// const positiveOnly = movements.filter(mov => mov > 0);

// console.log(`positive only ${positiveOnly}`);
// const interest = Number(
//   movements
//     .filter(mov => mov > 0)
//     .map(mov => (mov * interestRate) / 100)
//     .filter(mov => mov >= 1)
//     .reduce((accu, pinterest) => accu + pinterest),
// );
// console.log(`total interest is ${interest}`);
// console.log(typeof interest);

// const anyDeposit = movements.some(mov => mov > 0);
// console.log(`any deposit: ${anyDeposit}`);

//testing
// EVERY
// console.log(movements.every(mov => mov > 0));
// console.log(account4.movements.every(mov => mov > 0));

// // seperate call back function
// const deposit = mov => mov > 0;
// console.log(movements.filter(deposit));
// console.log(movements.every(deposit));
// console.log(movements.some(deposit));
//testing
//remove the nested array and flat it
//note flate
// const arr = [[1, 2, 3], [4, 5, 6], 7, 8];
// console.log(arr.flat());
// const arrDeep = [[[1, 2], 3], [4, [5, 6]], 7, 8];
// console.log(arrDeep.flat());
// console.log(arrDeep.flat(2)); //2 level deeper
// const accountMovements = accounts.map(acc => acc.movements);
// console.log(accountMovements);
// const total = accounts
//   .map(acc => acc.movements)
//   .flat()
//   .reduce((accu, mov) => accu + mov, 0);
// console.log(total);
// //note flate map
// const overalBalance = accounts
//   .flatMap(acc => acc.movements)
//   .reduce((accu, mov) => accu + mov, 0);
// console.log(overalBalance);
