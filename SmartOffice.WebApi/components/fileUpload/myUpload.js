define();
var myFileUploadViewModel = function (params) {
    var self = this;

    self.modelId = (typeof params.element).toString() === "string" ? params.element : params.element();

    //文件多选单选
    self.ismultiple = ko.observable(false);
    if (params.ismultiple) {
        self.ismultiple(true);
    }

    //是否可用
    self.myEnable = params.enable === undefined ? ko.observable(true) : params.enable;

    //上传按钮标题
    self.myTitle = ko.observable(params.title);

    //上传类型
    self.myUploadType = ko.observable(params.uploadType);

    //上传路径
    self.uploadPath = ko.observable();

    //上传路径
    if (!Common.Utilities.isEmpty(params.uploadPath)) {
        self.uploadPath(params.uploadPath);
    }

    //上传按钮样式
    self.btnClass = ko.observable('');
    if (Common.Utilities.isEmpty(params.btnClass)) {
        self.btnClass('btn-xs');
    }
    if (!Common.Utilities.isEmpty(params.btnClass)) {
        self.btnClass(params.btnClass);
    }

    //自动关闭上传窗体
    self.myAutoClosedUploadForm = ko.observable(params.autoClosedUploadForm);

    //是否一直显示按钮
    self.myAllwaysShow = ko.observable(params.allwaysShow === true ? true : false);

    //上传是否完成
    self.isComplated = ko.observable(false);

    //上传文件集合
    self.fileList = ko.observableArray([]);

    //计算文件大小
    var getSize = function (size) {
        var fileSize = "0KB";
        if (size > 1024 * 1024 * 1024)
            fileSize = (Math.round(size * 100 / (1024 * 1024 * 1024)) / 100).toString() + 'GB';
        if (size > 1024 * 1024 && size <= 1024 * 1024 * 1024)
            fileSize = (Math.round(size * 100 / (1024 * 1024)) / 100).toString() + 'MB';
        if (size >= 1024 && size < 1024 * 1024)
            fileSize = (Math.round(size * 100 / 1024) / 100).toString() + 'KB';
        if (size < 1024 * 1024)
            fileSize = (Math.round(size * 100) / 100).toString() + 'B';
        return fileSize;
    }

    //上传按钮的选择事件
    self.selectedFilesEvent = function (element) {
        try {
            if (params.buttonClickEvent) {
                if (params.buttonClickEvent(params.uploadOptions) === false) {
                    return;
                }
            }

            var input = $(element).next();
            input.val("");
            $(input).unbind("change");
            if (self.myUploadType() === '.pdf') {
                $(input).attr({ 'accept': '.pdf' });
            }
            if (self.myUploadType() === "invoice") {
                $(input).attr({ "accept": "image/jpeg,image/jpg,image/png,image/svg,image/tif,application/pdf" });
            }

            //input框变化时
            input.change(function (event) {
                try {
                    //清除之前
                    self.fileList([]);

                    var files = event.target.files;
                    for (var i = 0; i < files.length; i++) {
                        var file = files[i];

                        //文件不能大于2GB
                        if (file.size > 2 * 1024 * 1024 * 1024) {
                            self.fileList([]);
                            throw "上传的文件不能大于2GB";
                        }

                        //加数到上传文件集合
                        self.fileList.push({
                            file: file,
                            fileName: file.name,
                            uploadSize: ko.observable("0KB"),
                            fileSize: getSize(file.size),
                            rate: ko.observable(0),
                            progressbarValue: ko.observable("0%"),
                        });
                    }

                    //把html加载到body上
                    if (self.myAllwaysShow() === false && !self.ismultiple()) {
                        $("#" + self.modelId).appendTo("body");
                    }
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

    //上传
    self.upload = function () {
        try {
            ko.utils.arrayForEach(self.fileList(), function (obj, index) {
                var fd = new FormData();
                fd.append("data", obj.file, obj.fileName);
                fd.append("name", obj.name);
                fd.append("size", obj.fileSize);

                //自定义参数
                if (params.uploadOptions && params.uploadOptions.args) {
                    var args = params.uploadOptions.args.split(';');
                    args.forEach(function (item) {
                        fd.append(item.split(':')[0], item.split(':')[1]);
                    });
                }
                var postURL = null;
                if (self.myUploadType() === "invoice") {
                    postURL = "api/Invoice/invoice";
                } else if (self.myUploadType() === "image") {
                    postURL = "api/Upload/PostImage";
                } else if (self.myUploadType() === "dll") {
                    postURL = "api/Upload/ExternalDlls";
                } else {
                    postURL = "api/Upload/PostFile";
                }
                if (!Common.Utilities.isEmpty(self.uploadPath())) {
                    postURL = self.uploadPath();
                }
                //自定义URL
                if (params.uploadOptions && params.uploadOptions.url) {
                    postURL = params.uploadOptions.url;
                }
                if (self.uploadPath().toString().startsWith("api/") === false) {
                    postURL = postURL();
                }

                $.ajax({
                    url: postURL,
                    type: "POST",
                    data: fd,
                    processData: false,  // 告诉jQuery不要去处理发送的数据
                    contentType: false,  // 告诉jQuery不要去设置Content-Type请求头
                    xhr: function () {

                        obj.xhr = $.ajaxSettings.xhr();

                        //上传过程
                        obj.xhr.upload.onprogress = function (result) {
                            obj.uploadSize(getSize(result.loaded));
                            obj.rate(Math.round(result.loaded * 100 / result.total));
                            obj.progressbarValue(Math.round(result.loaded * 100 / result.total).toString() + "%");
                        }

                        return obj.xhr;
                    },
                }).done(function (response) {
                    //#region   单文件上传
                    obj.complated = true;
                    if (params.successCallback) params.successCallback(response, params.currentItem);

                    var flag = true;
                    for (var i = 0; i < self.fileList().length; i++) {
                        var item = self.fileList()[i];
                        if (item.complated === undefined || item.complated === false) {
                            flag = false;
                        }
                    }
                    if (flag) {
                        if (params.allSuccessCallback) params.allSuccessCallback();
                        self.isComplated(true);
                        //$("#" + self.modelId).remove();
                        if (self.myAutoClosedUploadForm()) {
                            self.complated();
                        }
                    }
                    //#endregion
                }).fail(function (error) {
                    if (params.errorCallback) params.errorCallback(error);
                });
            });
        }
        catch (e) {
            if (params.errorCallback) params.errorCallback(e);
        }
    }

    //取消
    self.cancel = function () {
        try {
            self.fileList().forEach(function (obj) {
                if (obj.xhr !== undefined) {
                    obj.xhr.abort();
                    $.ajax({
                        url: "api/Upload/deleteFile",
                        type: "POST",
                        dataType: "json",
                        contentType: "application/json",
                        data: JSON.stringify(obj.fileName)
                    }).done(function (result) {
                        console.log(result);
                    }).fail(function (error) {
                        console.log(error);
                    });
                }
            });

            self.fileList([]);
            if (!self.ismultiple()) {
                $("body #" + self.modelId).remove();
            }
        }
        catch (e) {
            if (params.errorCallback) params.errorCallback(e);
        }
    }

    //上传完成
    self.complated = function () {
        try {
            self.fileList([]);
            self.isComplated(false);
            if (!self.ismultiple()) {
                $("body #" + self.modelId).remove();
            }
        }
        catch (e) {
            if (params.errorCallback) params.errorCallback(e);
        }
    }
}