require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        DataDictionaryModel: "Views/Models/Base_DataDictionaryModel",
        DataDictionaryViewModel: "Views/DataDictionary/DataDictionaryViewModel",
        DataDictionaryDetailModel: 'Views/Models/Base_DataDictionaryDetailModel',
        DataDictionaryDetailViewModel: 'Views/DataDictionary/DataDictionaryDetailViewModel'
    }
});
define(['Enumerator', 'DataDictionaryModel', 'DataDictionaryViewModel', 'DataDictionaryDetailModel', 'DataDictionaryDetailViewModel'],
    function (Enumerator, DataDictionaryModel, DataDictionaryViewModel, DataDictionaryDetailModel, DataDictionaryDetailViewModel) {
        var DataDictionaryListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "DataDictionaryInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myDataDictionaryModel = new DataDictionaryModel();

            //ModelDetail
            var myDataDictionaryDetailModel = new DataDictionaryDetailModel();

            //业务Model
            var myModel = new DataDictionaryModel();

            //列表
            self.DataDictionaryGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.DataDictionaryList = ko.observableArray();

            //明细列表
            self.DataDictionaryDetailList = ko.observableArray();

            self.DataDictionary = new myModel.Base_DataDictionary({});

            self.DataDictionaryDetail = new myDataDictionaryDetailModel.Base_DataDictionaryDetail({});

            //记录选中的节点
            self.selectTreeNode = ko.observable("");

            self.Conditions = [{ FieldName: "DataDictionaryId", Operation: "EQUAL", ConditionValue: "" }];

            //初始化
            self.initialize = function () {

                //gridView 初始化
                self.DataDictionaryGridView.initializer({
                    objectName: "DataDictionaryGridView",
                    tableId: self.modelId + "-gridview"
                });

                //gridView 加载数据
                self.DataDictionaryGridView.dataLoading({
                    url: "api/DataDictionaryDetail/GetRecords",
                    model: myDataDictionaryDetailModel.Base_DataDictionaryDetail,
                    models: self.DataDictionaryDetailList,
                    data: {
                        LoadChildren: "NoLoad",
                        Conditions: self.Conditions,
                        Sorts: [
                            { FieldName: "CreateDate", type: "Descending" }
                        ]
                    }
                });

                Common.Utilities.ajax("api/DataDictionary/TreeJson", JSON.stringify({}), function (response) {
                    if (response.RecordCount >= 1) {
                        var itemtree = {
                            data: JSON.parse(response.data),
                            onnodeclick: function (item) {
                                self.selectTreeNode(item.id);
                                self.Conditions[0].ConditionValue = item.id;
                                self.DataDictionaryGridView.refresh();
                            }
                        };
                        $("#ItemsTree").treeview(itemtree);
                    }
                }, function (error) {
                    throw error;
                });


                app.loading(false);
            };

            //添加
            self.openCategoryForm = function () {
                try {
                    var args = {
                        app: app,
                        Method: "New",
                        BusinessObjectName: "DataDictionary",
                        BusinessObjectType: DataDictionaryViewModel,
                        html: "Views/DataDictionary/DataDictionary.html",
                        Models: self.DataDictionaryList,
                        baseObject: null,
                        callback: function () {
                            Common.Utilities.ajax("api/DataDictionary/TreeJson", JSON.stringify({}), function (response) {
                                if (response.RecordCount >= 1) {
                                    var itemtree = {
                                        data: JSON.parse(response.data),
                                        onnodeclick: function (item) {
                                            self.selectTreeNode(item.id);
                                            self.Conditions[0].ConditionValue = item.id;
                                            self.DataDictionaryGridView.refresh();
                                        }
                                    };
                                    $("#ItemsTree").treeview(itemtree);
                                }
                            }, function (error) {
                                throw error;
                            });
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

            //编辑
            self.editCategoryForm = function (value) {
                try {
                    if (Common.Utilities.isEmpty(self.selectTreeNode())) {
                        toastr.error("请选择左侧分类"); return false;
                    }
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "DataDictionary",
                        BusinessObjectType: DataDictionaryViewModel,
                        html: "Views/DataDictionary/DataDictionary.html",
                        Models: self.DataDictionaryList,
                        baseObject: self.selectTreeNode(),
                        callback: function () {
                            Common.Utilities.ajax("api/DataDictionary/TreeJson", JSON.stringify({}), function (response) {
                                if (response.RecordCount >= 1) {
                                    var itemtree = {
                                        data: JSON.parse(response.data),
                                        onnodeclick: function (item) {
                                            self.selectTreeNode(item.id);
                                            self.Conditions[0].ConditionValue = item.id;
                                            self.DataDictionaryGridView.refresh();
                                        }
                                    };
                                    $("#ItemsTree").treeview(itemtree);
                                }
                            }, function (error) {
                                throw error;
                            });
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

            //删除
            self.deleteItem = function () {
                if (Common.Utilities.isEmpty(self.selectTreeNode())) {
                    toastr.error("请选择一项左侧分类"); return false;
                }
                try {
                    if (self.selectTreeNode() === "1809a8f0-7f9a-4213-89f6-3ce92e0b34b4") {
                        toastr.warning("根节点不允许删除"); return false;
                    }
                    app.message("确认要删除此数据？", "YesNo", function (result) {
                        if (result) {
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    Conditions: [
                                        { FieldName: "DataDictionaryId", Operation: "EQUAL", ConditionValue: self.selectTreeNode() }
                                    ]
                                }
                            };
                            Common.Utilities.ajax("api/DataDictionary/GetRecords", JSON.stringify(criteria), function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.Base_DataDictionary, response.data[0], self.DataDictionary);

                                    //检查有没有子节点
                                    var _criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "ParentId", Operation: "EQUAL", ConditionValue: self.DataDictionary.DataDictionaryId() }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/DataDictionary/GetRecords", JSON.stringify(_criteria), function (_res) {
                                        if (_res.RecordCount >= 1) {
                                            toastr.warning("此节点有子节点不允许删除"); return false;
                                        } else {
                                            var _criteria_ = {
                                                type: "Search",
                                                Parameter: {
                                                    Conditions: [
                                                        { FieldName: "DataDictionaryId", Operation: "EQUAL", ConditionValue: self.selectTreeNode() }
                                                    ]
                                                }
                                            };
                                            Common.Utilities.ajax("api/DataDictionaryDetail/GetRecords", JSON.stringify(_criteria_), function (_response_) {
                                                if (_response_.RecordCount >= 1) {
                                                    toastr.warning("该分类有明细数据不允许删除"); return false;
                                                }
                                                else {
                                                    //删除动作
                                                    self.DataDictionary.UIStatus("Delete");
                                                    Common.Utilities.ajax("api/DataDictionary/Save", ko.toJSON(self.DataDictionary), function (res) {
                                                        if (res.RecordCount >= 1) {
                                                            toastr.success("删除成功");
                                                            Common.Utilities.ajax("api/DataDictionary/TreeJson", JSON.stringify({}), function (rep) {
                                                                if (rep.RecordCount >= 1) {
                                                                    var itemtree = {
                                                                        data: JSON.parse(rep.data),
                                                                        onnodeclick: function (item) {
                                                                            self.selectTreeNode(item.id);
                                                                            self.Conditions[0].ConditionValue = item.id;
                                                                            self.DataDictionaryGridView.refresh();
                                                                        }
                                                                    };
                                                                    $("#ItemsTree").treeview(itemtree);
                                                                } else {
                                                                    toastr.error("删除失败");
                                                                }
                                                            }, function (error) {
                                                                throw error;
                                                            });
                                                        } else {
                                                            toastr.error("删除失败");
                                                        }
                                                    }, function (error) {
                                                        throw error;
                                                    });
                                                }
                                            }, function (err) { throw err; });
                                        }
                                    }, function (err) {
                                        throw err;
                                    });
                                }
                                else {
                                    toastr.error("删除失败");
                                }
                            }, function (error) {
                                throw error;
                            });
                        }
                    });
                } catch (e) {
                    app.message(e.message);
                }
            };

            //明细-添加
            self.DetailOpenForm = function () {
                try {
                    var args = {
                        app: app,
                        Method: "New",
                        BusinessObjectName: "DataDictionary",
                        BusinessObjectType: DataDictionaryDetailViewModel,
                        html: "Views/DataDictionary/DataDictionaryDetail.html",
                        Models: self.DataDictionaryDetailList,
                        baseObject: null,
                        callback: function () {
                            //刷新列表
                            self.Conditions[0].ConditionValue = self.selectTreeNode();
                            self.DataDictionaryGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

            //明细-编辑
            self.showDetail = function (value) {
                try {
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "DataDictionary",
                        BusinessObjectType: DataDictionaryDetailViewModel,
                        html: "Views/DataDictionary/DataDictionaryDetail.html",
                        Models: self.DataDictionaryDetailList,
                        baseObject: value,
                        callback: function () {
                            //刷新列表
                            self.Conditions[0].ConditionValue = self.selectTreeNode();
                            self.DataDictionaryGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

            //明细-删除
            self.DetailDeleteItem = function () {
                if (self.DataDictionaryGridView.selectedRowIndex < 0 || Common.Utilities.isEmpty(self.DataDictionaryGridView.selectedRowIndex)) {
                    toastr.warning("请先选中一项列表数据"); return false;
                }
                app.message("确认要删除此数据？", "YesNo", function (result) {
                    if (result) {
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                Conditions: [
                                    { FieldName: "DataDictionaryDetailId", Operation: "EQUAL", ConditionValue: self.DataDictionaryDetailList()[self.DataDictionaryGridView.selectedRowIndex].DataDictionaryDetailId() }
                                ]
                            }
                        };
                        Common.Utilities.ajax("api/DataDictionaryDetail/GetRecords", JSON.stringify(criteria), function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myDataDictionaryDetailModel.Base_DataDictionaryDetail, response.data[0], self.DataDictionaryDetail);
                                self.DataDictionaryDetail.UIStatus("Delete");
                                Common.Utilities.ajax("api/DataDictionaryDetail/Save", ko.toJSON(self.DataDictionaryDetail), function (res) {
                                    if (res.RecordCount >= 1) {
                                        toastr.success("删除成功");
                                        //刷新列表
                                        self.Conditions[0].ConditionValue = self.selectTreeNode();
                                        self.DataDictionaryGridView.refresh();
                                    } else {
                                        toastr.error("删除失败");
                                    }
                                }, function (error) {
                                    throw error;
                                });
                            }
                            else {
                                toastr.error("删除失败");
                            }
                        }, function (err) { throw err; });
                    }
                });
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                app.DataDictionaryClose(args);
            };
        };
        return DataDictionaryListViewModel;
    });