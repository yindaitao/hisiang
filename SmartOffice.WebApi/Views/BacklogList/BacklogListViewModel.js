require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator"
    }
});
define(['Enumerator'],
    function (Enumerator) {
        var BacklogListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "BacklogListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            //var myBlacklogModel = new CompanyModel();

            //列表
            //self.CompanyListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.BacklogList = ko.observableArray();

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
                    modelId: options.modelId
                };
                app.BacklogListClose(args);
            };

        };
        return BacklogListViewModel;
    });