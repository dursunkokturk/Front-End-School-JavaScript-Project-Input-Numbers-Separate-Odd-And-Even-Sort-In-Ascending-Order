/*

Kullanıcıdan Alınan Sayıları Ayırma ve Küçükten Büyüğe Sıralama

1) Kullanıcıdan kaç adet sayı girmek istediği bilgisi alınacaktır.
2) Girilen sayı kadar:

    Kullanıcıdan sayı alınacaktır.
    Alınan sayılar bir diziye eklenecektir.

3) Dizi içerisindeki sayılar kontrol edilerek:

    Tek olanlar ayrı bir diziye
    Çift olanlar ayrı bir diziye eklenecektir.

4) Tüm sayılar, sayısal olarak küçükten büyüğe sıralanacaktır.
5) Sonuçlar console’a yazdırılacaktır.

*/

let numbers = [];
let number = Number(prompt("Kaç Adet Sayı Gireceksiniz?"));

/* Kullanicidan Alinan Sayi Kadar Array Icine Ekleme Yapiyoruz */
for (let i = 0; i < number; i++) {
  let userNumber = prompt((i + 1) + ". Sayıyı Giriniz");
  numbers.push(userNumber);
}

let singleNumbers = [];
let doubleNumbers = [];

/* Array Icindeki Sayilari Geziyoruz 
  Bu Sayilardan Tek ve Cift Olanlari Belirleyip 
  Ayri Ayri Yazdiriyoruz */
for (number of numbers) {
  if (number % 2 !== 0) {
    singleNumbers.push(number);
  } else if (number % 2 === 0) {
    doubleNumbers.push(number);
  }
}
console.log(`Tek Sayılar : ${singleNumbers}`);
console.log(`Çift Sayılar : ${doubleNumbers}`);

/* Tum Sayilarin Oldugu Array'deki Sayilari 
  Kucukten Buyuge Siraliyoruz*/
numbers.sort((a, b) => a - b);

console.log("Sıralama İşleminden Sonra");
console.log(`Tüm Sayılar : ${numbers}`);
console.log(`Tek Sayılar : ${singleNumbers}`);
console.log(`Çift Sayılar : ${doubleNumbers}`);