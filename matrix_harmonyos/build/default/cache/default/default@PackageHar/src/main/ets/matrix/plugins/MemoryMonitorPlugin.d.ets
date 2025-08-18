import { MatrixPluginProtocol } from '../MatrixPluginProtocol';
import { BaseIssueData } from '../MatrixIssue';
/**
 * 内存信息接口
 */
export interface MemoryInfo {
    totalJSHeapSize: number;
    usedJSHeapSize: number;
    jsHeapSizeLimit: number;
}
/**
 * 内存问题数据类
 */
export declare class MemoryIssueData extends BaseIssueData {
    usedMemory: number;
    totalMemory: number;
    threshold: number;
    constructor(usedMemory: number, totalMemory: number, threshold: number);
}
/**
 * 内存监控插件
 */
export declare class MemoryMonitorPlugin implements MatrixPluginProtocol {
    private static readonly PLUGIN_ID;
    private isRunning;
    private intervalId;
    private memoryThreshold;
    private checkInterval;
    /**
     * 设置内存阈值
     * @param threshold 阈值(字节)
     */
    setMemoryThreshold(threshold: number): void;
    getPluginId(): string;
    init(): void;
    start(): void;
    stop(): void;
    destroy(): void;
    isStarted(): boolean;
    /**
     * 检查内存使用情况
     */
    private checkMemoryUsage;
    /**
     * 获取内存信息
     */
    private getMemoryInfo;
    /**
     * 报告高内存使用问题
     */
    private reportHighMemoryUsage;
}
