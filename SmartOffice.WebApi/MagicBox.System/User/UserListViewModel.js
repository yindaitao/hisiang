require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        UserModel: "MagicBox.System/Models/UserModel",
        UserViewModel: "MagicBox.System/User/UserViewModel",
    },
});
define(['Enumerator', 'UserModel', 'UserViewModel'],
    function (Enumerator, UserModel, UserViewModel) {
        var UserListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "UserListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myUserModel = new UserModel();

            //列表
            self.UserListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.UserList = ko.observableArray();

            //ViewModel初始化
            self.initialize = function () {
                try {

                    /*-------------------------------------------------------------*/
                    //gridView 初始化
                    self.UserListGridView.initializer({
                        objectName: "UserListGridView",
                        tableId: self.modelId + "-gridview",
                        displayCount: 100,
                    });

                    //gridView 加载数据
                    self.UserListGridView.dataLoading({
                        url: "api/User/GetUsers",
                        model: myUserModel.User,
                        models: self.UserList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: [{ FieldName: "UserId", Operation: "GRATER_THAN", ConditionValue: 1, Relationship: "AND" },
                                         { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }]
                        }
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.UserListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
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
                app.UserListClose(args);
            };


            //打开订单详情模块
            self.openDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "User",
                        BusinessObjectType: UserViewModel,
                        html: "MagicBox.System/User/User.html",
                        baseObject: value,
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
                    //获取选中行的 UserId
                    var userId = self.UserListGridView.selectedRow.UserId();
                    //根据选中行的 UserId 获取数据
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "UserId", Operation: "EQUAL", ConditionValue: userId}
                            ]
                        }
                    };

                    Common.Utilities.ajax("/api/User/GetUsers", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {

                            var User = response.data[0];
                            //User.Activated = "No";
                            response.data[0].UIStatus="Delete";
                            Common.Utilities.ajax("/api/User/Save", ko.toJSON(User), function (response) {
                                if (response.RecordCount >= 1) {
                                    //gridView 加载数据
                                    self.UserListGridView.dataLoading({
                                        url: "api/User/GetUsers",
                                        model: myUserModel.User,
                                        models: self.UserList,
                                        data: {
                                            LoadChildren: "NoLoad",
                                            Conditions: [
                                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" }
                                            ]
                                        }
                                    });
                                    toastr.success('删除成功!');app.loading(false);
                                }
                                else {
                                    throw response.data;
                                }
                            }, function (e) {
                                app.message(e);
                            });
                        }
                    }, function (error) {
                        throw error;
                    });

                } catch (e) {
                    app.message(e);
                }
            };

            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "User",
                        BusinessObjectType: UserViewModel,
                        html: "MagicBox.System/User/User.html",
                        Method: "New",//New And Search
                        Models: self.UserList,
                        baseObject: null,
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                } finally {
                    app.loading(false);
                }
            }
            //搜索
            self.searchEvent = function (columnName, fieldValue) {
                try {

                    var fieldName = columnName.Code;
                    var ths = $("#" + self.modelId + " .MagicBox-GridView-title > table > thead > tr > th");
                    for (var i = 0; i < ths.length; i++) {
                        var th = ths[i];
                        var name = $(th).select(".cell-nowrap").text()
                        if (name === columnName) {
                            var bindvalue = $($($("#" + self.modelId + " .MagicBox-GridView-body > table > tbody > tr > td")[i]).find("[data-bind]")[0]).attr("data-bind");
                            fieldName = bindvalue.split(',')[0].split(':')[1];
                            break;
                        }
                    }

                    var con = [{ FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" },
                               { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }];
                    if (!!!fieldValue) {
                        con = [{ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" }];
                    }

                    //gridView 加载数据
                    self.UserListGridView.dataLoading({
                        url: "/api/User/GetUsers",
                        model: myUserModel.User,
                        models: self.UserList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: con,
                        },
                    });

                } catch (e) {
                    app.message(e);
                }
            }

        }
        return UserListViewModel;
    });