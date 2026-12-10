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
