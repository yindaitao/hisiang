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


            self.uploadButtonClickEvent = function () { }

            self.uploadComplated = function () { }

            self.allUploadComplated = function (value) {
                try {
                    //debugger
                } catch (e) {
                    app.message(e);
                }
            }

            //期初入库导入
            self.importJHInEvent = function () {
                try {
                    app.loading(true);
                    Common.Utilities.ajax("api/Initialize/ImportJHIn", null, function (response) {
                        app.message("导入成功");
                    }, function (error) {
                        app.message(error);
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //期初出库导入
            self.importJHOutEvent = function () {
                try {
                    app.loading(true);
                    Common.Utilities.ajax("api/Initialize/ImportJHIn", null, function (response) {
                        Common.Utilities.ajax("api/Initialize/ImportJHOut", null, function (response) {
                            app.message("【期初出库】导入成功");
                        }, function (error) {
                            app.message(error);
                        });
                        app.message("【期初入库】导入成功");
                    }, function (error) {
                        app.message(error);
                    });

                } catch (e) {
                    app.message(e);
                }
            }

            //借货出库（借货给客户（经销商、医院））
            self.lendOrderEvent = function () {
                try {
                    app.loading(true);
                    Common.Utilities.ajax("api/Initialize/lendOrder", null, function (response) {
                        app.message("导入成功");
                    }, function (error) {
                        app.message(error);
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //还回入库（借货还回）
            self.deliveryReturnRequestEvent = function () {
                try {
                    app.loading(true);
                    Common.Utilities.ajax("api/Initialize/DeliveryReturnRequest", null, function (response) {
                        app.message("导入成功");
                    }, function (error) {
                        app.message(error);
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //补单
            self.handleEvent = function () {
                try {
                    app.loading(true);
                    Common.Utilities.ajax("api/Initialize/Handle", null, function (response) {
                        app.message("导入成功");
                    }, function (error) {
                        app.message(error);
                    });
                } catch (e) {
                    app.message(e);
                }
            }
            //上线补销售单
            self.salesorder = function () {
                try {
                    app.loading(true);
                    Common.Utilities.ajax("api/Initialize/SalesOrder", null, function (response) {
                        app.message("导入成功");
                    }, function (error) {
                        app.message(error);
                    });
                } catch (e) {
                    app.message(e);
                }
            }

        }
        return InitializeViewModel;
    });