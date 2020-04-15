
define(
    function () {
        return function DebugViewModel(app, options) {
            var self = this;
            self.myName = "Debug";
            self.modelId = options.modelId;
            self.URL = ko.observable();
            self.Method = ko.observable("POST");
            self.contentType = ko.observable("application/json");
            self.JSONDATA = ko.observable();
            self.response = ko.observable();

            self.Save = function () {
                try {
                    self.response("");
                    var url = self.URL();
                    var method = self.Method();
                    var json = self.JSONDATA();
                    $.ajax(url, {
                        type: method,
                        data: json,
                        //dataType: "json",
                        contentType: self.contentType(),
                    }).done(function (data) {
                        self.response(JSON.stringify(data));
                    }).fail(function (error) {
                        self.response(JSON.stringify(error));
                    });
                }
                catch (e) {
                    app.message(e);
                }
            }

            self.reset = function () {
                self.URL("");
                self.Method("POST");
                self.JSONDATA("");
                self.response("");
            }

            self.initialize = function () {

                app.loading(false);
            }
            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                app.DebugClose(args);
            };


            //上传文件
            self.uploadComplatedEvent = function (line, fileObject) {
                try {
                    self.response(JSON.stringify(fileObject));
                    console.log(fileObject);
                } catch (e) {
                    app.message(e);
                }
            };

            //显示上传文件的二维码
            self.showUploaderQRCodeEvent = function (line) {
                try {

                    var htmlContent = Common.Utilities.getHtmlString("publicPage/qrcode.html");
                    //使用正则全部匹配
                    var reg = new RegExp("HtmlStringTemplate", "g");

                    var newString = Common.Utilities.guid();
                    htmlContent = htmlContent.replace(reg, newString);

                    var intvalue = -1;
                    var args = {
                        init: {
                            htmlContent: htmlContent,
                            data: {
                                qrcodeId: newString
                            },
                            initialize: function (msgSelf) {
                                var _self = msgSelf;

                                //创建临时文件
                                Common.Utilities.ajaxAsync("api/TempFile/CreateTempFile", newString.toString());
                                var delary = 0;
                                //检查用户在手机端有没有上传
                                intvalue = setInterval(function () {
                                    try {
                                        delary += 500;
                                        if (delary / 1000 > (15 * 60)) {
                                            clearInterval(intvalue);
                                            _self.closing();
                                        }
                                        var response = Common.Utilities.ajaxAsync("api/TempFile/GetTempFile", newString.toString());
                                        if (response.RecordCount >= 1) {
                                            clearInterval(intvalue);

                                            self.response(JSON.stringify(response.data));
                                            console.log(response.data);

                                            _self.closing();
                                        }
                                    }
                                    catch (e) {
                                        clearInterval(intvalue);
                                        _self.closing();
                                    }
                                }, 500);

                            }
                        },
                        bindEventHandle: {

                            cancel: function () {
                                var thisSelf = this;

                                console.log("clearInterval");
                                // 执行一些动作...
                                clearInterval(intvalue);
                                thisSelf.closing();
                            }
                        }
                    };
                    Common.message.ShowNoTitle(app, args);

                    //console.log("qrcode");
                    var qrcode = new QRCode(document.getElementById(newString), {
                        text: location.origin + "/publicPage/uploader.html?code=" + newString + "&timestamp=" + new Date().getTime(),
                        width: 256,
                        height: 256,
                        colorDark: "#000000",
                        colorLight: "#ffffff",
                        correctLevel: QRCode.CorrectLevel.H
                    });
                    //console.log(qrcode);

                } catch (e) {
                    app.message(e);
                }
                return false;
            }



            //测试SAP 连接是否正常
            self.TestSAPConnect = function () {
                try {
                    $.ajax({
                        url: "api/SAPObject/Test",
                        type: "GET",
                    }).done(function (data) {
                        alert(JSON.stringify(data));
                    }).fail(function (error) {
                        alert(JSON.stringify(error));
                    });
                } catch (e) {
                    app.message(e);
                }
            }
        }
    });


