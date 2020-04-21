require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        SalaryStatusModel: "Views/Models/SalaryStatusModel",
    }
});
define(['Enumerator','SalaryStatusModel'],
    function (Enumerator, SalaryStatusModel) {
        var SalaryApproveViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "SalaryApprove";

            //Model
            var myModel = new SalaryStatusModel();

            //绑定对象到UI
            self.SalaryStatus = new myModel.SalaryStatus({});

            //对象的唯一Id
            self.modelId = options.modelId;

            self.initialize = function () {
                try {
                    CreateNewObject(myModel.SalaryStatus, "", self.SalaryStatus);
                    
                }
                catch (e) {
                    app.message(e);
                }
            };

            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("Modify");
                bindUIModel.Remarks(options.baseObject);
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app.SalaryApproveClose(args);
            };

        };
        return SalaryApproveViewModel;
    });