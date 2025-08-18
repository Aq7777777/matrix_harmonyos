@Component
export declare struct MainPage {
    @State
    message: string;
    private matrixListener;
    onPageShow(): void;
    onPageHide(): void;
    build(): void;
    /**
     * 初始化Matrix
     */
    private initMatrix;
    /**
     * 停止Matrix
     */
    private stopMatrix;
    /**
     * 创建Matrix监听器
     */
    private createMatrixListener;
}
