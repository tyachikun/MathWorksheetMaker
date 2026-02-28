// プリント描画クラス
class WorksheetRenderer {
    constructor() {
        this.currentProblems = [];
        this.isAnswerMode = false;
        
        // ========================================
        // 統合設定パラメータ（Consolidated Configuration Parameters）
        // ========================================
        this.config = {
            // レイアウト設定（Layout Settings）
            layout: {
                // 基本計算用レイアウト（Basic Calculation Layout）
                basic: {
                    columns: 2,
                    gridGap: '15px',
                    problemPadding: '15px 0',
                    fontSize: '18px',
                    minHeight: '60px'
                },
                // 筆算用レイアウト（Vertical Calculation Layout）
                vertical: {
                    columns: 4,
                    gridGap: '15px',
                    problemPadding: '15px 0',
                    fontSize: '16px',
                    minHeight: '55px'
                },
                // 分数用レイアウト（Fraction Calculation Layout）
                fraction: {
                    columns: 2,
                    gridGap: '18px',
                    problemPadding: '18px 0',
                    fontSize: '18px',
                    minHeight: '65px'
                },
                // 共通設定（Common Settings）
                pageMargin: '15mm 10mm',
                minProblemHeight: '60px'
            },
            
            // フォントサイズ設定（Font Size Settings - レイアウト別に最適化）
            fontSize: {
                // 2列レイアウト用（基本計算・分数）
                count10: { 
                    count: 10, 
                    size: '22px', 
                    lineHeight: '1.8', 
                    minHeight: '70px',
                    gridGap: '20px',
                    problemPadding: '20px 0'
                },
                count20: { 
                    count: 20, 
                    size: '18px', 
                    lineHeight: '1.6', 
                    minHeight: '55px',
                    gridGap: '15px',
                    problemPadding: '15px 0'
                },
                count30: { 
                    count: 30, 
                    size: '16px', 
                    lineHeight: '1.4', 
                    minHeight: '45px',
                    gridGap: '12px',
                    problemPadding: '12px 0'
                },
                count40: { 
                    count: 40, 
                    size: '14px', 
                    lineHeight: '1.3', 
                    minHeight: '40px',
                    gridGap: '10px',
                    problemPadding: '10px 0'
                },
                // 4列レイアウト用（筆算）
                count12: { 
                    count: 12, 
                    size: '20px', 
                    lineHeight: '1.7', 
                    minHeight: '65px',
                    gridGap: '18px',
                    problemPadding: '18px 0'
                },
                count28: { 
                    count: 28, 
                    size: '16px', 
                    lineHeight: '1.4', 
                    minHeight: '45px',
                    gridGap: '12px',
                    problemPadding: '12px 0'
                },
                count32: { 
                    count: 32, 
                    size: '15px', 
                    lineHeight: '1.3', 
                    minHeight: '42px',
                    gridGap: '10px',
                    problemPadding: '10px 0'
                }
            },
            
            // ワークシートタイトル設定（Worksheet Title Settings）
            titles: {
                main: 'Math Worksheet / 計算プリント',
                problemTypes: {
                    basic: '計算',
                    written: '筆算',
                    fraction: '分数'
                },
                operations: {
                    addition: 'たしざん',
                    subtraction: 'ひきざん',
                    multiplication: 'かけざん',
                    division: 'わりざん',
                    mixed: '混合（たし・ひき）'
                }
            },
            
            // フィールドラベル設定（Field Label Settings）
            labels: {
                name: 'Name / 氏名:',
                date: 'Date / 日付:',
                time: 'Time / 時間:',
                problems: 'Problems / 問題数:',
                answerSuffix: '（解答）',
                compactAnswerSuffix: '（一覧）'
            },
            
            // 答えスペース設定（Answer Space Settings）
            answerSpace: {
                minWidth: '120px',
                width: '120px',
                height: '25px',
                borderWidth: '2px',
                marginLeft: '10px'
            },
            
            // 虫食い問題設定（Missing Number Problem Settings）
            blankProblem: {
                blankWidth: '80px',
                blankHeight: '22px',
                blankMargin: '0 3px',
                filledColor: '#dc2626',
                filledBackground: '#fef2f2'
            },
            
            // 筆算設定（Vertical Calculation Settings）
            writtenCalculation: {
                fontFamily: 'Courier New, monospace',
                fontSize: '16px',
                lineHeight: '1.2',
                answerLineHeight: '30px'
            },
            
            // 分数設定（Fraction Settings）
            fraction: {
                margin: '0 5px',
                padding: '2px 5px',
                borderWidth: '1px'
            },
            
            // 印刷設定（Print Settings）
            print: {
                fontSize: '12pt',
                problemFontSize: '16pt',
                numberFontSize: '16pt',
                margin: '15mm 10mm',
                gridGap: '10px'
            }
        };
    }

    // プリント描画メイン
    renderWorksheet(problems, settings, isAnswerMode = false) {
        this.currentProblems = problems;
        this.isAnswerMode = isAnswerMode;

        const worksheet = this.createWorksheetStructure(settings, isAnswerMode);
        const problemsContainer = worksheet.querySelector('.problems-grid');

        // グリッドレイアウト設定（問題タイプを渡す）
        this.setGridLayout(problemsContainer, problems.length, settings.problemType);

        // 縦方向の問題番号を計算
        const numberedProblems = this.calculateVerticalNumbering(problems, settings.problemType);

        // 問題描画
        numberedProblems.forEach((problem) => {
            const problemElement = this.createProblemElement(problem.data, problem.number, isAnswerMode);
            problemsContainer.appendChild(problemElement);
        });

        // モバイルでA4プレビューコンテナでラップ
        return this.wrapWithA4Preview(worksheet);
    }

    // 縦方向の問題番号を計算
    calculateVerticalNumbering(problems, problemType) {
        const columns = this.getColumnsForType(problemType);
        const totalProblems = problems.length;
        const rowsPerColumn = Math.ceil(totalProblems / columns);
        
        const gridArray = new Array(totalProblems);
        
        let problemNumber = 1;
        for (let col = 0; col < columns; col++) {
            for (let row = 0; row < rowsPerColumn; row++) {
                if (problemNumber <= totalProblems) {
                    const gridIndex = row * columns + col;
                    if (gridIndex < totalProblems) {
                        gridArray[gridIndex] = {
                            data: problems[problemNumber - 1],
                            number: problemNumber,
                            originalIndex: problemNumber - 1
                        };
                        problemNumber++;
                    }
                }
            }
        }
        
        return gridArray.filter(item => item !== undefined);
    }

    // 問題タイプ別の列数を取得
    getColumnsForType(problemType) {
        const columnMap = {
            'basic': 2,
            'fraction': 2,
            'written': 4
        };
        return columnMap[problemType] || 2;
    }

    // 複数シート描画
    renderMultipleSheets(sheets, settings, isAnswerMode = false) {
        const container = document.createElement('div');
        container.className = 'sheet-container';

        sheets.forEach(sheet => {
            const sheetDiv = document.createElement('div');
            sheetDiv.className = 'sheet-item';

            // シートヘッダー（印刷時は非表示）
            const header = document.createElement('div');
            header.className = 'sheet-header';
            header.textContent = `シート ${sheet.sheetNumber}`;
            sheetDiv.appendChild(header);

            // シート内容 - A4プレビューラップは個別シートに適用
            const worksheet = this.createWorksheetStructure(settings, isAnswerMode);
            const problemsContainer = worksheet.querySelector('.problems-grid');

            // グリッドレイアウト設定
            this.setGridLayout(problemsContainer, sheet.problems.length, settings.problemType);

            // 縦方向の問題番号を計算
            const numberedProblems = this.calculateVerticalNumbering(sheet.problems, settings.problemType);

            // 問題描画
            numberedProblems.forEach((problem) => {
                const problemElement = this.createProblemElement(problem.data, problem.number, isAnswerMode);
                problemsContainer.appendChild(problemElement);
            });

            // モバイルでA4プレビューコンテナでラップ
            const wrappedWorksheet = this.wrapWithA4Preview(worksheet);
            sheetDiv.appendChild(wrappedWorksheet);

            container.appendChild(sheetDiv);
        });

        return container;
    }

    // A4プレビューコンテナでラップ（モバイル対応）
    wrapWithA4Preview(worksheet) {
        // デスクトップ（769px以上）では通常のワークシートを返す
        if (window.innerWidth > 768) {
            return worksheet;
        }

        // モバイル（768px以下）ではA4プレビューコンテナでラップ
        const container = document.createElement('div');
        container.className = 'a4-preview-container';
        container.appendChild(worksheet);
        
        return container;
    }

    // 解答一覧シート作成
    renderCompactAnswerSheet(sheets, settings) {
        const container = document.createElement('div');
        container.className = 'compact-answer-sheet';

        // ヘッダー
        const header = document.createElement('div');
        header.className = 'worksheet-header';

        const title = document.createElement('div');
        title.className = 'worksheet-title';
        title.textContent = this.getWorksheetTitle(settings, true) + this.config.labels.compactAnswerSuffix;

        header.appendChild(title);
        container.appendChild(header);

        // 解答グリッド
        const answersGrid = document.createElement('div');
        answersGrid.className = 'compact-answers-grid';

        sheets.forEach(sheet => {
            const sheetAnswers = document.createElement('div');
            sheetAnswers.className = 'sheet-answers';

            const sheetTitle = document.createElement('h3');
            sheetTitle.textContent = `シート ${sheet.sheetNumber}`;
            sheetAnswers.appendChild(sheetTitle);

            const answerList = document.createElement('div');
            answerList.className = 'answer-list';

            // 縦方向の問題番号を計算して、正しい順序で解答を表示
            const numberedProblems = this.calculateVerticalNumbering(sheet.problems, settings.problemType);

            numberedProblems.forEach((item) => {
                const problem = item.data;
                const problemNumber = item.number;

                const answerItem = document.createElement('div');
                answerItem.className = 'answer-item';

                const numberSpan = document.createElement('span');
                numberSpan.className = 'answer-number';
                numberSpan.textContent = `${problemNumber}.`;

                const valueSpan = document.createElement('span');
                valueSpan.className = 'answer-value';

                if (problem.isBlank) {
                    valueSpan.textContent = problem.blankAnswer;
                } else {
                    valueSpan.textContent = problem.answer;
                }

                answerItem.appendChild(numberSpan);
                answerItem.appendChild(valueSpan);
                answerList.appendChild(answerItem);
            });

            sheetAnswers.appendChild(answerList);
            answersGrid.appendChild(sheetAnswers);
        });

        container.appendChild(answersGrid);
        return container;
    }

    // プリント構造作成
    createWorksheetStructure(settings, isAnswerMode) {
        const worksheet = document.createElement('div');
        worksheet.className = 'worksheet';

        // ヘッダー部分
        const header = document.createElement('div');
        header.className = 'worksheet-header';

        // タイトル行（タイトルと問題数）
        const titleRow = document.createElement('div');
        titleRow.className = 'title-row';

        const title = document.createElement('div');
        title.className = 'worksheet-title';
        title.textContent = this.config.titles.main;

        const problemCount = document.createElement('div');
        problemCount.className = 'problem-count';
        problemCount.textContent = `${this.config.labels.problems} ${settings.count}`;

        titleRow.appendChild(title);
        titleRow.appendChild(problemCount);

        // 情報行（名前と日付）
        const infoRow = document.createElement('div');
        infoRow.className = 'info-row';

        if (!isAnswerMode) {
            const nameField = document.createElement('div');
            nameField.className = 'info-field name-field';
            nameField.innerHTML = `${this.config.labels.name} <span class="underline"></span>`;

            const dateField = document.createElement('div');
            dateField.className = 'info-field date-field';
            dateField.innerHTML = `${this.config.labels.date} <span class="underline"></span>`;

            infoRow.appendChild(nameField);
            infoRow.appendChild(dateField);
        }

        header.appendChild(titleRow);
        header.appendChild(infoRow);

        // 問題エリア
        const problemsGrid = document.createElement('div');
        problemsGrid.className = 'problems-grid';

        // フッター（時間欄）
        const footer = document.createElement('div');
        footer.className = 'worksheet-footer';

        if (!isAnswerMode) {
            footer.innerHTML = `${this.config.labels.time} <span class="time-underline"></span>`;
        }

        worksheet.appendChild(header);
        worksheet.appendChild(problemsGrid);
        worksheet.appendChild(footer);

        return worksheet;
    }

    // プリントタイトル生成
    getWorksheetTitle(settings, isAnswerMode) {
        const typeName = this.config.titles.problemTypes[settings.problemType] || '計算';
        const operationName = this.config.titles.operations[settings.operation] || 'たしざん';
        const suffix = isAnswerMode ? this.config.labels.answerSuffix : '';
        return `${typeName}${operationName}${suffix}`;
    }

    // グリッドレイアウト設定（問題タイプ別に最適化）
    setGridLayout(container, problemCount, problemType = 'basic') {
        // 問題タイプに応じたクラス名を設定
        const typeClass = `${problemType}-type`;
        container.className = `problems-grid ${typeClass}`;

        // 問題数に応じてフォントサイズを調整
        this.adjustFontSizeByCount(container, problemCount);
    }

    // 問題要素作成
    createProblemElement(problem, number, isAnswerMode) {
        const problemDiv = document.createElement('div');
        problemDiv.className = 'problem-item';

        const numberSpan = document.createElement('span');
        numberSpan.className = 'problem-number';
        numberSpan.textContent = `(${number})`;

        problemDiv.appendChild(numberSpan);

        if (problem.type === 'written') {
            problemDiv.appendChild(this.createWrittenCalculation(problem, isAnswerMode));
        } else if (problem.type === 'fraction') {
            problemDiv.appendChild(this.createFractionProblem(problem, isAnswerMode));
        } else {
            problemDiv.appendChild(this.createBasicProblem(problem, isAnswerMode));
        }

        return problemDiv;
    }

    // 基本計算問題作成
    createBasicProblem(problem, isAnswerMode) {
        const container = document.createElement('div');
        container.className = 'basic-problem';

        if (problem.isBlank) {
            return this.createBlankProblem(problem, isAnswerMode);
        }

        const expression = document.createElement('span');
        expression.className = 'problem-expression';
        expression.textContent = problem.expression + ' =';

        const answerSpace = document.createElement('span');
        answerSpace.className = 'answer-space';

        if (isAnswerMode) {
            answerSpace.textContent = problem.answer;
            answerSpace.style.borderBottom = 'none';
            answerSpace.style.fontWeight = 'bold';
        }

        container.appendChild(expression);
        container.appendChild(answerSpace);

        return container;
    }

    // 虫食い問題作成
    createBlankProblem(problem, isAnswerMode) {
        const container = document.createElement('div');
        container.className = 'basic-problem';
        container.style.whiteSpace = 'nowrap';
        container.style.overflow = 'visible';

        // 式全体を一つのspanで作成（基本問題と同じ構造）
        const expression = document.createElement('span');
        expression.className = 'problem-expression';
        expression.style.whiteSpace = 'nowrap';

        // □を空欄スペースに置き換えて、= も含める
        const blankClass = isAnswerMode ? 'blank-space filled' : 'blank-space';
        const blankContent = isAnswerMode ? problem.blankAnswer : '';
        const expressionHTML = problem.expression.replace('□',
            `<span class="${blankClass}" style="min-width: 50px; height: ${this.config.blankProblem.blankHeight}; margin: ${this.config.blankProblem.blankMargin}; display: inline-block;">${blankContent}</span>`
        );

        expression.innerHTML = expressionHTML + ' =';

        // 答えのスペース（虫食い問題では常に答えを表示）
        const answerSpace = document.createElement('span');
        answerSpace.className = 'answer-space';
        answerSpace.style.whiteSpace = 'nowrap';

        // 虫食い問題では問題モードでも解答モードでも答えを表示
        answerSpace.textContent = problem.originalAnswer;

        if (isAnswerMode) {
            // 解答モード：通常の解答表示
            answerSpace.style.borderBottom = 'none';
            answerSpace.style.fontWeight = 'bold';
            answerSpace.style.color = this.config.blankProblem.filledColor;
        } else {
            // 問題モード：数値を表示（虫食い問題の特徴）
            answerSpace.style.borderBottom = 'none';
            answerSpace.style.fontWeight = 'bold';
            answerSpace.style.color = '#333';
        }

        answerSpace.style.marginLeft = this.config.answerSpace.marginLeft;
        answerSpace.style.minWidth = 'auto';
        answerSpace.style.display = 'inline-block';

        // 基本問題と同じ構造で要素を追加
        container.appendChild(expression);
        container.appendChild(answerSpace);

        return container;
    }

    // 筆算問題作成
    createWrittenCalculation(problem, isAnswerMode) {
        const container = document.createElement('div');
        container.className = 'written-calculation';

        const [num1, num2] = problem.operands;

        if (problem.operation === 'division') {
            return this.createLongDivision(problem, isAnswerMode);
        }

        // 縦書き筆算
        const operand1 = document.createElement('div');
        operand1.className = 'operand';
        operand1.textContent = num1.toString();

        const operatorLine = document.createElement('div');
        operatorLine.className = 'operator';
        const operatorSymbol = this.getOperatorSymbol(problem.operation);
        operatorLine.textContent = operatorSymbol + num2.toString();

        const answerLine = document.createElement('div');
        answerLine.className = 'answer-line';

        if (isAnswerMode) {
            answerLine.textContent = problem.answer;
            answerLine.style.textAlign = 'right';
            answerLine.style.paddingTop = '5px';
        }

        container.appendChild(operand1);
        container.appendChild(operatorLine);
        container.appendChild(answerLine);

        return container;
    }

    // 長除法作成
    createLongDivision(problem, isAnswerMode) {
        const container = document.createElement('div');
        container.className = 'long-division';

        const [dividend, divisor] = problem.operands;

        // わりざん（筆算）の形式で描画 - カーブ形式
        const wariDiv = document.createElement('div');
        wariDiv.className = 'wari';
        wariDiv.style.fontFamily = this.config.writtenCalculation.fontFamily;
        wariDiv.style.fontSize = this.config.writtenCalculation.fontSize;
        wariDiv.style.lineHeight = this.config.writtenCalculation.lineHeight;

        // 除数（わる数）
        const divisorSpan = document.createElement('span');
        divisorSpan.className = 'divisor';
        divisorSpan.textContent = divisor;

        // 被除数（わられる数）
        const dividendSpan = document.createElement('span');
        dividendSpan.className = 'dividend';
        dividendSpan.textContent = dividend;

        wariDiv.appendChild(divisorSpan);
        wariDiv.appendChild(dividendSpan);

        // 答えスペース
        const answerDiv = document.createElement('div');
        answerDiv.style.marginTop = '0.3em';
        answerDiv.style.textAlign = 'center';
        answerDiv.style.minWidth = '3em';
        answerDiv.style.paddingBottom = '0.2em';
        answerDiv.style.minHeight = '0.8em';
        answerDiv.style.fontWeight = 'bold';
        
        if (isAnswerMode) {
            answerDiv.textContent = problem.answer;
        }

        container.appendChild(wariDiv);
        container.appendChild(answerDiv);

        return container;
    }

    // 分数問題作成
    createFractionProblem(problem, isAnswerMode) {
        const container = document.createElement('div');
        container.className = 'fraction-problem';

        // 虫食い問題の場合
        if (problem.isBlank) {
            const expressionSpan = document.createElement('span');
            expressionSpan.className = 'problem-expression';
            expressionSpan.innerHTML = problem.expression.replace(/□/g, 
                `<span class="blank-space" style="min-width: 40px; height: 20px; margin: 0 3px; display: inline-block; border-bottom: none;"></span>`
            );

            const equals = document.createElement('span');
            equals.textContent = ' = ';
            equals.style.margin = '0 10px';

            const answerElement = document.createElement('span');
            answerElement.className = 'answer-space';
            answerElement.textContent = problem.blankAnswer;
            answerElement.style.borderBottom = 'none';
            answerElement.style.fontWeight = 'bold';
            answerElement.style.marginLeft = '10px';

            container.appendChild(expressionSpan);
            container.appendChild(equals);
            container.appendChild(answerElement);

            return container;
        }

        // 通常の分数問題
        const [frac1, frac2] = problem.operands;

        const frac1Element = this.createFractionElement(frac1);

        const operator = document.createElement('span');
        operator.textContent = ` ${this.getOperatorSymbol(problem.operation)} `;
        operator.style.margin = '0 10px';

        const frac2Element = this.createFractionElement(frac2);

        const equals = document.createElement('span');
        equals.textContent = ' = ';
        equals.style.margin = '0 10px';

        const answerElement = document.createElement('span');
        answerElement.className = 'answer-space';

        if (isAnswerMode) {
            if (problem.answer.includes('/')) {
                const [num, den] = problem.answer.split('/');
                answerElement.appendChild(this.createFractionElement({
                    numerator: parseInt(num),
                    denominator: parseInt(den)
                }));
            } else {
                answerElement.textContent = problem.answer;
            }
            answerElement.style.borderBottom = 'none';
        } else {
            answerElement.style.display = 'inline-block';
            answerElement.style.width = '60px';
            answerElement.style.height = '40px';
            answerElement.style.verticalAlign = 'middle';
        }

        container.appendChild(frac1Element);
        container.appendChild(operator);
        container.appendChild(frac2Element);
        container.appendChild(equals);
        container.appendChild(answerElement);

        return container;
    }

    // 分数要素作成
    createFractionElement(fraction) {
        const fractionDiv = document.createElement('div');
        fractionDiv.className = 'fraction';

        const numerator = document.createElement('div');
        numerator.className = 'numerator';
        numerator.textContent = fraction.numerator;

        const denominator = document.createElement('div');
        denominator.className = 'denominator';
        denominator.textContent = fraction.denominator;

        fractionDiv.appendChild(numerator);
        fractionDiv.appendChild(denominator);

        return fractionDiv;
    }

    // 演算子記号取得
    getOperatorSymbol(operation) {
        const symbols = {
            addition: '+',
            subtraction: '-',
            multiplication: '×',
            division: '÷'
        };
        return symbols[operation] || '+';
    }

    // 印刷用スタイル適用
    applyPrintStyles() {
        const problemsGrids = document.querySelectorAll('.problems-grid');
        problemsGrids.forEach(grid => {
            const classList = Array.from(grid.classList);
            const gridClass = classList.find(cls => cls.startsWith('grid-'));
            if (gridClass) {
                grid.classList.remove(gridClass);
                setTimeout(() => {
                    grid.classList.add(gridClass);
                }, 10);
            }
        });

        const printStyles = `
            @media print {
                .problems-grid {
                    display: grid !important;
                    grid-gap: 10px !important;
                }
                .problem-item {
                    break-inside: avoid !important;
                    page-break-inside: avoid !important;
                }
            }
        `;

        const existingPrintStyle = document.getElementById('dynamic-print-styles');
        if (existingPrintStyle) {
            existingPrintStyle.remove();
        }

        const styleSheet = document.createElement('style');
        styleSheet.id = 'dynamic-print-styles';
        styleSheet.textContent = printStyles;
        document.head.appendChild(styleSheet);
    }

    // フォントサイズ自動調整（A4サイズ対応）
    adjustFontSizeByCount(container, problemCount) {
        // 問題数に応じた設定を選択
        let selectedConfig;
        
        // 問題数に対応する設定を選択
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
            selectedConfig = this.config.fontSize[configKey];
        } else {
            // デフォルト設定（20問用）
            selectedConfig = this.config.fontSize.count20;
        }

        // 動的CSSクラスを作成して適用
        this.applyDynamicFontSize(container, selectedConfig, problemCount);
    }

    // 動的フォントサイズ適用
    applyDynamicFontSize(container, config, problemCount) {
        // 既存の動的スタイルを削除
        const existingStyle = document.getElementById('dynamic-font-styles');
        if (existingStyle) {
            existingStyle.remove();
        }

        // 一意のクラス名を生成
        const className = `font-size-${problemCount}`;
        container.classList.add(className);

        // 動的CSSを作成（フォントサイズ + 問題間マージン）
        const dynamicStyles = `
            .${className} {
                font-size: ${config.size} !important;
                line-height: ${config.lineHeight} !important;
                gap: ${config.gridGap} !important;
            }
            
            .${className} .problem-item {
                font-size: ${config.size} !important;
                min-height: ${config.minHeight} !important;
                padding: ${config.problemPadding} !important;
            }
            
            .${className} .problem-number {
                font-size: ${config.size} !important;
            }
            
            .${className} .problem-expression {
                font-size: ${config.size} !important;
            }
            
            .${className} .written-calculation {
                font-size: ${config.size} !important;
            }
            
            /* 印刷時にも適用 */
            @media print {
                .${className} {
                    font-size: ${this.convertToPrintSize(config.size)} !important;
                    line-height: ${config.lineHeight} !important;
                    gap: ${this.convertToPrintSize(config.gridGap)} !important;
                }
                
                .${className} .problem-item {
                    font-size: ${this.convertToPrintSize(config.size)} !important;
                    min-height: ${this.convertToPrintSize(config.minHeight)} !important;
                    padding: ${this.convertToPrintPadding(config.problemPadding)} !important;
                }
                
                .${className} .problem-number {
                    font-size: ${this.convertToPrintSize(config.size)} !important;
                }
                
                .${className} .problem-expression {
                    font-size: ${this.convertToPrintSize(config.size)} !important;
                }
                
                .${className} .written-calculation {
                    font-size: ${this.convertToPrintSize(config.size)} !important;
                }
            }
        `;

        // スタイルシートを追加
        const styleSheet = document.createElement('style');
        styleSheet.id = 'dynamic-font-styles';
        styleSheet.textContent = dynamicStyles;
        document.head.appendChild(styleSheet);
    }

    // px単位をpt単位に変換（印刷用）
    convertToPrintSize(size) {
        if (typeof size === 'string' && size.includes('px')) {
            const pxValue = parseInt(size);
            const ptValue = Math.round(pxValue * 0.75); // 1px ≈ 0.75pt
            return `${ptValue}pt`;
        }
        return size;
    }

    // padding値を印刷用に変換
    convertToPrintPadding(padding) {
        if (typeof padding === 'string') {
            return padding.replace(/(\d+)px/g, (match, px) => {
                const ptValue = Math.round(parseInt(px) * 0.75);
                return `${ptValue}pt`;
            });
        }
        return padding;
    }

}