var websiteUrl = "https://so.magicdata.co";
/* http://localhost:60201 */
/* http://oa.magicbox.net.cn */
/* http://192.168.0.109:8080 */
/* http://oa.magicbox.net.cn*/
/* https://so.magicdata.co */
module.exports = {
	/* 接口根目录 */
	webroot: websiteUrl,
	/* 登录 */
	login: websiteUrl + '/Token',
	/* 获取AccessToken */
	getAccessToken: websiteUrl + '/api/Authorization/GetUserAuthorization_Mobile',
	/* 获取组织架构TreeList */
	getTreeList: websiteUrl + '/api/Organization/GetOrganizationTreeApp',
	/* 提交组织架构 */
	submitOrgForm: websiteUrl + '/api/Organization/Save',
	/* 删除组织架构 */
	deleteOrg: websiteUrl + '/api/Organization/Delete',
	/* 获取组织架构列表 */
	getOrgList: websiteUrl + '/api/Organization/GetOrganizations',
	/* 获取人员记录 */
	getUserList: websiteUrl + '/api/User/GetUsers',
	/* 添加、删除、修改人员记录 */
	deleteUser: websiteUrl + '/api/User/Save',
	/* 批量删除人员 */
	deleteUserArray: websiteUrl + '/api/User/DeleteArray',
	/* 上传图片 */
	uploadImages: websiteUrl + '/api/Upload/PostImage',
	/* 删除选中的图片 */
	deleteImage: websiteUrl + '/api/Upload/appDeleteImage',
	/* 添加请假审批 */
	addLeaveEntity: websiteUrl + '/api/Leave/Save',
	/* 获取请假列表 */
	getLeaveList: websiteUrl + '/api/Leave/GetRecords',
	/* 得到费用报销类型 */
	getRemTypeList: websiteUrl + '/api/ReimbursementType/GetRecords',
	/* 提交报销申请 */
	submitCostForm: websiteUrl + '/api/ReimbursementRequest/Add',
	/* 删除报销申请 */
	deleteCostItem: websiteUrl + '/api/ReimbursementRequest/Delete',
	/* 修改报销申请 */
	updateCostItem: websiteUrl + '/api/ReimbursementRequest/Update',
	/* 获取报销列表 */
	getReimList: websiteUrl + '/api/ReimbursementRequest/GetRecords',
	/* 获取审核步骤 */
	getStages: websiteUrl + '/api/ApprovalTemplate/GetApprovalStage',
	/* 获取待办任务列表 */
	getTaskList:websiteUrl+'/api/ApprovalNote/GetApprovalNotes',
	/* 提交审批结果 */
	submitApproveNote:websiteUrl+'/api/ApprovalNote/Save',
	/* 获取支出分类 */
	getExpendType:websiteUrl+'/api/ExpendType/GetRecords',
	/* 支出申请最大编号 */
	maxNumExpendRequest:websiteUrl+'/api/ExpendRequest/GetMaxDocEntry',
	/* 提交支出申请 */
	submitExpendRequest:websiteUrl+'/api/ExpendRequest/Save'
}
