require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ContactModel: "Views/Models/ContactModel",
    },
});
define(['Enumerator', 'ContactModel'],
    function(Enumerator, ContactModel) {
        var ContactViewModel = function(app, options) {
            var self = this;

            //对象名称
            self.myName = "ContactInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new ContactModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //收款核销
            self.Contact = new myModel.Contact({});

            //ViewModel初始化
            self.initialize = function() {
                try {
                    /*-------------------------------------------------------------*/
                    //初始化数据
                    {
                        var flagData = ko.observable(false);

                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.Contact, "", self.Contact);

                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "ContactCode", Operation: "EQUAL", ConditionValue: options.baseObject.ContactCode() }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/Contact/GetRecords", JSON.stringify(criteria), function(response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Contact, response.data[0], self.Contact);
                                        }
                                        flagData(true);
                                    }, function(error) {
                                        throw error;
                                    });
                                }
                                break;
                        }

                    }

                    //gridView 初始化
                    {

                        //gridView 加载数据状态
                        ko.computed(function() {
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
            self.closing = function(data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function(result) {
                        if (result) {
                            app.ContactClose(args);
                        }
                    });
                }
                else {
                    app.ContactClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function(jsModel, data, bindUIModel) {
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

                //窗体最大化按钮
                self.winformMaxEvent = function(element) {
                    try {
                        if ($(element).hasClass("max-max")) {
                            $("#" + self.modelId + " .content-frame").css("height", document.body.clientHeight - 220);
                        }
                        else {
                            $("#" + self.modelId + " .content-frame").css("height", 610);
                        }

                    } catch (e) {
                        app.messagee(e);
                    }
                }

                //删除事件
                self.deleteEvent = function() {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function(result) {
                            if (result) {
                                app.loading(true);
                                self.Contact.UIStatus("Delete");
                                self.saveEvent();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //保存事件
                self.saveEvent = function(myself, event, callback) {
                    try {
                        app.loading(true);
                        if (Common.Utilities.isEmpty(self.Contact.ContactCode())) {
                            app.message("请输入公司编码");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Contact.BPName())) {
                            app.message("请输入公司名称");
                            return false;
                        }
                        //子对象删除行处理
                        DeleteDataList.forEach(function(line) {
                            self.Contact.ContactLines().push(line);
                        });


                        Common.Utilities.ajax("api/Contact/Save", ko.toJSON(self.Contact),
                            //执行成功
                            function(response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.Contact, response.data, self.Contact);
                                    self.Contact.UIStatus("Modify");
                                    if (options.Method === "Search") {
                                        self.isSave(false);
                                        app.loading(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.Contact(response.data));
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
                            function(e) {
                                app.message(e);
                            }
                        );
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function() {
                    try {
                        CreateNewObject(myModel.Contact, "", self.Contact);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //获取一个新编码
                self.getNewCodeEvent = function() {
                    try {
                        var newCcde = Common.Utilities.ajaxAsync("api/Contact/GetNewCode", null);
                        self.Contact.ContactCode(newCcde);
                    } catch (e) {
                        app.message(e);
                    }
                }
            }

            //漏斗事件
            {
                /////////////记账公司/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectCompanyEvent = function(obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/AccountingCompany/GetRecords",
                                isSingle: true,
                                title: "记账公司",
                                searchField: "记账公司名称",
                                primaryKey: "ACName",
                                init: {
                                    fields: [
                                        { name: "ShortName", description: "简称", width: 100 },
                                        { name: "ACName", description: "记账公司名称", width: 250 },
                                        { name: "FSType", description: "财务系统", width: 100 }
                                    ]
                                },
                                model: function(entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ACCode = ko.observable(entity.ACCode);
                                    myself.ACName = ko.observable(entity.ACName);
                                    myself.ShortName = ko.observable(entity.ShortName);
                                    myself.FSType = ko.observable(entity.FSType);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function(selectedData) {
                                    obj.InvCompanyId(selectedData.ACCode);
                                    obj.InvCompanyName(selectedData.ACName);
                                },
                                noSelectedValueCallBack: function() {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.InvCompanyId(null);
                                        obj.InvCompanyName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCompanyEvent = function(obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.InvCompanyId(null);
                                obj.InvCompanyName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "ACName", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/CostType/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.InvCompanyId(response.data[0].ACCode);
                                    obj.InvCompanyName(response.data[0].ACName);
                                } else {
                                    self.selectCompanyEvent(obj, conditions);
                                }
                            } else {
                                obj.InvCompanyId(null);
                                obj.InvCompanyName(null);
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
        return ContactViewModel;
    });