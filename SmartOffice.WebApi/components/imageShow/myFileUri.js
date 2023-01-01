define();
var myFileUriViewModel = function (params) {
    var self = this;

    self.modelId = params.element;

    self.myBindField = params.bindFileName;

    self.myBindFieldPath = params.bindFilePath;

    //是否可用
    self.myEnable = ko.observable(params.enable === undefined ? true : params.enable);

    //删除事件
    self.deleteFileEvent = function () {
        //点击确定返回true,点击取消返回false

        if (confirm("确认要删除文件吗？")) {
            var filePath = params.bindFilePath();
            params.bindFilePath(null);
            params.bindFileName(null);
            $.ajax({
                url: "api/Upload/deleteFile",
                type: "POST",
                dataType: "json",
                contentType: "application/json",
                data: JSON.stringify(filePath)
            }).done(function (result) {
                console.log(result);
            }).fail(function (error) {
                console.log(error);
            });
        }
    }
}