/**
 * 问题数据基类
 */
export class BaseIssueData {
    public timestamp: number;
    constructor() {
        this.timestamp = Date.now();
    }
}
/**
 * 问题报告类
 */
export class MatrixIssue {
    public issueId: string;
    public issueType: string;
    public pluginId: string;
    public createTime: number;
    public data: BaseIssueData;
    public description?: string; // 可选属性
    constructor(issueId: string, issueType: string, pluginId: string, data: BaseIssueData, description?: string) {
        this.issueId = issueId;
        this.issueType = issueType;
        this.pluginId = pluginId;
        this.createTime = Date.now();
        this.data = data;
        this.description = description;
    }
}
