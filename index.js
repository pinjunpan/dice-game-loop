// 設計變數
let tigerWinCount = 0
let bearWinCount = 0

const finalTigerWinMsg = '最終冠軍：虎哥'
const finalBearWinMsg = '最終冠軍：熊弟'
const drawMsg = '最終兩人平手'

// 跑 10 局
// 輪流擲骰子
// 計算當局輸贏，並輸出結果  
for (let i = 1; i <= 10; i++) {

  //隨機擲出的點數
  const tiger = Math.floor(Math.random() * 6) + 1
  const bear = Math.floor(Math.random() * 6) + 1

  //比較點數大小，判斷輸出結果
  if (tiger > bear) {
    console.log(`第 ${i} 局 | 虎哥 ${tiger} 點 VS 熊弟 ${bear} 點 | 本局虎哥獲勝`)
    tigerWinCount++   //虎哥的勝場數+1
  } else if (bear > tiger) {
    console.log(`第 ${i} 局 | 虎哥 ${tiger} 點 VS 熊弟 ${bear} 點 | 本局熊弟獲勝`)
    bearWinCount++   //熊弟的勝場數+1
  } else {
    console.log(`第 ${i} 局 | 虎哥 ${tiger} 點 VS 熊弟 ${bear} 點 | 本局平局`)
  }
}

// 輸出摘要
console.log('--- 結果 ---')
console.log(`虎哥贏 ${tigerWinCount} 局`)
console.log(`熊弟贏 ${bearWinCount} 局`)

function getResult(tigerWinCount, bearWinCount) {
  // 宣布最終勝利者
  if (tigerWinCount > bearWinCount) {
    console.log(finalTigerWinMsg)
  } else if (bearWinCount > tigerWinCount) {
    console.log(finalBearWinMsg)
  } else {
    console.log(drawMsg)
  }
}

getResult(tigerWinCount, bearWinCount)
