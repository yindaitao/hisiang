<template>
    <mescroll-uni
        @down="downCallback"
        @up="upCallback"
    >
        <view>
            <custom>可用会议室</custom>

            <block
                v-for="item in meetingrooms"
                :key="item.Code"
            >
                <view class="meetingroom-card">
                    <view class="meetingroom-left">
                        <image
                            class="meetingroom-img"
                            :src="imagePath + item.Images"
                            mode=""
                        ></image>
                    </view>
                    <view class="meetingroom-right">
                        <text>{{item.Name}}</text>
                        <text><text class="text-font">{{item.Qty}}</text>个座位</text>
                        <text>{{item.Devices}}</text>
                    </view>
                </view>
            </block>
        </view>
    </mescroll-uni>
</template>
<script>
import MescrollUni from "@/components/mescroll-uni/mescroll-uni.vue";
export default {
    components: {
        MescrollUni
    },
    data() {
        return {
            // 列表数据
            dataList: [],
            imagePath: this.$webapi.webroot + "/",
            meetingrooms: []
        };
    },
    methods: {
        /*下拉刷新的回调 */
        downCallback(mescroll) {
            console.log("==ddddddddddddddddd==");
            // 这里加载你想下拉刷新的数据, 比如刷新轮播数据
            // loadSwiper();
            // 下拉刷新的回调,默认重置上拉加载列表为第一页 (自动执行 mescroll.num=1, 再触发upCallback方法 )
            mescroll.resetUpScroll();
        },
        /*上拉加载的回调: mescroll携带page的参数, 其中num:当前页 从1开始, size:每页数据条数,默认10 */
        upCallback(mescroll) {
            console.log("==2222222222222222==");
            console.log(                
                "mescroll.num=" +
                    mescroll.num +
                    ", mescroll.size=" +
                    mescroll.size +
                    ", curPageData.length=" +
                    curPageData.length
            );

            // this.loadData(mescroll.num,mescroll.size);
            // mescroll.endErr();
        },
        loadData(rows = 1) {
            let cons = [
                {
                    FieldName: "Activated",
                    Operation: "EQUAL",
                    ConditionValue: "Y",
                    Relationship: "AND"
                }
            ];
            let requestJSON = {
                pageIndex: 1,
                rowsPerPage: 6 * rows,
                type: "Initialize",
                Parameter: {
                    LoadChildren: "NoLoad",
                    Conditions: cons
                }
            };
            this.$mbservices.Request(
                this.$webapi.getMeetingroomList,
                "POST",
                requestJSON,
                res => {
                    if (res.data.RecordCount > 0) {
                        this.meetingrooms = res.data.data;
                    }
                },
                err => {
                    console.log(JSON.stringify(err));
                }
            );
        }
    },
    onShow() {
        console.log(2);
    },
    onLoad() {
        console.log(1);
        this.loadData();
    }
};
</script>
<style lang="scss">
.meetingroom-card {
    display: flex;
    position: relative;
    margin: 40rpx;
    border-radius: 10rpx;
    background-color: rgb(172, 188, 223);
    .meetingroom-left {
        width: 230upx;
        flex-shrink: 0;
        position: relative;
        .meetingroom-img {
            height: 100%;
            width: 100%;
            padding: 20upx;
        }
        image {
            border-radius: 8upx;
        }
    }
    .meetingroom-right {
        display: flex;
        flex-direction: column;
        flex: 1;
        overflow: hidden;
        position: relative;
        padding: 30upx;
        .text-font {
            font-family: Arial, Helvetica, sans-serif;
        }
    }
}
</style>