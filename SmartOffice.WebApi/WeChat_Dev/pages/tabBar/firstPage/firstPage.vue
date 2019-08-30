<template>
    <view style="background-color: #fff;">
        <!-- style="word-spacing: inherit;" src="/static/componentBg.png"  round-dot   square-dot-->
        <!-- <swiper indicator-dots="true" class="flex-wrap response" style="min-height: 243px;">
			<swiper-item v-for="(img,key) in imgUrls" :key="key" class="flex-wrap response">
				<image :src="img" mode="widthFix" class="response" />
			</swiper-item>
		</swiper> -->

        <!-- <image src="http://oa.magicbox.net.cn/Images/bannera.png" mode="widthFix" class="response"></image> -->
        <swiper
            class="screen-swiper square-dot"
            :indicator-dots="true"
            :circular="true"
            :autoplay="true"
            interval="5000"
            duration="500"
            style="min-height: 255px;"
        >
            <swiper-item
                v-for="(item,index) in imgUrls"
                :key="index"
            >
                <image
                    :src="item"
                    class="response"
                ></image>
            </swiper-item>
        </swiper>
        <!-- <image src="/static/componentBg.png" mode="widthFix" class="response" /> -->
        <view
            class="cu-list grid"
            :class="['col-' + gridCol,gridBorder?'':'no-border']"
        >
            <view
                :id="item.id"
                class="cu-item"
                v-for="(item,index) in iconList"
                :key="index"
                @click="itemClick"
            >
                <view :class="['icon-' + item.icon,'text-' + item.color]">
                    <view
                        class="cu-tag badge"
                        v-if="item.badge!=0"
                    >
                        <block v-if="item.badge!=1">{{item.badge>99?'99+':item.badge}}</block>
                    </view>
                </view>
                <text>{{item.name}}</text>
            </view>
        </view>
        <official-account
            style="width: 300px;height: 84px;"
            bindload=""
        >关注公众号</official-account>
    </view>
</template>

<script>
import uniIcon from "../../../components/uni-icon.vue";
export default {
    comments: {
        uniIcon
    },
    data() {
        return {
            iconList: [
                /* {
						id: 'leaveApp',
						icon: 'messagefill',
						color: 'red',
						badge: 120,
						name: '请假申请'
					}, {
						id: 'costReim',
						icon: 'moneybagfill',
						color: 'orange',
						badge: 1,
						name: '费用报销'
					}, {
						id: 'costApp',
						icon: 'rechargefill',
						color: 'yellow',
						badge: 0,
						name: '费用申请'
					}, {
						id: 'payApp',
						icon: 'brandfill',
						color: 'olive',
						badge: 22,
						name: '付费申请'
					}, {
						id: 'ReseFundApp',
						icon: 'goodsfill',
						color: 'cyan',
						badge: 0,
						name: '备金申请'
					}, {
						id: 'userlist',
						icon: 'group_fill',
						color: 'blue',
						badge: 0,
						name: '用户管理'
					}, {
						id: 'deplist',
						icon: 'taoxiaopu',
						color: 'purple',
						badge: 0,
						name: '部门管理'
					}, {
						id: 'tasklist',
						icon: 'noticefill',
						color: 'mauve',
						badge: 88,
						name: '待办任务'
					},
					{
						id: 'histasklist',
						icon: 'circlefill',
						color: 'green',
						badge: 0,
						name: '已办任务'
					} */
                /* , {
						icon: 'commandfill',
						color: 'purple',
						badge: 0,
						name: '问答'
					}, {
						icon: 'brandfill',
						color: 'mauve',
						badge: 0,
						name: '版权'
					}, */
            ],
            gridCol: 3,
            gridBorder: false,
            title: "这是段描述性的文字",
            grids: [
                "../../../static/sp.png",
                "../../../static/c2.png",
                "../../../static/c3.png",
                "../../../static/c4.png",
                "../../../static/c5.png",
                "../../../static/c6.png",
                "../../../static/c7.png",
                "../../../static/c8.png",
                "../../../static/c9.png"
            ],
            imgUrls: [
                this.$webapi.webroot + "/Images/MP/bannera.png",
                this.$webapi.webroot + "/Images/MP/bannerb.png"
            ],
            grids1: [
                {
                    id: 1,
                    text: "请假",
                    url: "../../../static/sp.png"
                },
                {
                    id: 2,
                    text: "",
                    url: "../../../static/c2.png"
                },
                {
                    id: 3,
                    text: "",
                    url: "../../../static/c3.png"
                },
                {
                    id: 4,
                    text: "",
                    url: "../../../static/c4.png"
                },
                {
                    id: 5,
                    text: "",
                    url: "../../../static/c5.png"
                }
            ]
        };
    },
    methods: {
        itemClick(e) {
            switch (e.currentTarget.id) {
                case "leaveApp":
                    uni.navigateTo({
                        url: "/pages/workorder/wolist/wolist",
                        title: "待处理列表"
                    });
                    break;
                case "costReim":
                    uni.navigateTo({
                        url: "/pages/costReim/list/list",
                        title: "费用报销"
                    });
                    break;
                case "costApp":
                    uni.navigateTo({
                        url: "/pages/costApp/calist/calist",
                        title: "费用申请"
                    });
                    break;
                case "payApp":
                    uni.navigateTo({
                        url: "/pages/payApp/paform/paform",
                        title: "付费申请"
                    });
                    break;
                case "ReseFundApp":
                    uni.navigateTo({
                        url: "/pages/ReseFund/rflist/rflist",
                        title: "借款申请"
                    });
                    break;
                case "userlist":
                    uni.navigateTo({
                        url: "/pages/users/ulist/ulist",
                        title: "用户管理"
                    });
                    break;
                case "deplist":
                    uni.navigateTo({
                        url: "/pages/department/deplist/deplist",
                        title: "部门管理"
                    });
                    break;
                case "login":
                    uni.navigateTo({
                        url: "/pages/login/login",
                        title: "登录"
                    });
                    break;
                case "test":
                    // 						uni.clearStorageSync("JSUserInfo");
                    // 						console.log("ok   数据已清除");
                    // 						console.log(uni.getStorageInfoSync('JSUserInfo'));
                    // 						return false;
                    uni.navigateTo({
                        url: "/pages/department/depform/multiModal",
                        title: "全选测试"
                    });
                    break;
                case "tasklist":
                    uni.navigateTo({
                        url: "/pages/task/tasklist/tasklist"
                    });
                    break;
                case "approvallist":
                    uni.navigateTo({
                        url:
                            "/pages/ApprovalNote/ApprovalNoteList/ApprovalNoteList"
                    });
                    break;
                case "approvalNote":
                    uni.navigateTo({
                        url: "/pages/ApprovalNote/ApprovalNote?data=110"
                    });
                    break;
                case "approvalNote1":
                    uni.navigateTo({
                        url: "/pages/ApprovalNote/ApprovalNoteBT?data=100"
                    });
                    break;
                case "approvalNote2":
                    uni.navigateTo({
                        url: "/pages/ApprovalNote/ApprovalNoteBorrow?data=107"
                    });
                    break;
                case "approvalNote3":
                    uni.navigateTo({
                        url:
                            "/pages/ApprovalNote/ApprovalNoteRepayment?data=125"
                    });
                    break;
                case "histasklist":
                    uni.navigateTo({
                        url: "/pages/histask/histasklist/histasklist"
                    });
                    break;
            }
        }
    },
    onShow() {},
    onLoad: function(e) {
        /* 菜单组合 */
        var _this = this;
        uni.request({
            url: this.$webapi.getAccessToken,
            method: "POST",
            header: {
                Authorization:
                    "bearer " + uni.getStorageSync("JSUserInfo").access_token
            },
            data: {},
            success: resultM => {
                if (!resultM || resultM.statusCode === 401) {
                    uni.reLaunch({
                        url: "/pages/login/login"
                    });
                    return;
                }
                _this.iconList = [];
                resultM.data.forEach(item => {
                    item.children.forEach(_item => {
                        _item.children.forEach(__item => {
                            if (_item.isVisible === "Yes") {
                                _this.iconList.push({
                                    id: __item.Code,
                                    icon: __item.Icon,
                                    color: __item.Remarks,
                                    badge: 0,
                                    name: __item.Name
                                });
                            }
                        });
                    });
                });
            },
            fail: resultM => {
                console.log("失败：" + resultM);
            }
        });

        /* 判断跳转（自动） */
        this.$mbservices.validateAccessToken("JSUserInfo", function(result) {
            if (!result.retStatus) {
                uni.reLaunch({
                    url: "/pages/login/login"
                });
            }
        });
    }
};
</script>

<style>
page {
    background-color: #fff;
}
</style>
