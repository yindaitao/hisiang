
define(
    function () {
        return function DebugViewModel(app, options) {
            var self = this;
            self.myName = "Debug";
            self.modelId = options.modelId;
            self.URL = ko.observable("api/ApprovalNote/ApporveFlow");
            self.Method = ko.observable("POST");
            self.contentType = ko.observable("application/json");
            self.JSONDATA = ko.observable("");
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


