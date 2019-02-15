define();
(function () {
    /*-------------------------------------------------------------*/
    //tab选择 nav nav-tabs
    $("body").delegate(".nav-tabs > li > a", "click", function (e) {
        e.preventDefault();

        $(this).tab("show");
    });

    //数字验证，可以输入正数和小数的。
    var bordercolor;
    $("body").delegate(".isnumber", "focusout", function () {
        if (bordercolor != "red") {
            bordercolor = $(this).css("border-color");
        }
        var str = $(this).val();
        if (isNaN(str)) {
            $(this).css("border-color", "red");
            $(this).val("");
            alert("输入的数字有误！");
            $(this).focus();
        }
        else {
            $(this).css("border-color", bordercolor);
        }
    });

    //数字验证，只能输入整数的
    $("body").delegate(".isIntNumber", "focusout", function () {
        if (bordercolor != "red") {
            bordercolor = $(this).css("border-color");
        }
        var str = $(this).val();
        if (isNaN(str) || str.indexOf(".") != -1) {
            $(this).css("border-color", "red");
            $(this).val("");
            alert("输入的数字有误,只能输入整数！");
            $(this).focus();
        }
        else {
            $(this).css("border-color", bordercolor);
        }
    });

    $("body").delegate(".max-max", "click", function (e) {
        var id = $(this).parent().parent().find(".viewform-title").attr("id");
        var modelId = id;
        var modelName = id.substr(0, id.length - 1);
        var windowBody = $("#" + modelId + " .viewform-body").children().first();
        var maxWidth = $("#page-container").width();
        var maxHeight = $("#page-container").height();
        var width = windowBody.width();
        var height = windowBody.height();
        var gridheight = $("#" + modelId + " .MagicBox-GridView").height() + 59;

        //修改窗体位置及大小
        $("#" + modelId + " .viewform").css("top", 60);
        $("#" + modelId + " .viewform").css("left", 240);
        windowBody.css("width", maxWidth - 280);
        windowBody.css("height", maxHeight - 120);

        //修改GridView大小
        var gridNewHeight = (((maxHeight - 120) - height) / height + 1) * gridheight;
        $("#" + modelId + " .MagicBox-GridView").css("height", gridNewHeight);
        $(this).removeClass("max-max");
        $(this).toggleClass("max-min");
    });

    $("body").delegate(".max-min", "click", function (e) {
        var id = $(this).parent().parent().find(".viewform-title").attr("id");
        var modelId = id;
        var modelName = id.substr(0, id.length - 1);
        var windowBody = $("#" + modelId + " .viewform-body").children().first();
        windowBody.css("width", "");
        windowBody.css("height", "");
        $("#" + modelId + " .MagicBox-GridView").css("height", "");

        //修改窗体位置及大小
        $("#" + modelId + " .viewform").css("top", 60);
        $("#" + modelId + " .viewform").css("left", $("body .page-sidebar").width() + 20);

        $(this).removeClass("max-min");
        $(this).toggleClass("max-max");
    });

    $("body").delegate(".min-min", "click", function (e) {
        var id = $(this).parent().parent().find(".viewform-title").attr("id");
        var modelId = id;

        //修改窗体位置及大小
        $("#" + modelId + " .viewform").css("top", $(window).height() - 80);
        $("#" + modelId + " .viewform").css("left", 10);
        $("#" + modelId + " .viewform").css("width", 150);
        $("#" + modelId + " .viewform").css("height", 30);

        $(this).removeClass("min-min");
        $(this).toggleClass("min-max");
    });

    $("body").delegate(".min-max", "click", function (e) {
        var id = $(this).parent().parent().find(".viewform-title").attr("id");
        var modelId = id;

        //修改窗体位置及大小
        $("#" + modelId + " .viewform").css("top", 60);
        $("#" + modelId + " .viewform").css("left", $("body .page-sidebar").width() + 20);

        $("#" + modelId + " .viewform").css("width", "");
        $("#" + modelId + " .viewform").css("height", "");


        $(this).removeClass("min-max");
        $(this).toggleClass("min-min");
    });

    $("body").delegate(".isdate", "blur", function () {
        var self = $(this);
        var DateInput = $(this).val();
        var databind = ko.dataFor(this);
        if (DateInput === "" || databind === undefined || $(this).attr("data-bind") === undefined) return;
        var split = $(this).attr("data-bind").valueOf().split(",");
        var bind = "";
        for (var i = 0; i < split.length; i++) {
            if (split[i].indexOf("value") != -1) {
                bind = split[i].split(":")[1];
                break;
            }
        }
        var obj = "";
        var field = "";
        var bind_length = bind.split(".");
        if (bind_length.length > 1) {
            obj = bind.split(".")[0].toString();
            obj = obj.replace(/\s+/g, "");
            field = bind.split(".")[1].toString();
            field = field.replace(/\s+/g, "");
        } else {
            obj = ko.dataFor(this);
            field = bind.split(".")[0].toString();
            field = field.replace(/\s+/g, "");
        }
        var DateValue = GetDateStringFromInput(DateInput, self); //取完整的日期字符串
        if (bind_length.length === 1) {
            obj[field](DateValue); //ko赋值       
        } else {
            databind[obj][field](DateValue); //ko赋值
        }
        $(this).val(DateValue);
    });

    ///
    var GetDateStringFromInput = function (DateInput, self) {
        if (DateInput === "") return "";
        //判断日期类型是否为YYYY-MM-DD hh:mm:ss.ff格式的类型
        var regHourMin = /^(\d{1,4})(-)(\d{1,2})(-)(\d{1,2}) (\d{1,2}):(\d{1,2}):(\d{1,2}).(\d{1,3})$/;
        if (regHourMin.test(DateInput)) {
            if (CheckYearMonthDayHourMinSS(DateInput, regHourMin)) {
                return DateInput;
            }
            else {
                alert("输入的日期格式错误，请参照【2015-02-03】");
                if (self !== undefined && self !== null) {
                    self.focus();
                }
                return;
            }
        }

        //判断用户输入的格式是否合法（ 并转成：YYYY-MM-DD）
        var reg = new RegExp("[`~!@#$^&*()=|{}':;',\\[\\].<>/?~！@#￥……&*（）+_;—|{}【】‘；：”“'。，、？]");
        if (reg.test(DateInput)) {
            alert("输入的日期格式错误，请参照【2015-02-03】");
            if (self !== undefined && self !== null) {
                self.focus();
            }
            return;
        }

        var now = new Date(); //当前日期  
        var now_Year = now.getFullYear();
        var now_Month = now.getMonth();
        var now_Date = now.getDate();
        var DateValue = "";
        //输入剔除掉特殊符号，然后检查剩下的数字【时间可以用 点；逗号；顿号 分隔，-和空格不行】
        //var str_DateWithoutSign = DateInput.replace(/-/g, '').replace(/\s/g, '').replace(/\./g, '0').replace(/,/g, '0').replace(/，/g, '0').replace(/。/g, '0').replace(/、/g, '0');
        if (DateInput.indexOf("-") !== -1) {
            var list = DateInput.split('-');
            for (var i = 0; i < list.length; i++) {
                if (list[i].length < 2) {
                    list[i] = "0" + list[i];
                }
            }
            DateInput = list.join("-");
        }
        var str_DateWithoutSign = DateInput.replace(/-/g, '');
        var reg_num = /^\d{1,8}$/;
        var isNum = reg_num.test(str_DateWithoutSign);
        if (!isNum) {
            DateValue = (new Date(now_Year, now_Month, now_Date)).format("yyyy-MM-dd");
        }
        else {
            var len_DateInput = str_DateWithoutSign.length;
            var DateFull;
            var result;
            var year;
            var month;
            var day;
            switch (len_DateInput) {
                case 1:
                    year = now_Year;
                    month = now_Month;
                    day = str_DateWithoutSign;
                    break;
                case 2:
                    year = now_Year;
                    month = now_Month;
                    day = str_DateWithoutSign;
                    if (DateInput.indexOf('-') != -1) {
                        month = parseInt(str_DateWithoutSign.substr(0, 1) - 1);
                        day = parseInt(str_DateWithoutSign.substr(1));
                    }
                    break;
                case 3:
                    year = now_Year;
                    month = parseInt(str_DateWithoutSign.substr(0, 1)) - 1;
                    day = str_DateWithoutSign.substr(1);
                    break;
                case 4:
                    year = now_Year;
                    month = parseInt(str_DateWithoutSign.substr(0, 2)) - 1;
                    day = str_DateWithoutSign.substr(2);
                    break;
                case 5:
                    year = now_Year.toString().substr(0, 3) + str_DateWithoutSign.substr(0, 1);
                    month = parseInt(str_DateWithoutSign.substr(1, 2)) - 1;
                    day = str_DateWithoutSign.substr(3);
                    break;
                case 6:
                    year = now_Year.toString().substr(0, 2) + str_DateWithoutSign.substr(0, 2);
                    month = parseInt(str_DateWithoutSign.substr(2, 2)) - 1;
                    day = str_DateWithoutSign.substr(4);
                    break;
                case 8:
                    year = str_DateWithoutSign.substr(0, 4);
                    month = parseInt(str_DateWithoutSign.substr(4, 2)) - 1;
                    day = str_DateWithoutSign.substr(6, 2);
                    break;
            }
            if (!JudgeIsLegal(year, month, day) || year === undefined) {
                alert("输入格式有误，参照格式【2015-02-03】");
                if (self !== undefined && self !== null) {
                    self.focus();
                }
                return;
            }
            DateFull = new Date(year, month, day);

            DateValue = DateFull.format("yyyy-MM-dd");
        }
        return DateValue;
    }
})();
