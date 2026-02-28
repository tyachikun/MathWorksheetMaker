# スタイル・レイアウト調整ガイド（実装例集）

このドキュメントは、よくあるカスタマイズ要望と、その実装方法を具体的に示しています。
コピー&ペーストで使用できる実装例を多数掲載しています。

## 📋 目次

1. [レイアウト別の実装例](#レイアウト別の実装例)
2. [色・テーマの実装例](#色テーマの実装例)
3. [フォントサイズの実装例](#フォントサイズの実装例)
4. [間隔・サイズの実装例](#間隔サイズの実装例)
5. [モバイル対応の実装例](#モバイル対応の実装例)
6. [印刷用の実装例](#印刷用の実装例)
7. [複合的なカスタマイズ例](#複合的なカスタマイズ例)

---

## レイアウト別の実装例

### 例1: 基本計算を3列にして、より多くの問題を表示

**要望**: 基本計算を3列にして、1ページにより多くの問題を表示したい

**修正ファイル**: `styles/main.css`

**修正内容**:

```css
/* 行番号: 約600-620 */
.worksheet {
    --basic-columns: 3;           /* 2から3に変更 */
    --basic-grid-gap: 12px;       /* 15pxから12pxに変更（列が増えるので狭くする） */
    --basic-problem-padding: 12px 0; /* 15px 0から12px 0に変更 */
    --basic-font-size: 16px;      /* 18pxから16pxに変更 */
    --basic-min-height: 50px;     /* 60pxから50pxに変更 */
}
```

**効果**:

- 基本計算が3列で表示される
- 1ページに30問程度表示可能（従来は20問）
- 文字サイズが小さくなるため、見やすさは若干低下

**確認方法**:

1. ブラウザで「基本計算」を選択
2. 問題数を「30問」に設定
3. 「プリント作成」をクリック
4. 3列で表示されることを確認

---

### 例2: 筆算を2列にして、大きく表示

**要望**: 筆算を2列にして、見やすく大きく表示したい

**修正ファイル**: `styles/main.css`

**修正内容**:

```css
/* 行番号: 約620-640 */
.worksheet {
    --written-columns: 2;         /* 4から2に変更 */
    --written-grid-gap: 25px;     /* 15pxから25pxに変更（列が減るので広くする） */
    --written-problem-padding: 20px 0; /* 15px 0から20px 0に変更 */
    --written-font-size: 18px;    /* 16pxから18pxに変更 */
    --written-min-height: 70px;   /* 55pxから70pxに変更 */
}
```

**効果**:

- 筆算が2列で表示される
- 文字が大きく見やすい
- 1ページに12問程度表示可能（従来は20問）

**確認方法**:

1. ブラウザで「筆算」を選択
2. 問題数を「12問」に設定
3. 「プリント作成」をクリック
4. 2列で大きく表示されることを確認

---

### 例3: 分数を3列にして、コンパクト表示

**要望**: 分数を3列にして、1ページにより多くの問題を表示したい

**修正ファイル**: `styles/main.css`

**修正内容**:

```css
/* 行番号: 約610-620 */
.worksheet {
    --fraction-columns: 3;        /* 2から3に変更 */
    --fraction-grid-gap: 12px;    /* 18pxから12pxに変更 */
    --fraction-problem-padding: 12px 0; /* 18px 0から12px 0に変更 */
    --fraction-font-size: 14px;   /* 18pxから14pxに変更 */
    --fraction-min-height: 50px;  /* 65pxから50pxに変更 */
}
```

**効果**:

- 分数が3列で表示される
- 1ページに30問程度表示可能（従来は20問）
- 文字が小さくなるため、見やすさは若干低下

---

## 色・テーマの実装例

### 例4: テーマを赤系に変更

**要望**: アプリケーションのテーマを赤系に変更したい

**修正ファイル**: `styles/main.css`

**修正内容**:

```css
/* 行番号: 約30-50 */
.header h1 {
    color: #dc2626;  /* #2563ebから#dc2626に変更（青→赤） */
}

.btn-primary {
    background-color: #dc2626;  /* #2563ebから#dc2626に変更 */
}

.btn-primary:hover {
    background-color: #b91c1c;  /* #1d4ed8から#b91c1cに変更 */
}

.btn-secondary {
    background-color: #f59e0b;  /* #059669から#f59e0bに変更（緑→オレンジ） */
}

.btn-secondary:hover {
    background-color: #d97706;  /* #047857から#d97706に変更 */
}
```

**効果**:

- ヘッダーが赤色になる
- ボタンが赤色になる
- ホバー時の色も赤系に統一される

**確認方法**:

1. ブラウザをリロード
2. ヘッダーとボタンが赤色になっていることを確認

---

### 例5: テーマを紫系に変更

**要望**: アプリケーションのテーマを紫系に変更したい

**修正ファイル**: `styles/main.css`

**修正内容**:

```css
/* 行番号: 約30-50 */
.header h1 {
    color: #7c3aed;  /* 紫色 */
}

.btn-primary {
    background-color: #7c3aed;
}

.btn-primary:hover {
    background-color: #6d28d9;
}

.btn-secondary {
    background-color: #8b5cf6;  /* 薄い紫 */
}

.btn-secondary:hover {
    background-color: #7c3aed;
}
```

**効果**:

- テーマが紫系に統一される
- 高級感のある印象になる

---

### 例6: 答え欄の下線を青色に変更

**要望**: 答え欄の下線を青色にして、目立たせたい

**修正ファイル**: `styles/main.css`

**修正内容**:

```css
/* 行番号: 約750-770 */
.answer-space {
    border-bottom: 2px solid #0000ff;  /* #333から#0000ffに変更（黒→青） */
}

/* 虫食い問題の答えスペース */
.basic-problem .answer-space {
    border-bottom: 2px solid #0000ff;
}
```

**効果**:

- 答え欄の下線が青色になる
- 答え欄が目立つようになる

---

## フォントサイズの実装例

### 例7: 全体的に文字を大きくする

**要望**: 全体的に文字を大きくして、見やすくしたい

**修正ファイル**: `styles/main.css`

**修正内容**:

```css
/* 行番号: 約600-650 */
.worksheet {
    --basic-columns: 2;
    --basic-grid-gap: 15px;
    --basic-problem-padding: 15px 0;
    --basic-font-size: 20px;      /* 18pxから20pxに変更 */
    --basic-min-height: 70px;     /* 60pxから70pxに変更 */

    --written-columns: 4;
    --written-grid-gap: 15px;
    --written-problem-padding: 15px 0;
    --written-font-size: 18px;    /* 16pxから18pxに変更 */
    --written-min-height: 65px;   /* 55pxから65pxに変更 */

    --fraction-columns: 2;
    --fraction-grid-gap: 18px;
    --fraction-problem-padding: 18px 0;
    --fraction-font-size: 20px;   /* 18pxから20pxに変更 */
    --fraction-min-height: 75px;  /* 65pxから75pxに変更 */
}
```

**効果**:

- 全ての問題タイプで文字が大きくなる
- 見やすくなるが、1ページに収まる問題数が減る可能性がある

---

### 例8: 全体的に文字を小さくする

**要望**: 全体的に文字を小さくして、より多くの問題を表示したい

**修正ファイル**: `styles/main.css`

**修正内容**:

```css
/* 行番号: 約600-650 */
.worksheet {
    --basic-columns: 2;
    --basic-grid-gap: 15px;
    --basic-problem-padding: 15px 0;
    --basic-font-size: 14px;      /* 18pxから14pxに変更 */
    --basic-min-height: 45px;     /* 60pxから45pxに変更 */

    --written-columns: 4;
    --written-grid-gap: 15px;
    --written-problem-padding: 15px 0;
    --written-font-size: 12px;    /* 16pxから12pxに変更 */
    --written-min-height: 40px;   /* 55pxから40pxに変更 */

    --fraction-columns: 2;
    --fraction-grid-gap: 18px;
    --fraction-problem-padding: 18px 0;
    --fraction-font-size: 14px;   /* 18pxから14pxに変更 */
    --fraction-min-height: 50px;  /* 65pxから50pxに変更 */
}
```

**効果**:

- 全ての問題タイプで文字が小さくなる
- より多くの問題を1ページに表示できる
- 見やすさは低下する可能性がある

---

## 間隔・サイズの実装例

### 例9: 問題間隔を広くする

**要望**: 問題間隔を広くして、ゆったりした印象にしたい

**修正ファイル**: `styles/main.css`

**修正内容**:

```css
/* 行番号: 約700-750 */
.worksheet {
    --basic-grid-gap: 20px;       /* 15pxから20pxに変更 */
    --fraction-grid-gap: 25px;    /* 18pxから25pxに変更 */
    --written-grid-gap: 20px;     /* 15pxから20pxに変更 */
}

.problems-grid {
    gap: var(--grid-gap, 20px);   /* 15pxから20pxに変更 */
    margin-top: 20px;             /* 15pxから20pxに変更 */
}
```

**効果**:

- 問題間隔が広くなる
- ゆったりした印象になる
- 1ページに収まる問題数が減る可能性がある

---

### 例10: 問題間隔を狭くする

**要望**: 問題間隔を狭くして、より多くの問題を表示したい

**修正ファイル**: `styles/main.css`

**修正内容**:

```css
/* 行番号: 約700-750 */
.worksheet {
    --basic-grid-gap: 10px;       /* 15pxから10pxに変更 */
    --fraction-grid-gap: 12px;    /* 18pxから12pxに変更 */
    --written-grid-gap: 10px;     /* 15pxから10pxに変更 */
}

.problems-grid {
    gap: var(--grid-gap, 10px);   /* 15pxから10pxに変更 */
    margin-top: 10px;             /* 15pxから10pxに変更 */
}
```

**効果**:

- 問題間隔が狭くなる
- より多くの問題を1ページに表示できる
- 窮屈な印象になる可能性がある

---

### 例11: 答え欄を大きくする

**要望**: 答え欄を大きくして、書きやすくしたい

**修正ファイル**: `styles/main.css`

**修正内容**:

```css
/* 行番号: 約750-770 */
.answer-space {
    min-width: 150px;      /* 120pxから150pxに変更 */
    width: 150px;          /* 120pxから150pxに変更 */
    height: 35px;          /* 25pxから35pxに変更 */
    margin-left: 15px;     /* 10pxから15pxに変更 */
}

/* 虫食い問題の答えスペース */
.basic-problem .answer-space {
    min-width: 150px;
    width: 150px;
    height: 35px;
    margin-left: 15px;
}
```

**効果**:

- 答え欄が大きくなる
- 書きやすくなる
- 1ページに収まる問題数が減る可能性がある

---

## モバイル対応の実装例

### 例12: モバイルのブレークポイントを変更

**要望**: タブレットでも1列レイアウトにしたい

**修正ファイル**: `styles/main.css`

**修正内容**:

```css
/* 行番号: 約1050-1100 */
/* 変更前 */
@media (max-width: 768px) {
    .main-content {
        grid-template-columns: 1fr;
    }
}

/* 変更後 */
@media (max-width: 1024px) {  /* 768pxから1024pxに変更 */
    .main-content {
        grid-template-columns: 1fr;
    }
}
```

**効果**:

- 1024px以下の画面で1列レイアウトになる
- より大きな画面でも1列レイアウトになる

---

### 例13: モバイルのフォントサイズを調整

**要望**: モバイルでのフォントサイズを大きくしたい

**修正ファイル**: `styles/main.css`

**修正内容**:

```css
/* 行番号: 約1150-1250 */
.a4-preview-container .worksheet {
    font-size: 2.5vw !important;  /* 2.2vwから2.5vwに変更 */
    padding: 3% !important;       /* 2%から3%に変更 */
}

.a4-preview-container .problem-item {
    font-size: 1.0em !important;  /* 0.9emから1.0emに変更 */
}
```

**効果**:

- モバイルでのフォントサイズが大きくなる
- 見やすくなる

---

## 印刷用の実装例

### 例14: 印刷時のマージンを大きくする

**要望**: 印刷時のマージンを大きくして、余白を増やしたい

**修正ファイル**: `styles/main.css`

**修正内容**:

```css
/* 行番号: 約950-1050 */
@media print {
    .worksheet {
        padding: 20mm 15mm !important;  /* 10mm 10mmから20mm 15mmに変更 */
    }
}
```

**効果**:

- 印刷時の余白が増える
- 用紙の端に近い部分が印刷されなくなる

---

### 例15: 印刷時の問題間隔を広くする

**要望**: 印刷時の問題間隔を広くしたい

**修正ファイル**: `styles/main.css`

**修正内容**:

```css
/* 行番号: 約1000-1020 */
@media print {
    .problems-grid {
        gap: 15px !important;  /* 10pxから15pxに変更 */
    }
}
```

**効果**:

- 印刷時の問題間隔が広くなる
- 1ページに収まる問題数が減る可能性がある

---

## 複合的なカスタマイズ例

### 例16: 小学1年生向けの大きな文字設定

**要望**: 小学1年生向けに、全体的に大きく見やすくしたい

**修正ファイル**: `styles/main.css`

**修正内容**:

```css
/* 行番号: 約600-650 */
.worksheet {
    --basic-columns: 2;
    --basic-grid-gap: 20px;
    --basic-problem-padding: 20px 0;
    --basic-font-size: 24px;      /* 大きくする */
    --basic-min-height: 80px;

    --written-columns: 2;
    --written-grid-gap: 25px;
    --written-problem-padding: 20px 0;
    --written-font-size: 20px;    /* 大きくする */
    --written-min-height: 75px;

    --fraction-columns: 2;
    --fraction-grid-gap: 25px;
    --fraction-problem-padding: 20px 0;
    --fraction-font-size: 24px;   /* 大きくする */
    --fraction-min-height: 80px;
}

.problems-grid {
    gap: 20px;
    margin-top: 20px;
}

.answer-space {
    min-width: 150px;
    width: 150px;
    height: 35px;
    margin-left: 15px;
}
```

**効果**:

- 全体的に大きく見やすい
- 小学1年生でも読みやすい
- 1ページに収まる問題数は少なくなる（10問程度）

---

### 例17: 高学年向けのコンパクト設定

**要望**: 高学年向けに、コンパクトで多くの問題を表示したい

**修正ファイル**: `styles/main.css`

**修正内容**:

```css
/* 行番号: 約600-650 */
.worksheet {
    --basic-columns: 3;
    --basic-grid-gap: 10px;
    --basic-problem-padding: 10px 0;
    --basic-font-size: 12px;      /* 小さくする */
    --basic-min-height: 35px;

    --written-columns: 5;
    --written-grid-gap: 10px;
    --written-problem-padding: 10px 0;
    --written-font-size: 11px;    /* 小さくする */
    --written-min-height: 32px;

    --fraction-columns: 3;
    --fraction-grid-gap: 10px;
    --fraction-problem-padding: 10px 0;
    --fraction-font-size: 12px;   /* 小さくする */
    --fraction-min-height: 35px;
}

.problems-grid {
    gap: 10px;
    margin-top: 10px;
}

.answer-space {
    min-width: 100px;
    width: 100px;
    height: 20px;
    margin-left: 8px;
}
```

**効果**:

- コンパクトで多くの問題を表示
- 高学年向けの設定
- 1ページに40問以上表示可能

---

### 例18: 印刷用の最適化設定

**要望**: 印刷時に最適な見た目になるようにしたい

**修正ファイル**: `styles/main.css`

**修正内容**:

```css
/* 行番号: 約950-1050 */
@media print {
    .worksheet {
        width: 210mm !important;
        min-height: 277mm !important;
        padding: 12mm 12mm !important;
        page-break-after: always !important;
    }

    .problems-grid {
        gap: 12px !important;
        margin-top: 15px !important;
    }

    .problem-item {
        padding: 10px 0 !important;
        break-inside: avoid !important;
    }

    .answer-space {
        min-width: 110px !important;
        width: 110px !important;
        height: 22px !important;
        margin-left: 10px !important;
    }
}
```

**効果**:

- 印刷時に最適な見た目になる
- 問題が分割されない
- 用紙を効率的に使用

---

## 実装時のチェックリスト

各例を実装する際は、以下をチェックしてください：

- [ ] 修正ファイルを確認（CSS）
- [ ] 修正内容をコピー&ペースト
- [ ] ブラウザをリロード
- [ ] デスクトップで表示確認
- [ ] モバイルで表示確認
- [ ] 印刷プレビューで確認
- [ ] 複数の問題数で確認
- [ ] 複数の問題タイプで確認
- [ ] コンソールにエラーがないか確認

---

## トラブル時の対応

**修正が反映されない場合**:

1. ブラウザのキャッシュをクリア（Ctrl+Shift+Delete）
2. ブラウザをリロード（F5）
3. デベロッパーツールで修正内容を確認

**予期しない表示になった場合**:

1. デベロッパーツールで要素を検査
2. 適用されているCSSを確認
3. 修正内容を見直す

**複数の修正を組み合わせたい場合**:

1. 各例を参考に修正内容を組み合わせる
2. 修正後に必ず表示確認
3. 問題があれば、1つずつ修正を戻す

---

このドキュメントの例を参考に、自由にカスタマイズしてください。
不明な点がある場合は、基本編（STYLE-LAYOUT-GUIDE.md）または応用編（STYLE-LAYOUT-ADVANCED.md）を参照してください。
