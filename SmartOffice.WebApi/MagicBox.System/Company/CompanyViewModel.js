require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        CompanyModel: "MagicBox.System/Models/CompanyModel",
    },
});
define(['Enumerator', 'CompanyModel', 'ChooseFormList'],
    function (Enumerator, CompanyModel, ChooseFormList) {
        var CompanyViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "CompanyInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new CompanyModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //对象Model
            self.Company = new myModel.Company({});

            //ViewModel初始化
            self.initialize = function () {
                try {
                    /*-------------------------------------------------------------*/
                    //初始化数据
                    {
                        var flagData = ko.observable(false);

                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.Company, "", self.Company);

                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: options.baseObject.CompanyId() },
                                            ],
                                        },
                                    };
                                    Common.Utilities.ajax("api/Company/GetCompanyList", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {

                                            Common.Utilities.InitNewObject(myModel.Company, response.data[0], self.Company);

                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                        }

                        //加载数据状态
                        ko.computed(function () {
                            if (flagData() === true) {
                                app.loading(false);
                            }
                            else {
                                app.loading(true);
                            }
                        });
                    }

                    /*-------------------------------------------------------------*/
                    //TODO
                }
                catch (e) {
                    app.message(e);
                }
            };
            /*=================================================================================================*/


            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.CompanyClose(args);
                        }
                    });
                }
                else {
                    app.CompanyClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.UIStatus("New");
                bindUIModel.Activated("Yes");
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
            }


            //添加
            self.newEvent = function () {
                try {
                    CreateNewObject(myModel.Company, "", self.Company);
                } catch (e) {
                    app.message(e);
                }
            }

            //删除
            self.deleteEvent = function () {
                try {
                    app.message("确认要删除此数据？", "YesNo", function (result) {
                        if (result) {
                            self.Company.UIStatus("Delete");
                            app.loading(true);
                            Common.Utilities.ajax("/api/Company/Save", ko.toJSON(self.Company), function (response) {
                                if (response.RecordCount >= 1) {
                                    toastr.success('操作成功!'); app.loading(false);
                                    options.Models.remove(options.baseObject);
                                    myModel.Status(false);
                                    self.closing();
                                }
                                else {
                                    throw response.data;
                                }
                            }, function (e) {
                                throw e;
                            });
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //保存
            self.saveEvent = function () {
                try {
                    app.loading(true);
                    Common.Utilities.ajax("api/Company/Save", ko.toJSON(self.Company), function (response) {
                        if (response.RecordCount >= 1) {
                            Common.Utilities.InitNewObject(myModel.Company, response.data, self.Company);
                            if (options.Method === "Search") {
                                Common.Utilities.InitNewObject(myModel.Company, response.data, options.baseObject);
                            }
                            else {
                                options.Models.push(new myModel.Company(response.data));
                                self.newEvent();
                            }
                            toastr.success('保存成功!'); app.loading(false);
                        }
                        else {
                            throw response.data;
                        }
                    }, function (e) {
                        app.message(e);
                    });
                } catch (e) {
                    app.message(e);
                }
            };


        }
        return CompanyViewModel;
    });