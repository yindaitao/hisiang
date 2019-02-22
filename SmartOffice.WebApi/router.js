require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        
    }
});
define([
    
], function (
   
) {
    return new function () {
        var self = this;

        self.register = function (app, modelId, ModelCode) {
            switch (ModelCode) {
                

                default:
                    app.message("正在建设中……");
                    return;
            };
        };
    }
});