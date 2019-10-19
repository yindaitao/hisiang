<template>
    <view>
        <custom>预约会议室</custom>
        <view>
            <text>会议室</text>
            <text>申请人</text>
            <text>议题</text><input/>
        </view>
        <view>
            <button>确定</button>
        </view>
    </view>
</template>
<script>
export default {
    data() {
        return {
            meetingroom: null
        };
    },
    methods: {},
    onLoad(e) {
        try {
            // console.log(e);
            // uni.showModal({
            //     title: "看传值",
            //     content: e.meetingroom
            // });
            this.meetingroom = JSON.parse(e.meetingroom);
            //获取
        } catch (e) {
            //TODO handle the exception
            uni.showToast({
                title: "获取DocEntry失败",
                icon: "none"
            });
        }
    }
};
</script>