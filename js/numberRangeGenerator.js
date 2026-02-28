// NumberRangeGenerator class - Handles number generation with "up to X digits" support
// 数値範囲生成器クラス - 「X桁まで」サポートを持つ数値生成を処理

class NumberRangeGenerator {
    constructor() {
        // ========================================
        // 統合設定パラメータ（Consolidated Configuration Parameters）
        // ========================================
        this.config = {
            // 数値生成設定（Number Generation Settings）
            digits: {
                min: 1,                     // 最小桁数
                max: 10,                    // 最大桁数（拡張: 1-10桁対応）
                default: 2                  // デフォルト桁数
            },
            
            // 生成モード設定（Generation Mode Settings）
            mode: {
                upToDigits: true,           // 「X桁まで」モード（1からX桁までの範囲）
                fixedDigits: false          // 固定桁数モード（ちょうどX桁）
            },
            
            // デバッグ設定（Debug Settings）
            debug: {
                enabled: false,             // デバッグログを有効にするか
                logGeneration: false        // 数値生成過程のログを出力するか
            }
        };
    }

    generateNumber(maxDigits) {
        // Input validation / 入力検証
        if (!this.validateDigitSpecification(maxDigits)) {
            throw new Error(
                `Invalid digit specification: ${maxDigits}. ` +
                `Must be between ${this.config.digits.min} and ${this.config.digits.max}.`
            );
        }

        let generatedNumber;

        if (this.config.mode.upToDigits) {
            // 「X桁まで」モード: 1からX桁の最大値までの範囲
            // "Up to X digits" mode: Range from 1 to maximum X-digit number
            const min = 1;
            const max = Math.pow(10, maxDigits) - 1;
            generatedNumber = Math.floor(Math.random() * (max - min + 1)) + min;
        } else {
            // 固定桁数モード: ちょうどX桁の数値
            // Fixed digits mode: Exactly X digits
            const min = maxDigits === 1 ? 1 : Math.pow(10, maxDigits - 1);
            const max = Math.pow(10, maxDigits) - 1;
            generatedNumber = Math.floor(Math.random() * (max - min + 1)) + min;
        }

        // Debug logging / デバッグログ
        if (this.config.debug.enabled && this.config.debug.logGeneration) {
            console.log('NumberRangeGenerator:', {
                maxDigits: maxDigits,
                mode: this.config.mode.upToDigits ? 'upToDigits' : 'fixedDigits',
                generated: generatedNumber,
                digitCount: generatedNumber.toString().length
            });
        }

        return generatedNumber;
    }

    validateDigitSpecification(digits) {
        // Check if digits is a number / 数値かチェック
        if (typeof digits !== 'number') {
            return false;
        }

        // Check if digits is an integer / 整数かチェック
        if (!Number.isInteger(digits)) {
            return false;
        }

        // Check if digits is within valid range / 有効範囲内かチェック
        if (digits < this.config.digits.min || digits > this.config.digits.max) {
            return false;
        }

        return true;
    }

    getMinValue(digits) {
        if (!this.validateDigitSpecification(digits)) {
            throw new Error(`Invalid digit specification: ${digits}`);
        }

        if (this.config.mode.upToDigits) {
            return 1;
        } else {
            return digits === 1 ? 1 : Math.pow(10, digits - 1);
        }
    }

    getMaxValue(digits) {
        if (!this.validateDigitSpecification(digits)) {
            throw new Error(`Invalid digit specification: ${digits}`);
        }

        return Math.pow(10, digits) - 1;
    }

    setMode(upToDigitsMode) {
        this.config.mode.upToDigits = upToDigitsMode;
        this.config.mode.fixedDigits = !upToDigitsMode;
    }

    getMode() {
        return this.config.mode.upToDigits ? 'upToDigits' : 'fixedDigits';
    }

    setDebugMode(enabled) {
        this.config.debug.enabled = enabled;
        this.config.debug.logGeneration = enabled;
    }
}
