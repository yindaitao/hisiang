require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ContactModel: "Views/Models/ContactModel",
        ContactViewModel: "Views/Contact/ContactViewModel"
    },
});
define(['Enumerator', 'ContactModel', 'ContactViewModel'],
    function (Enumerator, ContactModel, ContactViewModel) {
        var ContactListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "ContactListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myContactModel = new ContactModel();

            //列表
            self.ContactListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.ContactList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    self.ContactListGridView.initializer({
                        objectName: "ContactListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.ContactListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.ContactListGridView.dataLoading({
                        url: "api/Contact/GetRecords",
                        model: myContactModel.Contact,
                        models: self.ContactList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions
                        },
                    });

                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {

                var args = {
                    modelId: options.modelId,
                };
                app.ContactListClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    console.log(value);
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "Contact",
                        BusinessObjectType: ContactViewModel,
                        html: "Views/Contact/Contact.html",
                        Models: self.ContactList,
                        baseObject: value,
                        callback: function () {
                            self.ContactListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            /*=========================================================*/

            //删除事件
            self.deleteEvent = function () {
                try {
                    app.loading(true);
                    //获取选中行的 DocEntry
                    var Contact = self.ContactListGridView.selectedRow;
                    Contact.UIStatus("Delete");
                    Common.Utilities.ajax("/api/Contact/Save", ko.toJSON(Contact), function (response) {
                        if (response.RecordCount >= 1) {

                            //gridView 加载数据
                            self.ContactListGridView.dataLoading({
                                url: "api/Contact/GetRecords",
                                model: myContactModel.Contact,
                                models: self.ContactList,
                                data: {
                                    LoadChildren: "NoLoad",
                                    Conditions: self.Conditions,
                                },
                            });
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
            }

            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "Contact",
                        BusinessObjectType: ContactViewModel,
                        html: "Views/Contact/Contact.html",
                        Method: "New",//New And Search
                        Models: self.ContactList,
                        baseObject: null,
                        callback: function () {
                            self.ContactListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    var conds = [];
                    if (!Common.Utilities.isEmpty(fieldValue)) {
                        if (Common.Utilities.isEmpty(columnName.Code)) {
                            app.message("请选择查询依据的字段名称");
                            return;
                        }
                        conds.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    }
                    self.Conditions.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    //gridView 加载数据
                    self.ContactListGridView.dataLoading({
                        url: "api/Contact/GetRecords",
                        model: myContactModel.Contact,
                        models: self.ContactList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: conds,
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //advancedSearchEvent
            self.advancedSearchEvent = function (cons) {
                try {
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
                    //gridView 加载数据
                    self.ContactListGridView.dataLoading({
                        url: "api/Contact/GetRecords",
                        model: myContactModel.Contact,
                        models: self.ContactList,
                        data: {

                            LoadChildren: "NoLoad",
                            Conditions: cons,
                        },
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //导出
            self.exportEvent = function () {
                try {
                    /* get array of arrays */
                    var data = ko.toJS(self.ContactList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }


        }
        return ContactListViewModel;
    });