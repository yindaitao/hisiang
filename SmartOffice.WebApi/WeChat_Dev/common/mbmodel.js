import $$website from './webapi.js'
module.exports = {
	/**
	 * 获取组织架构
	 */
	"downLoadSaveOrgTreeList": function(callback) {
		uni.request({
			url: $$website.getTreeList,
			method: "POST",
			header: {
				"Authorization": "bearer " + uni.getStorageSync('JSUserInfo').access_token,
				"header":{'content-type': 'application/x-www-form-urlencoded;charset=gb2312',}
			},
			data: {},
			success: res => {
				console.log('down load orgTree');
				console.log(res);
				uni.setStorage({
					key: "orgTreeList",
					data: res.data,
					success: function(ret) {
						if(callback){
							callback(uni.getStorageSync('orgTreeList'))
						}
					},
					fail: function(ret) {
						if(callback){
							callback(ret)
						}
					}
				});
			},
			fail: res => {
				console.log(res);
			}
		});
	}
}
