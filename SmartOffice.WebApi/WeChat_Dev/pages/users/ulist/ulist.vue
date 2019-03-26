<template>
	<view class="ul-uni-tab-bar">
		<scroll-view v-if="!checkModel">
			<uni-nav-bar color="#333333" background-color="#FFFFFF" fixed="false" rightText="搜索" @click-left="showCity"
			 @click-right="scan" isleftbtn="false" isrightbtn1="false">
				<view class="input-view">
					<uni-icon type="search" size="22" color="#666666"></uni-icon>
					<input confirm-type="search" @confirm="confirm" class="input" type="text" placeholder="输入搜索关键词" />
				</view>
			</uni-nav-bar>
		</scroll-view>
		<scroll-view v-if="checkModel">
			<uni-nav-bar color="#333333" background-color="#FFFFFF" fixed="false" rightText="取消" @click-left="showCity"
			 @click-right="calcelCheck" isrightbtn1="true" rightText1="删除">
				<block slot="left">
					<view class="city" @click="tapAllCheck" style="margin-left: 0upx;">
						<text v-if="allcheck" style="margin-left: 0upx;">全不选</text>
						<text v-else="" style="margin-left: 0upx;">全&nbsp;&nbsp;&nbsp;选</text>
					</view>
				</block>
				<view class="input-view" v-if="false">
					<uni-icon type="search" size="22" color="#666666"></uni-icon>
					<input confirm-type="search" @confirm="confirm" class="input" type="text" placeholder="输入搜索关键词" />
				</view>
			</uni-nav-bar>
		</scroll-view>
		<!-- 内容 -->
		<view class="ul-swiper-box" style="height: 500px;">
			<scroll-view class="ul-list" scroll-y>
				<div class="infoAll" v-for="(item,index) in commitInfo" :key="index">
					<ul>
						<li @longpress="longpress" @touchstart="touchStart($event)" @touchend="touchEnd($event,index)" :data-type="item.type"
						 @tap="itemClick(item)">
							<view class="item-checkbox" style="padding: 0 12upx;">
								<checkbox v-if="item.isshowselect" :value="item.name" :checked="item.top" />
							</view>
							<div class="imgInfo" @click="recover(index)">
								<img :src="item.img">
							</div>
							<div class="centerInfo">
								<div class="name">
									<span>{{item.name}}</span>
								</div>
								<div class="sonName">
									<span>{{item.sonName}}</span>
								</div>
							</div>
							<div class="timeInfo" @click="recover(index)">
								<div class="time">
									<text>{{item.time}}</text>
								</div>
								<div class="infoNum" style="">
									<text style="font-size:12px;">{{item.infoNum}}</text>
								</div>
							</div>
							<div class="top" @click="top(index)">
								编辑
							</div>
							<div class="delect" @click="delect(index)">
								删除
							</div>
						</li>
					</ul>
				</div>
			</scroll-view>
		</view>
		<uni-fab :hasontent="hascontpanel" :pattern="pattern" :content="content" :horizontal="horizontal" :vertical="vertical"
		 :direction="direction" @trigger="trigger"></uni-fab>
		<!-- <mpvue-picker :themeColor="themeColor" ref="mpvuePicker" :mode="mode" :deepLength="deepLength" :pickerValueDefault="pickerValueDefault"
		 @onConfirm="onConfirm" @onCancel="onCancel" :pickerValueArray="pickerValueArray"></mpvue-picker> -->
	</view>
</template>

<script>
	import uniNavBar from '../../../components/uni-nav-bar.vue';
	import uniIcon from '../../../components/uni-icon.vue';
	import uniFab from '@/components/uni-fab/uni-fab.vue';
	export default {
		data() {
			return {
				hascontent: "",
				pickerValueArray: "",
				themeColor: "",
				hascontpanel: false,
				allcheck: false,
				checkModel: false,
				headerPosition: "fixed",
				userInfo: {},
				pattern: {
					color: '#7A7E83',
					backgroundColor: '#fff',
					selectedColor: '#007AFF',
					buttonColor: "#007AFF"
				},
				horizontal: 'left',
				vertical: 'bottom',
				direction: 'horizontal',
				content: [{
						iconPath: '/static/addoffline.png',
						selectedIconPath: '/static/addonline.png',
						text: '添加',
						active: false
					},
					{
						iconPath: '/static/selectoff.png',
						selectedIconPath: '/static/selecton.png',
						text: '选择',
						active: false
					},
					{
						iconPath: '/static/deleteoff.png',
						selectedIconPath: '/static/deleteon.png',
						text: '批量删除',
						active: false
					}
				],
				mode: '',
				pickerText: {
					label: "类别"
				},
				contentStyleObj: {
					height: ''
				},
				deepLength: 1,
				pickerValueDefault: [0],
				pickerSingleArray: [{
						label: '姓名',
						value: 1
					},
					{
						label: '部门',
						value: 2
					},
					{
						label: '职务',
						value: 3
					},
					{
						label: '手机',
						value: 4
					}
				],
				commitInfo: [{
						img: "http://img3.imgtn.bdimg.com/it/u=3067730600,935028889&fm=27&gp=0.jpg",
						name: "旺财",
						sonName: "今晚去吃饭吗?",
						time: "19:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},

					{
						img: "http://img1.imgtn.bdimg.com/it/u=1257196754,3171363795&fm=27&gp=0.jpg",
						name: "前端学习群",
						sonName: "hanber：异步与同步的问题",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss3.bdstatic.com/70cFv8Sh_Q1YnxGkpoWK1HF6hhy/it/u=1672209094,624238697&fm=27&gp=0.jpg",
						name: "小学同学",
						sonName: "好久不见，最近好吗？",
						time: "02:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss0.bdstatic.com/70cFuHSh_Q1YnxGkpoWK1HF6hhy/it/u=1312347818,1612941824&fm=200&gp=0.jpg",
						name: "老妈",
						sonName: "啥时候回家一趟呀？",
						time: "23:08",
						infoNum: "1",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img2.imgtn.bdimg.com/it/u=1093392508,3329264726&fm=27&gp=0.jpg",
						name: "AD动漫群",
						sonName: "ghost:《你的名字》求资源",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img3.imgtn.bdimg.com/it/u=3067730600,935028889&fm=27&gp=0.jpg",
						name: "旺财",
						sonName: "今晚去吃饭吗?",
						time: "19:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},

					{
						img: "http://img1.imgtn.bdimg.com/it/u=1257196754,3171363795&fm=27&gp=0.jpg",
						name: "前端学习群",
						sonName: "hanber：异步与同步的问题",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss3.bdstatic.com/70cFv8Sh_Q1YnxGkpoWK1HF6hhy/it/u=1672209094,624238697&fm=27&gp=0.jpg",
						name: "小学同学",
						sonName: "好久不见，最近好吗？",
						time: "02:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss0.bdstatic.com/70cFuHSh_Q1YnxGkpoWK1HF6hhy/it/u=1312347818,1612941824&fm=200&gp=0.jpg",
						name: "老妈",
						sonName: "啥时候回家一趟呀？",
						time: "23:08",
						infoNum: "1",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img2.imgtn.bdimg.com/it/u=1093392508,3329264726&fm=27&gp=0.jpg",
						name: "AD动漫群",
						sonName: "ghost:《你的名字》求资源",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img3.imgtn.bdimg.com/it/u=3067730600,935028889&fm=27&gp=0.jpg",
						name: "旺财",
						sonName: "今晚去吃饭吗?",
						time: "19:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},

					{
						img: "http://img1.imgtn.bdimg.com/it/u=1257196754,3171363795&fm=27&gp=0.jpg",
						name: "前端学习群",
						sonName: "hanber：异步与同步的问题",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss3.bdstatic.com/70cFv8Sh_Q1YnxGkpoWK1HF6hhy/it/u=1672209094,624238697&fm=27&gp=0.jpg",
						name: "小学同学",
						sonName: "好久不见，最近好吗？",
						time: "02:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss0.bdstatic.com/70cFuHSh_Q1YnxGkpoWK1HF6hhy/it/u=1312347818,1612941824&fm=200&gp=0.jpg",
						name: "老妈",
						sonName: "啥时候回家一趟呀？",
						time: "23:08",
						infoNum: "1",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img2.imgtn.bdimg.com/it/u=1093392508,3329264726&fm=27&gp=0.jpg",
						name: "AD动漫群",
						sonName: "ghost:《你的名字》求资源",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img3.imgtn.bdimg.com/it/u=3067730600,935028889&fm=27&gp=0.jpg",
						name: "旺财",
						sonName: "今晚去吃饭吗?",
						time: "19:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},

					{
						img: "http://img1.imgtn.bdimg.com/it/u=1257196754,3171363795&fm=27&gp=0.jpg",
						name: "前端学习群",
						sonName: "hanber：异步与同步的问题",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss3.bdstatic.com/70cFv8Sh_Q1YnxGkpoWK1HF6hhy/it/u=1672209094,624238697&fm=27&gp=0.jpg",
						name: "小学同学",
						sonName: "好久不见，最近好吗？",
						time: "02:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss0.bdstatic.com/70cFuHSh_Q1YnxGkpoWK1HF6hhy/it/u=1312347818,1612941824&fm=200&gp=0.jpg",
						name: "老妈",
						sonName: "啥时候回家一趟呀？",
						time: "23:08",
						infoNum: "1",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img2.imgtn.bdimg.com/it/u=1093392508,3329264726&fm=27&gp=0.jpg",
						name: "AD动漫群",
						sonName: "ghost:《你的名字》求资源",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img3.imgtn.bdimg.com/it/u=3067730600,935028889&fm=27&gp=0.jpg",
						name: "旺财",
						sonName: "今晚去吃饭吗?",
						time: "19:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},

					{
						img: "http://img1.imgtn.bdimg.com/it/u=1257196754,3171363795&fm=27&gp=0.jpg",
						name: "前端学习群",
						sonName: "hanber：异步与同步的问题",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss3.bdstatic.com/70cFv8Sh_Q1YnxGkpoWK1HF6hhy/it/u=1672209094,624238697&fm=27&gp=0.jpg",
						name: "小学同学",
						sonName: "好久不见，最近好吗？",
						time: "02:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss0.bdstatic.com/70cFuHSh_Q1YnxGkpoWK1HF6hhy/it/u=1312347818,1612941824&fm=200&gp=0.jpg",
						name: "老妈",
						sonName: "啥时候回家一趟呀？",
						time: "23:08",
						infoNum: "1",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img2.imgtn.bdimg.com/it/u=1093392508,3329264726&fm=27&gp=0.jpg",
						name: "AD动漫群",
						sonName: "ghost:《你的名字》求资源",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img3.imgtn.bdimg.com/it/u=3067730600,935028889&fm=27&gp=0.jpg",
						name: "旺财",
						sonName: "今晚去吃饭吗?",
						time: "19:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},

					{
						img: "http://img1.imgtn.bdimg.com/it/u=1257196754,3171363795&fm=27&gp=0.jpg",
						name: "前端学习群",
						sonName: "hanber：异步与同步的问题",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss3.bdstatic.com/70cFv8Sh_Q1YnxGkpoWK1HF6hhy/it/u=1672209094,624238697&fm=27&gp=0.jpg",
						name: "小学同学",
						sonName: "好久不见，最近好吗？",
						time: "02:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss0.bdstatic.com/70cFuHSh_Q1YnxGkpoWK1HF6hhy/it/u=1312347818,1612941824&fm=200&gp=0.jpg",
						name: "老妈",
						sonName: "啥时候回家一趟呀？",
						time: "23:08",
						infoNum: "1",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img2.imgtn.bdimg.com/it/u=1093392508,3329264726&fm=27&gp=0.jpg",
						name: "AD动漫群",
						sonName: "ghost:《你的名字》求资源",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img3.imgtn.bdimg.com/it/u=3067730600,935028889&fm=27&gp=0.jpg",
						name: "旺财",
						sonName: "今晚去吃饭吗?",
						time: "19:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},

					{
						img: "http://img1.imgtn.bdimg.com/it/u=1257196754,3171363795&fm=27&gp=0.jpg",
						name: "前端学习群",
						sonName: "hanber：异步与同步的问题",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss3.bdstatic.com/70cFv8Sh_Q1YnxGkpoWK1HF6hhy/it/u=1672209094,624238697&fm=27&gp=0.jpg",
						name: "小学同学",
						sonName: "好久不见，最近好吗？",
						time: "02:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss0.bdstatic.com/70cFuHSh_Q1YnxGkpoWK1HF6hhy/it/u=1312347818,1612941824&fm=200&gp=0.jpg",
						name: "老妈",
						sonName: "啥时候回家一趟呀？",
						time: "23:08",
						infoNum: "1",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img2.imgtn.bdimg.com/it/u=1093392508,3329264726&fm=27&gp=0.jpg",
						name: "AD动漫群",
						sonName: "ghost:《你的名字》求资源",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img3.imgtn.bdimg.com/it/u=3067730600,935028889&fm=27&gp=0.jpg",
						name: "旺财",
						sonName: "今晚去吃饭吗?",
						time: "19:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},

					{
						img: "http://img1.imgtn.bdimg.com/it/u=1257196754,3171363795&fm=27&gp=0.jpg",
						name: "前端学习群",
						sonName: "hanber：异步与同步的问题",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss3.bdstatic.com/70cFv8Sh_Q1YnxGkpoWK1HF6hhy/it/u=1672209094,624238697&fm=27&gp=0.jpg",
						name: "小学同学",
						sonName: "好久不见，最近好吗？",
						time: "02:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss0.bdstatic.com/70cFuHSh_Q1YnxGkpoWK1HF6hhy/it/u=1312347818,1612941824&fm=200&gp=0.jpg",
						name: "老妈",
						sonName: "啥时候回家一趟呀？",
						time: "23:08",
						infoNum: "1",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img2.imgtn.bdimg.com/it/u=1093392508,3329264726&fm=27&gp=0.jpg",
						name: "AD动漫群",
						sonName: "ghost:《你的名字》求资源",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img3.imgtn.bdimg.com/it/u=3067730600,935028889&fm=27&gp=0.jpg",
						name: "旺财",
						sonName: "今晚去吃饭吗?",
						time: "19:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},

					{
						img: "http://img1.imgtn.bdimg.com/it/u=1257196754,3171363795&fm=27&gp=0.jpg",
						name: "前端学习群",
						sonName: "hanber：异步与同步的问题",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss3.bdstatic.com/70cFv8Sh_Q1YnxGkpoWK1HF6hhy/it/u=1672209094,624238697&fm=27&gp=0.jpg",
						name: "小学同学",
						sonName: "好久不见，最近好吗？",
						time: "02:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss0.bdstatic.com/70cFuHSh_Q1YnxGkpoWK1HF6hhy/it/u=1312347818,1612941824&fm=200&gp=0.jpg",
						name: "老妈",
						sonName: "啥时候回家一趟呀？",
						time: "23:08",
						infoNum: "1",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img2.imgtn.bdimg.com/it/u=1093392508,3329264726&fm=27&gp=0.jpg",
						name: "AD动漫群",
						sonName: "ghost:《你的名字》求资源",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img3.imgtn.bdimg.com/it/u=3067730600,935028889&fm=27&gp=0.jpg",
						name: "旺财",
						sonName: "今晚去吃饭吗?",
						time: "19:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},

					{
						img: "http://img1.imgtn.bdimg.com/it/u=1257196754,3171363795&fm=27&gp=0.jpg",
						name: "前端学习群",
						sonName: "hanber：异步与同步的问题",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss3.bdstatic.com/70cFv8Sh_Q1YnxGkpoWK1HF6hhy/it/u=1672209094,624238697&fm=27&gp=0.jpg",
						name: "小学同学",
						sonName: "好久不见，最近好吗？",
						time: "02:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss0.bdstatic.com/70cFuHSh_Q1YnxGkpoWK1HF6hhy/it/u=1312347818,1612941824&fm=200&gp=0.jpg",
						name: "老妈",
						sonName: "啥时候回家一趟呀？",
						time: "23:08",
						infoNum: "1",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img2.imgtn.bdimg.com/it/u=1093392508,3329264726&fm=27&gp=0.jpg",
						name: "AD动漫群",
						sonName: "ghost:《你的名字》求资源",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img3.imgtn.bdimg.com/it/u=3067730600,935028889&fm=27&gp=0.jpg",
						name: "旺财",
						sonName: "今晚去吃饭吗?",
						time: "19:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},

					{
						img: "http://img1.imgtn.bdimg.com/it/u=1257196754,3171363795&fm=27&gp=0.jpg",
						name: "前端学习群",
						sonName: "hanber：异步与同步的问题",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss3.bdstatic.com/70cFv8Sh_Q1YnxGkpoWK1HF6hhy/it/u=1672209094,624238697&fm=27&gp=0.jpg",
						name: "小学同学",
						sonName: "好久不见，最近好吗？",
						time: "02:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss0.bdstatic.com/70cFuHSh_Q1YnxGkpoWK1HF6hhy/it/u=1312347818,1612941824&fm=200&gp=0.jpg",
						name: "老妈",
						sonName: "啥时候回家一趟呀？",
						time: "23:08",
						infoNum: "1",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img2.imgtn.bdimg.com/it/u=1093392508,3329264726&fm=27&gp=0.jpg",
						name: "AD动漫群",
						sonName: "ghost:《你的名字》求资源",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img3.imgtn.bdimg.com/it/u=3067730600,935028889&fm=27&gp=0.jpg",
						name: "旺财",
						sonName: "今晚去吃饭吗?",
						time: "19:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},

					{
						img: "http://img1.imgtn.bdimg.com/it/u=1257196754,3171363795&fm=27&gp=0.jpg",
						name: "前端学习群",
						sonName: "hanber：异步与同步的问题",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss3.bdstatic.com/70cFv8Sh_Q1YnxGkpoWK1HF6hhy/it/u=1672209094,624238697&fm=27&gp=0.jpg",
						name: "小学同学",
						sonName: "好久不见，最近好吗？",
						time: "02:08",
						infoNum: "9",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "https://ss0.bdstatic.com/70cFuHSh_Q1YnxGkpoWK1HF6hhy/it/u=1312347818,1612941824&fm=200&gp=0.jpg",
						name: "老妈",
						sonName: "啥时候回家一趟呀？",
						time: "23:08",
						infoNum: "1",
						top: false,
						type: 0,
						isshowselect: false
					},
					{
						img: "http://img2.imgtn.bdimg.com/it/u=1093392508,3329264726&fm=27&gp=0.jpg",
						name: "AD动漫群",
						sonName: "ghost:《你的名字》求资源",
						time: "02:08",
						infoNum: "99+",
						top: false,
						type: 0,
						isshowselect: false
					}
				]
			}
		},

		components: {
			uniIcon,
			uniNavBar,
			uniFab
		},

		methods: {
			showCity(e) {},
			itemClick(item) {
				if (this.checkModel) {
					return false;
				}
				uni.navigateTo({
					url: "/pages/users/udetail/udetail?name=" + item.name
				})
			},
			onBackPress(e) {
				if (this.checkModel) {
					this.commitInfo.forEach((item) => {
						item.isshowselect = false;
					})
				}
			},
			tapAllCheck(e) {
				if (this.allcheck) {
					this.commitInfo.forEach((item) => {
						//item.isshowselect=true;
						item.top = false;
					})
					this.allcheck = false;
				} else {
					this.commitInfo.forEach((item) => {
						//item.isshowselect=false;
						item.top = true;
					})
					this.allcheck = true;
				}
			},
			calcelCheck(e) {
				this.allcheck = false;
				this.checkModel = false;
				this.commitInfo.forEach((item) => {
					item.isshowselect = false;
					item.top = false;
				})
			},
			longpress(e) {
				this.checkModel = true;
				this.commitInfo.forEach((item) => {
					item.isshowselect = true;
				})
			},
			trigger(e) {
				uni.navigateTo({
					url: "/pages/users/uform/uform"
				});
				return true;
				console.log(e);
				this.content[e.index].active = !e.item.active;
				if (e.item.text === "添加") {
					uni.navigateTo({
						url: "/pages/users/uform/uform"
					})
				} else if (e.item.text === "选择") {
					this.commitInfo.forEach((item) => {
						item.isshowselect = true;
					})
				} else {
					uni.showModal({
						title: '提示',
						content: `您${this.content[e.index].active?'选中了':'取消了'}${e.item.text}`,
						success: function(res) {
							if (res.confirm) {
								console.log('用户点击确定');
							} else if (res.cancel) {
								console.log('用户点击取消');
							}
						}
					});
				}
			},
			getHeight() {
				this.contentStyleObj.height = window.innerHeight - 80 + 'upx';
			},

			onConfirm(e) {
				this.pickerText = e; // JSON.stringify(e)
			},
			//单项选择
			showSinglePicker() {
				this.pickerValueArray = this.pickerSingleArray
				this.mode = 'selector'
				this.deepLength = 1
				this.pickerValueDefault = [0]
				this.$refs.mpvuePicker.show()
			},
			// 滑动开始
			touchStart(e) {
				//选择状态不允许左滑
				if (this.checkModel) {
					return false;
				}
				// 获取移动距离，可以通过打印出e，然后分析e的值得出
				this.startX = e.mp.changedTouches[0].clientX;
			},
			// 滑动结束
			touchEnd(e, index) {
				//选择状态不允许左滑
				if (this.checkModel) {
					return false;
				}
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
		}
	}
</script>
<style>
	@import './ulist.css';

	page {
		background-color: #fff;
		width: 100%;
	}

	.infoAll ul li itemcheck {
		margin-left: 1%;
	}

	.lr-list-addbtn {
		position: absolute;
		bottom: 10px;
		right: 10px;
		height: 40px;
		width: 40px;
		color: #fff;
		border-radius: 50%;
		background-color: #488aff;
		text-align: center;
		line-height: 40px;
		z-index: 10;
	}

	.lr-list-addbtn>i {
		font-size: 24px;
	}
</style>
<style scoped>
	@import './index';
	@import './header';
</style>
