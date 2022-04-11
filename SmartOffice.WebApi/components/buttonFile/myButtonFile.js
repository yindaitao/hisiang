define();
var myButtonFileViewModel = function (params) {
    var self = this;
    self.modelId = params.element;

    //是否可用
    self.myEnable = params.enable === undefined ? ko.observable(true) : params.enable;

    //上传按钮标题
    self.myTitle = ko.observable(params.title);

    self.gridViewId = ko.observable(params.gridViewId);

    //是否自定义样式
    self.IsSelfClass = Common.Utilities.isEmpty(params.IsSelfClass) ? false : params.IsSelfClass;

    //自定义的样式
    self.SelfClass = params.SelfClass === undefined ? '' : params.SelfClass;

    //上传按钮的选择事件
    self.selectedFilesEvent = function (element) {
        try {

            var input = $(element).next();
            input.val("");
            $(input).unbind("change");

            //input框变化时
            input.change(function (event) {
                try {

                    var files = event.target.files;
                    if (params.successCallback) params.successCallback(files, self.gridViewId());
                }
                catch (e) {
                    if (params.errorCallback) params.errorCallback(e);
                }
            });

            //input框单击事件
            input.click();
        }
        catch (e) {
            if (params.errorCallback) params.errorCallback(e);
        }
    }

}