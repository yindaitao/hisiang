require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
    }
});
define(['Enumerator'],
    function (Enumerator) {
        var WeChatMenuViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "WeChatMenuInfo";

            //模块Id
            self.modelId = options.modelId;

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.WeChatMenuClose()(args);
                        }
                    });
                }
                else {
                    app.WeChatMenuClose(args);
                }
            };

        };
        return WeChatMenuViewModel;
    });