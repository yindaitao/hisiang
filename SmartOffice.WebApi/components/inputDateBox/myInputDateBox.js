define();
var myInputDateBoxViewModel = function (params) {
    var self = this;

    self.modelId = params.element;

    //
    self.myElementId = ko.observable(self.modelId);

    //是否可用
    self.myEnable = params.enable === undefined ? ko.observable(true) : params.enable;

    //绑定字段
    self.myBindField = params.bindField;

    //字段描述
    self.myBindFieldName = params.bindTitle;

    //按钮样式
    self.BtnClass = params.BtnClass === undefined ? ko.observable("btn btn-xs btn-default btn-glyphicon") : ko.observable(params.BtnClass);
    //attr:{class:isResetWidth()?'btn btn-sm btn-default btn-glyphicon':'btn btn-xs btn-default btn-glyphicon'}

    self.isResetWidth = ko.observable(false);

    //是否重新调整宽度
    if (params.resetWidth) {
        self.isResetWidth(true);
        self.BtnClass("btn btn-sm btn-default btn-glyphicon");
    }

    //规定日期选择(默认选择年月日)
    self.minView = ko.observable(2);
    self.startView = ko.observable(2);
    self.myDateFormat = ko.observable("yyyy-mm-dd");
    //self.NewDateFormat = ko.observable("yyyy-MM-dd");

    if (params.bindSelectType !== undefined && params.bindSelectType !== "" && params.bindSelectType !== null) {
        if (params.bindSelectType === "Year") {
            self.minView(4);
            self.startView(4);
            self.myDateFormat("yyyy");
        }
        if (params.bindSelectType === "Month") {
            self.minView(3);
            self.startView(3);
            self.myDateFormat("yyyy-mm");
        }
        if (params.bindSelectType === "Day") {
            self.minView(2);
            self.startView(2);
            self.myDateFormat("yyyy-mm-dd");
        }
        if (params.bindSelectType === "Hour") {
            self.minView(1);
            self.startView(2);
            self.myDateFormat("yyyy-mm-dd hh");
        }
        if (params.bindSelectType === "Minute") {
            self.minView(0);
            self.startView(2);
            self.myDateFormat("yyyy-mm-dd hh:ii");
        }
        if (params.bindSelectType === "Second") {
            self.minView(0);
            self.startView(2);
            self.myDateFormat("yyyy-mm-dd hh:ii:ss");
        }
    }
    //日历控件的格式化跟JS格式化不一样，只能多写一个了
    //if (params.bindSelectType !== undefined && params.bindSelectType !== "" && params.bindSelectType !== null) {
    //    if (params.bindSelectType === "Year") {
    //        self.NewDateFormat("yyyy");
    //    }
    //    if (params.bindSelectType === "Month") {
    //        self.NewDateFormat("yyyy-MM");
    //    }
    //    if (params.bindSelectType === "Day") {
    //        self.NewDateFormat("yyyy-MM-dd");
    //    }
    //    if (params.bindSelectType === "Hour") {
    //        self.NewDateFormat("yyyy-MM-dd hh");
    //    }
    //    if (params.bindSelectType === "Minute") {
    //        self.NewDateFormat("yyyy-MM-dd hh:mm");
    //    }
    //    if (params.bindSelectType === "Second") {
    //        self.NewDateFormat("yyyy-MM-dd hh:mm:ss");
    //    }
    //}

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
            startView: self.startView(),
            minView: self.minView(),
            forceParse: 0,
            format: self.myDateFormat()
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
            startView: self.startView(),
            minView: self.minView(),
            forceParse: 0,
            format: self.myDateFormat()
        };
        if (params.showMinute) {
            onlyday.format = 'yyyy-mm-dd hh:ii';
            onlyday.maxView = 4;
            onlyday.minView = 0;
        }
        $('#' + elementId).datetimepicker(onlyday);
    }

    //值变化时事件
    self.myChangedEvent = params.changedEvent === undefined ? function () { } : params.changedEvent;

}