<template>
	<div class="container">
		<!-- 内容2 -->
		<div class="lr-list">
			<div v-for="(item,index) in commitInfo" :key="index" class="lr-list-item lr-list-item-media" @touchstart="touchStart($event)" @touchend="touchEnd($event,index)"
			 :data-type="item.type">
				<img class="lr-media-head newclass" :src="item.img" style="border-radius: 50%;border:#323232;">
				<div class="lr-media-body">{{item.name}}<p class="lr-ellipsis">{{item.sonName}}</p>
				</div>
				<div class="f-swipebtn-right"><a class="lr-btn-primary f-swipebtn-btn">编辑</a><a class="lr-btn-danger f-swipebtn-btn">删除</a></div>
			</div>
		</div>
	</div>
</template>

<script>
	import card from '@/components/card.vue'

	export default {
		data() {
			return {
				userInfo: {},
				commitInfo: [{
						img: "http://img3.imgtn.bdimg.com/it/u=3067730600,935028889&fm=27&gp=0.jpg",
						name: "旺财",
						sonName: "北京XXXXX公司/财务部",
						time: "19:08",
						infoNum: "9",
						top: false,
						type: 0
					},

					{
						img: "http://img1.imgtn.bdimg.com/it/u=1257196754,3171363795&fm=27&gp=0.jpg",
						name: "前端学",
						sonName: "上海XXXXXX集团有限公司/技术部",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0
					},
					{
						img: "https://ss3.bdstatic.com/70cFv8Sh_Q1YnxGkpoWK1HF6hhy/it/u=1672209094,624238697&fm=27&gp=0.jpg",
						name: "小学同",
						sonName: "天津XXXXXX集团有限公司/技术部",
						time: "02:08",
						infoNum: "9",
						top: false,
						type: 0
					},
					{
						img: "https://ss0.bdstatic.com/70cFuHSh_Q1YnxGkpoWK1HF6hhy/it/u=1312347818,1612941824&fm=200&gp=0.jpg",
						name: "李思思",
						sonName: "上海XXXXXX集团有限公司/技术部",
						time: "23:08",
						infoNum: "1",
						top: false,
						type: 0
					},
					{
						img: "http://img2.imgtn.bdimg.com/it/u=1093392508,3329264726&fm=27&gp=0.jpg",
						name: "马六甲",
						sonName: "上海XXXXXX集团有限公司/技术部",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0
					}
				]
			}
		},

		components: {
			card
		},

		methods: {
			// 滑动开始
			touchStart(e) {
				// 获取移动距离，可以通过打印出e，然后分析e的值得出
				this.startX = e.mp.changedTouches[0].clientX;
			},
			// 滑动结束
			touchEnd(e, index) {
				// 获取移动距离
				this.endX = e.mp.changedTouches[0].clientX;
				if (this.startX - this.endX > 10) {
					for (let i = 0; i < this.commitInfo.length; i++) {
						this.commitInfo[i].type = 0
					}
					this.commitInfo[index].type = 1
				} else if (this.startX - this.endX < -10) {
					for (let i = 0; i < this.commitInfo.length; i++) {
						this.commitInfo[i].type = 0
					}
				}

			},
			// 点击回复原状
			recover(index) {
				this.commitInfo[index].type = 0
			},
			getUserInfo() {
				// 调用登录接口
				wx.login({
					success: () => {
						wx.getUserInfo({
							success: (res) => {
								this.userInfo = res.userInfo
							}
						})
					}
				})
			},
			// 置顶
			top(index) {
				this.commitInfo[index].top = !this.commitInfo[index].top;
				this.recover(index);
			},
			// 删除
			delect(index) {
				this.commitInfo.splice(index, 1);
			}
		},

		created() {
			// 调用应用实例的方法获取全局数据
			this.getUserInfo()
		}
	}
</script>
<style>
	page {
		background-color: #fff;
		width: 100%;
	}
</style>
<style scoped>
	@import './index';
	@import '../../../common/lrmui.min.css';
</style>