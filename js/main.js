// メインアプリケーション
class MathWorksheetApp {
    constructor() {
        // Initialize ErrorHandler first
        this.errorHandler = new ErrorHandler({
            digitsMin: 1,
            digitsMax: 10,
            sheetsMin: 1,
            sheetsMax: 999,
            problemsMin: 1,
            problemsMax: 50
        });
        
        // ========================================
        // 統合設定パラメータ（Consolidated Configuration Parameters）
        // ========================================
        this.config = {
            // レイアウトパラメータ（Layout Parameters）
            layout: {
                basic: {
                    columns: 2,
                    gridGap: '15px',
                    problemPadding: '15px 0',
                    fontSize: '18px',
                    minHeight: '60px',
                    problemsPerSheet: [10, 20, 30, 40]
                },
                vertical: {
                    columns: 4,
                    gridGap: '15px',
                    problemPadding: '15px 0',
                    fontSize: '16px',
                    minHeight: '55px',
                    problemsPerSheet: [12, 20, 28, 32]
                },
                fraction: {
                    columns: 2,
                    gridGap: '18px',
                    problemPadding: '18px 0',
                    fontSize: '18px',
                    minHeight: '65px',
                    problemsPerSheet: [10, 20, 30, 40]
                }
            },
            
            // 入力検証パラメータ（Input Validation Parameters）
            validation: {
                digits: {
                    min: 1,
                    max: 10
                },
                sheets: {
                    min: 1,
                    max: 999
                },
                problems: {
                    min: 1,
                    max: 50
                }
            },
            
            // A4用紙設定（A4 Paper Settings）
            paper: {
                width: '210mm',
                height: '297mm',
                margin: {
                    top: '15mm',
                    right: '10mm',
                    bottom: '15mm',
                    left: '10mm'
                }
            },
            
            // UI設定（UI Settings）
            ui: {
                previewButtons: ['problems', 'answers', 'answerList'],
                printCheckboxes: ['problems', 'answers', 'answerList']
            }
        };
        
        this.problemGenerator = new ProblemGenerator();
        this.worksheetRenderer = new WorksheetRenderer();
        this.currentProblems = [];
        this.currentSheets = [];
        this.currentSettings = {};
        this.currentMode = 'problems'; // 'problems', 'answers', 'answerList'
        
        this.initializeEventListeners();
        this.updateSettingsVisibility();
        this.updateProblemCountOptions();
        this.updateAnswerButtonVisibility();
    }

    // イベントリスナー初期化
    initializeEventListeners() {
        // モバイル設定トグル
        const toggleBtn = document.getElementById('toggleSettings');
        const settingsContent = document.querySelector('.settings-content');
        
        if (toggleBtn && settingsContent) {
            toggleBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Toggle button clicked');
                settingsContent.classList.toggle('show');
                console.log('Settings content classes:', settingsContent.className);
                
                // アイコンの変更
                const icon = toggleBtn.querySelector('.toggle-icon');
                if (settingsContent.classList.contains('show')) {
                    icon.textContent = '❌';
                } else {
                    icon.textContent = '⚙️';
                }
            });
        } else {
            console.warn('Toggle button or settings content not found');
        }

        // 問題種類変更
        document.querySelectorAll('input[name="problemType"]').forEach(radio => {
            radio.addEventListener('change', () => {
                this.updateSettingsVisibility();
                this.updateProblemCountOptions();
            });
        });

        // 計算種類変更
        document.querySelectorAll('input[name="operation"]').forEach(radio => {
            radio.addEventListener('change', () => {
                this.updateSettingsVisibility();
            });
        });

        // ボタンイベント
        document.getElementById('generateBtn').addEventListener('click', () => {
            this.generateWorksheet();
        });

        // 新しいプレビューボタン
        document.getElementById('previewProblemsBtn').addEventListener('click', () => {
            this.showPreview('problems');
        });

        document.getElementById('previewAnswersBtn').addEventListener('click', () => {
            this.showPreview('answers');
        });

        document.getElementById('previewAnswerListBtn').addEventListener('click', () => {
            this.showPreview('answerList');
        });

        document.getElementById('printBtn').addEventListener('click', () => {
            this.printWorksheet();
        });

        // シート数変更時の処理
        document.getElementById('sheetCount').addEventListener('change', () => {
            this.updateAnswerButtonVisibility();
        });
    }

    // 設定項目の表示/非表示制御
    updateSettingsVisibility() {
        const problemType = document.querySelector('input[name="problemType"]:checked').value;
        const operation = document.querySelector('input[name="operation"]:checked').value;

        // 虫食い問題設定
        const blankProblemSetting = document.querySelector('.setting-group:has(#blankProblem)');
        blankProblemSetting.style.display = 
            problemType !== 'written' ? 'block' : 'none';

        // 繰り上がり設定
        const carryOverSetting = document.querySelector('.carry-over-setting');
        carryOverSetting.style.display = 
            (problemType === 'basic' || problemType === 'written') && 
            (operation === 'addition' || operation === 'mixed')
                ? 'block' : 'none';

        // 繰り下がり設定
        const borrowingSetting = document.querySelector('.borrowing-setting');
        borrowingSetting.style.display = 
            (problemType === 'basic' || problemType === 'written') && 
            (operation === 'subtraction' || operation === 'mixed')
                ? 'block' : 'none';

        // あまり設定（割り算用）
        const remainderSetting = document.querySelector('.remainder-setting');
        remainderSetting.style.display = 
            (problemType === 'basic' || problemType === 'written') && operation === 'division' 
                ? 'block' : 'none';

        // あまり設定（混合かけ・わり用）
        const remainderSettingMultDiv = document.querySelector('.remainder-setting-multdiv');
        remainderSettingMultDiv.style.display = 
            (problemType === 'basic' || problemType === 'written') && operation === 'mixedMultDiv'
                ? 'block' : 'none';
    }

    // 問題数選択肢を更新
    updateProblemCountOptions() {
        const problemType = document.querySelector('input[name="problemType"]:checked').value;
        const problemCountSelect = document.getElementById('problemCount');
        const currentValue = problemCountSelect.value;
        
        // 選択肢をクリア
        problemCountSelect.innerHTML = '';
        
        // 問題タイプに応じた選択肢を取得
        let options = [];
        const layoutType = problemType === 'written' ? 'vertical' : problemType;
        const problemCounts = this.config.layout[layoutType]?.problemsPerSheet || [10, 20, 30, 40];
        
        problemCounts.forEach((count, index) => {
            options.push({
                value: count.toString(),
                text: `${count}問`,
                selected: index === 1 // デフォルトで2番目を選択
            });
        });
        
        // 選択肢を追加
        options.forEach(option => {
            const optionElement = document.createElement('option');
            optionElement.value = option.value;
            optionElement.textContent = option.text;
            
            // 現在の値が新しい選択肢に含まれている場合は維持
            if (option.value === currentValue) {
                optionElement.selected = true;
            } else if (!options.find(opt => opt.value === currentValue) && option.selected) {
                // 現在の値が新しい選択肢にない場合はデフォルトを選択
                optionElement.selected = true;
            }
            
            problemCountSelect.appendChild(optionElement);
        });
    }

    // 現在の設定取得
    getCurrentSettings() {
        return {
            problemType: document.querySelector('input[name="problemType"]:checked').value,
            operation: document.querySelector('input[name="operation"]:checked').value,
            count: parseInt(document.getElementById('problemCount').value),
            sheetCount: parseInt(document.getElementById('sheetCount').value),
            num1: parseInt(document.getElementById('digits1').value),
            num2: parseInt(document.getElementById('digits2').value),
            carryOver: document.getElementById('carryOver').checked,
            borrowing: document.getElementById('borrowing').checked,
            remainder: document.getElementById('remainder').checked,
            remainderMultDiv: document.getElementById('remainderMultDiv').checked,
            blankProblem: document.getElementById('blankProblem').checked
        };
    }

    // 解答ボタンの表示制御
    updateAnswerButtonVisibility() {
        const sheetCount = parseInt(document.getElementById('sheetCount').value);
        // プレビューボタンと印刷ボタンは常に表示（問題生成後）
    }

    // プレビュー表示
    showPreview(mode) {
        // Validate worksheet generation using ErrorHandler
        const worksheetErrors = this.errorHandler.validateWorksheetGenerated(this.currentSheets);
        if (this.showErrors(worksheetErrors)) {
            return;
        }

        this.currentMode = mode;

        try {
            const previewArea = document.getElementById('worksheetPreview');
            previewArea.innerHTML = '';

            if (mode === 'problems') {
                // 問題プレビュー
                if (this.currentSettings.sheetCount > 1) {
                    const worksheets = this.worksheetRenderer.renderMultipleSheets(
                        this.currentSheets,
                        this.currentSettings,
                        false
                    );
                    previewArea.appendChild(worksheets);
                } else {
                    const worksheet = this.worksheetRenderer.renderWorksheet(
                        this.currentProblems,
                        this.currentSettings,
                        false
                    );
                    previewArea.appendChild(worksheet);
                }
                this.showSuccessMessage('問題プレビューを表示しました');
            } else if (mode === 'answers') {
                // 解答プレビュー
                if (this.currentSettings.sheetCount > 1) {
                    const answerSheets = this.worksheetRenderer.renderMultipleSheets(
                        this.currentSheets,
                        this.currentSettings,
                        true
                    );
                    previewArea.appendChild(answerSheets);
                } else {
                    const answerSheet = this.worksheetRenderer.renderWorksheet(
                        this.currentProblems,
                        this.currentSettings,
                        true
                    );
                    previewArea.appendChild(answerSheet);
                }
                this.showSuccessMessage('解答プレビューを表示しました');
            } else if (mode === 'answerList') {
                // 解答一覧プレビュー
                const compactAnswerSheet = this.worksheetRenderer.renderCompactAnswerSheet(
                    this.currentSheets,
                    this.currentSettings
                );
                previewArea.appendChild(compactAnswerSheet);
                this.showSuccessMessage('解答一覧プレビューを表示しました');
            }
        } catch (error) {
            // Handle preview failure with ErrorHandler
            this.errorHandler.logError('PREVIEW_FAILURE', error,
                this.errorHandler.createErrorContext(this.currentSettings));
            this.showErrors(['プレビューの表示中にエラーが発生しました']);
        }
    }

    // 設定検証（ErrorHandlerを使用）
    validateSettings(settings) {
        return this.errorHandler.validateSettings(settings);
    }

    // エラー表示
    showErrors(errors) {
        const existingError = document.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }

        if (errors.length > 0) {
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.style.cssText = `
                background-color: #fee2e2;
                border: 1px solid #fecaca;
                color: #dc2626;
                padding: 10px;
                border-radius: 4px;
                margin: 10px 0;
            `;
            errorDiv.innerHTML = errors.map(error => `<p>• ${error}</p>`).join('');

            const settingsPanel = document.querySelector('.settings-panel');
            settingsPanel.appendChild(errorDiv);

            return true;
        }

        return false;
    }

    // プリント生成
    generateWorksheet() {
        const settings = this.getCurrentSettings();
        const errors = this.validateSettings(settings);

        if (this.showErrors(errors)) {
            return;
        }

        try {
            this.currentSettings = settings;
            
            if (settings.sheetCount > 1) {
                // 複数シート生成
                this.currentSheets = this.problemGenerator.generateMultipleSheets(settings);
                
                const worksheets = this.worksheetRenderer.renderMultipleSheets(
                    this.currentSheets,
                    settings,
                    false
                );

                const previewArea = document.getElementById('worksheetPreview');
                previewArea.innerHTML = '';
                previewArea.appendChild(worksheets);
            } else {
                // 単一シート生成
                this.currentProblems = this.problemGenerator.generateProblems(settings);
                this.currentSheets = [{ sheetNumber: 1, problems: this.currentProblems }];
                
                const worksheet = this.worksheetRenderer.renderWorksheet(
                    this.currentProblems, 
                    settings, 
                    false
                );

                const previewArea = document.getElementById('worksheetPreview');
                previewArea.innerHTML = '';
                previewArea.appendChild(worksheet);
            }

            // ボタンの表示制御
            document.getElementById('printBtn').style.display = 'block';
            this.currentMode = 'problems';

            this.showSuccessMessage(`プリント（${settings.sheetCount}枚）を作成しました！`);

        } catch (error) {
            // Handle generation failure with ErrorHandler
            this.errorHandler.logError('GENERATION_FAILURE', error,
                this.errorHandler.createErrorContext(this.currentSettings));
            
            const recovery = this.errorHandler.handleGenerationFailure(error);
            
            if (recovery.action === 'retry') {
                // Could implement automatic retry here
                this.showErrors([recovery.message]);
            } else {
                this.showErrors([recovery.message]);
                if (recovery.suggestion) {
                    this.showErrors([recovery.suggestion]);
                }
            }
        }
    }

    // 印刷実行
    printWorksheet() {
        // 選択されたチェックボックスを確認
        const printProblems = document.getElementById('printProblems').checked;
        const printAnswers = document.getElementById('printAnswers').checked;
        const printAnswerList = document.getElementById('printAnswerList').checked;

        // Validate print selection using ErrorHandler
        const printErrors = this.errorHandler.validatePrintSelection({
            problems: printProblems,
            answers: printAnswers,
            answerList: printAnswerList
        });

        if (this.showErrors(printErrors)) {
            return;
        }

        try {
            // 印刷用のコンテンツを準備
            const previewArea = document.getElementById('worksheetPreview');
            const originalContent = previewArea.innerHTML;

            // 印刷するコンテンツを生成
            const printContainer = document.createElement('div');

            if (printProblems) {
                if (this.currentSettings.sheetCount > 1) {
                    const worksheets = this.worksheetRenderer.renderMultipleSheets(
                        this.currentSheets,
                        this.currentSettings,
                        false
                    );
                    printContainer.appendChild(worksheets);
                } else {
                    const worksheet = this.worksheetRenderer.renderWorksheet(
                        this.currentProblems,
                        this.currentSettings,
                        false
                    );
                    printContainer.appendChild(worksheet);
                }
            }

            if (printAnswers) {
                if (this.currentSettings.sheetCount > 1) {
                    const answerSheets = this.worksheetRenderer.renderMultipleSheets(
                        this.currentSheets,
                        this.currentSettings,
                        true
                    );
                    printContainer.appendChild(answerSheets);
                } else {
                    const answerSheet = this.worksheetRenderer.renderWorksheet(
                        this.currentProblems,
                        this.currentSettings,
                        true
                    );
                    printContainer.appendChild(answerSheet);
                }
            }

            if (printAnswerList) {
                const compactAnswerSheet = this.worksheetRenderer.renderCompactAnswerSheet(
                    this.currentSheets,
                    this.currentSettings
                );
                printContainer.appendChild(compactAnswerSheet);
            }

            // プレビューエリアを一時的に置き換え
            previewArea.innerHTML = '';
            previewArea.appendChild(printContainer);

            // 印刷用スタイルを適用
            this.worksheetRenderer.applyPrintStyles();

            // 少し遅延させて印刷ダイアログを開く
            setTimeout(() => {
                window.print();
                // 印刷後、元のコンテンツに戻す
                setTimeout(() => {
                    previewArea.innerHTML = originalContent;
                }, 100);
            }, 100);

        } catch (error) {
            // Handle print failure with ErrorHandler
            this.errorHandler.logError('PRINT_FAILURE', error, 
                this.errorHandler.createErrorContext(this.currentSettings));
            const recovery = this.errorHandler.handlePrintFailure(error);
            this.showErrors([recovery.message]);
        }
    }

    // レスポンシブ対応
    handleResize() {
        const mainContent = document.querySelector('.main-content');
        const settingsPanel = document.querySelector('.settings-panel');
        const previewArea = document.querySelector('.preview-area');
        const settingsContent = document.querySelector('.settings-content');
        const toggleBtn = document.getElementById('toggleSettings');

        if (window.innerWidth <= 768) {
            // モバイルレイアウト
            mainContent.style.gridTemplateColumns = '1fr';
            settingsPanel.style.order = '2';
            previewArea.style.order = '1';
            
            // モバイルでは設定を初期状態で非表示
            if (settingsContent && !settingsContent.classList.contains('show')) {
                settingsContent.style.display = 'none';
            }
        } else {
            // デスクトップレイアウト - 強制的に適用
            mainContent.style.display = 'grid';
            mainContent.style.gridTemplateColumns = '350px 1fr';
            mainContent.style.gap = '20px';
            settingsPanel.style.order = '';
            previewArea.style.order = '';
            
            // デスクトップでは設定を常に表示
            if (settingsContent) {
                settingsContent.style.display = 'block';
                settingsContent.classList.remove('show');
            }
            
            // トグルボタンのアイコンをリセット
            if (toggleBtn) {
                const icon = toggleBtn.querySelector('.toggle-icon');
                if (icon) icon.textContent = '⚙️';
            }
        }

        // プレビューが存在する場合は再描画
        this.refreshPreviewLayout();
    }

    // プレビューレイアウトの更新
    refreshPreviewLayout() {
        if (this.currentSheets.length === 0) return;

        try {
            const previewArea = document.getElementById('worksheetPreview');
            if (!previewArea || previewArea.querySelector('.placeholder')) return;

            // 現在の表示モードを判定
            const isAnswerMode = previewArea.querySelector('.worksheet-title')?.textContent?.includes('解答') || false;

            if (this.currentSettings.sheetCount > 1) {
                // 複数シートの再描画
                const worksheets = this.worksheetRenderer.renderMultipleSheets(
                    this.currentSheets,
                    this.currentSettings,
                    isAnswerMode
                );

                previewArea.innerHTML = '';
                previewArea.appendChild(worksheets);
            } else {
                // 単一シートの再描画
                const worksheet = this.worksheetRenderer.renderWorksheet(
                    this.currentProblems, 
                    this.currentSettings, 
                    isAnswerMode
                );

                previewArea.innerHTML = '';
                previewArea.appendChild(worksheet);
            }
        } catch (error) {
            console.error('プレビュー更新エラー:', error);
        }
    }

    // タッチイベントの最適化
    optimizeTouchEvents() {
        // ボタンのタッチフィードバック
        const buttons = document.querySelectorAll('.btn, .toggle-btn');
        buttons.forEach(button => {
            button.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.98)';
            }, { passive: true });
            
            button.addEventListener('touchend', function() {
                this.style.transform = '';
            }, { passive: true });
        });

        // ラジオボタンのタッチ最適化
        const radioLabels = document.querySelectorAll('.radio-group label');
        radioLabels.forEach(label => {
            label.addEventListener('touchstart', function() {
                this.style.backgroundColor = '#e5e7eb';
            }, { passive: true });
            
            label.addEventListener('touchend', function() {
                setTimeout(() => {
                    this.style.backgroundColor = '';
                }, 100);
            }, { passive: true });
        });

        // チェックボックスのタッチ最適化
        const checkboxLabels = document.querySelectorAll('label:has(input[type="checkbox"])');
        checkboxLabels.forEach(label => {
            label.addEventListener('touchstart', function() {
                this.style.backgroundColor = '#e5e7eb';
            }, { passive: true });
            
            label.addEventListener('touchend', function() {
                setTimeout(() => {
                    this.style.backgroundColor = '';
                }, 100);
            }, { passive: true });
        });
    }

    // モバイル向けの成功メッセージ表示
    showSuccessMessage(message) {
        const existingMessage = document.querySelector('.success-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        const messageDiv = document.createElement('div');
        messageDiv.className = 'success-message';
        
        // モバイルかどうかで表示位置を調整
        const isMobile = window.innerWidth <= 768;
        
        messageDiv.style.cssText = `
            background-color: #dcfce7;
            border: 1px solid #bbf7d0;
            color: #166534;
            padding: ${isMobile ? '15px' : '10px'};
            border-radius: 8px;
            margin: ${isMobile ? '15px 0' : '10px 0'};
            font-size: ${isMobile ? '16px' : '14px'};
            text-align: center;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            position: ${isMobile ? 'fixed' : 'static'};
            ${isMobile ? 'top: 20px; left: 20px; right: 20px; z-index: 1000;' : ''}
        `;
        messageDiv.textContent = message;

        if (isMobile) {
            document.body.appendChild(messageDiv);
        } else {
            const settingsPanel = document.querySelector('.settings-panel');
            settingsPanel.appendChild(messageDiv);
        }

        // 3秒後に自動削除
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 3000);
    }
}

// アプリケーション初期化
document.addEventListener('DOMContentLoaded', () => {
    const app = new MathWorksheetApp();
    
    // 初期レイアウト設定
    app.handleResize();
    
    // リサイズイベント
    window.addEventListener('resize', () => {
        app.handleResize();
    });
    
    // タッチイベント最適化
    app.optimizeTouchEvents();
    
    // モバイルでのビューポート調整
    if (window.innerWidth <= 768) {
        const viewport = document.querySelector('meta[name="viewport"]');
        if (viewport) {
            viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
        }
    }
    
    // デスクトップレイアウト強制適用
    if (window.innerWidth > 768) {
        const mainContent = document.querySelector('.main-content');
        const settingsPanel = document.querySelector('.settings-panel');
        const previewArea = document.querySelector('.preview-area');
        
        if (mainContent) {
            mainContent.style.display = 'grid';
            mainContent.style.gridTemplateColumns = '350px 1fr';
            mainContent.style.gap = '20px';
        }
        
        if (settingsPanel) {
            settingsPanel.style.gridColumn = '1';
            settingsPanel.style.order = '1';
        }
        
        if (previewArea) {
            previewArea.style.gridColumn = '2';
            previewArea.style.order = '2';
        }
    }
});

// サービスワーカー登録（オフライン対応）
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
