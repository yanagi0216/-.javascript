// 算術演算子を使った場合の戻り値を出力する
console.log(45 + 18);

// 比較演算子を使った場合の戻り値を出力する
console.log(45 > 18);

// 等価演算子を使った場合の戻り値を出力する
console.log('5' == 5);

// 厳密等価演算子を使った場合の戻り値を出力する
console.log('5' === 5);

//変数numに0～4までのランダムな整数を代入する
let num = Math.floor(Math.random()*5);

//変数確認
console.log(num);

//変数の値が4であれば「大当たりです」という文字列を出力する
if (num === 4) {
  console.log("大当たりです");
} else if(num === 3) {
  console.log("当たりです");
} else {
  console.log("はずれです");
}

//変数numの値を0～30までに拡大する
num = Math.floor(Math.random()*31);
console.log(num);

//10代ならば条件1が成立したと記述(10以上かつ19以下)
if(10 <= num && num <= 19) {
  console.log('条件1が成立しました');
} else {
  console.log('条件1は成立しませんでした。');
}

num = Math.floor(Math.random()*5);
console.log(num);

//変数numの値によって出力する文字列を切り替える
switch(num){
  case 2 :
    console.log('小吉');
    break ;
  case 3 :
    console.log('中吉');
    break ;
  case 4 :
    console.log('大吉');
    break;
  default :
    console.log('末吉');
    break;
}











