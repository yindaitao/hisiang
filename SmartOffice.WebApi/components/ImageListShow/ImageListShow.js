/*
        options:
            url:加载数据的地址。
            type:请求类型；POST；GET；
            isSingle:是否是单选，默认是多选。
            factory:选择窗体返回事件。
            title:标题，默认是”列表“。
*/
define(function () {
    return function ImageListShow(app, options) {
        var self = this;

        self.myName = "ImageListShowInfo";

        //模块Id
        self.modelId = options.modelId;

        //窗体标题
        self.title = "";//ko.observable(options.title ? options.title : "列表");

        //图片路径
        self.pathList = ko.observableArray();

        //初始化
        self.initialize = function () {
            try {
                app.loading(false);
                var arr = [];
                if (Common.Utilities.isEmpty(options.url)) {
                    return false;
                }
                if (options.url.lastIndexOf("|") > 0) {
                    arr = options.url.split('|');
                    $.each(arr, function (index, data) {
                        if (!Common.Utilities.isEmpty(data)) {
                            self.pathList.push(location.href + "/" + data);
                        }
                    });
                }
                if (options.url.lastIndexOf("|") <= 0) {
                    self.pathList.push(location.href + "/" + options.url);
                }
            } catch (e) {
                app.message(e);
            }
        };

        //关闭
        self.closing = function (data, event) {
            //列表框没有选择值时回调
            if ((data === true && event === undefined) === false) {
                if (options.noSelectedValueCallBack) {
                    options.noSelectedValueCallBack();
                }
            }
            var argsClose = {
                modelId: self.modelId
            };
            app.ImageListShowClose(argsClose);
        };

        //显示图片
        self.showAttaEvent = function (args) {
            try {

                var img = $(args).attr("id");
                $("body #" + img).zoomify();

            } catch (e) {
                app.message(e);
            }
        };
    };
});