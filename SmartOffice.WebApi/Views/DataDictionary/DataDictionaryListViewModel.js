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

            //列表
            self.DataDictionaryGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.DataDictionaryList = ko.observableArray();


            self.initialize = function () {

                Common.Utilities.ajax("api/DataDictionary/TreeJson", JSON.stringify({}), function (response) {
                    if (response.RecordCount >= 1) {
                        console.log(JSON.parse(response.data));
                        var itemtree = {
                            data: JSON.parse(response.data),
                            onnodeclick: function (item) {

                            }
                        };
                        $("#ItemsTree").treeview(itemtree);
                    }
                }, function (error) {
                    throw error;
                });
                app.loading(false);
            };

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
                                    console.log(JSON.parse(response.data));
                                    var itemtree = {
                                        data: JSON.parse(response.data),
                                        onnodeclick: function (item) {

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