console.log("======== train.ts is running ========= ");

console.log("[13] - MITASK Q >>>\n");

// Masalani izohi:
// Shunday function yozing, u 2 ta parametrga ega bo'lib
// birinchisi object, ikkinchisi string bo'lsin.
// Agar qabul qilinayotgan ikkinchi string, objectning
// biror bir propertysiga mos kelsa, 'true', aks holda mos kelmasa 'false' qaytarsin.

// MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true;
// Ushbu misolda, 'model' string, objectning propertysiga mos kelganligi uchun 'true' natijani qaytarmoqda

// ====== Masalani yechimi ========
// birinchi objectning barcha keylarini array qilib olamiz
// va shu array ichida berilgan string bor yoqligini tekshiramiz

function hasProperty(obj: {}, property: string): boolean {
    return Object.keys(obj).includes(property);
}

const result1 = hasProperty({ name: "BMW", model: "M3" }, "model");
console.log('result of ({name: "BMW", model: "M3"}, "model") is >> ', result1);

const result2 = hasProperty({ name: "BMW", model: "M3" }, "year");
console.log('result of ({name: "BMW", model: "M3"}, "year") is >> ', result2);

const result3 = hasProperty({ name: "BMW", model: "M3" }, "M3");
console.log('result of ({name: "BMW", model: "M3"}, "M3") is >> ', result3);


// console.log("[12] - MITASK P >>>\n");

// // Masalani izohi:
// // Parametr sifatida yagona object qabul qiladigan function yozing.
// // Qabul qilingan objectni nested array sifatida convert qilib qaytarsin.
// // MASALAN: objectToArray({a: 10, b: 20}) return [['a', 10], ['b', 20]];

// // ====== Masalani yechimi ========
// // objectdagi har bir key: value juftligi alohida kichik array boladi 
// // va ularning hammasi bitta katta array ichiga yigamiz

// function objectToArray(obj: {}) {
//     // inputdagi har bir key va valueni -> [key, value] juftligiga aylantiradi
//     return Object.entries(obj);
// }

// const result1 = objectToArray({ a: 10, b: 20 });
// console.log("result of ({a: 10, b: 20}) is >> ", result1);

// const result2 = objectToArray({ x: { y: 1 }, z: [2, 3] });
// console.log("result of ({x: {y: 1}, z: [2, 3]}) is >> ", result2);




// console.log("[11] - MITASK O >>>\n");

// // Masalani izohi:
// // Shunday function yozing, u har xil qiymatlardan iborat array qabul qilsin va
// // array ichidagi sonlar yig'indisini hisoblab qaytarsin.
// // Nested (object yoki array ichidagi) va type'i number bo'lmagan qiymatlar hisoblanmaydi.
// // MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]) return 45;

// // ====== Masalani yechimi ========
// // har bir elementning type ini tekshiramiz va faqat number bolsagina  yigindiga qo'shamiz

// function calculateSumOfNumbers(arr: unknown[]): number {
//     let sum: number = 0;

//     // array elementlarini birma-bir korib chiqib
//     for (const item of arr) {
//         // faqat typei number bolganlarini qo'shamiz
//         if (typeof item === "number") {
//             sum += item;
//         }
//     }

//     return sum;
// }

// const result1 = calculateSumOfNumbers([10, "10", { son: 10 }, true, 35]);
// console.log('result of ([10, "10", {son: 10}, true, 35]) is >> ', result1);

// const result2 = calculateSumOfNumbers([5, [10, 20], -3, 2.5]);
// console.log("result of ([5, [10, 20], -3, 2.5]) is >> ", result2);

// const result3 = calculateSumOfNumbers(["5", false, null, undefined]);
// console.log('result of (["5", false, null, undefined]) is >> ', result3);



/* Project Standards:
  - Logging standards
  - Naming standards:
      function, method, variable => CAMEL      goHome
      class => PASCAL                          MemberService
      folder => KEBAB
      css => SNAKE                             button_style
  - Error handling

*/


// console.log("[10] - MITASK N >>>\n");

// // Masalani izohi:
// // Shunday function yozing, u string qabul qilsin va string palindrom ya'ni to'g'ri o'qilganda ham,
// // orqasidan o'qilganda ham bir xil o'qiladigan so'z ekanligini aniqlab boolean qiymat qaytarsin.
// // MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;

// // ======= masalani yechimi =========

// // boshida looplar bilan harakat qilib kordim lekin ozgina tushunarsiz bolib qoldi
// // keyin oldingi TASK E dagi usul esimga tushdi.

// function palindromCheck(a: string): boolean {
//     // boshida berilgan input stringni kichkina harflarga aylantirib olish kerak
//     const word: string = a.toLowerCase();

//     // sozni teskari qilamiz (TASK E da qollanilgan usul)
//     const reversed: string = word.split("").reverse().join("");

//     // asl soz va teskari sozni solishtiramiz
//     return word === reversed;
// }

// const result1 = palindromCheck("dad");
// console.log('result of ("dad") is >> ', result1);

// const result2 = palindromCheck("son");
// console.log('result of ("son") is >> ', result2);

// const result3 = palindromCheck("Kayak");
// console.log('result of ("Kayak") is >> ', result3);

// const result4 = palindromCheck("level");
// console.log('result of ("level") is >> ', result4);

// console.log("[9] - MITASK M >>>\n");

// // Masalani izohi:
// // Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va array ichidagi har bir raqam uchun
// // raqamni o'zi hamda o'sha raqamni kvadratidan tashkil topgan object hosil qilib,
// // hosil bo'lgan objectlarni array ichida qaytarsin.
// // MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];

// // ====== Masalani yechimi ========

// // har bir object qanday ko'rinishda bo'lishini belgilaymiz
// // TS documentationda interface orniga type ham ishlatsa bolar ekan. lekin men darsdagi bilan bir xil usulda 
// // interface ishlatdim
// interface SquareNumber {
//     number: number;
//     square: number;
// }

// function getSquareNumbers(a: number[]): SquareNumber[] {
//     // bu yerda input a parametri faqat numberlardan iborat bolishi kerak
//     // va function SquareNumber objectlaridan iborat array qaytaishi kerak
//     const result: SquareNumber[] = [];

//     for (let i = 0; i < a.length; i++) {
//         // raqam va uning kvadratidan object yasab, natijaga qoshamiz
//         result.push({ number: a[i], square: a[i] * a[i] });
//     }

//     return result;
// }

// const result1 = getSquareNumbers([1, 2, 3]);
// console.log("result of ([1, 2, 3]) is >> ", result1);

// const result2 = getSquareNumbers([4, 5]);
// console.log("result of ([4, 5]) is >> ", result2);

// const result3 = getSquareNumbers([-6, -7]);
// console.log("result of ([-6, -7]) is >> ", result3);


// console.log("[8] - MITASK L >>>\n");

// Masalani izohi:
// Shunday function yozing, u string qabul qilsin va string ichidagi hamma so'zlarni chappasiga yozib
// va so'zlar ketma-ketligini buzmasdan stringni qaytarsin.
// MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";

// ========== Masalani yechimi ============

// yechim steplari:
// "we like coding!"
//    split(" ")          ---> ["we", "like", "coding!"]      sozlarga ajratamiz
//    har birini reverse  ---> ["ew", "ekil", "!gnidoc"]      sozlar oz joyida qoladi
//    join(" ")           ---> "ew ekil !gnidoc"              qaytadan gapga aylantiramiz

// function reverseSentence(a) {
//     // gapni sozlarga ajratamiz
//     const words = a.split(" ");
//     const result = [];

//     // endi har bir sozni alohida teskari qilamiz
//     for (let i = 0; i < words.length; i++) {
//         const reversedWord = words[i].split("").reverse().join("");
//         result.push(reversedWord);
//     }

//     // sozlarni qaytadan bosh joy bilan bitta gapga yigamiz
//     return result.join(" ");
// }

// const result1 = reverseSentence("we like coding!");
// console.log('result of ("we like coding!") is >> ', result1);

// const result2 = reverseSentence("hello world");
// console.log('result of ("hello world") is >> ', result2);

// const result3 = reverseSentence("MIT group");
// console.log('result of ("MIT group") is >> ', result3);





// console.log("[7] - MITASK K >>>\n");

// // Masalani izohi:
// // Shunday function yozing, u string qabul qilsin va string ichidagi unli harflar sonini qaytarsin.
// // MASALAN: countVowels("string") return 1;

// // ====== Masalani yechimi ========

// function countVowels(a) {
//     // unli harflarni bitta stringda saqlab berilgan string bilan solishtiramiz
//     const vowels = "aeiou";
//     let count = 0;   // for counting

//     for (let i = 0; i < a.length; i++) {
//         if (vowels.includes(a[i])) {
//             count++;
//         }
//     }

//     return count; 
// }

// const result1 = countVowels("string");
// console.log('result of ("string") is >> ', result1);

// const result2 = countVowels("hello");
// console.log('result of ("hello") is >> ', result2);

// const result3 = countVowels("mitgroup");
// console.log('result of ("mit group") is >> ', result3);




// console.log("[6] - MITASK F >>>\n");

// Masalani izohi:
// Yagona string argumentga ega findDoublers nomli function tuzing.
// Agar stringda bittadan ortiq bir xil harflar ishtirok etgan bo'lsa true yokida false natija qaytarsin.
// MASALAN: findDoublers("hello"); natija true qaytadi. Sababi ikki marotaba takrorlangan 'll' harfi mavjud!

// ======= masalani yechimi =========

// boshida oddiy jaydaricha ichma-ich looplar bilan ishladim
// function findDoublers(a) {
//     for (let i = 0; i < a.length; i++) {
//         for (let j = i + 1; j < a.length; j++) {
//             // har bir harfni o'zidan keyingi barcha harflar bilan solishtiradi
//             if (a[i] === a[j]) {
//                 return true;
//             }
//         }
//     }
//     return false;
// }

// bu yerda indexOf va lastIndexOf metodlaridan foydalandim

// function findDoublers(a) {
//     for (let i = 0; i < a.length; i++) {
//         // osha harf stringda yana uchrasa
//         if (a.indexOf(a[i]) !== a.lastIndexOf(a[i])) {
//             return true;
//         }
//     }

//     // hech qaysi harf takrorlanmasa
//     return false;
// }

// const result1 = findDoublers("hello");
// console.log('result of ("hello") is >> ', result1);

// const result2 = findDoublers("salom");
// console.log('result of ("salom") is >> ', result2);

// const result3 = findDoublers("mitgroup");
// console.log('result of ("mitgroup") is >> ', result3);


// console.log("[5] - MITASK E >>>\n");

// // Masalani izohi:
// // Shunday function tuzing, u bitta string argumentni qabul qilib o'sha stringni teskari qilib return qilsin.
// // MASALAN: getReverse("hello") return qilsin "olleh"

// // ====== Masalani yechimi ========

// function getReverse(a){
//   // reverse() faqat array bilan ishlaydi
//   // shunga stringni arrayga aylantiramiz va ondan keyin qaytadan stringga birlashtiramiz
//   const reversed = a.split("").reverse().join("");

//   return reversed;
// }

// const result1 = getReverse("hello");
// console.log('result of ("hello") is >> ', result1);

// const result3 = getReverse("MIT group");
// console.log('result of ("MIT group") is >> ', result3);

// const result4 = getReverse("12345");
// console.log('result of ("12345") is >> ', result4);

// console.log("[4] - MITASK D >>>\n");

// Masalani izohi:
// Shunday function tuzing, u 2ta string parametr ega bo'lsin, hamda agar har ikkala string
// bir xil harflardan iborat bo'lsa true aks holda false qaytarsin.
// MASALAN: checkContent("mitgroup", "gmtiprou") return qiladi true;

// ====== Masalani yechimi ========

// function checkContent(a, b){

//   // split() - harflarga ajratadi, sort() - alifbo tartibida saralaydi, jion() - qaytadan stringga birlashtiradi
//   const stringA = a.split("").sort().join("");
//   const stringB = b.split("").sort().join("");

//   // comparing
//   if(stringA === stringB){
//     return true;
//   }else{
//     return false;
//   }
// }

// const result1 = checkContent("mitgroup", "gmtiprou");
// console.log('result of ("mitgroup", "gmtiprou") is >> ', result1);

// const result2 = checkContent("salom", "molas");
// console.log('result of ("salom", "molas") is >> ', result2);

// const result3 = checkContent("salom", "salam");
// console.log('result of ("salom", "salam") is >> ', result3);

// const result4 = checkContent("non", "nonn");
// console.log('result of ("non", "nonn") is >> ', result4);





// // // [3] - TASK C
// console.log("[3] - MITASK C >>>\n");

// // Masalani izohi:
// // Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin, hamda classning 3ta methodi bolsin,
// // biri qoldiq, biri sotish va biri qabul. Har bir method ishga tushgan vaqt ham log qilinsin.
// // MASALAN: 
// // 1 => const shop = new Shop(4, 5, 2); shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud! 
// // 2 => shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!

// // ====== Masalani yechimi ========
// const moment = require("moment");


// class Shop{

//   constructor(non, lagmon, cola){
//     this.non = non;
//     this.lagmon = lagmon;
//     this.cola = cola;
//   }

//   time(){
//     return moment().format("HH:mm"); // har chaqirilganda yangi vaqtni olish
//   }

//   qoldiq(){
//     console.log(`Hozir ${this.time()}da ${this.non}ta non, ${this.lagmon}ta lagmon va ${this.cola}ta cola mavjud`);
//   }

//   sotish(a, b){
//     // 1. togri mahsulot nomini ekanligi aniqlash
//     if(a === "non" || a === "lagmon" || a === "cola"){
//       // 2. agar non sotilinishi soralsa
//       if(a === "non"){
//         // 2.1 sotish uchun birinchi kiritilgan son mavjud miqdordan kam ekanligini tekshirish
//         if(b <= this[a]){
//           this[a] -= b;
//           console.log(`\n${this.time()}da ${b}ta ${a} sotildi\n`);
//         }else{
//           console.log(`\nBizda buncha miqdorda(${b}ta) ${a} yo'q, faqat ${this[a]}ta bor\n`);
//         }
//       }

//       // 3. agar lagmon sotilinishi soralsa
//       if(a === "lagmon"){
//         // 3.1 sotish uchun birinchi kiritilgan son mavjud miqdordan kam ekanligini tekshirish
//         if(b <= this[a]){
//           this[a] -= b;
//           console.log(`\n${this.time()}da ${b}ta ${a} sotildi\n`);
//         }else{
//           console.log(`\nBizda buncha miqdorda(${b}ta) ${a} yo'q, faqat ${this[a]}ta bor\n`);
//         }
//       }

//       // 2. agar cola sotilinishi soralsa
//       if(a === "cola"){
//         // 2.1 sotish uchun birinchi kiritilgan son mavjud miqdordan kam ekanligini tekshirish
//         if(b <= this[a]){
//           this[a] -= b;
//           console.log(`\n${this.time()}da ${b}ta ${a} sotildi\n`);
//         }else{
//           console.log(`\nBizda buncha miqdorda(${b}ta) ${a} yo'q, faqat ${this[a]}ta bor\n`);
//         }
//       }
//     } else{
//       console.log("\nIltimos birinchi togri mahsulat nomini kiriting!\n");
//     }
//   }

//   qabul(a, b){
//     // 1. to'g'ri mahsulot nomi ekanligini aniqlash
//     if(a === "non" || a === "lagmon" || a === "cola"){
//       // 2. agar non qabul qilinishi so'ralsa
//       if(a === "non"){
//         this[a] += b;
//         console.log(`\n${this.time()}da ${b}ta ${a} qabul qilindi\n`);
//       }

//       // 3. agar lagmon qabul qilinishi so'ralsa
//       if(a === "lagmon"){
//         this[a] += b;
//         console.log(`\n${this.time()}da ${b}ta ${a} qabul qilindi\n`);
//       }

//       // 4. agar cola qabul qilinishi so'ralsa
//       if(a === "cola"){
//         this[a] += b;
//         console.log(`\n${this.time()}da ${b}ta ${a} qabul qilindi\n`);
//       }
//     } else{
//       console.log("\nIltimos birinchi to'g'ri mahsulot nomini kiriting!\n");
//     }
//   }

// }
// //                 non, lagmon, cola
// const shop = new Shop(4, 5, 2);
// shop.qoldiq();
// shop.sotish('non', 3);
// shop.qoldiq();
// shop.qabul('cola', 4);
// shop.qoldiq();

// console.log("\n=== Xato caselar ===\n");
// shop.sotish('lagmon', 30);
// shop.sotish('pepi', 30);
// shop.qoldiq();
// shop.qabul('olma', 4);







// // [2] - TASK B
// console.log("[2] - TASK B >>>\n");
// // Masalani izohi:
// // Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda
// // qatnashgan raqamlarni sonini bizga return qilsin.
// // MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

// // ======= masalani yechimi ========
// function countDigits(text) {
//   console.log(`Berilgan string: ${text}`);

//   let digitCount = 0;
//   // qaysi raqamlar qatnashganini korsatubchi array
//   const digits = [];

//   for (let i = 0; i < text.length; i++) {
//     // [0-9] — regex: belgi 0 dan 9 gacha bo'lgan raqam ekanligini tekshiradi
//     if (text[i].match(/[0-9]/)) {
//       digitCount++;
//       digits.push(text[i]);
//     }
//   }
//   console.log(`Stringda shu raqamlar bor: ${digits.join(", ")}`);

//   return digitCount;
// }

// // Functionni chaqirib, qaytgan natijani konsolga chiqaramiz
// const result = countDigits("ad2a54y79wet0sfgb9");
// console.log("countDigits:", result); // 7





// TASK A: [1] - MITASK
// console.log("[1] - MITASK >>>\n");
// // Masalani izohi:
// // Shunday 2 parametrli function tuzing, hamda birinchi parametrdagi letterni ikkinchi parametrdagi sozdan qatnashga sonini return qilishi kerak boladi.
// // MASALAN countLetter("e", "engineer") 3ni return qiladi.

// // ======= masalani yechimi ========

// function countLetter(letter, sentence){
//   let count = 0;

//   console.log(`${letter}, ${sentence}`);

//   if(sentence.includes(letter)){
//     console.log(`Does [${sentence}] include [${letter}] ? => true`);
//   }else{
//     console.log(`Does [${sentence}] include [${letter}] ? => false`);
//   }

//   for(let i = 0; i < sentence.length; i++){
//       if(sentence[i].match(letter)){
//         count++;
//       }
//   }
//   return count;
// }

// countLetter("e", "engineer");
// console.log("countLetter: ", count);