import type { MatrixPluginProtocol } from '../MatrixPluginProtocol';
import { Matrix } from "@normalized:N&&&matrix_harmonyos/src/main/ets/matrix/Matrix&1.0.0";
import { MatrixIssue, BaseIssueData } from "@normalized:N&&&matrix_harmonyos/src/main/ets/matrix/MatrixIssue&1.0.0";
/**
 * FPS问题数据类
 */
export class FpsIssueData extends BaseIssueData {
    public fps: number;
    public threshold: number;
    constructor(fps: number, threshold: number) {
        super();
        this.fps = fps;
        this.threshold = threshold;
    }
}
/**
 * FPS监控插件
 */
export class FpsMonitorPlugin implements MatrixPluginProtocol {
    private static readonly PLUGIN_ID = 'fps_monitor_plugin';
    private isRunning = false;
    private startTime = 0;
    private frameCount = 0;
    private intervalId: number = -1;
    private threshold = 50; // FPS低于此值将被认为是卡顿
    private checkInterval = 16; // 约60fps的间隔
    /**
     * 设置FPS阈值
     * @param threshold 阈值
     */
    public setThreshold(threshold: number): void {
        this.threshold = threshold;
    }
    getPluginId(): string {
        return FpsMonitorPlugin.PLUGIN_ID;
    }
    init(): void {
        console.log('FpsMonitorPlugin initialized');
    }
    start(): void {
        if (this.isRunning) {
            return;
        }
        this.isRunning = true;
        this.startTime = Date.now();
        this.frameCount = 0;
        // 使用鸿蒙的requestAnimationFrame模拟FPS监控
        const updateFps = () => {
            if (!this.isRunning) {
                return;
            }
            this.frameCount++;
            const currentTime = Date.now();
            const elapsedTime = currentTime - this.startTime;
            if (elapsedTime >= 1000) { // 每秒计算一次FPS
                const fps = Math.round((this.frameCount * 1000) / elapsedTime);
                console.log(`Current FPS: ${fps}`);
                if (fps < this.threshold) {
                    this.reportLowFps(fps);
                }
                this.startTime = currentTime;
                this.frameCount = 0;
            }
            this.intervalId = setTimeout(updateFps, this.checkInterval);
        };
        updateFps();
        console.log('FpsMonitorPlugin started');
    }
    stop(): void {
        if (!this.isRunning) {
            return;
        }
        this.isRunning = false;
        if (this.intervalId !== -1) {
            clearTimeout(this.intervalId);
            this.intervalId = -1;
        }
        console.log('FpsMonitorPlugin stopped');
    }
    destroy(): void {
        this.stop();
        console.log('FpsMonitorPlugin destroyed');
    }
    isStarted(): boolean {
        return this.isRunning;
    }
    /**
     * 报告低FPS问题
     */
    private reportLowFps(fps: number): void {
        const issueData = new FpsIssueData(fps, this.threshold);
        const issue = new MatrixIssue(`fps_${Date.now()}`, 'low_fps', FpsMonitorPlugin.PLUGIN_ID, issueData);
        Matrix.getInstance().reportIssue(issue);
    }
}
