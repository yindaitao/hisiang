define();
var myInputSelectBoxViewModel = function (params) {
    var self = this;

    self.modelId = params.element;
    
    //是否可用
    self.myEnable = ko.observable(params.enable === undefined ? true : params.enable());
    
    //绑定字段
    self.myBindFieldValue = params.bindField;

    //字段描述
    self.myBindFieldName = params.bindTitle;

    //按钮事件
    self.mySelectEvent = params.selectEvent;

    var oldValue = null;

    self.isResetWidth = ko.observable(false);

    //是否重新调整宽度
    if (params.resetWidth) {
        self.isResetWidth(true);
    }

    //获取焦点
    self.myFocusIn = function () {
        oldValue = self.myBindFieldValue();
        //params.changedEvent(false, oldValue);
    }

    //失去焦点
    self.myFocusOut = function () {
        var newValue = self.myBindFieldValue();
        if (oldValue !== newValue) {
            params.changedEvent(newValue);
        }
    }
}