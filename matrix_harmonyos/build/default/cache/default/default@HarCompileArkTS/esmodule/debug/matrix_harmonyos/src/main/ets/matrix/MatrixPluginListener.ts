import type { MatrixPluginProtocol } from './MatrixPluginProtocol';
import type { MatrixIssue } from './MatrixIssue';
/**
 * 插件事件监听器接口
 */
export interface MatrixPluginListenerDelegate {
    /**
     * 插件初始化时调用
     */
    onInit?: (plugin: MatrixPluginProtocol) => void;
    /**
     * 插件启动时调用
     */
    onStart?: (plugin: MatrixPluginProtocol) => void;
    /**
     * 插件停止时调用
     */
    onStop?: (plugin: MatrixPluginProtocol) => void;
    /**
     * 插件销毁时调用
     */
    onDestroy?: (plugin: MatrixPluginProtocol) => void;
    /**
     * 报告问题时调用
     */
    onReportIssue?: (issue: MatrixIssue) => void;
}
