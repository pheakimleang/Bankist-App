//testing
//MAP()
const stock = new Map([
  ['js-handbook', 120],
  ['node-handbook', 85],
  [200, 'normal-phone'],
]);
console.log(stock);
//SET()
stock.set('js-handbook', 150);
stock.set('node-handbook', 190);
stock.set(200, 'Iphone');
console.log('='.repeat(50));
stock.set('html-handbook', 100);
stock.set('css-handbook', 100);
//GET()
console.log('='.repeat(50));
console.log(stock.get(200));
console.log(stock.get('html-handbook'));
console.log(stock.get('js-handbook'));
console.log('='.repeat(50));
console.log(stock);
