# スタイル・レイアウト調整ガイド

このドキュメントは、計算プリント作成ツールのスタイルとレイアウトを調整するための詳細ガイドです。
CSSの修正方法を具体的に説明しており、他の開発者が簡単にカスタマイズできるようにしています。

## 📋 目次

1. [全体構成](#全体構成)
2. [CSSの主要パラメータ](#cssの主要パラメータ)
3. [問題タイプ別レイアウト調整](#問題タイプ別レイアウト調整)
4. [フォントサイズの動的調整](#フォントサイズの動的調整)
5. [色・テーマのカスタマイズ](#色テーマのカスタマイズ)
6. [間隔・サイズの調整](#間隔サイズの調整)
7. [モバイル対応の調整](#モバイル対応の調整)
8. [印刷用スタイルの調整](#印刷用スタイルの調整)
9. [CSSでの動的スタイル適用](#cssでの動的スタイル適用)
10. [トラブルシューティング](#トラブルシューティング)

---

## 全体構成

### ファイル構成

```
styles/main.css          ← メインのスタイルシート（1500行以上）
js/worksheetRenderer.js  ← ワークシートのHTML生成とレイアウト管理
js/main.js               ← メインアプリケーション
index.html               ← HTMLの基本構造
```

### スタイル適用の流れ

1. **HTMLの読み込み** → `index.html`でCSSを読み込み
2. **JavaScriptの実行** → `worksheetRenderer.js`でレイアウト計算
3. **動的クラス付与** → 問題タイプに応じたクラスを追加
4. **CSSの適用** → クラスに基づいてスタイルが自動適用

---

## CSSの主要パラメータ

### 1. ワークシートの基本設定

**ファイル**: `styles/main.css` (行番号: 約600-650)

```css
.worksheet {
    width: 100%;
    max-width: 210mm;           /* A4用紙の幅 */
    min-height: 297mm;          /* A4用紙の高さ */
    padding: 15mm 10mm;         /* 用紙のマージン */
    font-family: 'Times New Roman', serif;
}
```

**調整方法**:

| パラメータ         | 現在値             | 効果        | 調整例                      |
| ------------- | --------------- | --------- | ------------------------ |
| `max-width`   | 210mm           | 用紙の幅      | 200mm（狭くする）、220mm（広くする）  |
| `min-height`  | 297mm           | 用紙の高さ     | 280mm（短くする）、310mm（長くする）  |
| `padding`     | 15mm 10mm       | 上下左右のマージン | 20mm 15mm（余白を増やす）        |
| `font-family` | Times New Roman | 基本フォント    | 'Arial', 'Courier New'など |

**修正例**:

```css
/* 用紙を少し小さくしたい場合 */
.worksheet {
    max-width: 200mm;
    min-height: 280mm;
}

/* マージンを大きくしたい場合 */
.worksheet {
    padding: 20mm 15mm;
}
```

---

## 問題タイプ別レイアウト調整

### 2. 基本計算のレイアウト

**ファイル**: `styles/main.css` (行番号: 約600-620)

```css
.worksheet {
    --basic-columns: 2;           /* 列数 */
    --basic-grid-gap: 15px;       /* 問題間の間隔 */
    --basic-problem-padding: 15px 0; /* 問題の上下余白 */
    --basic-font-size: 18px;      /* フォントサイズ */
    --basic-min-height: 60px;     /* 問題の最小高さ */
}
```

**調整方法**:

| パラメータ                     | 現在値    | 効果      | 調整例                     |
| ------------------------- | ------ | ------- | ----------------------- |
| `--basic-columns`         | 2      | 1行の列数   | 3（3列にする）、1（1列にする）       |
| `--basic-grid-gap`        | 15px   | 問題間の間隔  | 20px（広くする）、10px（狭くする）   |
| `--basic-problem-padding` | 15px 0 | 問題の上下余白 | 20px 0（余白を増やす）          |
| `--basic-font-size`       | 18px   | 文字サイズ   | 20px（大きくする）、16px（小さくする） |
| `--basic-min-height`      | 60px   | 問題の最小高さ | 70px（高くする）、50px（低くする）   |

**修正例**:

```css
/* 基本計算を3列にしたい場合 */
.worksheet {
    --basic-columns: 3;
    --basic-grid-gap: 12px;  /* 列が増えるので間隔を狭くする */
}

/* 基本計算の文字を大きくしたい場合 */
.worksheet {
    --basic-font-size: 20px;
    --basic-min-height: 70px;
}
```

**実装箇所**:

```css
.problems-grid.basic-type {
    grid-template-columns: repeat(var(--basic-columns, 2), 1fr) !important;
    gap: var(--basic-grid-gap, 15px) !important;
}

.problems-grid.basic-type .problem-item {
    padding: var(--basic-problem-padding, 15px 0) !important;
    min-height: var(--basic-min-height, 60px) !important;
    font-size: var(--basic-font-size, 18px) !important;
}
```

### 3. 筆算のレイアウト

**ファイル**: `styles/main.css` (行番号: 約620-640)

```css
.worksheet {
    --written-columns: 4;         /* 列数 */
    --written-grid-gap: 15px;     /* 問題間の間隔 */
    --written-problem-padding: 15px 0; /* 問題の上下余白 */
    --written-font-size: 16px;    /* フォントサイズ */
    --written-min-height: 55px;   /* 問題の最小高さ */
}
```

**調整方法**:

| パラメータ                  | 現在値  | 効果      | 調整例                     |
| ---------------------- | ---- | ------- | ----------------------- |
| `--written-columns`    | 4    | 1行の列数   | 3（3列にする）、5（5列にする）       |
| `--written-grid-gap`   | 15px | 問題間の間隔  | 20px（広くする）、10px（狭くする）   |
| `--written-font-size`  | 16px | 文字サイズ   | 18px（大きくする）、14px（小さくする） |
| `--written-min-height` | 55px | 問題の最小高さ | 65px（高くする）、45px（低くする）   |

**修正例**:

```css
/* 筆算を3列にしたい場合 */
.worksheet {
    --written-columns: 3;
    --written-grid-gap: 18px;  /* 列が減るので間隔を広くする */
}

/* 筆算の文字を小さくしたい場合 */
.worksheet {
    --written-font-size: 14px;
    --written-min-height: 50px;
}
```

### 4. 分数のレイアウト

**ファイル**: `styles/main.css` (行番号: 約610-620)

```css
.worksheet {
    --fraction-columns: 2;        /* 列数 */
    --fraction-grid-gap: 18px;    /* 問題間の間隔 */
    --fraction-problem-padding: 18px 0; /* 問題の上下余白 */
    --fraction-font-size: 18px;   /* フォントサイズ */
    --fraction-min-height: 65px;  /* 問題の最小高さ */
}
```

**調整方法**: 基本計算と同様です。

---

## フォントサイズの動的調整

### 5. JavaScriptでのフォントサイズ計算

**ファイル**: `js/worksheetRenderer.js` (行番号: 約200-300)

JavaScriptで問題数に応じて自動的にフォントサイズが計算されます。

```javascript
adjustFontSizeByCount(container, problemCount) {
    const configMap = {
        10: 'count10',
        12: 'count12',
        20: 'count20',
        28: 'count28',
        30: 'count30',
        32: 'count32',
        40: 'count40'
    };

    const configKey = configMap[problemCount];
    if (configKey && this.config.fontSize[configKey]) {
        const selectedConfig = this.config.fontSize[configKey];
        // フォントサイズを適用
    }
}
```

**調整方法**:

問題数ごとのフォントサイズを変更したい場合、`config.fontSize`内の該当する設定を修正します。

**修正例**:

```javascript
/* 20問の場合のフォントサイズを大きくしたい */
count20: { 
    count: 20, 
    size: '20px',      /* 18pxから20pxに変更 */
    lineHeight: '1.7', /* 1.6から1.7に変更 */
    minHeight: '60px'  /* 55pxから60pxに変更 */
}
```

**各パラメータの意味**:

| パラメータ        | 意味        | 調整例                         |
| ------------ | --------- | --------------------------- |
| `size`       | フォントサイズ   | '20px'（大きくする）、'12px'（小さくする） |
| `lineHeight` | 行の高さ（相対値） | 1.8（広くする）、1.2（狭くする）         |
| `minHeight`  | 問題の最小高さ   | '70px'（高くする）、'40px'（低くする）   |

---

## 色・テーマのカスタマイズ

### 6. メインカラーの変更

**ファイル**: `styles/main.css` (行番号: 約30-50)

```css
.header h1 {
    color: #2563eb;        /* ヘッダータイトル色（青） */
}

.btn-primary {
    background-color: #2563eb;  /* プライマリボタン色 */
}

.btn-secondary {
    background-color: #059669;  /* セカンダリボタン色（緑） */
}
```

**調整方法**:

| 要素               | 現在色        | 用途       | 変更例                      |
| ---------------- | ---------- | -------- | ------------------------ |
| `.header h1`     | #2563eb（青） | ヘッダータイトル | #dc2626（赤）、#7c3aed（紫）    |
| `.btn-primary`   | #2563eb（青） | メインボタン   | #059669（緑）、#f59e0b（オレンジ） |
| `.btn-secondary` | #059669（緑） | サブボタン    | #2563eb（青）、#dc2626（赤）    |

**修正例**:

```css
/* テーマを赤系に変更したい場合 */
.header h1 {
    color: #dc2626;
}

.btn-primary {
    background-color: #dc2626;
}

.btn-primary:hover {
    background-color: #b91c1c;  /* ホバー時の色も変更 */
}
```

### 7. 線・ボーダー色の変更

**ファイル**: `styles/main.css` (行番号: 約800-850)

```css
.underline {
    border-bottom: 1px solid #333;  /* 名前・日付欄の下線 */
}

.answer-space {
    border-bottom: 2px solid #333;  /* 答え欄の下線 */
}

.blank-space {
    border-bottom: 2px solid #333;  /* 虫食い問題の空欄 */
}
```

**調整方法**:

| 要素              | 現在色     | 用途     | 変更例                   |
| --------------- | ------- | ------ | --------------------- |
| `.underline`    | #333（黒） | 名前・日付欄 | #666（濃いグレー）、#000（真っ黒） |
| `.answer-space` | #333（黒） | 答え欄    | #0000ff（青）、#ff0000（赤） |
| `.blank-space`  | #333（黒） | 虫食い問題  | #0000ff（青）、#666（グレー）  |

**修正例**:

```css
/* 答え欄の下線を青にしたい場合 */
.answer-space {
    border-bottom: 2px solid #0000ff;
}

/* 虫食い問題の空欄を赤にしたい場合 */
.blank-space {
    border-bottom: 2px solid #ff0000;
}
```

---

## 間隔・サイズの調整

### 8. 問題間隔の調整

**ファイル**: `styles/main.css` (行番号: 約700-750)

```css
.problems-grid {
    gap: var(--grid-gap, 15px);  /* 問題間の間隔 */
    margin-top: 15px;            /* ヘッダーからの間隔 */
}

.problem-item {
    padding: var(--problem-padding, 15px 0);  /* 問題の上下余白 */
}
```

**調整方法**:

| パラメータ        | 現在値    | 効果        | 調整例                     |
| ------------ | ------ | --------- | ----------------------- |
| `gap`        | 15px   | 問題間の間隔    | 20px（広くする）、10px（狭くする）   |
| `margin-top` | 15px   | ヘッダーからの間隔 | 25px（広くする）、5px（狭くする）    |
| `padding`    | 15px 0 | 問題の上下余白   | 20px 0（増やす）、10px 0（減らす） |

**修正例**:

```css
/* 問題間隔を広くしたい場合 */
.problems-grid {
    gap: 20px;
    margin-top: 20px;
}

/* 問題の上下余白を増やしたい場合 */
.problem-item {
    padding: 20px 0;
}
```

### 9. 答え欄のサイズ調整

**ファイル**: `styles/main.css` (行番号: 約750-770)

```css
.answer-space {
    min-width: 120px;       /* 答え欄の最小幅 */
    width: 120px;           /* 答え欄の幅 */
    height: 25px;           /* 答え欄の高さ */
    margin-left: 10px;      /* 式からの間隔 */
}
```

**調整方法**:

| パラメータ         | 現在値   | 効果     | 調整例                     |
| ------------- | ----- | ------ | ----------------------- |
| `width`       | 120px | 答え欄の幅  | 150px（広くする）、100px（狭くする） |
| `height`      | 25px  | 答え欄の高さ | 30px（高くする）、20px（低くする）   |
| `margin-left` | 10px  | 式からの間隔 | 15px（広くする）、5px（狭くする）    |

**修正例**:

```css
/* 答え欄を大きくしたい場合 */
.answer-space {
    width: 150px;
    height: 30px;
    margin-left: 15px;
}

/* 答え欄を小さくしたい場合 */
.answer-space {
    width: 100px;
    height: 20px;
    margin-left: 5px;
}
```

---

## モバイル対応の調整

### 10. モバイル用レイアウト

**ファイル**: `styles/main.css` (行番号: 約1050-1200)

```css
@media (max-width: 768px) {
    .main-content {
        grid-template-columns: 1fr;  /* 1列レイアウト */
        gap: 15px;
    }

    .settings-panel {
        order: 2;  /* 設定パネルを下に */
    }

    .preview-area {
        order: 1;  /* プレビューを上に */
    }
}
```

**調整方法**:

| パラメータ                   | 現在値   | 効果       | 調整例                                 |
| ----------------------- | ----- | -------- | ----------------------------------- |
| `max-width`             | 768px | ブレークポイント | 800px（より大きい画面で適用）、700px（より小さい画面で適用） |
| `grid-template-columns` | 1fr   | 列数       | 2fr 1fr（比率を変更）                      |
| `gap`                   | 15px  | 要素間の間隔   | 20px（広くする）、10px（狭くする）               |

**修正例**:

```css
/* タブレット用のブレークポイントを追加したい場合 */
@media (max-width: 1024px) {
    .main-content {
        grid-template-columns: 300px 1fr;
        gap: 15px;
    }
}

/* モバイルの間隔を広くしたい場合 */
@media (max-width: 768px) {
    .main-content {
        gap: 20px;
    }
}
```

### 11. A4プレビューのモバイル表示

**ファイル**: `styles/main.css` (行番号: 約1150-1250)

```css
.a4-preview-container {
    width: 100%;
    max-width: calc(100vw - 50px);
    aspect-ratio: 210 / 297;  /* A4の縦横比 */
    background: white;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.a4-preview-container .worksheet {
    font-size: 2.2vw !important;  /* ビューポート幅に基づくフォントサイズ */
    padding: 2% !important;       /* パーセンテージでパディング */
}
```

**調整方法**:

| パラメータ       | 現在値                | 効果      | 調整例                        |
| ----------- | ------------------ | ------- | -------------------------- |
| `max-width` | calc(100vw - 50px) | 最大幅     | calc(100vw - 30px)（より広くする） |
| `font-size` | 2.2vw              | フォントサイズ | 2.5vw（大きくする）、2.0vw（小さくする）  |
| `padding`   | 2%                 | パディング   | 3%（増やす）、1%（減らす）            |

**修正例**:

```css
/* モバイルでのA4プレビューを大きくしたい場合 */
.a4-preview-container .worksheet {
    font-size: 2.5vw !important;
    padding: 3% !important;
}

/* モバイルでのA4プレビューを小さくしたい場合 */
.a4-preview-container .worksheet {
    font-size: 2.0vw !important;
    padding: 1.5% !important;
}
```

---

## 印刷用スタイルの調整

### 12. 印刷時のサイズ調整

**ファイル**: `styles/main.css` (行番号: 約950-1050)

```css
@media print {
    .worksheet {
        width: 210mm !important;        /* 印刷時の幅 */
        min-height: 277mm !important;   /* 印刷時の高さ */
        padding: 10mm 10mm !important;  /* 印刷時のマージン */
        page-break-after: always !important;  /* ページ区切り */
    }

    .problems-grid {
        gap: 10px !important;           /* 印刷時の問題間隔 */
    }
}
```

**調整方法**:

| パラメータ        | 現在値       | 効果       | 調整例                         |
| ------------ | --------- | -------- | --------------------------- |
| `width`      | 210mm     | 印刷時の幅    | 200mm（狭くする）、 220mm（広くする）    |
| `min-height` | 277mm     | 印刷時の高さ   | 280mm（長くする）、270mm（短くする）     |
| `padding`    | 10mm 10mm | 印刷時のマージン | 15mm 15mm（増やす）、5mm 5mm（減らす） |
| `gap`        | 10px      | 印刷時の問題間隔 | 15px（広くする）、5px（狭くする）        |

**修正例**:

```css
/* 印刷時のマージンを大きくしたい場合 */
@media print {
    .worksheet {
        padding: 15mm 15mm !important;
    }
}

/* 印刷時の問題間隔を広くしたい場合 */
@media print {
    .problems-grid {
        gap: 15px !important;
    }
}
```

### 13. 印刷時の問題タイプ別列数

**ファイル**: `styles/main.css` (行番号: 約1000-1020)

```css
@media print {
    .problems-grid.basic-type {
        grid-template-columns: repeat(var(--basic-columns, 2), 1fr) !important;
    }

    .problems-grid.written-type {
        grid-template-columns: repeat(var(--written-columns, 3), 1fr) !important;
    }
}
```

**注意**: 印刷時は筆算が3列に設定されています。これを変更したい場合：

**修正例**:

```css
/* 印刷時の筆算を4列にしたい場合 */
@media print {
    .problems-grid.written-type {
        grid-template-columns: repeat(4, 1fr) !important;
    }
}
```

---

## CSSでの動的スタイル適用

### 14. CSSカスタムプロパティの活用

**ファイル**: `styles/main.css`

CSSカスタムプロパティ（CSS変数）を使用することで、簡単にスタイルを変更できます。

```css
.worksheet {
    --basic-columns: 2;
    --basic-grid-gap: 15px;
    --basic-font-size: 18px;
    /* その他のプロパティ */
}

.problems-grid.basic-type {
    grid-template-columns: repeat(var(--basic-columns, 2), 1fr);
    gap: var(--basic-grid-gap, 15px);
}

.problems-grid.basic-type .problem-item {
    font-size: var(--basic-font-size, 18px);
}
```

**カスタマイズ例**:

新しいスタイルセットを作成したい場合：

```css
/* 小学1年生向けの大きなスタイル */
.worksheet.grade1 {
    --basic-columns: 2;
    --basic-grid-gap: 20px;
    --basic-font-size: 24px;
    --basic-min-height: 70px;
}

/* 高学年向けのコンパクトなスタイル */
.worksheet.grade6 {
    --basic-columns: 3;
    --basic-grid-gap: 10px;
    --basic-font-size: 14px;
    --basic-min-height: 40px;
}
```

---

## トラブルシューティング

### 15. よくある問題と解決方法

**問題1: 文字が重なっている**

原因: フォントサイズが大きすぎるか、行の高さが小さすぎる

解決方法:

```css
/* フォントサイズを小さくする */
.worksheet {
    --basic-font-size: 16px;  /* 18pxから16pxに変更 */
}

/* または行の高さを広くする */
.problem-item {
    line-height: 1.8;  /* 1.6から1.8に変更 */
}
```

**問題2: 問題が1ページに収まらない**

原因: 問題数が多すぎるか、間隔が広すぎる

解決方法:

```css
/* 問題間隔を狭くする */
.problems-grid {
    gap: 10px;  /* 15pxから10pxに変更 */
}

/* または列数を増やす */
.worksheet {
    --basic-columns: 3;  /* 2列から3列に変更 */
}
```

**問題3: モバイルで表示が崩れている**

原因: ブレークポイントが適切でない

解決方法:

```css
/* ブレークポイントを調整 */
@media (max-width: 800px) {  /* 768pxから800pxに変更 */
    .main-content {
        grid-template-columns: 1fr;
    }
}
```

**問題4: 印刷時に余白が多すぎる**

原因: パディングが大きすぎる

解決方法:

```css
@media print {
    .worksheet {
        padding: 5mm 5mm !important;  /* 10mm 10mmから5mm 5mmに変更 */
    }
}
```

**問題5: 虫食い問題の空欄が見えない**

原因: 背景色と文字色が同じ

解決方法:

```css
.blank-space {
    background-color: #fffacd;  /* 薄い黄色に変更 */
    border-bottom: 2px solid #ff0000;  /* 赤い下線を追加 */
}
```

---

## 実装チェックリスト

修正後は以下をチェックしてください：

- [ ] ブラウザで表示確認（デスクトップ）
- [ ] ブラウザで表示確認（モバイル）
- [ ] 印刷プレビューで確認
- [ ] 複数の問題数で確認
- [ ] 複数の問題タイプで確認
- [ ] コンソールにエラーがないか確認

---

## 参考資料

- **CSS変数（カスタムプロパティ）**: `--basic-columns`などの`--`で始まる変数
- **メディアクエリ**: `@media (max-width: 768px)`などの画面サイズ別スタイル
- **グリッドレイアウト**: `display: grid`と`grid-template-columns`
- **A4用紙サイズ**: 210mm × 297mm

---

このガイドを参考に、スタイルとレイアウトを自由にカスタマイズしてください。
不明な点がある場合は、CSSファイルのコメントを参照するか、JavaScriptのコンソールでエラーを確認してください。
