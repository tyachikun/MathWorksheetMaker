// MixedOperationGenerator class - Handles mixed addition/subtraction problem generation
// 混合演算生成器クラス - 足し算と引き算の混合問題生成を処理

class MixedOperationGenerator {
    constructor(numberRangeGenerator) {
        // Reference to NumberRangeGenerator for number generation
        // 数値生成のためのNumberRangeGeneratorへの参照
        this.numberRangeGenerator = numberRangeGenerator;
        
        // ========================================
        // 統合設定パラメータ（Consolidated Configuration Parameters）
        // ========================================
        this.config = {
            // 混合演算設定（Mixed Operation Settings）
            mixedOperation: {
                operations: ['addition', 'subtraction'], // 混合する演算
                randomDistribution: true,    // ランダム分散
                balanceOperations: false     // 演算を均等に分散するか（false=完全ランダム）
            },
            
            // 演算子記号設定（Operator Symbol Settings）
            operators: {
                addition: '+',
                subtraction: '-'
            },
            
            // 数値生成設定（Number Generation Settings）
            numbers: {
                maxAttempts: 100            // 条件に合う問題生成の最大試行回数
            },
            
            // 繰り上がり・繰り下がり設定（Carry/Borrow Settings）
            carryBorrow: {
                strictMode: true,           // 厳密モード（指定した条件に完全に一致）
                maxCarryAttempts: 100,      // 繰り上がり条件の最大試行回数
                maxBorrowAttempts: 100      // 繰り下がり条件の最大試行回数
            },
            
            // デバッグ設定（Debug Settings）
            debug: {
                enabled: false,             // デバッグログを有効にするか
                logGeneration: false        // 問題生成過程のログを出力するか
            }
        };
    }

    generateMixedProblems(count, maxNum1, maxNum2, options = {}) {
        const problems = [];
        const { carryOver = false, borrowing = false } = options;
        
        // Validate inputs / 入力検証
        if (!this.validateInputs(count, maxNum1, maxNum2)) {
            throw new Error('Invalid input parameters for mixed problem generation');
        }

        // Generate problems / 問題生成
        for (let i = 0; i < count; i++) {
            let problem;
            
            if (this.config.mixedOperation.balanceOperations) {
                // Balanced distribution: alternate between operations
                // 均等分散: 演算を交互に
                const operation = i % 2 === 0 ? 'addition' : 'subtraction';
                problem = this.generateSingleProblem(
                    operation,
                    maxNum1,
                    maxNum2,
                    { carryOver, borrowing }
                );
            } else {
                // Random distribution: randomly select operation
                // ランダム分散: 演算をランダムに選択
                const operation = Math.random() < 0.5 ? 'addition' : 'subtraction';
                problem = this.generateSingleProblem(
                    operation,
                    maxNum1,
                    maxNum2,
                    { carryOver, borrowing }
                );
            }
            
            problems.push(problem);
            
            // Debug logging / デバッグログ
            if (this.config.debug.enabled && this.config.debug.logGeneration) {
                console.log('MixedOperationGenerator - Problem generated:', {
                    index: i + 1,
                    operation: problem.operation,
                    expression: problem.expression,
                    answer: problem.answer
                });
            }
        }
        
        return problems;
    }

    generateSingleProblem(operation, maxNum1, maxNum2, options = {}) {
        if (operation === 'addition') {
            return this.generateAddition(maxNum1, maxNum2, options.carryOver);
        } else if (operation === 'subtraction') {
            return this.generateSubtraction(maxNum1, maxNum2, options.borrowing);
        } else {
            throw new Error(`Unsupported operation: ${operation}`);
        }
    }

    generateAddition(maxNum1, maxNum2, carryOver = false) {
        let num1, num2;
        let attempts = 0;
        
        do {
            num1 = this.generateNumberInRange(maxNum1);
            num2 = this.generateNumberInRange(maxNum2);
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

    generateSubtraction(maxNum1, maxNum2, borrowing = false) {
        let num1, num2;
        let attempts = 0;
        
        do {
            num1 = this.generateNumberInRange(maxNum1);
            num2 = this.generateNumberInRange(maxNum2);
            
            // Ensure num1 >= num2 (no negative results)
            // num1 >= num2を保証（負の結果なし）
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

    generateNumberInRange(maxValue) {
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

    validateInputs(count, maxNum1, maxNum2) {
        // Validate count / 問題数の検証
        if (typeof count !== 'number' || count < 1 || !Number.isInteger(count)) {
            return false;
        }
        
        // Validate number ranges / 数値範囲の検証
        if (typeof maxNum1 !== 'number' || maxNum1 < 10 || maxNum1 > 9999999999) {
            return false;
        }
        
        if (typeof maxNum2 !== 'number' || maxNum2 < 10 || maxNum2 > 9999999999) {
            return false;
        }
        
        return true;
    }

    setBalanceMode(balanced) {
        this.config.mixedOperation.balanceOperations = balanced;
    }

    setDebugMode(enabled) {
        this.config.debug.enabled = enabled;
        this.config.debug.logGeneration = enabled;
    }

    getStatistics(problems) {
        const stats = {
            total: problems.length,
            addition: 0,
            subtraction: 0,
            additionPercentage: 0,
            subtractionPercentage: 0
        };
        
        problems.forEach(problem => {
            if (problem.operation === 'addition') {
                stats.addition++;
            } else if (problem.operation === 'subtraction') {
                stats.subtraction++;
            }
        });
        
        if (stats.total > 0) {
            stats.additionPercentage = (stats.addition / stats.total * 100).toFixed(1);
            stats.subtractionPercentage = (stats.subtraction / stats.total * 100).toFixed(1);
        }
        
        return stats;
    }
}
