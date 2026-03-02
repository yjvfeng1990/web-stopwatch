// WEB秒表计时器 - 核心逻辑
// 使用 performance.now() 实现毫秒级精度

class Stopwatch {
    constructor() {
        this.startTime = 0;
        this.elapsedTime = 0;
        this.isRunning = false;
        this.animationFrameId = null;
        this.laps = [];
        this.settings = {
            theme: 'light',
            soundEnabled: true,
            precision: 'millisecond'
        };
        
        this.initElements();
        // 初始化按钮状态管理器（优化新增）
        this.buttonStateManager = new ButtonStateManager(this);
        this.bindEvents();
        this.loadSettings();
        this.updateDisplay();
    }
    
    // 初始化DOM元素引用
    initElements() {
        // 时间显示
        this.timeDisplay = document.getElementById('timeDisplay');
        this.statusText = document.getElementById('statusText');
        this.elapsedTimeDisplay = document.getElementById('elapsedTime');
        
        // 控制按钮
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.lapBtn = document.getElementById('lapBtn');
        
        // 计次相关
        this.lapList = document.getElementById('lapList');
        this.lapCount = document.getElementById('lapCount');
        
        // 设置相关
        this.themeSelect = document.getElementById('themeSelect');
        this.soundToggle = document.getElementById('soundToggle');
        this.precisionSelect = document.getElementById('precisionSelect');
        this.settingsToggle = document.getElementById('settingsToggle');
        this.settingsPanel = document.getElementById('settingsPanel');
    }
    
    // 绑定事件监听器
    bindEvents() {
        // 控制按钮事件（带点击动画）
        this.startBtn.addEventListener('click', () => {
            this.animateButtonClick(this.startBtn);
            this.start();
        });
        this.pauseBtn.addEventListener('click', () => {
            this.animateButtonClick(this.pauseBtn);
            this.pause();
        });
        this.resetBtn.addEventListener('click', () => {
            this.animateButtonClick(this.resetBtn);
            this.reset();
        });
        this.lapBtn.addEventListener('click', () => {
            this.animateButtonClick(this.lapBtn);
            this.recordLap();
        });
        
        // 设置事件
        this.themeSelect.addEventListener('change', (e) => this.changeTheme(e.target.value));
        this.soundToggle.addEventListener('change', (e) => this.toggleSound(e.target.checked));
        this.precisionSelect.addEventListener('change', (e) => this.changePrecision(e.target.value));
        this.settingsToggle.addEventListener('click', () => this.toggleSettings());
        
        // 键盘快捷键支持
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
    }
    
    // 按钮点击动画效果
    animateButtonClick(button) {
        button.classList.add('clicking');
        setTimeout(() => {
            button.classList.remove('clicking');
        }, 200);
    }
    
    // 加载保存的设置
    loadSettings() {
        const savedSettings = localStorage.getItem('stopwatchSettings');
        if (savedSettings) {
            this.settings = { ...this.settings, ...JSON.parse(savedSettings) };
        }
        
        // 应用设置到UI
        this.themeSelect.value = this.settings.theme;
        this.soundToggle.checked = this.settings.soundEnabled;
        this.precisionSelect.value = this.settings.precision;
        this.applyTheme(this.settings.theme);
    }
    
    // 保存设置
    saveSettings() {
        localStorage.setItem('stopwatchSettings', JSON.stringify(this.settings));
    }
    
    // 开始计时
    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.startTime = performance.now() - this.elapsedTime;
            
            // 更新按钮状态（通过按钮状态管理器）
            this.buttonStateManager.updateButtonStates();
            
            // 更新状态显示
            this.statusText.textContent = '运行中';
            this.statusText.style.color = '#4caf50';
            
            // 添加运行中动画
            this.timeDisplay.classList.add('running');
            
            // 播放声音（如果启用）
            if (this.settings.soundEnabled) {
                this.playSound('start');
            }
            
            // 开始更新循环
            this.update();
        }
    }
    
    // 暂停计时
    pause() {
        if (this.isRunning) {
            this.isRunning = false;
            
            // 更新按钮状态（通过按钮状态管理器）
            this.buttonStateManager.updateButtonStates();
            
            // 更新状态显示
            this.statusText.textContent = '已暂停';
            this.statusText.style.color = '#ff9800';
            
            // 移除运行中动画
            this.timeDisplay.classList.remove('running');
            
            // 播放声音（如果启用）
            if (this.settings.soundEnabled) {
                this.playSound('pause');
            }
            
            // 停止动画帧
            if (this.animationFrameId) {
                cancelAnimationFrame(this.animationFrameId);
                this.animationFrameId = null;
            }
        }
    }
    
    // 重置计时器
    reset() {
        this.isRunning = false;
        this.startTime = 0;
        this.elapsedTime = 0;
        this.laps = [];
        
        // 更新按钮状态（通过按钮状态管理器）
        this.buttonStateManager.updateButtonStates();
        
        // 更新状态显示
        this.statusText.textContent = '已停止';
        this.statusText.style.color = '#f44336';
        
        // 移除运行中动画
        this.timeDisplay.classList.remove('running');
        
        // 停止动画帧
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
        
        // 播放声音（如果启用）
        if (this.settings.soundEnabled) {
            this.playSound('reset');
        }
        
        // 更新显示
        this.updateDisplay();
        this.updateLapList();
    }
    
    // 记录分段
    recordLap() {
        if (this.isRunning || this.elapsedTime > 0) {
            const lapTime = this.elapsedTime;
            const lapNumber = this.laps.length + 1;
            
            // 计算与前一个分段的差值
            let lapDifference = lapTime;
            if (this.laps.length > 0) {
                lapDifference = lapTime - this.laps[this.laps.length - 1].time;
            }
            
            this.laps.push({
                number: lapNumber,
                time: lapTime,
                difference: lapDifference,
                timestamp: Date.now()
            });
            
            // 播放声音（如果启用）
            if (this.settings.soundEnabled) {
                this.playSound('lap');
            }
            
            // 更新计次列表
            this.updateLapList();
            
            // 更新按钮状态（因为计次后重置按钮应启用）
            this.buttonStateManager.updateButtonStates();
        }
    }
    
    // 更新时间显示
    update() {
        if (this.isRunning) {
            this.elapsedTime = performance.now() - this.startTime;
            this.animationFrameId = requestAnimationFrame(() => this.update());
        }
        this.updateDisplay();
    }
    
    // 更新显示内容
    updateDisplay() {
        // 格式化时间显示
        const formattedTime = this.formatTime(this.elapsedTime);
        this.timeDisplay.textContent = formattedTime;
        
        // 更新累计时间
        this.elapsedTimeDisplay.textContent = `${Math.floor(this.elapsedTime / 1000)}秒`;
        
        // 更新计次数量
        this.lapCount.textContent = `${this.laps.length} 次`;
    }
    
    // 格式化时间（毫秒 -> 时:分:秒.毫秒）
    formatTime(milliseconds) {
        const hrs = Math.floor(milliseconds / 3600000);
        const mins = Math.floor((milliseconds % 3600000) / 60000);
        const secs = Math.floor((milliseconds % 60000) / 1000);
        const ms = Math.floor(milliseconds % 1000);
        
        if (this.settings.precision === 'second') {
            // 秒精度模式
            return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        } else {
            // 毫秒精度模式（默认）
            return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(3, '0')}`;
        }
    }
    
    // 更新计次列表
    updateLapList() {
        if (this.laps.length === 0) {
            this.lapList.innerHTML = `
                <div class="lap-empty">
                    <i class="fas fa-flag-checkered"></i>
                    <p>暂无分段记录</p>
                    <p class="lap-hint">点击"计次"按钮记录分段时间</p>
                </div>
            `;
            return;
        }
        
        let lapItemsHTML = '';
        
        // 按时间排序（最新的在最前面）
        const sortedLaps = [...this.laps].sort((a, b) => b.number - a.number);
        
        sortedLaps.forEach(lap => {
            const lapTimeFormatted = this.formatTime(lap.time);
            const lapDifferenceFormatted = this.formatTime(lap.difference);
            
            lapItemsHTML += `
                <div class="lap-item">
                    <div class="lap-number">#${lap.number}</div>
                    <div class="lap-time">${lapTimeFormatted}</div>
                    <div class="lap-duration">+${lapDifferenceFormatted}</div>
                </div>
            `;
        });
        
        this.lapList.innerHTML = lapItemsHTML;
    }
    
    // 切换主题
    changeTheme(theme) {
        this.settings.theme = theme;
        this.applyTheme(theme);
        this.saveSettings();
    }
    
    // 应用主题
    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
    }
    
    // 切换声音
    toggleSound(enabled) {
        this.settings.soundEnabled = enabled;
        this.saveSettings();
    }
    
    // 更改精度
    changePrecision(precision) {
        this.settings.precision = precision;
        this.saveSettings();
        this.updateDisplay(); // 立即更新显示格式
    }
    
    // 切换设置面板
    toggleSettings() {
        const settingsContent = this.settingsPanel.querySelector('.settings-content');
        const toggleIcon = this.settingsToggle.querySelector('i');
        
        if (settingsContent.style.display === 'none') {
            settingsContent.style.display = 'grid';
            toggleIcon.classList.remove('fa-chevron-down');
            toggleIcon.classList.add('fa-chevron-up');
        } else {
            settingsContent.style.display = 'none';
            toggleIcon.classList.remove('fa-chevron-up');
            toggleIcon.classList.add('fa-chevron-down');
        }
    }
    
    // 播放声音
    playSound(type) {
        try {
            // 创建音频上下文（如果需要更复杂的声音可以扩展）
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            // 根据类型设置频率
            let frequency = 440; // A4
            switch (type) {
                case 'start':
                    frequency = 523.25; // C5
                    break;
                case 'pause':
                    frequency = 392.00; // G4
                    break;
                case 'reset':
                    frequency = 349.23; // F4
                    break;
                case 'lap':
                    frequency = 659.25; // E5
                    break;
            }
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = frequency;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
            
        } catch (error) {
            console.log('音频播放失败，可能是浏览器不支持或用户禁用了音频', error);
        }
    }
    
    // 键盘快捷键
    handleKeyPress(e) {
        // 空格键：开始/暂停
        if (e.code === 'Space') {
            e.preventDefault(); // 防止页面滚动
            if (this.isRunning) {
                this.pause();
            } else {
                this.start();
            }
        }
        
        // L键：计次
        if (e.code === 'KeyL' && !e.ctrlKey && !e.altKey) {
            e.preventDefault();
            this.recordLap();
        }
        
        // R键：重置
        if (e.code === 'KeyR' && !e.ctrlKey && !e.altKey) {
            e.preventDefault();
            this.reset();
        }
        
        // ESC键：关闭设置面板
        if (e.code === 'Escape') {
            const settingsContent = this.settingsPanel.querySelector('.settings-content');
            if (settingsContent.style.display !== 'none') {
                this.toggleSettings();
            }
        }
    }
}

// 按钮状态管理器（优化新增）
class ButtonStateManager {
    constructor(stopwatch) {
        this.stopwatch = stopwatch;
        this.init();
    }
    
    init() {
        this.updateButtonStates();
        this.bindButtonEvents();
    }
    
    updateButtonStates() {
        const { isRunning, elapsedTime, laps } = this.stopwatch;
        
        // 开始按钮状态
        this.stopwatch.startBtn.disabled = isRunning;
        
        // 暂停按钮状态
        this.stopwatch.pauseBtn.disabled = !isRunning;
        
        // 重置按钮状态
        this.stopwatch.resetBtn.disabled = elapsedTime === 0 && laps.length === 0;
        
        // 计次按钮状态
        this.stopwatch.lapBtn.disabled = !isRunning && elapsedTime === 0;
        
        // 添加状态类
        this.updateButtonClasses();
    }
    
    updateButtonClasses() {
        const { isRunning } = this.stopwatch;
        
        // 移除所有状态类
        const allButtons = [
            this.stopwatch.startBtn,
            this.stopwatch.pauseBtn,
            this.stopwatch.resetBtn,
            this.stopwatch.lapBtn
        ];
        
        allButtons.forEach(btn => {
            btn.classList.remove('active', 'running');
        });
        
        // 添加当前状态类
        if (isRunning) {
            this.stopwatch.pauseBtn.classList.add('active');
            this.stopwatch.startBtn.classList.add('running');
        } else if (this.stopwatch.elapsedTime > 0) {
            this.stopwatch.startBtn.classList.add('active');
        }
    }
    
    bindButtonEvents() {
        // 添加按钮交互事件
        const buttons = [
            this.stopwatch.startBtn,
            this.stopwatch.pauseBtn,
            this.stopwatch.resetBtn,
            this.stopwatch.lapBtn
        ];
        
        buttons.forEach(btn => {
            btn.addEventListener('mousedown', () => {
                btn.classList.add('pressed');
            });
            
            btn.addEventListener('mouseup', () => {
                btn.classList.remove('pressed');
            });
            
            btn.addEventListener('mouseleave', () => {
                btn.classList.remove('pressed');
            });
            
            // 触摸设备支持
            btn.addEventListener('touchstart', () => {
                btn.classList.add('pressed');
            });
            
            btn.addEventListener('touchend', () => {
                btn.classList.remove('pressed');
            });
        });
    }
}

// 页面加载完成后初始化秒表
document.addEventListener('DOMContentLoaded', () => {
    console.log('Web秒表计时器正在启动...');
    console.log('技术架构：Vanilla JavaScript + HTML5 + CSS3');
    console.log('时间精度：performance.now() 毫秒级');
    
    // 创建秒表实例
    const stopwatch = new Stopwatch();
    
    // 全局导出（用于调试）
    window.stopwatch = stopwatch;
    
    console.log('秒表已就绪，可以使用以下快捷键：');
    console.log('- 空格键：开始/暂停');
    console.log('- L键：记录分段');
    console.log('- R键：重置');
    console.log('- ESC键：关闭设置面板');
    
    // 初始化设置面板状态
    const settingsContent = document.querySelector('.settings-content');
    settingsContent.style.display = 'none';
});