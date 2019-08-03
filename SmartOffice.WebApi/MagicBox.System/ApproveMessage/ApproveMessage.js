require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        //Enumerator: "Common/Enumerator",
        //ApprovalNoteModel: "MagicBox.System/Models/ApprovalNoteModel",
    },
});
define([],
    function () {
        /*
                options:
                    url:加载数据的地址。
                    type:请求类型；POST；GET；
                    isSingle:是否是单选，默认是多选。
                    factory:选择窗体返回事件。
                    title:标题，默认是”列表“。
        */
        var ApproveMessageViewModel = function (app, options) {
            var self = this;

            self.myName = "ApproveMessageInfo";

            //模块Id
            self.modelId = options.modelId;

            self.content = ko.observable(options.content);

            /*-------------------------------------------------------------------------------*/
            self.initialize = function () {
                try {

                    $("#" + self.modelId + "Form").css("top", (window.innerHeight - 300) + "px");
                    $("#" + self.modelId + "Form").css("left", (window.innerWidth - 500) + "px");
                    $("#" + self.modelId).delegate(".businessObjectEvent", "click", function () {
                        //debugger
                        var businessData = $(this).attr("data-bo");
                        if (Common.Utilities.isEmpty(businessData)) return;
                        var businessType = businessData.split(':')[0];
                        var businessKey = businessData.split(':')[1];
                        var businessOrderNo = businessData.split(':')[2];

                        var args = {
                            app: app,
                            BusinessObjectName: "ApprovalNote",
                            BusinessObjectType: require("ApprovalNoteViewModel"),
                            html: "MagicBox.System/ApprovalNote/ApprovalNote.html",
                            Method: "Approve",//New , Search , Base
                            Models: null,
                            baseObject: { DocEntry: function () { return businessOrderNo } },
                            //callback: function (docEntry) {
                            //    options.Method = "Search";
                            //    options.baseObject.DocEntry = docEntry;
                            //    self.initialize();
                            //}
                        };
                        Common.Utilities.show(args);

                    });

                    //设置自动关闭的时间
                    var stop = setTimeout(function () {
                        self.closing();
                    }, 120000);

                    //取消消失
                    $(".ApproveMessage-frame").click(function () {
                        stop = clearInterval(stop);
                    });

                    app.loading(false);
                } catch (e) {
                    app.message(e);
                }
            }

            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (app.ApproveMessageClose !== undefined) {
                    app.ApproveMessageClose(args);
                }
            }

            self.onMessage = function () {
                alert("点击了消息提示……");
            }
        }
        return ApproveMessageViewModel;
    });