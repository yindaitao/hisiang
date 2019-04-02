<template>
	<view>
		<custom bgColor="bg-gradual-pink">已办任务列表</custom>
		<scroll-view scroll-x class="bg-white nav text-center fixed" :style="[{top:CustomBar + 'px'}]">
			<!-- <view class="cu-item" :class="index==TabCur?'text-blue cur':''" v-for="(item,index) in tabNav" :key="index" @tap="tabSelect"
			 :data-id="index">
				{{tabNav[index]}}
			</view> -->
			<view class="cu-bar search bg-white">
				<view class="action">
					<text>类别</text>
					<text class="icon-triangledownfill"></text>
				</view>
				<view class="search-form round">
					<text class="icon-search"></text>
					<input @focus="InputFocus" @blur="InputBlur" :adjust-position="false" type="text" placeholder="请输入关键字" confirm-type="search" style="float:left;"></input>
				</view>
				<view class="action">
					<button class="cu-btn bg-green shadow-blur round">搜索</button>
				</view>
			</view>
		</scroll-view>
		<block v-if="TabCur==0">
			<view class="cu-bar bg-white solid-bottom margin-top">
				<view class="action">
					<text class="icon-title text-blue"></text>固定尺寸
				</view>
			</view>
			<view class="padding bg-white">
				<view class="flex flex-wrap">
					<view class="basis-xs bg-grey margin-xs padding-sm radius">xs(20%)</view>
					<view class="basis-df"></view>
					<view class="basis-sm bg-grey margin-xs padding-sm radius">sm(40%)</view>
					<view class="basis-df"></view>
					<view class="basis-df bg-grey margin-xs padding-sm radius">sub(50%)</view>
					<view class="basis-lg bg-grey margin-xs padding-sm radius">lg(60%)</view>
					<view class="basis-xl bg-grey margin-xs padding-sm radius">xl(80%)</view>
				</view>
			</view>
			<view class="cu-bar bg-white  margin-top solid-bottom">
				<view class="action">
					<text class="icon-title text-blue"></text>比例布局
				</view>
			</view>
			<view class="padding bg-white">
				<view class="flex">
					<view class="flex-sub bg-grey padding-sm margin-xs radius">1</view>
					<view class="flex-sub bg-grey padding-sm margin-xs radius">1</view>
				</view>
				<view class="flex  p-xs margin-bottom-sm mb-sm">
					<view class="flex-sub bg-grey padding-sm margin-xs radius">1</view>
					<view class="flex-twice bg-grey padding-sm margin-xs radius">2</view>
				</view>
				<view class="flex  p-xs margin-bottom-sm mb-sm">
					<view class="flex-sub bg-grey padding-sm margin-xs radius">1</view>
					<view class="flex-twice bg-grey padding-sm margin-xs radius">2</view>
					<view class="flex-treble bg-grey padding-sm margin-xs radius">3</view>
				</view>
			</view>
			<view class="cu-bar bg-white  margin-top solid-bottom">
				<view class="action">
					<text class="icon-title text-blue"></text>水平对齐(justify)
				</view>
			</view>
			<view class="bg-white">
				<view class="flex solid-bottom padding justify-start">
					<view class="bg-grey padding-sm margin-xs radius">start</view>
					<view class="bg-grey padding-sm margin-xs radius">start</view>
				</view>
				<view class="flex solid-bottom padding justify-end">
					<view class="bg-grey padding-sm margin-xs radius">end</view>
					<view class="bg-grey padding-sm margin-xs radius">end</view>
				</view>
				<view class="flex solid-bottom padding justify-center">
					<view class="bg-grey padding-sm margin-xs radius">center</view>
					<view class="bg-grey padding-sm margin-xs radius">center</view>
				</view>
				<view class="flex solid-bottom padding justify-between">
					<view class="bg-grey padding-sm margin-xs radius">between</view>
					<view class="bg-grey padding-sm margin-xs radius">between</view>
				</view>
				<view class="flex solid-bottom padding justify-around">
					<view class="bg-grey padding-sm margin-xs radius">around</view>
					<view class="bg-grey padding-sm margin-xs radius">around</view>
				</view>
			</view>
			<view class="cu-bar bg-white  margin-top solid-bottom">
				<view class="action">
					<text class="icon-title text-blue"></text>垂直对齐(align)
				</view>
			</view>
			<view class="bg-white">
				<view class="flex solid-bottom padding align-start">
					<view class="bg-grey padding-lg margin-xs radius">ColorUi</view>
					<view class="bg-grey padding-sm margin-xs radius">start</view>
				</view>
				<view class="flex solid-bottom padding align-end">
					<view class="bg-grey padding-lg margin-xs radius">ColorUi</view>
					<view class="bg-grey padding-sm margin-xs radius">end</view>
				</view>
				<view class="flex solid-bottom padding align-center">
					<view class="bg-grey padding-lg margin-xs radius">ColorUi</view>
					<view class="bg-grey padding-sm margin-xs radius">center</view>
				</view>
			</view>
		</block>
	</view>
</template>
<script>
	export default {
		data() {
			return {
				CustomBar: this.CustomBar,
				TabCur: 0,
				tabNav: ['待办任务', '已办任务']
			}
		},
		onLoad: function() {

		},
		methods: {
			tabSelect(e) {
				this.TabCur = e.currentTarget.dataset.id;
				this.scrollLeft = (e.currentTarget.dataset.id - 1) * 60
			}
		}
	}
</script>

<style>
	/* #ifdef MP-ALIPAY */
	.swiper-tab-list {
		display: inline-block;
	}

	/* #endif */
	page {
		padding-top: 45px;
	}
</style>
