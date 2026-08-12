const synchronousBtn = document.getElementById("file-synchronous-btn");

function getSpreadSheetID(URL) {
    const matches = URL.match(/d\/(.+)\//);
    if (matches !== null) {
        return matches[1];
    } else {
        return null;
    }
}

// APIキーを設定
const apiKey = 'AIzaSyCDLlEaytTIcnPudgYz0GYIJAfxlGE13H0';

// データを取得する関数
async function getSpreadSheetData(sheetsID,callBack) {
    const sheetsUrl = `https://sheets.googleapis.com/v4/spreadsheets/${sheetsID}/values/A:F/?key=${apiKey}`;

    try {
    // Google Sheets APIを呼び出し
    const response = await fetch(sheetsUrl);
    const data = await response.json();

    // 取得したデータを表示
        callBack(data);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

document.getElementById("file-googlespreadsheet-url").oninput = (e) => {
    if (e.target.value === "") {
        synchronousBtn.innerHTML = "同期解除";
    } else {
        synchronousBtn.innerHTML = "同期する";
    }
}

synchronousBtn.onclick = () => {
    if (synchronousBtn.innerHTML !== "同期解除") {
        const spreadSheetID = getSpreadSheetID(document.getElementById("file-googlespreadsheet-url").value);
        if (spreadSheetID !== null) {
            // 現在のURLを取得
            let currentUrl = window.location.href;

            // もし既にクエリパラメータがある場合、追加する文字列を & でつなげる
            if (!currentUrl.includes(`googlespreadsheet=${spreadSheetID}`)) {
                if (currentUrl.includes('?')) {
                    currentUrl += `&googlespreadsheet=${spreadSheetID}`;
                } else {
                    currentUrl += `?googlespreadsheet=${spreadSheetID}`;
                }
            }

            location.href = currentUrl;
        } else {
            alert("URLが無効です。");
        }
    } else {
        // 現在のURLを取得
        let currentUrl = window.location.href;

        if (currentUrl.includes(`&googlespreadsheet=${spreadsheetIdfromQuery}`)) {
            currentUrl = currentUrl.replace(`&googlespreadsheet=${spreadsheetIdfromQuery}`, "");
        } else {
            currentUrl = currentUrl.replace(`?googlespreadsheet=${spreadsheetIdfromQuery}`, "");
        }

        location.href = currentUrl;
    }
}

// 現在のURLからクエリパラメータを取得
const urlParams = new URLSearchParams(window.location.search);
// googlespreadsheetキーの値を取得
const spreadsheetIdfromQuery = urlParams.get('googlespreadsheet');

let nowSheetData = "";

if (spreadsheetIdfromQuery) {
    synchronousStatus = true;
    synchronousBtn.innerHTML = "同期解除";

    const synchronous = () => {
        getSpreadSheetData(spreadsheetIdfromQuery, (data) => {
            if (nowSheetData !== data) {
                nowSheetData = data;
                var csv = '';
    
                for (var i = 0; i < data.values.length; i++) {
                    for (var j = 0; j < data.values[i].length; j++) {
                        data.values[i][j] = strEscape(data.values[i][j]);
                    }
    
                    csv += data.values[i].join(',') + '\r\n';
                }

                const csvFormatData = csvToJson(csv);

                console.log(data);
                
                DataManager.import(csvFormatData);
            }
        });
    }
    synchronous();

    // setInterval(synchronous, 3000);
}