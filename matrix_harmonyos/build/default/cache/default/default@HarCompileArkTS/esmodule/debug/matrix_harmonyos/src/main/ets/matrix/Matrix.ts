import type { MatrixPluginProtocol } from './MatrixPluginProtocol';
import type { MatrixBuilder } from './MatrixBuilder';
import type { MatrixIssue } from './MatrixIssue';
import type { MatrixPluginListenerDelegate } from './MatrixPluginListener';
/**
 * Matrix核心类，负责管理所有插件和整体功能
 */
export class Matrix {
    private static instance: Matrix | null = null;
    private builders: MatrixBuilder[] = [];
    private plugins: Map<string, MatrixPluginProtocol> = new Map();
    private listener: MatrixPluginListenerDelegate | null = null;
    /**
     * 获取单例实例
     */
    /**
     * 获取单例实例
     */
    public static getInstance(): Matrix {
        if (!Matrix.instance) {
            Matrix.instance = new Matrix();
        }
        return Matrix.instance;
    }
    /**
     * 添加Matrix构建器
     * @param builder Matrix构建器
     */
    public addMatrixBuilder(builder: MatrixBuilder): void {
        this.builders.push(builder);
        this.listener = builder.pluginListener;
        // 添加构建器中的所有插件
        const plugins = builder.getPlugins();
        for (const plugin of plugins) {
            this.addPlugin(plugin);
        }
    }
    /**
     * 添加单个插件
     * @param plugin 插件实例
     */
    public addPlugin(plugin: MatrixPluginProtocol): void {
        const pluginId = plugin.getPluginId();
        if (this.plugins.has(pluginId)) {
            console.warn(`Plugin ${pluginId} already exists, skipping...`);
            return;
        }
        this.plugins.set(pluginId, plugin);
        plugin.init();
        this.notifyPluginInit(plugin);
    }
    /**
     * 启动所有插件
     */
    public startAllPlugins(): void {
        this.plugins.forEach((plugin) => {
            if (!plugin.isStarted()) {
                plugin.start();
                this.notifyPluginStart(plugin);
            }
        });
    }
    /**
     * 停止所有插件
     */
    public stopAllPlugins(): void {
        this.plugins.forEach((plugin) => {
            if (plugin.isStarted()) {
                plugin.stop();
                this.notifyPluginStop(plugin);
            }
        });
    }
    /**
     * 销毁所有插件
     */
    public destroyAllPlugins(): void {
        this.plugins.forEach((plugin) => {
            plugin.destroy();
            this.notifyPluginDestroy(plugin);
        });
        this.plugins.clear();
    }
    /**
     * 根据ID获取插件
     * @param pluginId 插件ID
     * @returns 插件实例或null
     */
    public getPlugin(pluginId: string): MatrixPluginProtocol | null {
        return this.plugins.get(pluginId) || null;
    }
    /**
     * 报告问题
     * @param issue 问题实例
     */
    public reportIssue(issue: MatrixIssue): void {
        console.log(`[Matrix] 问题报告: ${issue.issueType} - ${issue.issueId}`);
        if (this.listener && this.listener.onReportIssue) {
            this.listener.onReportIssue(issue);
        }
    }
    /**
     * 通知插件初始化
     */
    private notifyPluginInit(plugin: MatrixPluginProtocol): void {
        if (this.listener && this.listener.onInit) {
            this.listener.onInit(plugin);
        }
    }
    /**
     * 通知插件启动
     */
    private notifyPluginStart(plugin: MatrixPluginProtocol): void {
        if (this.listener && this.listener.onStart) {
            this.listener.onStart(plugin);
        }
    }
    /**
     * 通知插件停止
     */
    private notifyPluginStop(plugin: MatrixPluginProtocol): void {
        if (this.listener && this.listener.onStop) {
            this.listener.onStop(plugin);
        }
    }
    /**
     * 通知插件销毁
     */
    private notifyPluginDestroy(plugin: MatrixPluginProtocol): void {
        if (this.listener && this.listener.onDestroy) {
            this.listener.onDestroy(plugin);
        }
    }
}
