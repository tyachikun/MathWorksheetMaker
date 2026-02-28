/**
 * ErrorHandler Class
 * Provides centralized error handling, validation, and recovery strategies
 * for the Math Worksheet Enhancement application
 */
class ErrorHandler {
    constructor(config = {}) {
        this.config = {
            digits: {
                min: config.digitsMin || 1,
                max: config.digitsMax || 10
            },
            sheets: {
                min: config.sheetsMin || 1,
                max: config.sheetsMax || 999
            },
            problems: {
                min: config.problemsMin || 1,
                max: config.problemsMax || 50
            }
        };
        
        this.errorMessages = {
            // Input validation errors
            INVALID_DIGITS_1: (min, max) => 
                `1つ目の数は${min}～${max}で入力してください`,
            INVALID_DIGITS_2: (min, max) => 
                `2つ目の数は${min}～${max}で入力してください`,
            INVALID_PROBLEM_COUNT: (min, max) => 
                `問題数は${min}〜${max}問で入力してください`,
            INVALID_SHEET_COUNT: (min, max) => 
                `シート数は${min}〜${max}枚で入力してください`,
            EMPTY_INPUT: 'すべての必須項目を入力してください',
            
            // Generation errors
            GENERATION_FAILED: 'プリントの生成中にエラーが発生しました',
            MATHEMATICAL_IMPOSSIBILITY: '数学的に有効な問題を生成できませんでした。別の条件で試してください',
            LAYOUT_OVERFLOW: '問題数が多すぎてA4用紙に収まりません。問題数を減らしてください',
            MIXED_MODE_FAILURE: '混合演算モードの生成に失敗しました',
            
            // Print errors
            NO_PRINT_SELECTION: '印刷するシートを少なくとも1つ選択してください',
            PRINT_FAILED: '印刷中にエラーが発生しました',
            BROWSER_PRINT_CANCELLED: 'ユーザーが印刷をキャンセルしました',
            
            // Preview errors
            NO_WORKSHEET_GENERATED: 'まず問題プリントを作成してください',
            PREVIEW_FAILED: 'プレビューの表示中にエラーが発生しました'
        };
        
        this.recoveryStrategies = {
            INVALID_DIGITS: () => this.resetToDefaultDigits(),
            INVALID_SHEET_COUNT: () => this.resetToDefaultSheetCount(),
            GENERATION_FAILED: () => this.retryGeneration(),
            MATHEMATICAL_IMPOSSIBILITY: () => this.suggestAlternativeSettings(),
            PRINT_FAILED: () => this.fallbackToPrintPreview()
        };
    }

    validateSettings(settings) {
        const errors = [];

        if (!this.isValidNumberRange(settings.num1)) {
            errors.push(this.errorMessages.INVALID_DIGITS_1(10, 9999999999));
        }

        if (!this.isValidNumberRange(settings.num2)) {
            errors.push(this.errorMessages.INVALID_DIGITS_2(10, 9999999999));
        }

        if (!this.isValidProblemCount(settings.count)) {
            errors.push(this.errorMessages.INVALID_PROBLEM_COUNT(
                this.config.problems.min,
                this.config.problems.max
            ));
        }

        if (!this.isValidSheetCount(settings.sheetCount)) {
            errors.push(this.errorMessages.INVALID_SHEET_COUNT(
                this.config.sheets.min,
                this.config.sheets.max
            ));
        }

        return errors;
    }

    isValidNumberRange(value) {
        const num = parseInt(value);
        return !isNaN(num) && num >= 10 && num <= 9999999999;
    }

    isValidProblemCount(count) {
        const num = parseInt(count);
        return !isNaN(num) && 
               num >= this.config.problems.min && 
               num <= this.config.problems.max;
    }

    isValidSheetCount(sheetCount) {
        const num = parseInt(sheetCount);
        return !isNaN(num) && 
               num >= this.config.sheets.min && 
               num <= this.config.sheets.max;
    }

    validatePrintSelection(selections) {
        const errors = [];
        
        if (!selections.problems && !selections.answers && !selections.answerList) {
            errors.push(this.errorMessages.NO_PRINT_SELECTION);
        }
        
        return errors;
    }

    validateWorksheetGenerated(currentSheets) {
        const errors = [];
        
        if (!currentSheets || currentSheets.length === 0) {
            errors.push(this.errorMessages.NO_WORKSHEET_GENERATED);
        }
        
        return errors;
    }

    handleGenerationFailure(error, retryCount = 3) {
        console.error('Generation failure:', error);
        
        if (retryCount > 0) {
            return {
                action: 'retry',
                message: `生成に失敗しました。再試行します... (${4 - retryCount}/3)`,
                retryCount: retryCount - 1
            };
        }
        
        return {
            action: 'fallback',
            message: this.errorMessages.GENERATION_FAILED,
            suggestion: 'より小さい問題数で試してください'
        };
    }

    handleMathematicalImpossibility(problemType) {
        console.warn(`Mathematical impossibility detected for ${problemType}`);
        
        return {
            action: 'suggest_alternative',
            message: this.errorMessages.MATHEMATICAL_IMPOSSIBILITY,
            suggestions: this.getSuggestionsForProblemType(problemType)
        };
    }

    getSuggestionsForProblemType(problemType) {
        const suggestions = {
            fraction: [
                '分子と分母の値を調整してください',
                '虫食い位置を変更してください',
                '問題数を減らしてください'
            ],
            mixed: [
                '混合演算の比率を調整してください',
                '数値の範囲を変更してください',
                '問題数を減らしてください'
            ],
            default: [
                '数値の範囲を変更してください',
                '問題数を減らしてください',
                '別の計算タイプを試してください'
            ]
        };
        
        return suggestions[problemType] || suggestions.default;
    }

    handlePrintFailure(error) {
        console.error('Print failure:', error);
        
        return {
            action: 'fallback',
            message: this.errorMessages.PRINT_FAILED,
            fallback: 'print_preview',
            suggestion: 'ブラウザの印刷プレビューを使用してください'
        };
    }

    handleLayoutOverflow(problemCount, maxCapacity) {
        console.warn(`Layout overflow: ${problemCount} problems exceed capacity of ${maxCapacity}`);
        
        return {
            action: 'adjust_settings',
            message: this.errorMessages.LAYOUT_OVERFLOW,
            suggestion: `問題数を${maxCapacity}以下に減らしてください`,
            recommendedCount: Math.floor(maxCapacity * 0.8)
        };
    }

    resetToDefaultDigits() {
        return {
            digits1: 2,
            digits2: 2
        };
    }

    resetToDefaultSheetCount() {
        return {
            sheetCount: 1
        };
    }

    retryGeneration() {
        return {
            action: 'retry_with_adjustment',
            adjustments: {
                reduceProblems: true,
                simplifyRange: true
            }
        };
    }

    suggestAlternativeSettings() {
        return {
            action: 'suggest_alternatives',
            alternatives: [
                { digits1: 1, digits2: 1, description: '1桁 × 1桁' },
                { digits1: 2, digits2: 1, description: '2桁 × 1桁' },
                { digits1: 1, digits2: 2, description: '1桁 × 2桁' }
            ]
        };
    }

    fallbackToPrintPreview() {
        return {
            action: 'use_print_preview',
            message: 'ブラウザの印刷プレビューを使用してください',
            steps: [
                'Ctrl+P (Windows) または Cmd+P (Mac) を押してください',
                'プレビューで内容を確認してください',
                '印刷設定を調整してください'
            ]
        };
    }

    formatErrorsForDisplay(errors) {
        if (!errors || errors.length === 0) {
            return '';
        }
        
        const errorItems = errors.map(error => `<p>• ${error}</p>`).join('');
        return `<div class="error-message-content">${errorItems}</div>`;
    }

    formatRecoveryForDisplay(recovery) {
        if (!recovery) {
            return '';
        }
        
        let html = `<div class="recovery-message">`;
        
        if (recovery.message) {
            html += `<p class="recovery-main">${recovery.message}</p>`;
        }
        
        if (recovery.suggestion) {
            html += `<p class="recovery-suggestion">💡 ${recovery.suggestion}</p>`;
        }
        
        if (recovery.suggestions && recovery.suggestions.length > 0) {
            html += `<div class="recovery-suggestions">`;
            recovery.suggestions.forEach(suggestion => {
                html += `<p>• ${suggestion}</p>`;
            });
            html += `</div>`;
        }
        
        if (recovery.steps && recovery.steps.length > 0) {
            html += `<div class="recovery-steps">`;
            recovery.steps.forEach((step, index) => {
                html += `<p>${index + 1}. ${step}</p>`;
            });
            html += `</div>`;
        }
        
        html += `</div>`;
        return html;
    }

    logError(errorType, error, context = {}) {
        const timestamp = new Date().toISOString();
        const logEntry = {
            timestamp,
            errorType,
            message: error.message,
            stack: error.stack,
            context
        };
        
        console.error(`[${timestamp}] ${errorType}:`, logEntry);
    }

    createErrorContext(settings) {
        return {
            timestamp: new Date().toISOString(),
            settings: {
                problemType: settings.problemType,
                operation: settings.operation,
                count: settings.count,
                sheetCount: settings.sheetCount,
                digits1: settings.digits1,
                digits2: settings.digits2
            },
            userAgent: navigator.userAgent,
            screenSize: {
                width: window.innerWidth,
                height: window.innerHeight
            }
        };
    }
}
