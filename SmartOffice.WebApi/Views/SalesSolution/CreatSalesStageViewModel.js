require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        SalesSolutionModel: "Views/Models/SalesSolutionModel"
    }
});
define(['Enumerator', 'SalesSolutionModel'],
    function (Enumerator, SalesSolutionModel) {
        var CreatSalesStageViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "SalesStageInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new SalesSolutionModel();

            //主对象
            self.SalesSolutionStage = new myModel.SalesSolutionStage({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    CreateNewObject(myModel.SalesSolutionStage, "", self.SalesSolutionStage);
                    self.SalesSolutionStage.Code(options.baseObject.Code());
                    self.SalesSolutionStage.LineNum(Common.Utilities.GetNextLineNum(options.baseObject.StageLines()));
                    app.loading(false);
                }
                catch (e) {
                    app.message(e);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                app.CreatSalesStageClose(args);
            };

            //事件处理
            {

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        self.closing();
                        if (options.callback) {
                            options.callback(self.SalesSolutionStage);
                        }
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };
            }
        };
        return CreatSalesStageViewModel;
    });