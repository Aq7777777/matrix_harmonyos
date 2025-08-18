import { __MODULE_NAME__, __BUNDLE_NAME__ } from "@normalized:N&&&matrix_harmonyos/build/default/generated/profile/default/ModuleInfo&1.0.0";
if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface MainPage_Params {
    message?: string;
    matrixListener?: MatrixPluginListenerDelegate;
}
import { Matrix } from "@normalized:N&&&matrix_harmonyos/src/main/ets/matrix/Matrix&1.0.0";
import { MatrixBuilder } from "@normalized:N&&&matrix_harmonyos/src/main/ets/matrix/MatrixBuilder&1.0.0";
import { FpsMonitorPlugin } from "@normalized:N&&&matrix_harmonyos/src/main/ets/matrix/plugins/FpsMonitorPlugin&1.0.0";
import { MemoryMonitorPlugin } from "@normalized:N&&&matrix_harmonyos/src/main/ets/matrix/plugins/MemoryMonitorPlugin&1.0.0";
import type { MatrixPluginListenerDelegate } from '../matrix/MatrixPluginListener';
import type { MatrixIssue } from '../matrix/MatrixIssue';
import type { MatrixPluginProtocol } from '../matrix/MatrixPluginProtocol';
export class MainPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__message = new ObservedPropertySimplePU('Hello World', this, "message");
        this.matrixListener = this.createMatrixListener();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: MainPage_Params) {
        if (params.message !== undefined) {
            this.message = params.message;
        }
        if (params.matrixListener !== undefined) {
            this.matrixListener = params.matrixListener;
        }
    }
    updateStateVars(params: MainPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__message.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__message.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __message: ObservedPropertySimplePU<string>;
    get message() {
        return this.__message.get();
    }
    set message(newValue: string) {
        this.__message.set(newValue);
    }
    private matrixListener: MatrixPluginListenerDelegate;
    onPageShow() {
        // 初始化Matrix
        this.initMatrix();
    }
    onPageHide() {
        // 停止Matrix监控
        this.stopMatrix();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.height('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.message);
            Text.fontSize({ "id": -1, "type": 10002, params: ['app.float.page_text_font_size'], "bundleName": __BUNDLE_NAME__, "moduleName": __MODULE_NAME__ });
            Text.fontWeight(FontWeight.Bold);
            Text.onClick(() => {
                this.message = 'Welcome';
            });
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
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
    rerender() {
        this.updateDirtyElements();
    }
}
