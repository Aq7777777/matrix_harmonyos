/**
 * 问题数据基类
 */
export declare class BaseIssueData {
    timestamp: number;
    constructor();
}
/**
 * 问题报告类
 */
export declare class MatrixIssue {
    issueId: string;
    issueType: string;
    pluginId: string;
    createTime: number;
    data: BaseIssueData;
    description?: string;
    constructor(issueId: string, issueType: string, pluginId: string, data: BaseIssueData, description?: string);
}
