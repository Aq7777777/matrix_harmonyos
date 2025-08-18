import { MatrixPluginProtocol } from '../MatrixPluginProtocol';
import { BaseIssueData } from '../MatrixIssue';
/**
 * FPS问题数据类
 */
export declare class FpsIssueData extends BaseIssueData {
    fps: number;
    threshold: number;
    constructor(fps: number, threshold: number);
}
/**
 * FPS监控插件
 */
export declare class FpsMonitorPlugin implements MatrixPluginProtocol {
    private static readonly PLUGIN_ID;
    private isRunning;
    private startTime;
    private frameCount;
    private intervalId;
    private threshold;
    private checkInterval;
    /**
     * 设置FPS阈值
     * @param threshold 阈值
     */
    setThreshold(threshold: number): void;
    getPluginId(): string;
    init(): void;
    start(): void;
    stop(): void;
    destroy(): void;
    isStarted(): boolean;
    /**
     * 报告低FPS问题
     */
    private reportLowFps;
}
