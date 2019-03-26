/**
 * 验证为NULL
 */
var isEmpty = function(value) {
	if (value === undefined || value === null || value === "")
		return true;
	else
		return false;
}
module.exports = {
	/**
	 *设置数据存储
	 * */
	"setStorageInfo": function(key, data, callback) {
		uni.setStorage({
			key: key,
			data: data,
			success: function(result) {
				if (callback) {
					callback(result);
				}
			},
			fail: function(result) {
				if (callback) {
					callback(result);
				}
			}
		});
	},
	/** 
	 * 获取存储数据
	 */
	"getStorageInfo": function(key, callback) {
		uni.getStorage({
			key: key,
			success: function(result) {
				if (callback) {
					callback(result)
				}
			},
			fail: function(result) {
				if (callback) {
					callback(result)
				}
			}
		})
	},
	/** 
	 * 验证AccessToken是否过期
	 */
	"validateAccessToken": function(key, callback) {
		//无身份信息
		if (isEmpty(uni.getStorageSync(key))) {
			if (callback) {
				callback({
					//retData: {},
					retStatus: false
				});
			} else {
				return false;
			}
		} else {
			//token的过期日期 大于 现在
			if (new Date(uni.getStorageSync(key)['.expires']) > new Date()) {
				if (callback) {
					callback({
						//retData: uni.getStorageSync(key),
						retStatus: true
					});
				} else {
					return true;
				}
			} else {
				uni.clearStorageSync(key)
				if (callback) {
					callback({
						//retData: {},
						retStatus: false
					});
				} else {
					return false;
				}
			}
		}
	},
	/** 
	 * 无回调验证AccessToken过期
	 */
	"validateAccessTokenSync": function(key) {
		if (isEmpty(uni.getStorageSync(key))) {
			return false;
		} else {
			//token的过期日期 大于 现在
			if (new Date(uni.getStorageSync(key)['.expires']) > new Date()) {
				return true;
			} else {
				return false;
			}
		}
	},
	/**
	 * 获取组织架构TreeList
	 */
	"getOrgTreeList": function() {
		return uni.getStorageSync('orgTreeList');
	},
	/**
	 * 提交请求
	 */
	"Request": function(url, method, data, success, fail) {
		if (!this.validateAccessTokenSync('JSUserInfo')) {
			uni.reLaunch({
				url: '/pages/login/login'
			})
			return false;
		}
		uni.request({
			url: url,
			method: method,
			header: {
				"Authorization": "bearer " + uni.getStorageSync('JSUserInfo').access_token
			},
			data: data,
			success: function(ret) {
				success(ret);
			},
			fail: function(ret) {
				fail(ret);
			}

		})
	}
}
