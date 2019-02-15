require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        sidebarApp: "/Platform/sidebarApp",
    }
});
define(['sidebarApp'], function (sidebarApp) {
    return function PlatformLayout() {
        resize();
        $(window).on("resize", function () {
            resize();
        });
        sidebarApp.init();
    }
    function resize() {
        var wHeight = window.innerHeight;
        var hHeight = $(".page-header").height();
        var fHeight = $(".footer").height();
        var Height = wHeight - hHeight - fHeight;
        $(".page-sidebar").css("height", Height + "px");
        $("#platform-content").css("height", Height + "px");
        $("#platform-content").css("overflow", "auto");
        $(".page-sidebar").css("cssText", "height:" + Height + "px!important");
        $("#Report-gridview").height(wHeight - 145 - 12 - 30 - 190);
    }

});