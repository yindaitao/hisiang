var websiteUrl = 'http://oa.magicbox.net.cn';
/* 'http://localhost:57263';//oa.magicbox.net.cn */
module.exports = {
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
	getOrgList: websiteUrl + '/api/Organization/GetOrganizations'
}
