define();
var myInputDateBoxViewModel = function (params) {
    var self = this;

    self.modelId = params.element;

    //
    self.myElementId = ko.observable(self.modelId);

    //是否可用
    self.myEnable = ko.observable(params.enable === undefined ? true : params.enable());

    //绑定字段
    self.myBindField = params.bindField;

    //字段描述
    self.myBindFieldName = params.bindTitle;

    //文本框获得焦点
    self.myFocus = function () {

        var elementId = null;
        if (typeof self.myElementId() === "function") {
            elementId = self.myElementId()();
        } else {
            elementId = self.myElementId();
        }

        var onlyday = {
            language: 'zh-CN',
            weekStart: 1,
            todayBtn: 1,
            autoclose: 1,
            todayHighlight: 1,
            startView: 2,
            minView: 2,
            forceParse: 0
        };
        if (params.showMinute) {
            onlyday.format = 'yyyy-mm-dd hh:ii';
            onlyday.maxView = 4;
            onlyday.minView = 0;
        }
        $('#' + elementId).datetimepicker(onlyday);
    }

    //图标单击事件
    self.datepickerClickEvent = function () {

        var elementId = null;
        if (typeof self.myElementId() === "function") {
            elementId = self.myElementId()();
        } else {
            elementId = self.myElementId();
        }
        var onlyday = {
            
            language: 'zh-CN',
            weekStart: 1,
            todayBtn: 1,
            autoclose: 1,
            todayHighlight: 1,
            startView: 2,
            minView: 2,
            forceParse: 0
        };
        if (params.showMinute) {
            onlyday.format= 'yyyy-mm-dd hh:ii';
            onlyday.maxView = 4;
            onlyday.minView = 0;
        }
        $('#' + elementId).datetimepicker(onlyday);
    }


}