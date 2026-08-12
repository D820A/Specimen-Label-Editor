// クッキーを保存する関数
function setCookie(name, value, days) {
    let expires = "";
    if (days) {
        let date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000)); // 日数分後の日時を取得
        expires = "; expires=" + date.toUTCString(); // 有効期限をUTCフォーマットで設定
    }
    document.cookie = name + "=" + (value || "") + expires + "; path=/"; // クッキーに設定
}

// クッキーを取得する関数
function getCookie(name) {
    let nameEQ = name + "=";
    let ca = document.cookie.split(';'); // すべてのクッキーを取得して分割
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == ' ') c = c.substring(1, c.length); // 先頭のスペースを削除
        if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length); // 名前に一致するクッキーを返す
    }
    return null; // 見つからない場合はnullを返す
}