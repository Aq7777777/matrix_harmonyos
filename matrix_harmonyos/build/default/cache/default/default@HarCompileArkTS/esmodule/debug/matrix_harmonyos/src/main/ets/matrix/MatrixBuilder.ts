import type { MatrixPluginProtocol } from './MatrixPluginProtocol';
import type { MatrixPluginListenerDelegate } from './MatrixPluginListener';
/**
 * Matrix构建器类，用于配置和创建Matrix实例
 */
export class MatrixBuilder {
    public pluginListener: MatrixPluginListenerDelegate | null = null;
    private plugins: MatrixPluginProtocol[] = [];
    /**
     * 添加插件
     * @param plugin 插件实例
     */
    public addPlugin(plugin: MatrixPluginProtocol): MatrixBuilder {
        this.plugins.push(plugin);
        return this;
    }
    /**
     * 获取所有插件
     */
    public getPlugins(): MatrixPluginProtocol[] {
        return [...this.plugins];
    }
}
