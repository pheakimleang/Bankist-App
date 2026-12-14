//note setTimeout()
const type = ['100-sugar', 'americano'];
//
// setTimeout(() => console.log('here is your coffee'), 3000);
// setTimeout(
//   (sugar, coffee) => console.log(`here is your coffee ${sugar} ${coffee}`),
//   3000,
//   'zero-sugar',
//   'americano',
// );
//note
const coffeeTimer = setTimeout(
  (sugar, coffee) => console.log(`here is your coffee ${sugar} ${coffee}`),
  3000,
  ...type,
);
console.log('wating...');
if (type.includes('100-sugar')) clearTimeout(coffeeTimer);

//note setInterval
setInterval(function () {
  const now = new Date();
  console.log(now);
}, 1000);
