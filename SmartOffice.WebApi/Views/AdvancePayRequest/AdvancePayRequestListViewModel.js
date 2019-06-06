require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
    }
});
define([],
    function () {
        var AdvancePayRequestListViewModel = function (app, options) {
            var self = this;

            self.initialize = function () { app.loading(false); };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                app.AdvancePayRequestListClose(args);
            };
        };
        return AdvancePayRequestListViewModel;
    });