/**
 * 所有Matrix插件必须实现的接口
 */
export interface MatrixPluginProtocol {
    /**
     * 获取插件ID
     */
    getPluginId(): string;
    /**
     * 初始化插件
     */
    init(): void;
    /**
     * 启动插件
     */
    start(): void;
    /**
     * 停止插件
     */
    stop(): void;
    /**
     * 销毁插件
     */
    destroy(): void;
    /**
     * 检查插件是否已启动
     */
    isStarted(): boolean;
}
