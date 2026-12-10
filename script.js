'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP
// Data
//note just like API
const account1 = {
  owner: 'phea kimleang',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 111,
};
//note just like API
const account2 = {
  owner: 'phea mmean',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 222,
};
//note just like API
const account3 = {
  owner: 'mean kimhong',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 333,
};
//note just like API
const account4 = {
  owner: 'ah poy',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 444,
};

const accounts = [account1, account2, account3, account4];

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');
// note
const displayMovement = function (account) {
  // console.log(containerMovements.innerHTML);
  containerMovements.innerHTML = '';
  account.movements.forEach(function (mov, i) {
    const type = mov > 0 ? 'deposit' : 'withdrawal';
    const html = `
    <div class="movements__row">
    <div class="movements__type movements__type--${type}">${i + 1} ${type}</div>
    <div class="movements__date">3 days ago</div>
    <div class="movements__value">${mov}€</div>
    </div>
    `;
    // note insert into html method
    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};

const calDisplaySummary = function (account) {
  const income = account.movements
    .filter(mov => mov > 0)
    .reduce((accu, mov) => accu + mov, 0);
  labelSumIn.textContent = `${income}€`;

  const out = account.movements
    .filter(mov => mov < 0)
    .reduce((accu, mov) => accu + mov, 0);
  labelSumOut.textContent = `${Math.abs(out)}€`;

  const interest = account.movements
    .filter(mov => mov > 0) //deposit only
    .map(deposit => (deposit * account.interestRate) / 100) //find interest
    .filter(interest => interest >= 1) //interest >=1 only
    .reduce((accu, interest) => accu + interest, 0); //total it
  labelSumInterest.textContent = ` ${interest}€`;
};

const calcDisplayBalance = function (account) {
  account.balance = account.movements.reduce((accu, mov) => accu + mov, 0);
  labelBalance.textContent = `${account.balance}€`;
};

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES
//note
const currencies = new Map([
  ['USD', 'United States dollar'],
  ['EUR', 'Euro'],
  ['GBP', 'Pound sterling'],
]);
const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];
// note craete username
const createUsernames = function (account) {
  account.forEach(function (acc) {
    acc.username = acc.owner
      .toLowerCase()
      .split(' ')
      .map(name => name[0])
      .join('');
  });
};
createUsernames(accounts);
const updateUI = function (account) {
  displayMovement(account);
  calcDisplayBalance(account);
  calDisplaySummary(account);
};
// EVENT HANDLER
//note Login
const newDate = new Date().toLocaleDateString('en-GB');
let currentAccount;
btnLogin.addEventListener('click', function (e) {
  labelDate.textContent = newDate;
  e.preventDefault();
  currentAccount = accounts.find(
    acc => acc.username === inputLoginUsername.value,
  );
  console.log(currentAccount);
  if (currentAccount?.pin == parseInt(inputLoginPin.value)) {
    // display ui and welcome message
    labelWelcome.textContent = `Welcome back, ${currentAccount.owner.split(' ')[0]}`;
    containerApp.style.opacity = 1;
    // display movements display balance display summary
    updateUI(currentAccount);
    inputLoginPin.value = inputLoginUsername.value = '';
    inputClosePin.blur();
    console.log('LOGIN');
  }
});
//note Tranfer
btnTransfer.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = parseInt(inputTransferAmount.value);
  const recieverAccount = accounts.find(
    acc => acc.username === inputTransferTo.value,
  );
  console.log(amount, recieverAccount);
  inputTransferAmount.value = inputTransferTo.value = '';
  if (
    amount > 0 &&
    recieverAccount &&
    currentAccount.balance >= amount &&
    recieverAccount?.username !== currentAccount.username
  ) {
    //doing the tranfer
    console.log('tranfer valid');
    currentAccount.movements.push(-amount);
    recieverAccount.movements.push(amount);
    // note update UI
    updateUI(currentAccount);
  }
});
//note
btnLoan.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = parseInt(inputLoanAmount.value);
  if (amount > 0 && currentAccount.movements.some(mov => mov >= amount * 0.1)) {
    console.log(`loan amount: ${amount}`);
    currentAccount.movements.push(amount);
    calcDisplayBalance(currentAccount);
    inputLoanAmount.value = '';
  }
});

//note Remove Account
btnClose.addEventListener('click', function (e) {
  e.preventDefault();
  if (
    inputCloseUsername.value === currentAccount.username &&
    parseInt(inputClosePin.value) === currentAccount.pin
  ) {
    const index = accounts.findIndex(
      acc => acc.username === currentAccount.username,
    );
    //note delete account
    accounts.splice(index, 1);
  }
  //note hide IU
  containerApp.style.opacity = 0;
  inputCloseUsername.value = inputClosePin.value = '';
});

//note current date

DataView.textContent = newDate;
console.log(newDate);
