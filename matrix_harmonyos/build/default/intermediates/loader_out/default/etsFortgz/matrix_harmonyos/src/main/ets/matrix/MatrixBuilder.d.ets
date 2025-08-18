import { MatrixPluginProtocol } from './MatrixPluginProtocol';
import { MatrixPluginListenerDelegate } from './MatrixPluginListener';
/**
 * Matrix构建器类，用于配置和创建Matrix实例
 */
export declare class MatrixBuilder {
    pluginListener: MatrixPluginListenerDelegate | null;
    private plugins;
    /**
     * 添加插件
     * @param plugin 插件实例
     */
    addPlugin(plugin: MatrixPluginProtocol): MatrixBuilder;
    /**
     * 获取所有插件
     */
    getPlugins(): MatrixPluginProtocol[];
}
