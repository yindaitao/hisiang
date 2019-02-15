define(function () {
    /*
            options:
                url:加载数据的地址。
                type:请求类型；POST；GET；
                isSingle:是否是单选，默认是多选。
                factory:选择窗体返回事件。
                title:标题，默认是”列表“。
    */
    return function Report(app, options) {
        var self = this;
        self.myName = "ReportInfo";
        //模块Id
        self.modelId = options.modelId;
        self.title = ko.observable("");
        /*-------------------------------------------------------------------------------*/
        self.initialize = function () {
            if (options !== undefined) {
                window.open(options.init.htmlURL + "?logonInfo=''&reportName='" + options.init.ReportName +
                            "'&operateType='" + options.init.operateType +
                            "'&oParameters='" + options.init.ReportParameters + "'", self.modelId+"-ReportList");
                self.title(options.init.Name.replace(".rpt",""));
            }
            app.loading(false);
        };
        self.closing = function (data, event) {
            var args = {
                modelId: self.modelId,
            };
            app.ReportClose(args);
        };
    }
});