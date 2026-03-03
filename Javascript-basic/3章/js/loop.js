//変数０～４までのランダムな整数を代入する
let num = Math.floor(Math.random()*5);

//変数num（確認用）
console.log('最初の値は'+num+'です');

//変数numの値が0になるまで出力し続ける
while(num != 0){
  num = Math.floor(Math.random()*5);
  console.log('現状の値は'+num+'です');
}

//1～10までの数値を順番に出力する
for(let i = 1 ;i <= 10;i ++){
  console.log(i);
}