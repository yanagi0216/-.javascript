const sayDoodMorning = () =>{
  console.log('おはよう');
  console.log('こんにちは');
  console.log('おやすみ');
}

const sayGoodEvenig = () => {
  console.log('今日は終了');
  console.log('お疲れ様です。');
}

sayDoodMorning();

sayDoodMorning();

sayGoodEvenig();

//引数priceに送料を加算してその値を出力する関数を定義
const caluculateTotal = (price) => {
  console.log(price + 500 + "円");
}

//関数を呼び出しpriceに購入金額を引数として入れる
caluculateTotal(1200);

//引数を複数追加する場合（A,B）と表示する
const addTwoArguments =(price,shippingFee) => {
  console.log(price + shippingFee+"円");
}

addTwoArguments(1200,500);

const double = (num) => {
  return num *2 ;
}

console.log(double(30));

