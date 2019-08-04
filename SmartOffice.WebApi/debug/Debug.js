
define(
    function () {
        return function DebugViewModel(app, options) {
            var self = this;
            self.myName = "Debug";
            self.modelId = options.modelId;
            self.URL = ko.observable("api/ApprovalNote/AddApproveFlow");
            self.Method = ko.observable("POST");
            self.contentType = ko.observable("application/json");
            self.JSONDATA = ko.observable('{"Creator":13,"BusinessType":"FRP-Payment","BusinessOrderNo":"12872","AssemblyName":null,"BusinessOrderKey":null,"ContentType":"Text","ApprovalComments":null,"RequestContent":"付 马士基 海运费","ref1":"90000","ref2":null,"ref3":null,"ref4":null,"ref5":null}');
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


