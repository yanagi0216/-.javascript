//オブジェクトの宣言と値の代入を行う
const personalData = {name: "侍太郎",age: 36, gender:"男性"};

//オブジェクトの値を出力する
console.log(personalData);

//ageというキーの値を出力・更新する
console.log(personalData.age);

personalData.age = 54 ;

//新しいプロパティを設定する
personalData.address = "東京都";

//更新されたオブジェクトを出力
console.log(personalData);