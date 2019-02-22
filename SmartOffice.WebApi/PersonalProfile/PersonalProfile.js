define(function () {
    /*
            options:
                url:加载数据的地址。
                type:请求类型；POST；GET；
                isSingle:是否是单选，默认是多选。
                factory:选择窗体返回事件。
                title:标题，默认是”列表“。
    */
    return function PersonalProfile(app, options) {
        var self = this;
        self.myName = "PersonalProfileInfo";
        //模块Id
        self.modelId = options.modelId;
        /*-------------------------------------------------------------------------------*/
        self.initialize = function () {
            try {
                $("#" + self.modelId).delegate(".businessObjectEvent", "click", function () {
                    var businessData = $(this).attr("data-bo");
                    if (isEmpty(businessData)) return;
                    var businessType = businessData.split(':')[0];
                    var businessKey = businessData.split(':')[1];
                    var businessOrderNo = businessData.split(':')[2];

                    var htmlurl = null;
                    if (businessType == "ApprovalNote")
                        htmlurl = "MagicBox.System/ApprovalNote/html/ApprovalNote.html";
                    else
                        htmlurl = "Models/" + businessType + "/html/" + businessType + ".html";
                    var registerModelId = app.newGuid(businessType);
                    app.register({
                        modelId: registerModelId,
                        modelType: businessType,//name
                        htmlURL: htmlurl,
                        factory: require(businessType),
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    var keyObj = {};
                    keyObj[businessKey] = function () { return businessOrderNo; };
                    var args = {
                        modelId: registerModelId,
                        Method: "Search",//New And Search
                        BaseMethod: "Approver",
                        baseObject: keyObj,
                    }
                    app["navigateTo" + businessType](args);
                });
                /*------------------------------------*/
                //tab选择
                $("#" + self.modelId + "-PersonalProfile-tabs").delegate("a", "click", function (e) {
                    e.preventDefault();
                    $(this).tab("show");
                });
                app.loading(false);
            } catch (e) {
                app.message(e);
            }
        };
        self.closing = function (data, event) {
            var args = {
                modelId: self.modelId,
            };
            app.PersonalProfileClose(args);
        };

        //WebSocket Connect status
        self.webSocketConnnected = ko.observable(app.socketStatus());
        // Chat Details
        self.chatDetails = ko.observable(app.socketReceiveMessage()).extend({ notify: 'always' });
        //message
        self.message = ko.observable();
        //发送信息事件
        self.enterSend = function (data, e) {
            if (e.keyCode === 13) { self.send(); }
            return true;
        };
        self.send = function () {
            //to:收信人;message:消息内容
            var user = "ALL";
            //选择接收人 用户 ID
            var message = "to:" + user + ";message:" + self.message();
            app.sendMessage(message);
            self.message("");
        };
        //连接事件
        self.connect = function () { };
        self.onMessage = function () {
            alert("点击了消息提示……");
        };
    }
});