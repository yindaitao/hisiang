define(function () {
    return function messageBox(app, options) {
        var self = this;

        //
        self.myName = "messageBoxInfo";

        //
        self.modelId = options.modelId;

        //无标题的对话框
        self.noTitle = ko.observable(
            (options.init.noTitle === undefined) || Common.Utilities.isEmpty(options.init.noTitle) ? true : false
        );

        //标题
        self.title = ko.observable(
            Common.Utilities.isEmpty(options) ||
                Common.Utilities.isEmpty(options.init) ||
                Common.Utilities.isEmpty(options.init.title) ? "提示信息" : options.init.title
        );

        //宽
        self.myWidth = options.init.width;

        if (Common.Utilities.isEmpty(options.init.data) === false
            && (typeof options.init.data === "string"
                || ((options.init.data.hasOwnProperty("message")
                    && options.init.data.hasOwnProperty("stack"))
                    || options.init.data.hasOwnProperty("statusText")))) {
            //数据
            self.data = ko.observable(
                Common.Utilities.isEmpty(options) ||
                    Common.Utilities.isEmpty(options.init) ||
                    Common.Utilities.isEmpty(options.init.data) ? null : options.init.data);
        } else {
            for (var name in options.init.data) {
                self[name] = options.init.data[name];
            }
        }


        //事件
        self.eventHandle = options.bindEventHandle;

        //初始化
        self.initialize = function () {
            try {
                if (options.init.initialize) options.init.initialize(self);
                app.loading(false);
            }
            catch (e) {
                app.message(e);
            }
        };

        //关闭
        self.closing = function () {
            try {
                var args = {
                    modelId: options.modelId,
                    self: self
                };
                if (options !== undefined && options.bindEventHandle !== undefined && options.bindEventHandle.close !== undefined) {
                    options.bindEventHandle.close(args);
                }
                app.MessageBoxClose(args);
            }
            catch (e) {
                app.message(e);
            }
        };
    };
});
