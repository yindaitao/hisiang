define();
var Common = Common || {};
Common.message = new function () {
    var self = this;

    //消息窗体
    //title
    //data
    //content
    //bindEventHandle
    self.Show = function (app, options) {
        //获取模块的最大Id
        var modelId = app.newGuid("MessageBox");

        //消息窗体
        app.register({
            //模块名称
            modelId: modelId,
            //模块类型
            modelType: "MessageBox",
            //模块对应的HTML模板
            htmlURL: "components/messageBox/messageBox.html",
            //模块实例、初始化
            factory: require('MessageBox'),
            //模块首次执行
            initialize: function (mySelf) {
                mySelf.initialize();
            }
        });

        var args = {
            modelId: modelId,
            modelForm: true,//模态窗体            
        };
        var cflArgs = Object.assign(args, options);

        app.navigateToMessageBox(cflArgs);
    };

    //简单的消息窗体
    self.ShowSimple = function (app, message) {

        var args = {
            init: {
                data: message,
                content:
                    "<div class='row'>" +
                    "<div class='col-md-2 modal-body text-center'><i class='glyphicon glyphicon-info-sign' style='font-size:30px;'></i></div>" +
                    "<div class='col-md-10 modal-body'>" +
                    "<article data-bind=\"html:data\"></article>" +
                    "</div>" +
                    "</div>" +
                    "<div class='row'>" +
                    "<hr/>" +
                    "<button class=\"btn btn-default\" data-bind=\"click:eventHandle.cancel\">确定</button>" +
                    "</div>"
            },
            bindEventHandle: {
                cancel: function () {
                    this.closing();
                }
            }
        };

        self.Show(app, args);
    };

    //功能强大的消息窗体
    self.ShowPowerful = function (app, message, handlingMethod) {
        var args = {
            init: {
                data: message,
                content:
                    "<div class='row'>" +
                    "<div class='col-md-2 modal-body text-center'><i class='glyphicon glyphicon-question-sign' style='font-size:30px;'></i></div>" +
                    "<div class='col-md-10 modal-body'>" +
                    "<article data-bind=\"html:data\"></article>" +
                    "</div>" +
                    "</div>" +
                    "<div class='row'>" +
                    "<hr/>" +
                    "<button class=\"btn btn-default\" data-bind=\"click:eventHandle.confirm\">是</button>" +
                    "<button class=\"btn btn-default\" data-bind=\"click:eventHandle.cancel\">否</button>" +
                    "</div>"
            },
            bindEventHandle: {
                confirm: function () {
                    var myself = this;

                    handlingMethod(true);
                    myself.closing();
                },
                cancel: function () {
                    var myself = this;

                    handlingMethod(false);
                    myself.closing();
                }
            }
        };
        self.Show(app, args);
    };

    //自定义消息窗体
    self.ShowCustomer = function (app, options) {
        var args = {
            init: {
                title: options.init.title,
                data: options.init.data,
                content: options.init.htmlContent,
                initialize: options.init.initialize,
                width: options.init.width
            },
            bindEventHandle: options.bindEventHandle
        };
        self.Show(app, args);
    };

    //显示无标题的对象框
    self.ShowNoTitle = function (app, options) {
        var args = {
            init: {
                noTitle: true,
                data: options.init.data,
                content: options.init.htmlContent,
                initialize: options.init.initialize
            },
            bindEventHandle: options.bindEventHandle
        };
        self.Show(app, args);
    };
};
