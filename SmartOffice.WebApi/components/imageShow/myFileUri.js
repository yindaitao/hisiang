define();
var myFileUriViewModel = function (params) {
    var self = this;

    self.modelId = params.element;

    self.myBindField = params.bindFileName;

    self.myBindFieldPath = params.bindFilePath;

    self.deleteDisplay = false;
    if (params.element.indexOf("Request") === -1 && params.element.indexOf("Cash") === -1) {
        self.deleteDisplay = true;
    };
    console.log(self.deleteDisplay);

    //删除事件
    self.deleteFileEvent = function () {
        if (confirm("确认要删除文件吗？")) {
            var filePath = params.bindFilePath();
            params.bindFilePath(null);
            params.bindFileName(null);
            $.ajax({
                url: " api/Upload/deleteFile",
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