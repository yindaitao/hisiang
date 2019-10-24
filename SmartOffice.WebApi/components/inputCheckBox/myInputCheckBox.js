define();
var myInputCheckBoxViewModel = function (params) {
    var self = this;

    self.modelId = params.element;

    //表示选中的值
    self.myCheckedValue = params.bindTrueValue;

    self.treeUsed = ko.observable(params.bindTreeUsed ? true : false);

    //是否可用
    self.myEnable = ko.observable(params.enable === undefined ? true : params.enable());

    //绑定字段
    self.myBindFieldValue = ko.pureComputed({
        read: function () {
            if (params.bindField() === self.myCheckedValue) {
                return true;
            } else {
                return false;
            }
        },
        write: function (value) {
            params.bindField(value);
        },
        owner: this
    });

    //部分选中
    self.myPartSelected = ko.observable(params.bindPartSelected ? params.bindPartSelected : false);

    //字段描述
    self.myBindFieldName = params.bindTitle;

    //按钮事件
    self.myClickEvent = function (value) {
        console.log("checkbox-1");
        var flag = true;
        if (params.bindClick) {
            if (self.treeUsed()) {
                flag = params.bindClick()(value);
            } else {
                flag = params.bindClick();
            }
        }
        if (flag || flag === undefined) {
            if ($(this).prop("checked")) {
                self.myBindFieldValue("Yes");
            } else {
                self.myBindFieldValue("No");
            }
        }
        console.log("checkbox-2");
        return flag;
    }
}