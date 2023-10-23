define();
var myInputSelectBoxViewModel = function (params) {
    var self = this;

    self.modelId = params.element;

    //是否可用
    self.myEnable = params.enable === undefined ? ko.observable(true) : params.enable;

    //绑定字段
    self.myBindFieldValue = params.bindField;

    //是否存在链接事件
    self.islink = ko.observable(params.linkObjectEvent === undefined ? false : true);

    self.myBindFieldValue.subscribe(function (newValue) {
        if (!(params.linkObjectEvent === undefined) && !Common.Utilities.isEmpty(newValue)) {
            self.islink(true);
        }
    }, self.myBindFieldValue);

    //字段描述
    self.myBindFieldName = params.bindTitle;

    //按钮事件
    self.mySelectEvent = params.selectEvent;

    //链接事件
    self.myLinkEvent = params.linkObjectEvent;


    var oldValue = null;

    self.isResetWidth = ko.observable(false);

    //是否重新调整宽度
    if (params.resetWidth) {
        self.isResetWidth(true);
    }

    //获取焦点
    self.myFocusIn = function () {
        oldValue = self.myBindFieldValue();
        if (params.focus) {
            params.focus();
        }
        //params.changedEvent(false, oldValue);
    }

    //失去焦点
    self.myFocusOut = function () {
        var newValue = self.myBindFieldValue();
        if (oldValue !== newValue) {

            var subscription = self.myBindFieldValue.subscribe(function (newValue) {
                if (Common.Utilities.isEmpty(newValue)) {
                    self.islink(false);
                } else {
                    self.islink(true);
                }
            }, self.myBindFieldValue);

            params.changedEvent(newValue);

            subscription.dispose();
        }
        if (params.focusout) {
            params.focusout();
        }
    }

}