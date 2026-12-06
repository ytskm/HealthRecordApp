/**
 * 身体情報入力画面
 */

// 生年月日の上限を本日日付に設定
function setBirthDateValidation(){

    // システム日付を取得
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const date = String(today.getDate()).padStart(2, '0');

    // yyyy-mm-dd形式に変換しmaxにセット
    document.getElementById('birthYMD').max =
        `${year}-${month}-${date}`;
}

setBirthDateValidation();