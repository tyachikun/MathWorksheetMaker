# スタイル・レイアウト調整ガイド（応用編）

このドキュメントは、より高度なカスタマイズ方法を説明しています。
基本編（STYLE-LAYOUT-GUIDE.md）を読んだ後に参照してください。

## 📋 目次

1. [複合的なレイアウト調整](#複合的なレイアウト調整)
2. [問題タイプ別の詳細カスタマイズ](#問題タイプ別の詳細カスタマイズ)
3. [筆算・分数の特殊スタイル](#筆算分数の特殊スタイル)
4. [虫食い問題のカスタマイズ](#虫食い問題のカスタマイズ)
5. [複数シート対応](#複数シート対応)
6. [解答一覧のカスタマイズ](#解答一覧のカスタマイズ)
7. [パフォーマンス最適化](#パフォーマンス最適化)
8. [デバッグ方法](#デバッグ方法)

---

## 複合的なレイアウト調整

### 1. 複数の問題タイプを同時に表示する場合

**ファイル**: `styles/main.css` (行番号: 約700-800)

複数の問題タイプが混在する場合、各タイプに異なるスタイルを適用できます。

**実装例**:

```css
/* 基本計算と筆算が混在する場合 */
.problems-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
}

/* 基本計算の問題 */
.problem-item.basic-problem {
    font-size: 18px;
    min-height: 60px;
}

/* 筆算の問題 */
.problem-item.written-problem {
    font-size: 16px;
    min-height: 55px;
    grid-column: span 1;  /* 1列を占める */
}

/* 分数の問題 */
.problem-item.fraction-problem {
    font-size: 18px;
    min-height: 65px;
}
```

---

## 問題タイプ別の詳細カスタマイズ

### 2. 基本計算の詳細調整

**ファイル**: `styles/main.css` (行番号: 約700-730)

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

**カスタマイズ例1: 基本計算を3列にして、より多くの問題を表示**

```css
.worksheet {
    --basic-columns: 3;
    --basic-grid-gap: 12px;      /* 列が増えるので間隔を狭くする */
    --basic-font-size: 16px;     /* 文字を小さくする */
    --basic-min-height: 50px;    /* 高さを低くする */
}
```

**カスタマイズ例2: 基本計算を1列にして、大きく表示**

```css
.worksheet {
    --basic-columns: 1;
    --basic-grid-gap: 20px;      /* 間隔を広くする */
    --basic-font-size: 24px;     /* 文字を大きくする */
    --basic-min-height: 80px;    /* 高さを高くする */
}
```

### 3. 筆算の詳細調整

**ファイル**: `styles/main.css` (行番号: 約730-760)

```css
.problems-grid.written-type {
    grid-template-columns: repeat(var(--written-columns, 4), 1fr) !important;
    gap: var(--written-grid-gap, 15px) !important;
}

.problems-grid.written-type .problem-item {
    padding: var(--written-problem-padding, 15px 0) !important;
    min-height: var(--written-min-height, 55px) !important;
    font-size: var(--written-font-size, 16px) !important;
}
```

**カスタマイズ例1: 筆算を2列にして、大きく表示**

```css
.worksheet {
    --written-columns: 2;
    --written-grid-gap: 25px;    /* 間隔を広くする */
    --written-font-size: 18px;   /* 文字を大きくする */
    --written-min-height: 70px;  /* 高さを高くする */
}
```

**カスタマイズ例2: 筆算を5列にして、より多くの問題を表示**

```css
.worksheet {
    --written-columns: 5;
    --written-grid-gap: 10px;    /* 間隔を狭くする */
    --written-font-size: 14px;   /* 文字を小さくする */
    --written-min-height: 45px;  /* 高さを低くする */
}
```

### 4. 分数の詳細調整

**ファイル**: `styles/main.css` (行番号: 約710-740)

```css
.problems-grid.fraction-type {
    grid-template-columns: repeat(var(--fraction-columns, 2), 1fr) !important;
    gap: var(--fraction-grid-gap, 18px) !important;
}

.problems-grid.fraction-type .problem-item {
    padding: var(--fraction-problem-padding, 18px 0) !important;
    min-height: var(--fraction-min-height, 65px) !important;
    font-size: var(--fraction-font-size, 18px) !important;
}
```

**カスタマイズ例: 分数を3列にして、より多くの問題を表示**

```css
.worksheet {
    --fraction-columns: 3;
    --fraction-grid-gap: 15px;   /* 間隔を調整 */
    --fraction-font-size: 16px;  /* 文字を小さくする */
    --fraction-min-height: 55px; /* 高さを低くする */
}
```

---

## 筆算・分数の特殊スタイル

### 5. 筆算のスタイル詳細

**ファイル**: `styles/main.css` (行番号: 約800-830)

```css
.written-calculation {
    display: inline-block;
    text-align: right;
    margin: 10px;
    font-family: 'Courier New', monospace;  /* 等幅フォント */
}

.written-calculation .operand {
    display: block;
    padding: 2px 0;
}

.written-calculation .operator {
    border-bottom: 1px solid #333;
    padding: 2px 0;
}

.written-calculation .answer-line {
    height: 30px;
    margin-top: 5px;
}
```

**カスタマイズ例1: 筆算の線を太くする**

```css
.written-calculation .operator {
    border-bottom: 3px solid #333;  /* 1pxから3pxに変更 */
    padding: 3px 0;                 /* パディングも増やす */
}

.written-calculation .answer-line {
    height: 35px;  /* 30pxから35pxに変更 */
    margin-top: 8px;
}
```

**カスタマイズ例2: 筆算の線を色付けする**

```css
.written-calculation .operator {
    border-bottom: 2px solid #0000ff;  /* 青色に変更 */
}

.written-calculation .answer-line {
    border-bottom: 2px solid #ff0000;  /* 赤色に変更 */
}
```

**カスタマイズ例3: 筆算のマージンを調整**

```css
.written-calculation {
    margin: 5px;  /* 10pxから5pxに変更（コンパクト） */
}

/* または */

.written-calculation {
    margin: 15px;  /* 10pxから15pxに変更（ゆったり） */
}
```

### 6. 分数のスタイル詳細

**ファイル**: `styles/main.css` (行番号: 約830-850)

```css
.fraction {
    display: inline-block;
    text-align: center;
    vertical-align: middle;
    margin: 0 5px;
}

.fraction .numerator {
    display: block;
    border-bottom: 1px solid #333;
    padding: 2px 5px;
}

.fraction .denominator {
    display: block;
    padding: 2px 5px;
}
```

**カスタマイズ例1: 分数線を太くする**

```css
.fraction .numerator {
    border-bottom: 2px solid #333;  /* 1pxから2pxに変更 */
    padding: 3px 5px;               /* パディングを増やす */
}
```

**カスタマイズ例2: 分数線を色付けする**

```css
.fraction .numerator {
    border-bottom: 2px solid #0000ff;  /* 青色に変更 */
}
```

**カスタマイズ例3: 分数のマージンを調整**

```css
.fraction {
    margin: 0 8px;  /* 0 5pxから0 8pxに変更 */
}
```

---

## 虫食い問題のカスタマイズ

### 7. 虫食い問題の空欄スタイル

**ファイル**: `styles/main.css` (行番号: 約860-880)

```css
.blank-space {
    display: inline-block;
    border-bottom: none;
    min-width: 80px;
    height: 22px;
    margin: 0 3px;
    text-align: center;
    vertical-align: bottom;
    line-height: 20px;
}

.blank-space.filled {
    border-bottom: none;
    font-weight: bold;
    color: #dc2626;
    background-color: #fef2f2;
}
```

**カスタマイズ例1: 空欄に下線を表示**

```css
.blank-space {
    border-bottom: 2px solid #333;  /* 下線を追加 */
    min-width: 100px;               /* 幅を広くする */
    height: 25px;                   /* 高さを高くする */
}
```

**カスタマイズ例2: 空欄に背景色を付ける**

```css
.blank-space {
    background-color: #fffacd;      /* 薄い黄色 */
    border-bottom: 2px solid #ff0000;  /* 赤い下線 */
    min-width: 100px;
    height: 25px;
}
```

**カスタマイズ例3: 解答時の表示を変更**

```css
.blank-space.filled {
    color: #0000ff;                 /* 青色に変更 */
    background-color: #e0e0ff;      /* 薄い青色の背景 */
    font-weight: bold;
    border-radius: 3px;             /* 角を丸くする */
}
```

**カスタマイズ例4: 空欄を目立たせる**

```css
.blank-space {
    border: 2px dashed #ff0000;     /* 点線の枠 */
    background-color: #fff9e6;      /* 薄い黄色 */
    min-width: 120px;
    height: 28px;
    border-radius: 4px;
}
```

---

## 複数シート対応

### 8. 複数シートのスタイル

**ファイル**: `styles/main.css` (行番号: 約880-910)

```css
.sheet-container {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.sheet-item {
    border: 1px solid #ddd;
    border-radius: 8px;
    overflow: hidden;
}

.sheet-header {
    background-color: #f8f9fa;
    padding: 10px 15px;
    border-bottom: 1px solid #ddd;
    font-weight: bold;
    color: #495057;
}
```

**カスタマイズ例1: シート間の間隔を広くする**

```css
.sheet-container {
    gap: 30px;  /* 20pxから30pxに変更 */
}
```

**カスタマイズ例2: シートのヘッダーを目立たせる**

```css
.sheet-header {
    background-color: #2563eb;      /* 青色に変更 */
    color: white;                   /* 文字を白に */
    padding: 15px 20px;             /* パディングを増やす */
    font-size: 16px;                /* フォントサイズを大きくする */
}
```

**カスタマイズ例3: シートに影を付ける**

```css
.sheet-item {
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);  /* 影を追加 */
    border: none;                              /* 枠線を削除 */
}
```

---

## 解答一覧のカスタマイズ

### 9. 解答一覧のスタイル

**ファイル**: `styles/main.css` (行番号: 約910-950)

```css
.compact-answer-sheet {
    width: 100%;
    max-width: 210mm;
    margin: 0 auto;
    background: white;
    padding: 10mm;
    font-family: 'Times New Roman', serif;
}

.compact-answers-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 15px;
    margin-top: 20px;
}

.sheet-answers {
    border: 1px solid #ddd;
    padding: 10px;
    border-radius: 4px;
}

.answer-list {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 5px;
    font-size: 12px;
}
```

**カスタマイズ例1: 解答一覧を3列にする**

```css
.compact-answers-grid {
    grid-template-columns: repeat(3, 1fr);  /* auto-fitから3に変更 */
    gap: 20px;
}
```

**カスタマイズ例2: 解答一覧の背景色を変更**

```css
.sheet-answers {
    background-color: #f0f8ff;      /* 薄い青色 */
    border: 2px solid #2563eb;      /* 青い枠線 */
    padding: 15px;
    border-radius: 8px;
}
```

**カスタマイズ例3: 解答の列数を変更**

```css
.answer-list {
    grid-template-columns: repeat(3, 1fr);  /* 2列から3列に変更 */
    gap: 8px;
    font-size: 14px;  /* フォントサイズを大きくする */
}
```

---

## パフォーマンス最適化

### 10. CSSの最適化

**ファイル**: `styles/main.css`

**最適化例1: 不要な!importantを削除**

```css
/* 変更前 */
.problems-grid {
    display: grid !important;
    gap: var(--grid-gap, 15px) !important;
}

/* 変更後（特異性が高い場合は!importantは不要） */
.problems-grid {
    display: grid;
    gap: var(--grid-gap, 15px);
}
```

**最適化例2: 重複するスタイルを統合**

```css
/* 変更前 */
.problem-item {
    font-size: 18px;
}

.problems-grid.basic-type .problem-item {
    font-size: var(--basic-font-size, 18px) !important;
}

/* 変更後 */
.problem-item {
    font-size: var(--basic-font-size, 18px);
}
```

---

## デバッグ方法

### 11. ブラウザのデベロッパーツールを使用したデバッグ

**ステップ1: 要素の検査**

1. ブラウザで右クリック → 「検査」を選択
2. 問題のある要素をクリック
3. 「スタイル」タブで適用されているCSSを確認

**ステップ2: CSSの一時的な変更**

1. デベロッパーツールの「スタイル」タブで、CSSを直接編集
2. 変更がリアルタイムで反映される
3. 効果を確認してから、ファイルに反映

**ステップ3: コンソールでのJavaScript確認**

```javascript
// コンソールで実行
const renderer = new WorksheetRenderer();
console.log(renderer.config.fontSize);
// 出力: フォントサイズ設定オブジェクト
```

### 12. よくあるデバッグシナリオ

**シナリオ1: CSSが反映されない**

原因と対策:

```css
/* 原因1: 特異性が低い */
.problem-item { font-size: 18px; }
.problems-grid .problem-item { font-size: 16px; }  /* こちらが優先 */

/* 対策: より高い特異性を使用 */
.problems-grid.basic-type .problem-item { font-size: 18px; }
```

**シナリオ2: レイアウトが崩れている**

```css
/* デバッグ用: 要素の枠線を表示 */
* {
    border: 1px solid red !important;
}

/* 問題を特定したら削除 */
```

**シナリオ3: モバイルで表示が崩れている**

1. デベロッパーツールでモバイルビューに切り替え
2. ブレークポイント（768px、1024pxなど）を確認
3. メディアクエリの条件を調整

---

## まとめ

このドキュメントで説明した高度なカスタマイズ方法を使用することで、
より細かいレイアウト調整が可能になります。

修正時は必ず以下を確認してください：

- [ ] ブラウザのデベロッパーツールで確認
- [ ] 複数の問題数で動作確認
- [ ] 複数の問題タイプで動作確認
- [ ] モバイルでの表示確認
- [ ] 印刷プレビューで確認
- [ ] コンソールにエラーがないか確認

不明な点がある場合は、基本編（STYLE-LAYOUT-GUIDE.md）を参照してください。
