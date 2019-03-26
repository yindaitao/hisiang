<template>
	<view>
		<div class="lr-select-user-page">
			<!--搜索框-->
			<div class="searchBox">
				<i class="iconfont icon-search"></i>
				<input type="text" placeholder="搜寻关键字" id="lr_select_user_keyword">
			</div>
			<div class="lr-list" id="lr_select_user_list">
				<div class="lr-list-item"> <a class="lr-nav-left company bottom" data-value="207fa1a9-160c-4943-a89b-8fa4db0547ce">力软信息技术有限公司</a>
					<div class="lr-user-list" style="padding-left: 10px;">
						<div class="lr-list-item user" data-value="7b336c62-4807-400f-a78f-fe284b5e5bd7"> <img src="../../../static/logo.jpg">
							<span>集团公司测试账号</span> </div>
						<div class="lr-list-item"> <a class="lr-nav-left company bottom" data-value="4dfdb713-9e7c-4c86-a4a4-188b774be7cb">力软（北京）公司</a>
							<div class="lr-user-list" style="padding-left: 10px;">
								<div class="lr-list-item user" data-value="d5fdf4ee-2fd1-48b7-9e58-a5074db61907"> <img src="../../../static/logo.jpg">
									<span>北京公司测试账号</span> </div>
							</div>
						</div>
						<div class="lr-list-item"> <a class="lr-nav-left company bottom" data-value="53298b7a-404c-4337-aa7f-80b2a4ca6681">力软（上海）公司</a>
							<div class="lr-user-list" style="padding-left: 10px;">
								<div class="lr-list-item"> <a class="lr-nav-left department" data-value="2f077ff9-5a6b-46b3-ae60-c5acdc9a48f1">市场部</a>
								</div>
								<div class="lr-list-item"> <a class="lr-nav-left department bottom" data-value="16ce047b-a4b1-46b9-b29f-52d25efffcab">采购部</a>
									<div class="lr-user-list" style="padding-left: 10px;">
										<div class="lr-list-item user" data-value="689431b9-a995-43b2-9966-09645bca53f4"> <img src="../../../static/logo.jpg">
											<span>费莉芳</span> </div>
										<div class="lr-list-item user" data-value="3100a77a-0a24-4087-99f6-7306fef067b1"> <img src="../../../static/logo.jpg">
											<span>郭锦</span> </div>
										<div class="lr-list-item user" data-value="17e7f1d5-d039-4073-936d-0e6bba80d42f"> <img src="../../../static/logo.jpg">
											<span>胡荣玲</span> </div>
										<div class="lr-list-item user" data-value="11387114-8cc4-44b7-a1fb-dc38e3a7aa48"> <img src="../../../static/logo.jpg">
											<span>胡晓青</span> </div>
										<div class="lr-list-item user" data-value="832adc17-cd29-4ceb-9af5-865972da1f06"> <img src="../../../static/logo.jpg">
											<span>江丽雯</span> </div>
										<div class="lr-list-item user" data-value="7b778073-4631-4c48-9ef5-fc35c3352e9c"> <img src="../../../static/logo.jpg">
											<span>康宁</span> </div>
										<div class="lr-list-item user" data-value="07636169-be9f-4d44-ac00-70c9ab29f1bd"> <img src="../../../static/logo.jpg">
											<span>蒯慧佳</span> </div>
										<div class="lr-list-item user" data-value="c514113c-075c-44b0-a09d-08decdca79f0"> <img src="../../../static/logo.jpg">
											<span>柳杰</span> </div>
										<div class="lr-list-item user" data-value="47ff1763-91d9-4702-a298-925c50d98a22"> <img src="../../../static/logo.jpg">
											<span>苏郁洁</span> </div>
										<div class="lr-list-item user" data-value="bc53286b-9fc3-42ab-b355-36a75c25f170"> <img src="../../../static/logo.jpg">
											<span>王伟</span> </div>
									</div>
								</div>
								<div class="lr-list-item"> <a class="lr-nav-left department" data-value="94588899-4f1c-42ed-9983-0a1af348db22">生产部</a>
								</div>
								<div class="lr-list-item"> <a class="lr-nav-left department" data-value="6b546b72-e40e-4913-a140-f76ac1aba638">营销部</a>
								</div>
								<div class="lr-list-item"> <a class="lr-nav-left department" data-value="a1057d3c-a232-489a-858f-a328e19e2a86">工程部</a>
								</div>
								<div class="lr-list-item"> <a class="lr-nav-left department" data-value="8df11cbf-922a-4090-b31a-b60882803132">行政部</a>
								</div>
								<div class="lr-list-item"> <a class="lr-nav-left department" data-value="946ead87-d5c0-4f74-847d-403d328a4f4e">培训部</a>
								</div>
								<div class="lr-list-item"> <a class="lr-nav-left department" data-value="4a4e0754-5440-4eac-a161-c03fd03c2e2f">人事部</a>
								</div>
								<div class="lr-list-item"> <a class="lr-nav-left department" data-value="921a0e6c-bbb6-44c7-8b7f-26dd4224a364">研发部</a>
								</div>
								<div class="lr-list-item"> <a class="lr-nav-left department" data-value="1e160d35-5b89-46b7-b7f6-3f1f97b3cc15">媒体部</a>
								</div>
								<div class="lr-list-item"> <a class="lr-nav-left department" data-value="8684502a-5dc2-487c-b589-48d2eb7734ca">信息技术部</a>
								</div>
								<div class="lr-list-item"> <a class="lr-nav-left department" data-value="23ac3ac1-097f-4007-8bd2-20fea87fe377">财务部</a>
								</div>
								<div class="lr-list-item"> <a class="lr-nav-left department" data-value="5a56013d-2327-4027-9010-365c6f423373">品质部</a>
								</div>
								<div class="lr-list-item"> <a class="lr-nav-left department" data-value="606c458a-6356-4286-8ac6-e3cad4bdf621">仓储部</a>
								</div>
								<div class="lr-list-item"> <a class="lr-nav-left department" data-value="bebcb255-5254-4250-88f4-06c5680c55f2">业务部</a>
								</div>
								<div class="lr-list-item"> <a class="lr-nav-left department" data-value="de4d40f6-ea94-465f-bffd-9573ba9abeb6">总裁办</a>
								</div>
							</div>
						</div>
						<div class="lr-list-item"> <a class="lr-nav-left company" data-value="7a579db2-f4e3-489c-aed9-d39cf78a1cfe">力软（苏州）公司</a>
						</div>
						<div class="lr-list-item"> <a class="lr-nav-left company" data-value="646617bb-37c1-473a-8384-19640ebec22c">力软（重庆）公司</a>
						</div>
					</div>
				</div>
			</div>
		</div>
	</view>
</template>

<script>
	export default {
		data() {
			return {

			};
		},
		methods: {
			openOption(e) {
				console.log(e);
			}
		}
	}
</script>

<style>
	@import '../../../common/lrmui.min.css';
	.lr-select-user-page .searchBox {
		position: relative;
		top: 0;
		left: 0;
		height: 50px;
		padding: 10px;
		width: 100%;
		background: #f5f5f5;
	}

	.lr-select-user-page .searchBox .icon-search {
		position: absolute;
		top: 18px;
		left: 20px;
		color: #999;
		z-index: 1;
		font-size: 12px;
	}

	.lr-select-user-page .searchBox input {
		border-radius: 3px;
		height: 30px;
		line-height: 30px;
		width: 100%;
		background-color: #fff;
		border: none;
		padding-left: 30px;
		font-size: 12px;
		color: #000;
	}

	.lr-select-user-page .searchBox input::-webkit-input-placeholder {
		color: #999;
	}

	.lr-select-user-page .searchBox input::-moz-placeholder {
		/* Mozilla Firefox 19+ */
		color: #999;
	}

	.lr-select-user-page .searchBox input:-moz-placeholder {
		/* Mozilla Firefox 4 to 18 */
		color: #999;
	}

	.lr-select-user-page .searchBox input:-ms-input-placeholder {
		/* Internet Explorer 10-11 */
		color: #999;
	}

	.lr-select-user-page .lr-user-list {
		position: relative;
		width: 100%;
	}

	.lr-select-user-page .lr-list-item:after {
		display: none;
	}

	.lr-select-user-page .lr-list-item.lr-list-item-onlyuser:after {
		display: block;
	}


	.lr-select-user-page .lr-list-item {
		min-height: 36px;
		line-height: 36px;
	}


	.lr-select-user-page .lr-list-item.user {
		position: relative;
		height: 43px;
		line-height: 43px;
		padding-left: 40px;
	}

	.lr-select-user-page .lr-list-item.lr-list-item-onlyuser {
		position: relative;
		padding-left: 54px;
	}

	.lr-select-user-page .lr-list-item.user img {
		position: absolute;
		top: 6px;
		left: 0;
		width: 30px;
		height: 30px;
		border-radius: 50%;
	}

	.lr-select-user-page .lr-list-item.lr-list-item-onlyuser img {
		position: absolute;
		top: 6px;
		left: 14px;
		width: 30px;
		height: 30px;
		border-radius: 50%;
	}
</style>
