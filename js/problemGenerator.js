// 問題生成クラス
class ProblemGenerator {
    constructor() {
        this.generatedProblems = new Set();
        
        // Initialize NumberRangeGenerator / NumberRangeGeneratorを初期化
        this.numberRangeGenerator = new NumberRangeGenerator();
        
        // Initialize MixedOperationGenerator / MixedOperationGeneratorを初期化
        this.mixedOperationGenerator = new MixedOperationGenerator(this.numberRangeGenerator);
        
        // ========================================
        // 統合設定パラメータ（Consolidated Configuration Parameters）
        // ========================================
        this.config = {
            // 数値生成設定（Number Generation Settings）
            numbers: {
                maxAttempts: 100,           // 条件に合う問題生成の最大試行回数
                defaultDigits1: 2,          // デフォルトの1つ目の数の桁数
                defaultDigits2: 2           // デフォルトの2つ目の数の桁数
            },
            
            // 演算子記号設定（Operator Symbol Settings）
            operators: {
                addition: '+',
                subtraction: '-',
                multiplication: '×',
                division: '÷'
            },
            
            // 混合演算設定（Mixed Operation Settings）
            mixedOperation: {
                enabled: true,              // 混合演算モードを有効化
                operations: ['addition', 'subtraction'], // 混合する演算
                randomDistribution: true    // ランダム分散
            },
            
            // 分数設定（Fraction Settings）
            fractions: {
                minDenominator: 2,          // 分母の最小値
                maxDenominator: 10,         // 分母の最大値
                allowImproperFractions: false, // 仮分数を許可するか
                autoSimplify: true          // 自動約分するか
            },
            
            // わりざん設定（Division Settings）
            division: {
                remainderText: 'あまり',    // あまりの表示テキスト
                allowZeroRemainder: true,   // あまり0を許可するか
                maxRemainder: null          // 最大あまり（nullの場合は除数-1）
            },
            
            // 虫食い問題設定（Missing Number Problem Settings）
            blankProblem: {
                blankSymbol: '□',           // 空欄記号
                allowAnswerBlank: false,    // 答えを空欄にするか（現在は第1項・第2項のみ）
                blankPositions: [0, 1]      // 空欄にできる位置（0: 第1項, 1: 第2項, 2: 答え）
            },
            
            // 繰り上がり・繰り下がり設定（Carry/Borrow Settings）
            carryBorrow: {
                strictMode: true,           // 厳密モード（指定した条件に完全に一致）
                maxCarryAttempts: 100,      // 繰り上がり条件の最大試行回数
                maxBorrowAttempts: 100      // 繰り下がり条件の最大試行回数
            },
            
            // 重複チェック設定（Duplicate Check Settings）
            duplicateCheck: {
                enabled: true,              // 重複チェックを有効にするか
                considerCommutative: true   // 交換法則を考慮するか（a+b = b+a）
            },
            
            // デバッグ設定（Debug Settings）
            debug: {
                enabled: false,             // デバッグログを有効にするか
                logBlankProblems: true,     // 虫食い問題のログを出力するか
                logGeneration: false        // 問題生成過程のログを出力するか
            }
        };
    }

    // メイン生成メソッド
    generateProblems(settings) {
        this.generatedProblems.clear();
        const problems = [];
        
        while (problems.length < settings.count) {
            let problem;
            
            switch (settings.problemType) {
                case 'basic':
                    problem = this.generateBasicProblem(settings);
                    break;
                case 'written':
                    problem = this.generateWrittenProblem(settings);
                    break;
                case 'fraction':
                    problem = this.generateFractionProblem(settings);
                    break;
                default:
                    problem = this.generateBasicProblem(settings);
            }
            
            if (problem && !this.isDuplicate(problem)) {
                // 虫食い問題の処理
                if (settings.blankProblem) {
                    problem = this.createBlankProblem(problem);
                }
                
                problems.push({
                    id: problems.length + 1,
                    ...problem
                });
                this.generatedProblems.add(this.getProblemKey(problem));
            }
        }
        
        return problems;
    }

    // 複数シート生成
    generateMultipleSheets(settings) {
        const sheets = [];
        const totalSheets = settings.sheetCount || 1;
        
        for (let i = 0; i < totalSheets; i++) {
            const sheetProblems = this.generateProblems({
                ...settings,
                count: settings.count
            });
            
            sheets.push({
                sheetNumber: i + 1,
                problems: sheetProblems
            });
        }
        
        return sheets;
    }

    // 基本計算問題生成
    generateBasicProblem(settings) {
        const { operation, num1, num2, carryOver, borrowing, remainder, remainderMultDiv } = settings;
        
        // 混合演算モードの処理
        if (operation === 'mixed') {
            // 足し算と引き算の混合
            return this.mixedOperationGenerator.generateSingleProblem(
                Math.random() < 0.5 ? 'addition' : 'subtraction',
                num1,
                num2,
                { carryOver, borrowing }
            );
        }
        
        // 混合（かけ・わり）モード
        if (operation === 'mixedMultDiv') {
            return Math.random() < 0.5 ? 
                this.generateMultiplication(num1, num2) :
                this.generateDivision(num1, num2, remainderMultDiv);
        }
        
        switch (operation) {
            case 'addition':
                return this.generateAddition(num1, num2, carryOver);
            case 'subtraction':
                return this.generateSubtraction(num1, num2, borrowing);
            case 'multiplication':
                return this.generateMultiplication(num1, num2);
            case 'division':
                return this.generateDivision(num1, num2, remainder);
            default:
                return this.generateAddition(num1, num2, carryOver);
        }
    }

    // たしざん生成
    generateAddition(num1Max, num2Max, carryOver) {
        let num1, num2;
        let attempts = 0;
        
        do {
            num1 = this.generateNumberInRange(num1Max);
            num2 = this.generateNumberInRange(num2Max);
            attempts++;
        } while (attempts < this.config.numbers.maxAttempts && 
                 this.config.carryBorrow.strictMode && 
                 this.hasCarryOver(num1, num2) !== carryOver);
        
        return {
            type: 'basic',
            operation: 'addition',
            operands: [num1, num2],
            expression: `${num1} ${this.config.operators.addition} ${num2}`,
            answer: num1 + num2
        };
    }

    // ひきざん生成
    generateSubtraction(num1Max, num2Max, borrowing) {
        let num1, num2;
        let attempts = 0;
        
        do {
            num1 = this.generateNumberInRange(num1Max);
            num2 = this.generateNumberInRange(num2Max);
            
            // 引く数が引かれる数より大きい場合は入れ替え
            if (num2 > num1) {
                [num1, num2] = [num2, num1];
            }
            
            attempts++;
        } while (attempts < this.config.numbers.maxAttempts && 
                 this.config.carryBorrow.strictMode && 
                 this.hasBorrowing(num1, num2) !== borrowing);
        
        return {
            type: 'basic',
            operation: 'subtraction',
            operands: [num1, num2],
            expression: `${num1} ${this.config.operators.subtraction} ${num2}`,
            answer: num1 - num2
        };
    }

    // かけざん生成
    generateMultiplication(num1Max, num2Max) {
        const num1 = this.generateNumberInRange(num1Max);
        const num2 = this.generateNumberInRange(num2Max);
        
        return {
            type: 'basic',
            operation: 'multiplication',
            operands: [num1, num2],
            expression: `${num1} ${this.config.operators.multiplication} ${num2}`,
            answer: num1 * num2
        };
    }

    // わりざん生成
    generateDivision(num1Max, num2Max, remainder) {
        let dividend, divisor, quotient, rem;
        let attempts = 0;
        
        do {
            quotient = this.generateNumberInRange(num1Max);
            divisor = this.generateNumberInRange(num2Max);
            
            const maxRem = this.config.division.maxRemainder || (divisor - 1);
            rem = remainder ? Math.floor(Math.random() * maxRem) + 1 : 0;
            dividend = quotient * divisor + rem;
            attempts++;
        } while (attempts < this.config.numbers.maxAttempts && 
                 ((remainder && rem === 0) || (!remainder && rem !== 0)));
        
        const answerText = remainder ? 
            `${quotient} ${this.config.division.remainderText} ${rem}` : 
            quotient;
        
        return {
            type: 'basic',
            operation: 'division',
            operands: [dividend, divisor],
            expression: `${dividend} ${this.config.operators.division} ${divisor}`,
            answer: answerText
        };
    }

    // 筆算問題生成
    generateWrittenProblem(settings) {
        const basicProblem = this.generateBasicProblem(settings);
        return {
            ...basicProblem,
            type: 'written',
            displayFormat: 'vertical'
        };
    }

    // 分数問題生成
    generateFractionProblem(settings) {
        const { operation } = settings;
        
        const frac1 = this.generateFraction();
        const frac2 = this.generateFraction();
        
        let answer;
        switch (operation) {
            case 'addition':
                answer = this.addFractions(frac1, frac2);
                break;
            case 'subtraction':
                answer = this.subtractFractions(frac1, frac2);
                break;
            case 'multiplication':
                answer = this.multiplyFractions(frac1, frac2);
                break;
            case 'division':
                answer = this.divideFractions(frac1, frac2);
                break;
            default:
                answer = this.addFractions(frac1, frac2);
        }
        
        const problem = {
            type: 'fraction',
            operation: operation,
            operands: [frac1, frac2],
            expression: this.formatFractionExpression(frac1, frac2, operation),
            answer: this.formatFraction(answer)
        };
        
        return problem;
    }

    // ユーティリティメソッド
    generateNumberInRange(maxValue) {
        // 10からmaxValueまでのランダムな数値を生成
        return Math.floor(Math.random() * (maxValue - 10 + 1)) + 10;
    }

    hasCarryOver(num1, num2) {
        const str1 = num1.toString();
        const str2 = num2.toString();
        const maxLength = Math.max(str1.length, str2.length);
        
        let carry = 0;
        for (let i = 0; i < maxLength; i++) {
            const digit1 = parseInt(str1[str1.length - 1 - i] || '0');
            const digit2 = parseInt(str2[str2.length - 1 - i] || '0');
            const sum = digit1 + digit2 + carry;
            
            if (sum >= 10) {
                carry = 1;
                if (i < maxLength - 1) return true;
            } else {
                carry = 0;
            }
        }
        
        return carry > 0;
    }

    hasBorrowing(num1, num2) {
        const str1 = num1.toString();
        const str2 = num2.toString();
        const maxLength = Math.max(str1.length, str2.length);
        
        for (let i = 0; i < maxLength; i++) {
            const digit1 = parseInt(str1[str1.length - 1 - i] || '0');
            const digit2 = parseInt(str2[str2.length - 1 - i] || '0');
            
            if (digit1 < digit2) {
                return true;
            }
        }
        
        return false;
    }

    generateFraction() {
        const denominator = Math.floor(Math.random() * 
            (this.config.fractions.maxDenominator - this.config.fractions.minDenominator + 1)) + 
            this.config.fractions.minDenominator;
        
        const maxNumerator = this.config.fractions.allowImproperFractions ? 
            denominator * 2 : denominator - 1;
        const numerator = Math.floor(Math.random() * maxNumerator) + 1;
        
        return { numerator, denominator };
    }

    addFractions(frac1, frac2) {
        const lcm = this.lcm(frac1.denominator, frac2.denominator);
        const num1 = frac1.numerator * (lcm / frac1.denominator);
        const num2 = frac2.numerator * (lcm / frac2.denominator);
        
        return this.simplifyFraction({ numerator: num1 + num2, denominator: lcm });
    }

    subtractFractions(frac1, frac2) {
        const lcm = this.lcm(frac1.denominator, frac2.denominator);
        const num1 = frac1.numerator * (lcm / frac1.denominator);
        const num2 = frac2.numerator * (lcm / frac2.denominator);
        
        if (num1 < num2) {
            [frac1, frac2] = [frac2, frac1];
            return this.subtractFractions(frac1, frac2);
        }
        
        return this.simplifyFraction({ numerator: num1 - num2, denominator: lcm });
    }

    multiplyFractions(frac1, frac2) {
        return this.simplifyFraction({
            numerator: frac1.numerator * frac2.numerator,
            denominator: frac1.denominator * frac2.denominator
        });
    }

    divideFractions(frac1, frac2) {
        return this.multiplyFractions(frac1, {
            numerator: frac2.denominator,
            denominator: frac2.numerator
        });
    }

    simplifyFraction(fraction) {
        if (!this.config.fractions.autoSimplify) {
            return fraction;
        }
        
        const gcd = this.gcd(fraction.numerator, fraction.denominator);
        return {
            numerator: fraction.numerator / gcd,
            denominator: fraction.denominator / gcd
        };
    }

    gcd(a, b) {
        return b === 0 ? a : this.gcd(b, a % b);
    }

    lcm(a, b) {
        return (a * b) / this.gcd(a, b);
    }

    formatFraction(fraction) {
        if (fraction.denominator === 1) {
            return fraction.numerator.toString();
        }
        return `${fraction.numerator}/${fraction.denominator}`;
    }

    formatFractionExpression(frac1, frac2, operation) {
        const operator = this.config.operators[operation] || this.config.operators.addition;
        return `${this.formatFraction(frac1)} ${operator} ${this.formatFraction(frac2)}`;
    }

    // 重複チェック
    isDuplicate(problem) {
        if (!this.config.duplicateCheck.enabled) {
            return false;
        }
        return this.generatedProblems.has(this.getProblemKey(problem));
    }

    getProblemKey(problem) {
        if (problem.type === 'fraction') {
            return `${problem.operation}-${JSON.stringify(problem.operands)}`;
        }
        
        // 交換法則を考慮（たしざん・かけざんの場合）
        if (this.config.duplicateCheck.considerCommutative && 
            (problem.operation === 'addition' || problem.operation === 'multiplication')) {
            const sorted = [...problem.operands].sort((a, b) => a - b);
            return `${problem.operation}-${sorted.join('-')}`;
        }
        
        return `${problem.operation}-${problem.operands.join('-')}`;
    }

    // 虫食い問題作成（2項目のみ）
    createBlankProblem(problem) {
        const blankProblem = { ...problem };
        
        // 分数問題の場合
        if (problem.type === 'fraction') {
            return this.createFractionBlankProblem(problem);
        }
        
        // 設定で許可された位置からランダムに選択
        const availablePositions = this.config.blankProblem.blankPositions.filter(pos => 
            pos < 2 || this.config.blankProblem.allowAnswerBlank
        );
        const blankPosition = availablePositions[Math.floor(Math.random() * availablePositions.length)];
        
        blankProblem.isBlank = true;
        blankProblem.blankPosition = blankPosition;
        blankProblem.originalExpression = problem.expression;
        blankProblem.originalAnswer = problem.answer;
        
        // 空欄用の式を作成
        const [num1, num2] = problem.operands;
        const operator = this.getOperatorSymbol(problem.operation);
        const blankSymbol = this.config.blankProblem.blankSymbol;
        
        switch (blankPosition) {
            case 0: // 第1項を空欄
                blankProblem.expression = `${blankSymbol} ${operator} ${num2}`;
                blankProblem.blankAnswer = num1;
                break;
            case 1: // 第2項を空欄
                blankProblem.expression = `${num1} ${operator} ${blankSymbol}`;
                blankProblem.blankAnswer = num2;
                break;
            case 2: // 答えを空欄（将来の拡張用）
                blankProblem.expression = `${num1} ${operator} ${num2}`;
                blankProblem.blankAnswer = problem.answer;
                break;
        }
        
        // デバッグログ
        if (this.config.debug.enabled && this.config.debug.logBlankProblems) {
            console.log('虫食い問題作成:', {
                original: problem.expression,
                blank: blankProblem.expression,
                blankAnswer: blankProblem.blankAnswer,
                originalAnswer: blankProblem.originalAnswer,
                blankPosition: blankPosition
            });
        }
        
        return blankProblem;
    }

    // 分数虫食い問題作成
    createFractionBlankProblem(problem) {
        const blankProblem = { ...problem };
        const [frac1, frac2] = problem.operands;
        const operator = this.getOperatorSymbol(problem.operation);
        const blankSymbol = this.config.blankProblem.blankSymbol;
        
        // 虫食い位置をランダムに選択（0: 第1分数の分子, 1: 第1分数の分母, 2: 第2分数の分子, 3: 第2分数の分母）
        const blankPosition = Math.floor(Math.random() * 4);
        
        blankProblem.isBlank = true;
        blankProblem.blankPosition = blankPosition;
        blankProblem.originalExpression = problem.expression;
        blankProblem.originalAnswer = problem.answer;
        
        // 虫食い用の分数を作成
        const displayFrac1 = { ...frac1 };
        const displayFrac2 = { ...frac2 };
        
        let blankFractionExpression = '';
        
        switch (blankPosition) {
            case 0: // 第1分数の分子を空欄
                displayFrac1.numerator = blankSymbol;
                blankProblem.blankAnswer = frac1.numerator;
                blankFractionExpression = `${blankSymbol}/${displayFrac1.denominator} ${operator} ${this.formatFraction(displayFrac2)}`;
                break;
            case 1: // 第1分数の分母を空欄
                displayFrac1.denominator = blankSymbol;
                blankProblem.blankAnswer = frac1.denominator;
                blankFractionExpression = `${displayFrac1.numerator}/${blankSymbol} ${operator} ${this.formatFraction(displayFrac2)}`;
                break;
            case 2: // 第2分数の分子を空欄
                displayFrac2.numerator = blankSymbol;
                blankProblem.blankAnswer = frac2.numerator;
                blankFractionExpression = `${this.formatFraction(displayFrac1)} ${operator} ${blankSymbol}/${displayFrac2.denominator}`;
                break;
            case 3: // 第2分数の分母を空欄
                displayFrac2.denominator = blankSymbol;
                blankProblem.blankAnswer = frac2.denominator;
                blankFractionExpression = `${this.formatFraction(displayFrac1)} ${operator} ${displayFrac2.numerator}/${blankSymbol}`;
                break;
        }
        
        blankProblem.expression = blankFractionExpression;
        
        // デバッグログ
        if (this.config.debug.enabled && this.config.debug.logBlankProblems) {
            console.log('分数虫食い問題作成:', {
                original: problem.expression,
                blank: blankProblem.expression,
                blankAnswer: blankProblem.blankAnswer,
                blankPosition: blankPosition
            });
        }
        
        return blankProblem;
    }

    // 演算子記号取得
    getOperatorSymbol(operation) {
        return this.config.operators[operation] || this.config.operators.addition;
    }
}
