

//تمرین اول
let arraye = [1, 4, 7, 2, 9, 12];
let odds = [];

for (let i = 0; i < arraye.length; i++) {
    if (arraye[i] % 2 !== 0) {
        odds.push(arraye[i]);  
        arraye.splice(i, 1);   
        i--;
    }
}
console.log("آرایه زوج‌ها:", arraye);
console.log("آرایه فردها:", odds);



//تمرین دوم
let listt = [5, 0, 2, 0, 8, 1];

let pos = 0;

for (let i = 0; i < listt.length; i++) {
    if (listt[i] !== 0) {
        listt[pos] = listt[i];
        pos++;
    }
}
for (let i = pos; i < listt.length; i++) {
    listt[i] = 0;
}
console.log(listt);

//تمرین سوم
let prices = [50, 1200, 300, 80, 1500, 500];

for (let i = 0; i < prices.length; i++) {
    if (prices[i] < 100) {
        prices.splice(i, 1);
        i--; 
    }
}

for (let i = 0; i < prices.length; i++) {
    if (prices[i] > 1000) {
        prices[i] = prices[i] * 0.8;
    }
}

let total = 0;
for (let i = 0; i < prices.length; i++) {
    total += prices[i];
}

console.log("لیست نهایی قیمت‌ها:", prices);
console.log("مجموع نهایی:", total);


//تمرین چهارم
let values = [10, 20, 10, 30, 20, 40];
let revers = [];

while (values.length > 0) {
    let item = values.pop();
    revers.push(item);   
}

console.log(revers);


//تمرین پنجم
let numbers = [10, 20, 10, 30, 20, 40];
let clean = [];

for (let i = 0; i < numbers.length; i++) {
    if (!clean.includes(numbers[i])) {
        clean.push(numbers[i]);
    }
}

console.log(clean);
