require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        KnowladgeModel: "Views/Models/KnowladgeModel"
    }
});
define(['Enumerator', 'KnowladgeModel', 'ChooseFormList'],
    function (Enumerator, KnowladgeModel, ChooseFormList) {
        var KnowladgeViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "KnowladgeInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new KnowladgeModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //对象Model
            self.Knowladge = new myModel.Knowladge({});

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
                                    CreateNewObject(myModel.Knowladge, "", self.Knowladge);

                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    console.log(options.baseObject.DocEntry());
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry() }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/Knowladge/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {

                                            Common.Utilities.InitNewObject(myModel.Knowladge, response.data[0], self.Knowladge);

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
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.KnowladgeClose(args);
                        }
                    });
                }
                else {
                    app.KnowladgeClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("Knowladge"));
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
            };


            //添加
            self.newEvent = function () {
                try {
                    CreateNewObject(myModel.Knowladge, "", self.Knowladge);
                } catch (e) {
                    app.message(e);
                }
            };

            //上传文件
            self.uploadComplatedEvent = function (obj, files) {
                try {
                    console.log(files);
                    obj.FilePath(files[0].filePath);
                    obj.Attachments(files[0].rawFileName);
                } catch (e) {
                    app.message(e);
                }
            };

            //删除
            self.deleteEvent = function () {
                try {
                    app.message("确认要删除此数据？", "YesNo", function (result) {
                        if (result) {
                            self.Knowladge.UIStatus("Delete");
                            app.loading(true);
                            Common.Utilities.ajax("/api/Knowladge/Save", ko.toJSON(self.Knowladge), function (response) {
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
            };

            //保存
            self.saveEvent = function () {
                try {
                    app.loading(true);
                    console.log(self.Knowladge);
                    Common.Utilities.ajax("api/Knowladge/Save", ko.toJSON(self.Knowladge), function (response) {
                        if (response.RecordCount >= 1) {
                            Common.Utilities.InitNewObject(myModel.Knowladge, response.data, self.Knowladge);
                            if (options.Method === "Search") {
                                Common.Utilities.InitNewObject(myModel.Knowladge, response.data, options.baseObject);
                            }
                            else {
                                options.Models.push(new myModel.Knowladge(response.data));
                                //self.newEvent();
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
        //////////////////漏斗事件
            {
                /////////////所属行业/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectOwnerEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() }
                            ];
                            //if (conditions) {
                            //    conds = conditions;
                            //}
                            var args = {
                                url: "api/User/GetUsers",
                                isSingle: true,
                                title: "指派人员",
                                searchField: "UserName",
                                primaryKey: "UserName",
                                init: {
                                    fields: [
                                        { name: "UserId", description: "编码", width: 100 },
                                        { name: "UserName", description: "名称", width: 250 }

                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.UserId = ko.observable(entity.UserId);
                                    myself.UserName = ko.observable(entity.UserName);

                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.Customer.OwnerId(selectedData.UserId);
                                    self.Customer.Owner(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.OwnerId(null);
                                        obj.Owner(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeOwnerEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.OwnerId(null);
                                obj.Owner(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/Industry/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.OwnerId(response.data[0].Code);
                                    obj.Owner(response.data[0].Name);
                                } else {
                                    self.selectOwnerEvent(obj, conditions);
                                }
                            } else {
                                obj.OwnerId(null);
                                obj.Owner(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    };
                }

                {
                    //记账公司
                    self.selectUserEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/User/GetUsers",
                                isSingle: true,
                                title: "负责人",
                                searchField: "负责人",
                                primaryKey: "UserName",
                                init: {
                                    fields: [
                                        { name: "UserId", description: "编码", width: 100 },
                                        { name: "UserName", description: "名称", width: 250 }

                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.UserId = ko.observable(entity.UserId);
                                    myself.UserName = ko.observable(entity.UserName);

                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.OwnerId(selectedData.UserId);
                                    obj.Owner(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.OwnerId(null);
                                        obj.Owner(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeUserEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.OwnerId(null);
                                obj.Owner(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.OwnerId(response.data[0].UserId);
                                    obj.Owner(response.data[0].UserName);
                                } else {
                                    self.selectUserEvent(obj, conditions);
                                }
                            } else {
                                obj.OwnerId(null);
                                obj.Owner(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    };
                }
            }



        };
        return KnowladgeViewModel;
    });