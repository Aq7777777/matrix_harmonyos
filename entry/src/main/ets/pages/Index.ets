// 导入Matrix组件
import { MainPage } from 'matrix_harmonyos';
import { Matrix } from 'matrix_harmonyos/src/main/ets/matrix/Matrix';
import { FpsMonitorPlugin } from 'matrix_harmonyos/src/main/ets/matrix/plugins/FpsMonitorPlugin';
import { MemoryMonitorPlugin } from 'matrix_harmonyos/src/main/ets/matrix/plugins/MemoryMonitorPlugin';
import { MatrixPluginProtocol } from 'matrix_harmonyos/src/main/ets/matrix/MatrixPluginProtocol';

@Entry
@Component
struct Index {
  // 标记是否已经手动注册插件
  private pluginsRegistered: boolean = false;

  build() {
    Column() {
      Text('测试')
        .fontSize(20)
      // 添加Matrix组件
      MainPage()
        .id('MatrixComponent')
        .alignRules({
          bottom: { anchor: 'HelloWorld', align: VerticalAlign.Bottom },
          middle: { anchor: '__container__', align: HorizontalAlign.Center }
        })
        .margin({ top: 50 }) // 使用margin替代offset
    }
    .height('100%')
    .width('100%')
  }

  // 在页面onPageShow生命周期中添加
  onPageShow() {
    console.log('Index page shown, initializing Matrix...');
    const matrix = Matrix.getInstance();
    console.log(`Matrix instance ID: ${matrix}`);

    // 立即检查插件状态
    this.checkPluginStatus(matrix, 'fps_monitor_plugin', 'FPS插件（初始）');
    this.checkPluginStatus(matrix, 'memory_monitor', '内存插件（初始）');

    // 如果插件未找到，尝试手动注册
    if (!this.pluginsRegistered) {
      this.tryRegisterPlugins(matrix);
      // 注册后立即检查
      this.checkPluginStatus(matrix, 'fps_monitor_plugin', 'FPS插件（注册后）');
      this.checkPluginStatus(matrix, 'memory_monitor', '内存插件（注册后）');
    }

    // 启动所有插件
    matrix.startAllPlugins();
    console.log('Matrix startAllPlugins called');

    // 启动后立即检查
    this.checkPluginStatus(matrix, 'fps_monitor_plugin', 'FPS插件（启动后）');
    this.checkPluginStatus(matrix, 'memory_monitor', '内存插件（启动后）');

    // 延迟检查插件状态
    setTimeout(() => {
      this.checkPluginStatus(matrix, 'fps_monitor_plugin', 'FPS插件（延迟2秒）');
      this.checkPluginStatus(matrix, 'memory_monitor', '内存插件（延迟2秒）');
    }, 2000);
  }

  // 检查并打印插件状态
  private checkPluginStatus(matrix: Matrix, pluginId: string, pluginName: string): void {
    const plugin = matrix.getPlugin(pluginId);
    if (plugin) {
      console.log(`${pluginName}状态: ${plugin.isStarted() ? '运行中' : '已停止'}, ID: ${plugin.getPluginId()}`);
    } else {
      console.log(`${pluginName}未找到! 插件ID: ${pluginId}`);
    }
  }

  // 尝试手动注册插件
  private tryRegisterPlugins(matrix: Matrix): void {
    console.log('尝试手动注册插件...');

    // 添加FPS监控插件
    const fpsPlugin = new FpsMonitorPlugin();
    fpsPlugin.setThreshold(45);
    matrix.addPlugin(fpsPlugin);
    console.log(`手动注册FPS插件: ${fpsPlugin.getPluginId()}`);

    // 添加内存监控插件
    const memoryPlugin = new MemoryMonitorPlugin();
    memoryPlugin.setMemoryThreshold(300 * 1024 * 1024);
    matrix.addPlugin(memoryPlugin);
    console.log(`手动注册内存插件: ${memoryPlugin.getPluginId()}`);

    this.pluginsRegistered = true;
  }
}
