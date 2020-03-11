/*
        options:
            url:加载数据的地址。
            type:请求类型；POST；GET；
            isSingle:是否是单选，默认是多选。
            factory:选择窗体返回事件。
            title:标题，默认是”列表“。
*/
define(function () {
    return function GetPositionLatLng(app, options) {
        var self = this;

        self.myName = "GetPositionLatLngInfo";

        //模块Id
        self.modelId = options.modelId !== undefined ? options.modelId : '';

        //窗体标题
        self.title = "经纬度坐标拾取";

        //初始化
        self.initialize = function () {
            try {
                //
            } catch (e) {
                app.message(e);
            }
        };

        //关闭
        self.closing = function (data, event) {
            var argsClose = {
                modelId: self.modelId
            };
            app.GetPositionLatLngClose(argsClose);
        };
    };
});