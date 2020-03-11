define();
var Common = Common || {};
Common.GetPositionLatLng = new function () {
    var self = this;

    /// <summary>显示窗体</summary>     
    /// <param name="app" type="object">app</param>        
    /// <param name="options" type="object">参数</param> 
    self.show = function (app, options) {

        //注册模块Id
        var modelId = app.newGuid("GetPositionLatLng");

        //列表窗体
        app.register({
            modelId: modelId,
            modelType: "GetPositionLatLng",
            htmlURL: "components/GetPositionLatLng/GetPositionLatLng.html",
            factory: require('GetPositionLatLng'),
            initialize: function (mySelf) {
                mySelf.initialize();
            }
        });

        var args = {
            modelId: modelId,
            //模态窗体
            modelForm: false
        };

        var cflArgs = Object.assign(args, options);

        app.navigateToGetPositionLatLng(cflArgs);
    };
};