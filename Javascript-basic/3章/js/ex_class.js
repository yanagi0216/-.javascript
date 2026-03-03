//パーティに新たに仲間が加わる状況を想定する
//初期ステータスは固定、名前は変えることができる、「〇〇（名前）が加わりました！」とログを流す
//（仮）現状パーティを設定
const party = ["ナイン","セブン","エイト"];

//メンバーの初期設定を設計（クラスの定義）
class member {
  constructor(name,job){
    this.name = name ;
    this.HP = 85 ;
    this.MP = 23 ;
    this.job = job ; 
  }
  //メソッドの定義：仲間が加わりました通知とパーティに入れる
  describe () {
    console.log(this.name+'が仲間になりました！');
    party.push(this.name);
  }
}

//新しいパーティメンバーを設定
let newMemberName = "イレブン";
let newMemberJob = "魔法使い";

//新しいパーティメンバーを加える
const newMember = new member(newMemberName,newMemberJob);
newMember.describe();


//確認用
console.log("※ここからは確認用");
console.log(party);
console.log(newMember);