require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        FI_FinModelModel: "Views/Models/FI_FinModelModel",
        
    },
});
define(['Enumerator', 'FI_FinModelModel', 'ContractViewModel'],
    function (Enumerator, FI_FinModelModel, ContractViewModel) {
        var FI_FinModelViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "FI_FinModelInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new FI_FinModelModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //收款核销
            self.FI_FinModel = new myModel.FI_FinModel({});

            //列表
            self.FI_FinModel_PostingGridView = new MagicBox.GridView();


            //合同列表绑定ko
            self.ContractList = ko.observableArray([]);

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
                                    CreateNewObject(myModel.FI_FinModel, "", self.FI_FinModel);

                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry() }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/FI_FinModel/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.FI_FinModel, response.data[0], self.FI_FinModel);

                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                        }

                    }

                    //gridView 初始化
                    {

                        //gridView 初始化
                        self.FI_FinModel_PostingGridView.initializer({
                            objectName: "FI_FinModel_PostingGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.FI_FinModel_Posting,
                            models: self.FI_FinModel.FI_FinModel_Postings,
                        });

                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State = self.FI_FinModel_PostingGridView.loading();
                            if (flagData() === true && State === false) {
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
                            app.FI_FinModelClose(args);
                        }
                    });
                }
                else {
                    app.FI_FinModelClose(args);
                }
            };
            /*==============================================================================*/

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

            //事件处理
            {

                //删除事件
                self.deleteEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.FI_FinModel.UIStatus("Delete");
                                self.saveEvent();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        if (Common.Utilities.isEmpty(self.FI_FinModel.TempId())) {
                            app.message("请输入模板编号");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.FI_FinModel.TempName())) {
                            app.message("请输入模板名称");
                            return false;
                        }
                        //子对象删除行处理
                        DeleteDataList.forEach(function (line) {
                            self.FI_FinModel.FI_FinModel_Postings().push(line);
                        });


                        Common.Utilities.ajax("api/FI_FinModel/Save", ko.toJSON(self.FI_FinModel),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.FI_FinModel, response.data, self.FI_FinModel);
                                    self.FI_FinModel.UIStatus("Modify");
                                    if (options.Method === "Search") {
                                        self.isSave(false);
                                        app.loading(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.FI_FinModel(response.data));
                                        self.isSave(false);
                                    }
                                    toastr.success('保存成功!');
                                    app.loading(false);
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
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.FI_FinModel, "", self.FI_FinModel);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //gridview添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            self.FI_FinModel_PostingGridView.addRow({
                                DocEntry: self.FI_FinModel.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.FI_FinModel.FI_FinModel_Postings().concat(DeleteDataList)),
                                VisOrder: Common.Utilities.GetNextLineNum(self.FI_FinModel.FI_FinModel_Postings().concat(DeleteDataList)),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //删除行-销售订单行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.FI_FinModel_PostingGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.FI_FinModel.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.FI_FinModel_PostingGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //获取一个新编码
                self.getNewCodeEvent = function () {
                    try {
                        var newCcde = Common.Utilities.ajaxAsync("api/FI_FinModel/GetMaxDocEntry", null);
                        self.FI_FinModel.DocEntry(newCcde);
                    } catch (e) {
                        app.message(e);
                    }
                }

            }

            


            

            //漏斗事件
            {
                /////////////入账期依据字段///////////////////////////////////////////////////////
                {
                    //单据日期字段
                    self.selectDateFieldEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/BusinessObjectDateField/GetRecords",
                                isSingle: true,
                                title: "单据日期字段",
                                searchField: "字段名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "BusinessObjectName", description: "单据名称", width: 80 },
                                        { name: "Field", description: "字段", width: 80 },
                                        { name: "Name", description: "字段名", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.BusinessObjectName = ko.observable(entity.BusinessObjectName);
                                    myself.Field = ko.observable(entity.Field);
                                    myself.Name = ko.observable(entity.Name);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.PostingBy(selectedData.Field);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.PostingBy(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeDateFieldEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.PostingBy(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Field", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/BusinessObjectDateField/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.PostingBy(response.data[0].Field);
                                } else {
                                    self.selectCostTypeNameEvent(obj, conditions);
                                }
                            } else {
                                obj.PostingBy(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }

                /////////////财务类型///////////////////////////////////////////////////////
                {
                    //单据日期字段
                    self.selectJeTypeEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/FI_JeType/GetRecords",
                                isSingle: true,
                                title: "凭证类型",
                                searchField: "字段名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 80 },
                                        { name: "Name", description: "名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(entity.Code);
                                    myself.Name = ko.observable(entity.Name);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.JeType(selectedData.Code);
                                    obj.JeTypeName(selectedData.Name);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.PostingBy(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeJeTypeEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.JeType(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/FI_JeType/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.JeType(response.data[0].Code);
                                    obj.JeTypeName(response.data[0].Name);
                                } else {
                                    self.selectCostTypeNameEvent(obj, conditions);
                                }
                            } else {
                                obj.JeType(null);
                                obj.JeTypeName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }
            }

        };
        return FI_FinModelViewModel;
    });