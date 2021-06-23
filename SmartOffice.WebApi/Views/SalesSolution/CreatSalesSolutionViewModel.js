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
        var CreatSalesSolutionViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "SalesSolutionInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new SalesSolutionModel();

            //主对象
            self.SalesSolution = new myModel.SalesSolution({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    CreateNewObject(myModel.SalesSolution, "", self.SalesSolution);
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
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
                bindUIModel.Activated("Yes");
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.CreatSalesSolutionClose(args);
                        }
                    });
                }
                else {
                    app.CreatSalesSolutionClose(args);
                }
            };

            //事件处理
            {

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        Common.Utilities.ajax("api/SalesSolution/Save", ko.toJSON(self.SalesSolution),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    self.isSave(false);
                                    toastr.success('保存成功!');
                                    app.loading(false);
                                    self.closing();
                                    if (options.callback) {
                                        options.callback();
                                    }
                                }
                                else {
                                    app.message(response.data);
                                }
                            },
                            //执行错误
                            function (e) {
                                app.message(e);
                            }
                        );
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };
            }
        };
        return CreatSalesSolutionViewModel;
    });