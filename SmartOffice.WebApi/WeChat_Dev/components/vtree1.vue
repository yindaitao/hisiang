<template>
	<view>
		<view>{{model.length}}</view>
	</view>
</template>

<script>
	export default {
		props: {
			// 编辑树对象
			model: {
				type: Object
			},
			length: {
				type: Number
			}
		},

		data() {
			return {
				flag: false
			}
		},
		methods: {}
	}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style>
	.all-div {
		margin-left: 6%;

	}

	.itemRow {
		text-align: left;
		padding-top: 2%;
		padding-bottom: 2%;
	}

	.itemRow span,
	.itemRow img {
		cursor: pointer;
	}

	.itemRow span {
		font-size: 1.1vw;
	}

	.hover-div {
		display: inline-block;
	}
</style>
