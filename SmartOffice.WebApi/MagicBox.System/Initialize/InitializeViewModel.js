require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        initializeModel: "MagicBox.System/Models/InitializeModel",
    },
});
define(['Enumerator', 'initializeModel'],
    function (Enumerator, initializeModel) {
        var InitializeViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "InitializeInfo";

            //模块Id
            self.modelId = options.modelId;

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //TODO

                    app.loading(false);
                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                app.InitializeClose(args);
            }


        }
        return InitializeViewModel;
    });