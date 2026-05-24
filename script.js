let name = prompt('ismaingizni kiriting');
let age = prompt('yoshingizni kiriting');
let surname = prompt('familiningizni kiriting');
let numcar = prompt('avtomobil raqamini kiriting');

alert(`${name} ${surname} sizda 100 com shtraf bor`)

let shtraf = confirm('siz shtraf tolisismi')
 if (shtraf === true){
    let pay = prompt('Qanchasini tolaysiz');
    alert(`${pay} miqtorda jarimez tolandi`)
 }else{
    alert('siz suddan hat keladi')
 }

// let user ={
//     name1: prompt('ismingizni kiriting'),
//     id1: prompt('yoshingizni kiriting'),
//     password1: prompt('kaysi shahardaligizni kiriting'),
// }
// console.log(user)

// let number = prompt('birinchi son kiriting');
// let number1 = prompt('ikkinchi son kiriting');

// if(number > number1) {

//    alert("birinchi son kotta");

// } else if (number1 > number){

//    alert("ikkinchi son kotta birinsidan kori");

// } else {

//    alert("hammasi teng");
// }

// let name2 = prompt('ismingizni kiriting')
// let age1 = prompt('yoshingizni kiriting')

// if (age1 >= 18 ) {

//    alert(`salom ${name2}`);

// }else {
//    alert("Yana " + (18 - age1) + " yil kutasan");
// }

// let name3 = prompt("ismingizni kiriting");
// let surname = prompt("familia kiriting");
// alert("sizning ismingizda " + name3.length + "ta harf bor")
// alert("sizning familiyangizda " + surname.length + 'ta harf bor')