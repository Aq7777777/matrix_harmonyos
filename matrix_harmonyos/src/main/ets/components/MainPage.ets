import { Matrix } from '../matrix/Matrix';
import { MatrixBuilder } from '../matrix/MatrixBuilder';
import { FpsMonitorPlugin } from '../matrix/plugins/FpsMonitorPlugin';
import { MemoryMonitorPlugin } from '../matrix/plugins/MemoryMonitorPlugin';
import { MatrixPluginListenerDelegate } from '../matrix/MatrixPluginListener';
import { MatrixIssue } from '../matrix/MatrixIssue';
import { MatrixPluginProtocol } from '../matrix/MatrixPluginProtocol';

@Component
export struct MainPage {
  @State message: string = 'Hello World';
  private matrixListener: MatrixPluginListenerDelegate = this.createMatrixListener();

  onPageShow() {
    // 初始化Matrix
    this.initMatrix();
  }

  onPageHide() {
    // 停止Matrix监控
    this.stopMatrix();
  }

  build() {
    Row() {
      Column() {
        Text(this.message)
          .fontSize($r('app.float.page_text_font_size'))
          .fontWeight(FontWeight.Bold)
          .onClick(() => {
            this.message = 'Welcome';
          })
      }
      .width('100%')
    }
    .height('100%')
  }

  /**
   * 初始化Matrix
   */
  private initMatrix(): void {
    const matrix = Matrix.getInstance();
    const builder = new MatrixBuilder();
    builder.pluginListener = this.matrixListener;

    // 添加FPS监控插件
    const fpsPlugin = new FpsMonitorPlugin();
    fpsPlugin.setThreshold(45); // 设置FPS阈值
    builder.addPlugin(fpsPlugin);

    // 添加内存监控插件
    const memoryPlugin = new MemoryMonitorPlugin();
    memoryPlugin.setMemoryThreshold(300 * 1024 * 1024); // 设置内存阈值为300MB
    builder.addPlugin(memoryPlugin);

    matrix.addMatrixBuilder(builder);
    matrix.startAllPlugins();

    console.log('Matrix initialized and started');
  }

  /**
   * 停止Matrix
   */
  private stopMatrix(): void {
    const matrix = Matrix.getInstance();
    matrix.stopAllPlugins();
    console.log('Matrix stopped');
  }

  /**
   * 创建Matrix监听器
   */
  private createMatrixListener(): MatrixPluginListenerDelegate {
    return {
      onInit: (plugin: MatrixPluginProtocol) => {
        console.log(`Plugin initialized: ${plugin.getPluginId()}`);
      },
      onStart: (plugin: MatrixPluginProtocol) => {
        console.log(`Plugin started: ${plugin.getPluginId()}`);
      },
      onStop: (plugin: MatrixPluginProtocol) => {
        console.log(`Plugin stopped: ${plugin.getPluginId()}`);
      },
      onDestroy: (plugin: MatrixPluginProtocol) => {
        console.log(`Plugin destroyed: ${plugin.getPluginId()}`);
      },
      onReportIssue: (issue: MatrixIssue) => {
        console.log(`性能问题报告: ${JSON.stringify(issue)}`);
        console.warn(`Issue reported: ${issue.issueType} - ${issue.issueId}`);
        console.warn(`Issue data: ${JSON.stringify(issue.data)}`);
        // 在这里可以添加问题上报逻辑
      }
    };
  }
}
