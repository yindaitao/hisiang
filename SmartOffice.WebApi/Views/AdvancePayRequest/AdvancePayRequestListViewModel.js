require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
    }
});
define([],
    function () {
        var AdvancePayRequestListViewModel = function (app, options) {
            var self = this;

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

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                app.AdvancePayRequestListClose(args);
            };
        };
        return AdvancePayRequestListViewModel;
    });