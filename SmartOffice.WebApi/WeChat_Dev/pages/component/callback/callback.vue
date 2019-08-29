<template>
    <view>
        <view
            class="cu-custom"
            :style="[{height:CustomBar + 'px'}]"
        >
            <view
                class="cu-bar fixed"
                :style="[{height:CustomBar + 'px',paddingTop:StatusBar + 'px'}]"
                :class="bgColor"
            >
                <view
                    class='action'
                    @click="back"
                >
                    <text class='icon-back'></text>
                    <slot></slot>
                </view>
                <slot name="right"></slot>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            StatusBar: this.StatusBar,
            CustomBar: this.CustomBar,
            baseEntry: null
        };
    },
    props: {
        bgColor: {
            type: String,
            default: "bg-gradual-blue"
        }
    },
    methods: {
        back() {
            console.log(
                "=======================back==================================="
            );
            if (this.baseEntry) {
                //返回到上一层页面
                uni.navigateBack({
                    delta: 1
                });
            } else {
                //返回到审批列表页面
                uni.navigateTo({
                    url: "/pages/ApprovalNote/ApprovalNoteList/ApprovalNoteList"
                });
            }
        }
    },
    onLoad(e) {
        console.log(e);
        console.log(
            "=======================back onload ==================================="
        );
        if (e.hasOwnProperty("data")) {
            this.baseEntry = e.data;
        }
    }
};
</script>

<style>
</style>
