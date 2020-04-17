$(document).ready(function () {
    var viewMode = function () {
        var self = this;

        //上传是否完成
        self.isComplated = ko.observable(false);

        //上传文件集合
        self.fileList = ko.observableArray([]);

        self.isUploading = ko.observable(false);

        //计算文件大小
        var getSize = function (size) {
            var fileSize = "0KB";
            if (size > 1024 * 1024 * 1024)
                fileSize = (Math.round(size * 100 / (1024 * 1024 * 1024)) / 100).toString() + 'GB';
            if (size > 1024 * 1024 && size <= 1024 * 1024 * 1024)
                fileSize = (Math.round(size * 100 / (1024 * 1024)) / 100).toString() + 'MB';
            if (size <= 1024 * 1024)
                fileSize = (Math.round(size * 100 / 1024) / 100).toString() + 'KB';
            return fileSize;
        }

        $("body").delegate("#selectFiles-1,#selectFiles-2", "click", function (event) {
            try {
                //获取当前网页的时间戳
                var difftime = (new Date()).getTime() - (new Date(parseInt(location.search.split('&')[1].split('=')[1]))).getTime();
                var month = difftime / (1000 * 60);
                if (month < 0 || month > 3) {
                    alert("等待时间过久，请重新扫码，再上传发票");
                    return;
                }

                var input = $(this).next();

                //input框变化时
                input.change(function (event) {
                    var files = event.target.files;
                    for (var i = 0; i < files.length; i++) {
                        var file = files[i];

                        //文件不能大于2GB
                        if (file.size > 2 * 1024 * 1024 * 1024) {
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
                });

                //input框单击事件
                input.click();

            }
            catch (e) {
                throw e;
            }
        });

        //上传
        self.upload = function () {
            try {
                self.isUploading(true);
                self.fileList().forEach(function (obj) {
                    var fd = new FormData();
                    fd.append("data", obj.file, obj.fileName);
                    fd.append("name", obj.name);
                    fd.append("size", obj.fileSize);

                    var url = location.origin + "/api/Invoice/File" + location.search;
                    $.ajax({
                        url: url,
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

                            //上传结束
                            obj.xhr.upload.onloadend = function (result) {
                                if (result.loaded === result.total) {
                                    obj.complated = true;
                                }

                                var flag = true;
                                for (var i = 0; i < self.fileList().length; i++) {
                                    var item = self.fileList()[i];
                                    if (item.complated === undefined || item.complated === false) {
                                        flag = false;
                                    }
                                }
                                if (flag) {

                                    self.isComplated(true);
                                }
                            }

                            return obj.xhr;
                        },
                    }).done(function (response) {
                        location.search += '237';
                        console.log(response.status);

                    }).fail(function (error) {
                        console.log(error.status);
                    });
                });
            }
            catch (e) {
                throw e;
            }
        }

        //取消
        self.cancel = function () {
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
        }

        //上传完成
        self.complated = function () {
            self.fileList([]);
            self.isComplated(false);


            window.opener = null;
            window.open('', '_self');
            window.close();

        }
    }

    var vm = new viewMode();
    ko.applyBindings(vm);

});