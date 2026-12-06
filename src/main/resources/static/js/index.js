/**
 * 身体情報入力画面
 */

// 生年月日の上限を本日日付に設定
const today = new Date().toISOString().split('T')[0];
document.getElementById('birthYMD').max = today;