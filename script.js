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
  pin: 123,
  movementsDates: [
    '2019-11-01T13:15:33.035Z',
    '2019-11-30T09:48:16.867Z',
    '2019-12-25T06:04:23.907Z',
    '2020-02-05T14:18:46.235Z',
    '2020-02-05T16:33:06.386Z',
    '2020-04-10T14:43:26.374Z',
    '2020-06-25T18:49:59.371Z',
    '2020-07-26T12:01:20.894Z',
  ],
};
//note just like API
const account2 = {
  owner: 'phea mean',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 123,
  movementsDates: [
    '2019-11-01T13:15:33.035Z',
    '2019-11-30T09:48:16.867Z',
    '2019-12-25T06:04:23.907Z',
    '2020-02-05T14:18:46.235Z',
    '2020-02-05T16:33:06.386Z',
    '2020-04-10T14:43:26.374Z',
    '2020-06-25T18:49:59.371Z',
    '2020-07-26T12:01:20.894Z',
  ],
};
//note just like API
const account3 = {
  owner: 'na na',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 123,
  movementsDates: [
    '2019-11-01T13:15:33.035Z',
    '2019-11-30T09:48:16.867Z',
    '2019-12-25T06:04:23.907Z',
    '2020-02-05T14:18:46.235Z',
    '2020-02-05T16:33:06.386Z',
    '2020-04-10T14:43:26.374Z',
    '2020-06-25T18:49:59.371Z',
    '2020-07-26T12:01:20.894Z',
  ],
};
//note just like API
const account4 = {
  owner: 'rei rei',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 123,
  movementsDates: [
    '2019-11-01T13:15:33.035Z',
    '2019-11-30T09:48:16.867Z',
    '2019-12-25T06:04:23.907Z',
    '2020-02-05T14:18:46.235Z',
    '2020-02-05T16:33:06.386Z',
  ],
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
let sort = false;
const displayMovement = function (account) {
  // console.log(containerMovements.innerHTML);
  containerMovements.innerHTML = '';
  const movs = account.movements.map((mov, i) => ({
    movement: mov,
    date: account.movementsDates[i],
  }));
  const sortedMovs = sort
    ? movs.slice().sort((a, b) => a.movement - b.movement)
    : movs;
  sortedMovs.forEach(function (mov, i) {
    const type = mov.movement > 0 ? 'deposit' : 'withdrawal';
    //note date
    const date = new Date(mov.date);
    const day = `${date.getDate()}`.padStart(2, 0);
    const month = `${date.getMonth() + 1}`.padStart(2, 0);
    const year = date.getFullYear();
    const displayDate = `${day}/${month}/${year}`;
    const html = `
    <div class="movements__row">
    <div class="movements__type movements__type--${type}">${i + 1} ${type}</div>
    <div class="movements__date">${displayDate}</div>
    <div class="movements__value">${mov.movement.toFixed(2)}€</div>
    </div>
    `;
    // note insert into html method
    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};

//note calculate and display summary
const calDisplaySummary = function (account) {
  const income = account.movements
    .filter(mov => mov > 0)
    .reduce((accu, mov) => accu + mov, 0);
  labelSumIn.textContent = `${income.toFixed(2)}€`;
  const out = account.movements
    .filter(mov => mov < 0)
    .reduce((accu, mov) => accu + mov, 0);
  labelSumOut.textContent = `${Math.abs(out).toFixed(2)}€`;
  const interest = account.movements
    .filter(mov => mov > 0) //deposit only
    .map(deposit => (deposit * account.interestRate) / 100) //find interest
    .filter(interest => interest >= 1) //interest >=1 only
    .reduce((accu, interest) => accu + interest, 0); //total it
  labelSumInterest.textContent = ` ${interest.toFixed(2)}€`;
};
const calcDisplayBalance = function (account) {
  account.balance = account.movements.reduce((accu, mov) => accu + mov, 0);
  labelBalance.textContent = `${account.balance.toFixed(2)}€`;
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
//note date
const now = new Date();
const day = `${now.getDate()}`.padStart(2, 0);
const month = `${now.getMonth() + 1}`.padStart(2, 0);
const year = now.getFullYear();
const hour = now.getHours();
const min = now.getMinutes();
labelDate.textContent = `${day}/${month}/${year}, ${hour}:${min}`;

//note
let currentAccount, timer;

//testing fake-login
// currentAccount = account1;
// displayMovement(currentAccount);
// containerApp.style.opacity = 1;

//note Logout-Timer
const startLogOutTimer = function () {
  //set time to 2 min
  let time = 120;
  let timer;
  const tick = function () {
    const min = String(Math.trunc(time / 60)).padStart(2, 0);
    const sec = String(Math.trunc(time % 60)).padStart(2, 0);
    //each call print remining to UI
    labelTimer.textContent = `${min}:${sec}`;
    console.log(time);
    //when time 0 stop timer and logout user
    if (time === 0) {
      clearInterval(timer);
      labelWelcome.textContent = `Log in to get started`;
      containerApp.style.opacity = 0;
    }
    //decrease 1
    time--;
  };
  //print timer every sec
  tick();
  timer = setInterval(tick, 1000);
  return timer;
};

//note Login
btnLogin.addEventListener('click', function (e) {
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
    inputLoginPin.blur();
    console.log('LOGIN');
    console.log('started timer cowndown...');

    //note check timer if it still running clear it
    if (timer) clearInterval(timer);
    timer = startLogOutTimer();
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
    const date = new Date().toISOString();
    currentAccount.movements.push(-amount);
    currentAccount.movementsDates.push(date);
    recieverAccount.movements.push(amount);
    recieverAccount.movementsDates.push(date);
    // note update UI
    updateUI(currentAccount);
    // note every tranfer reset the timer (it mean user is still active)
    clearInterval(timer);
    timer = startLogOutTimer();
  }
});

//note loan
btnLoan.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = Math.floor(inputLoanAmount.value);
  if (amount > 0 && currentAccount.movements.some(mov => mov >= amount * 0.1)) {
    setTimeout(function () {
      console.log(`loan amount: ${amount}`);
      currentAccount.movements.push(amount);
      currentAccount.movementsDates.push(new Date().toISOString());
      updateUI(currentAccount);
      inputLoanAmount.value = '';
      clearInterval(timer);
      timer = startLogOutTimer();
    }, 2500);
  }
  // note every loan reset the timer (it mean user is still active)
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

//note sorting
btnSort.addEventListener('click', function (e) {
  e.preventDefault();
  sort = !sort;
  displayMovement(currentAccount);
});
