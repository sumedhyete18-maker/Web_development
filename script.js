//1,2,3,4
//random() -provide you a random number between 0 and 1

// 0.1 * 10 = 1
// 0.5 * 10 = 5
// 0.9 * 10 = 9

//0.1 *6 = 0.6 = 0 + 1 =1
//0.5 *6 = 3 = 0 + 3 =3
//0.9 *6 = 5.4 = 0 + 5 =5

//Rule--

//[m.n]
//multiply by (n-m +1)
// Take floor of the result and add 1

var list = document.querySelectorAll('img');
//list[0] -- user 1
//list[1] -- user 2

const first = Math.floor(Math.random() * 6) + 1;// getting random number for user 1
const imagefirst = 'assets/dice' + first + '.png';
list[0].setAttribute("src", imagefirst);

const second = Math.floor(Math.random() * 6) + 1;// getting random number for user 2
const imagesecond = 'assets/dice' + second + '.png';
list[1].setAttribute("src", imagesecond);

if (first > second) {
    document.querySelector('h1').innerHTML = "Player 1 Wins!";
}
else if (second > first) {
    document.querySelector('h1').innerHTML = "Player 2 Wins!";
}
else {
    document.querySelector('h1').innerHTML = "Draw!";
}





