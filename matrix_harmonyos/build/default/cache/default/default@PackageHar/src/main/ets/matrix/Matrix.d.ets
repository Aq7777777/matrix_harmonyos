import { MatrixPluginProtocol } from './MatrixPluginProtocol';
import { MatrixBuilder } from './MatrixBuilder';
import { MatrixIssue } from './MatrixIssue';
/**
 * Matrix核心类，负责管理所有插件和整体功能
 */
export declare class Matrix {
    private static instance;
    private builders;
    private plugins;
    private listener;
    /**
     * 获取单例实例
     */
    /**
     * 获取单例实例
     */
    static getInstance(): Matrix;
    /**
     * 添加Matrix构建器
     * @param builder Matrix构建器
     */
    addMatrixBuilder(builder: MatrixBuilder): void;
    /**
     * 添加单个插件
     * @param plugin 插件实例
     */
    addPlugin(plugin: MatrixPluginProtocol): void;
    /**
     * 启动所有插件
     */
    startAllPlugins(): void;
    /**
     * 停止所有插件
     */
    stopAllPlugins(): void;
    /**
     * 销毁所有插件
     */
    destroyAllPlugins(): void;
    /**
     * 根据ID获取插件
     * @param pluginId 插件ID
     * @returns 插件实例或null
     */
    getPlugin(pluginId: string): MatrixPluginProtocol | null;
    /**
     * 报告问题
     * @param issue 问题实例
     */
    reportIssue(issue: MatrixIssue): void;
    /**
     * 通知插件初始化
     */
    private notifyPluginInit;
    /**
     * 通知插件启动
     */
    private notifyPluginStart;
    /**
     * 通知插件停止
     */
    private notifyPluginStop;
    /**
     * 通知插件销毁
     */
    private notifyPluginDestroy;
}
