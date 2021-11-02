define();
var Common = Common || {};
Common.Convert = new function () {
    var self = this;
    self.isBoolen = function (item) {
        if (item === "Yes") {
            return "Y";
        }
        else {
            return "N";
        }
    }

    /*
        转换成doubel类型
    */
    self.ToDouble = function (value) {
        if (Common.Utilities.isEmpty(value))
            value = 0;
        return parseFloat(value);
    }
    /*
       转换成int类型
   */
    self.ToInt = function (value) {
        if (Common.Utilities.isEmpty(value))
            value = 0;
        return parseInt(value);
    }

    //补零
    //默认补两个零
    self.zeroize = function (value, length) {
        if (!length) length = 2;
        value = String(value);
        var zeros = "";
        for (var i = 0; i < (length - value.length); i++)
            zeros += "0";
        return zeros + value;
    };

    // 对Date的扩展，将 Date 转化为指定格式的String 
    // 月(M)、日(d)、小时(h)、分(m)、秒(s)、季度(q) 可以用 1-2 个占位符， 
    // 年(y)可以用 1-4 个占位符，毫秒(S)只能用 1 个占位符(是 1-3 位的数字) 
    // 例子： 
    // (new Date()).Format("yyyy-MM-dd hh:mm:ss.fff") ==> 2006-07-02 08:09:04.423 
    // (new Date()).Format("yyyy-M-d h:m:s.f")      ==> 2006-7-2 8:9:4.18 
    Date.prototype.format = function (string) {
        var d = this;
        return string.replace(/"[^"]*"|'[^']*'|\b(?:d{1,4}|M{1,4}|yy(?:yy)?|([hHmstT])\1?|f{1,3}?|[fZ])\b/g, function ($0) {
            switch ($0) {
                case 'd': return d.getDate();
                case 'dd': return self.zeroize(d.getDate());
                case 'ddd': return ['Sun', 'Mon', 'Tue', 'Wed', 'Thr', 'Fri', 'Sat'][d.getDay()];
                case 'dddd': return ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][d.getDay()];
                case 'M': return d.getMonth() + 1;
                case 'MM': return self.zeroize(d.getMonth() + 1);
                case 'MMM': return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()];
                case 'MMMM': return ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][d.getMonth()];
                case 'yy': return String(d.getFullYear()).substr(2);
                case 'yyyy': return d.getFullYear();
                case 'h': return d.getHours() % 12 || 12;
                case 'hh': return self.zeroize(d.getHours() % 12 || 12);
                case 'H': return d.getHours();
                case 'HH': return self.zeroize(d.getHours());
                case 'm': return d.getMinutes();
                case 'mm': return self.zeroize(d.getMinutes());
                case 's': return d.getSeconds();
                case 'ss': return self.zeroize(d.getSeconds());
                case 'f': return d.getMilliseconds();
                case 'fff': return self.zeroize(d.getMilliseconds(), 3);
                case 'tt': return d.getHours() < 12 ? 'am' : 'pm';
                case 'TT': return d.getHours() < 12 ? 'AM' : 'PM'
                case 'Z': return d.toUTCString().match(/[A-Z]+$/);
                default: return $0.substr(1, $0.length - 2);
            }

        });

    };


    self.formatDateTime = function (date, fmt) {
        //author: meizz
        var d = new Date(date);
        if (date.toString().lastIndexOf('-') > 0) {
            if (date.toString().lastIndexOf('.') > 0) {
                date = date.toString().substr(0, date.toString().length - 4);
            }
            d = new Date(date.toString().replace(/\-/g, "/"));
        }
        var o = {
            "M+": d.getMonth() + 1, //月份   
            "d+": d.getDate(), //日   
            "h+": d.getHours(), //小时   
            "m+": d.getMinutes(), //分   
            "s+": d.getSeconds(), //秒   
            "q+": Math.floor((d.getMonth() + 3) / 3), //季度
            "S": d.getMilliseconds() //毫秒   
        };
        if (/(y+)/.test(fmt))
            fmt = fmt.replace(RegExp.$1, (d.getFullYear() + "").substr(4 - RegExp.$1.length));
        for (var k in o)
            if (new RegExp("(" + k + ")").test(fmt))
                fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (("00" + o[k]).substr(("" + o[k]).length)));
        return fmt;
    };



    //日期加上天数后的新日期. 
    self.AddDays = function (date, days) {
        var nd = new Date(date);
        nd = nd.valueOf();
        nd = nd + days * 24 * 60 * 60 * 1000;
        nd = new Date(nd);
        //alert(nd.getFullYear() + "年" + (nd.getMonth() + 1) + "月" + nd.getDate() + "日"); 
        var y = nd.getFullYear();
        var m = nd.getMonth() + 1;
        var d = nd.getDate();
        if (m <= 9) m = "0" + m;
        if (d <= 9) d = "0" + d;
        var cdate = y + "-" + m + "-" + d;
        return cdate;
    }

    //两个日期的差值(d1 - d2). 
    self.DateDiff = function (d1, d2) {
        var day = 24 * 60 * 60 * 1000;
        try {
            var dateArr = d1.split("-");
            var checkDate = new Date();
            checkDate.setFullYear(dateArr[0], dateArr[1] - 1, dateArr[2]);
            var checkTime = checkDate.getTime();

            var dateArr2 = d2.split("-");
            var checkDate2 = new Date();
            checkDate2.setFullYear(dateArr2[0], dateArr2[1] - 1, dateArr2[2]);
            var checkTime2 = checkDate2.getTime();

            var cha = (checkTime - checkTime2) / day;
            return cha;
        } catch (e) {
            return false;
        }
    }

    //获取当月最后一天日期
    Date.prototype.getLastDay = function () {
        var date = this;
        var year = date.getFullYear();
        var month = parseInt(date.getMonth()) + 1;
        if (month > 12) {
            year++;
            month = 1;
        }
        var newDate = new Date(year, month, 1);
        return new Date(newDate.getTime() - 1000 * 60 * 60 * 24);//获取当月最后一天日期        
    }


    if (!Number.prototype._toFixed) {
        Number.prototype._toFixed = Number.prototype.toFixed;
    }

    Number.prototype.Digits0 = function () {
        return Math.round(this * 1) / 1;
    }
    Number.prototype.Digits1 = function () {
        return Math.round(this * 10) / 10;
    }
    //保留两位小数位
    Number.prototype.Digits2 = function () {
        return Math.round(this * 100) / 100;
    }
    Number.prototype.Digits3 = function () {
        return Math.round(this * 1000) / 1000;
    }
    Number.prototype.Digits4 = function () {
        return Math.round(this * 10000) / 10000;
    }
    Number.prototype.Digits5 = function () {
        return Math.round(this * 100000) / 100000;
    }
    Number.prototype.Digits6 = function () {
        return Math.round(this * 1000000) / 1000000;
    }

    Number.prototype.toFixed = function (n) {
        return (this + 1e-14)._toFixed(n);
    };

    {
        if (typeof Object.assign !== 'function') {
            // Must be writable: true, enumerable: false, configurable: true
            Object.defineProperty(Object, "assign", {
                value: function assign(target, varArgs) { // .length of function is 2
                    'use strict';
                    if (target === null) { // TypeError if undefined or null
                        throw new TypeError('Cannot convert undefined or null to object');
                    }

                    var to = Object(target);

                    for (var index = 1; index < arguments.length; index++) {
                        var nextSource = arguments[index];

                        if (nextSource !== null) { // Skip over if undefined or null
                            for (var nextKey in nextSource) {
                                // Avoid bugs when hasOwnProperty is shadowed
                                if (Object.prototype.hasOwnProperty.call(nextSource, nextKey)) {
                                    to[nextKey] = nextSource[nextKey];
                                }
                            }
                        }
                    }
                    return to;
                },
                writable: true,
                configurable: true
            });
        }
    }
}

Common.Utilities = new function () {
    var self = this;

    //获取htmlString
    self.getHtmlString = function (url) {
        var htmlstring = '';
        //获取HTML模板字符串
        $.ajax({
            url: url + "?bust=" + (new Date()).getTime(),
            type: "GET",
            async: false,//同步加载html
            datatype: "html",
            success: function (value) {
                htmlstring = value;
            }
        });
        return htmlstring;
    }

    //判断字段串是否为空
    self.isEmpty = function (value) {
        if (value === undefined || value === null || value === "")
            return true;
        else
            return false
    }

    //返回空值
    self.empty = function (value) {
        if (value === undefined || value === null || value === "")
            return "";
        else
            return value;
    }

    //去掉前后空格
    self.Trim = function (value) {
        return value.replace(/(^\s*)|(\s*$)/g, "");
    }

    //生成3位随机数
    self.random = function () {
        var result = Math.floor(Math.random() * 1000);
        if (result < 10) {
            return "00" + result;
        } else if (result < 100) {
            return "0" + result;
        } else {
            return result;
        }
    }

    /*
        创建新对象
            modelObject:JS Model对象
            data:数据实体
            koBindingObject:绑定的UI对象
    */
    self.InitNewObject = function (modelObject, data, koBindingObject) {
        var newObject = new modelObject(data);
        for (var name in newObject) {
            koBindingObject[name](newObject[name]());
        }
        //if (data.hasOwnProperty("UIStatus"))
        //    koBindingObject.UIStatus(data.UIStatus);
    }

    /*
        根据指定的对象类型和对象内容，打开指定的单据
            app:
            registerModelId：
            BusinessObjectName:
            BusinessObjectType:
            html:
            baseObject:
            modelForm:
    */
    self.show = function (options) {
        try {
            //模板id
            var registerId = null;
            if (Common.Utilities.isEmpty(options.registerModelId))
                registerId = options.app.newGuid(options.BusinessObjectName);
            else
                registerId = options.registerModelId;

            //注册业务模块
            options.app.register({
                modelId: registerId,
                modelType: options.BusinessObjectName,//name
                htmlURL: options.html,// "Models/" + BusinessOrderType + "/html/" + BusinessOrderType + ".html",
                factory: options.BusinessObjectType,// require(options.BusinessObjectType),
                initialize: function (mySelf) {
                    mySelf.initialize();
                },
            });

            //窗体类型
            var formType = false;
            if (Common.Utilities.isEmpty(options.modelForm) === false)
                formType = true;

            var args = {
                modelId: registerId,
                //Method: options.Method,//New And Search
                //Models: options.Models,
                //baseObject: options.baseObject,
                //callback: options.callback,
                modelForm: formType,//模态窗体
            };
            var margeArgs = Object.assign(args, options);
            options.app["navigateTo" + options.BusinessObjectName](margeArgs);
        }
        catch (e) {
            throw e;
        }
    }

    /*
        子对象映射
            entity:             对象实体JSON对象
            entityModel:        对象Model类
            recursiveName:      递归对象的字段名
    */
    self.arrayModelmapping = function (entity, entityModel, recursiveName) {
        var observableEntities = ko.utils.arrayMap(entity, function (child) {
            var observableEntity = new entityModel(child);
            if (Common.Utilities.isEmpty(recursiveName) === false) {
                recursiveMapping(child[recursiveName], observableEntity, entityModel, recursiveName)
            }
            return observableEntity;
        });
        return observableEntities;
    }

    /*
        集合数据的映射
            entity：             对象实体JSON对象
            observableEntity：   KO已绑定对象
            entityModel：        对象Model类
            recursiveName：      递归对象的字段名
    */
    var recursiveMapping = function (entity, observableEntity, entityModel, recursiveName) {
        var newNodeMap = ko.utils.arrayMap(entity, function (child) {
            var newNode = new entityModel(child);
            if (child[recursiveName].length > 0)
                recursiveMapping(child[recursiveName], newNode, entityModel, recursiveName);
            return newNode;
        });

        observableEntity[recursiveName](newNodeMap);
    }

    /*
        映射数据到集合对象
            array:集合对象
            entityModel:对象Model
            koModels:ko已绑定的集合对象
    */
    self.arrayMapping = function (array, entityModel, koModels) {
        var mapping = ko.utils.arrayMap(array, function (child) {
            var newNode = new entityModel(child);
            return newNode;
        });
        koModels(mapping);
    }

    //根据年份、月份获取月份的天数
    self.getCurrentMonthDays = function (year, month) {
        var returndays = 0;
        switch (month - 1) {
            case 0:
            case 2:
            case 4:
            case 6:
            case 7:
            case 9:
            case 11:
                returndays = 31;
                break;
            case 1:
                if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
                    returndays = 29;
                }
                else {
                    returndays = 28;
                }
                break;
            case 3:
            case 5:
            case 8:
            case 10:
                returndays = 30;
                break;
        }
        return returndays;
    }


    //判断用户输入的天数、月份是否合法
    self.JudgeIsLegal = function (year, month, days) {
        var rightDays = self.getCurrentMonthDays(year, month);
        if (parseInt(days) > rightDays || month > 11) {
            return false;
        }
        else {
            return true;
        }
    }

    //同步加载后台数据
    //url:连接地址
    //criteria:数据或条件值
    self.ajaxAsync = function (url, criteria) {
        var result = null;
        $.ajax({
            url: url,
            async: false,
            type: "POST",
            dataType: "json",
            contentType: "application/json",
            data: JSON.stringify(criteria)
        }).done(function (response) {
            result = response;
        }).fail(function (e) {
            throw e;
        });
        return result;
    }

    //异步提交数据到后台处理
    self.ajax = function (url, data, successCallback, errorCallback) {
        $.ajax({
            url: url,
            type: "POST",
            dataType: "json",
            contentType: "application/json",
            data: data,
            success: successCallback,
            error: errorCallback
        });
    }

    //异步提交数据到后台处理
    self.ajaxWithData = function (url, data, requestData, successCallback, errorCallback) {
        $.ajax({
            url: url,
            type: "POST",
            dataType: "json",
            contentType: "application/json",
            data: JSON.stringify(data),
            error: errorCallback
        }).done(function (result) {
            successCallback(result, requestData);
        });
    }

    //获取表格的下一个行号
    self.GetNextLineNum = function (Collections) {
        var array_LineNum = [0];
        var lineNum = 0;
        for (var i in Collections) {
            lineNum = typeof Collections[i].LineNum === "function" ? Collections[i].LineNum() : Collections[i].LineNum;
            array_LineNum.push(lineNum);
        }
        return Math.max.apply(null, array_LineNum) + 1;
    }

    //获取订单的最大编号
    self.GetMaxDocEntry = function (ObjectString) {
        var docEntry = -1;
        var newNum = 0;
        //获取数据
        $.ajax({
            url: "api/" + ObjectString + "/GetMaxDocEntry",
            async: false,
            type: "GET",
        }).done(function (data) {
            docEntry = data + newNum;
        }).fail(function (error) {
            throw error;
        });
        return docEntry;
    }

    //文件流转BinaryString
    //EXCEL解析使用
    self.fixdata = function (data) {
        var o = "",
            l = 0,
            w = 10240;
        for (; l < data.byteLength / w; ++l) o += String.fromCharCode.apply(null, new Uint8Array(data.slice(l * w, l * w + w)));
        o += String.fromCharCode.apply(null, new Uint8Array(data.slice(l * w)));
        return o;
    }

    //根据JS对象下载数据到EXCEL
    self.downloadForJS = function (data, isTitle, fields, fileName) {

        //debugger
        var arr = []
        var fieldArr = [];
        //集合第一个对象 表头        
        if (isTitle === true) {//自定义表头
            for (var i = 0; i < fields.length; i++) {
                fieldArr.push(fields[i].Name);
            }
            arr.push(fieldArr);

            //集合剩下的为数据
            for (var i in data) {

                line = data[i];
                var lineArr = [];


                for (var y = 0; y < fields.length; y++) {//字段
                    lineArr.push(line[fields[y].Code]);
                    //if (self.isEmpty(line[fields[y].Code]) !== true) {

                    //}
                }

                arr.push(lineArr); //属性
            }
        }
        else {
            //添加表头
            for (var name in data[0]) {
                fieldArr.push(name);
            }
            arr.push(fieldArr);

            //集合剩下的为数据
            for (var i in data) {

                line = data[i];
                var lineArr = [];

                for (var j in line) {
                    lineArr.push(line[j]);
                }

                arr.push(lineArr); //属性
            }
        }

        /* convert to worksheet */
        var ws = XLSX.utils.aoa_to_sheet(arr);

        /* build new workbook */
        var wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
        if (self.isEmpty(fileName)) {
            fileName = "MagicBox.xlsx";
        }
        /* write file */
        XLSX.writeFile(wb, fileName)

    }


    /*====================================================================
                           下载的AJAX方法
    ====================================================================*/
    self.myXhr = function (options) {
        if (options === undefined) {
            throw ("AJAX请求，请指定请求参数！");
            return;
        }
        var xhr = new XMLHttpRequest();
        if (options.async === undefined)
            options.async = true;
        xhr.open(options.type, options.url, options.async);
        xhr.responseType = "blob";// "ms-stream";
        xhr.setRequestHeader("Accept", options.dataType);
        xhr.setRequestHeader("Content-Type", options.contentType);
        xhr.withCredentials = true;

        xhr.onreadystatechange = function () {
            if (xhr.readyState === xhr.DONE) {
                if (xhr.status === 200) {
                    options.done(this, options.fileName);
                }
                else {
                    options.fail(this);
                }
            }
        };
        xhr.onerror = function (error) {
            options.fail(error);
        };
        xhr.send(options.data);

    }
    /*====================================================================*/

    /*====================================================================
                           保存文件
    ====================================================================*/
    self.saveFile = function (result, fileName) {
        //二进制大数据类型
        var blob = result.response;
        if (window.navigator.msSaveOrOpenBlob) {
            //IE浏览器的方法
            window.navigator.msSaveOrOpenBlob(blob, fileName);
        } else {
            //创建下载地址
            var url = URL.createObjectURL(blob);
            if (url === undefined) {
                app.message("下载失败……");
                return;
            }
            //在UI中插入一下UI元素
            var link = document.createElement("a");
            link.id = "-download-";
            link.href = url;
            link.download = fileName;

            var event = document.createEvent('MouseEvents');
            event.initMouseEvent("click", true, false, window, 0, 0, 0, 0, 0, false, false, false, false, 0, null);
            link.dispatchEvent(event);
            URL.revokeObjectURL(url);

            $("#-download-").remove("#-download-");

        }
    }


    //上传
    self.upload = function (postURL, obj, entityName, entity, successCallback, errorCallback) {
        try {
            var fd = new FormData();
            fd.append("data", obj, obj.name);
            fd.append("name", obj.name);
            fd.append(entityName, entity);

            $.ajax({
                url: postURL,
                type: "POST",
                data: fd,
                processData: false,  // 告诉jQuery不要去处理发送的数据
                contentType: false,  // 告诉jQuery不要去设置Content-Type请求头
                xhr: function () {

                    obj.xhr = $.ajaxSettings.xhr();

                    ////上传过程
                    //obj.xhr.upload.onprogress = function (result) {
                    //    obj.uploadSize(getSize(result.loaded));
                    //    obj.rate(Math.round(result.loaded * 100 / result.total));
                    //    obj.progressbarValue(Math.round(result.loaded * 100 / result.total).toString() + "%");
                    //}

                    return obj.xhr;
                },
            }).done(function (response) {
                obj.complated = true;

                if (successCallback) successCallback(response);

            }).fail(function (error) {
                if (errorCallback) errorCallback(error);
            });
        }
        catch (e) {
            if (errorCallback) errorCallback(e);
        }
    }


    //获取集合对象
    self.getCollectionObj = function (itemLine) {
        var lines = null;
        for (var field in itemLine) {
            var obj = itemLine[field]();
            if (obj instanceof Array) {
                lines = itemLine[field];
                break;
            }
        }
        return lines;
    }

    self.AddYears = function (date, years) {
        var tempDate = new Date(date);//dateToDate(date);
        var count = parseInt(years);
        var oldYear = tempDate.getFullYear();
        var oldMonth = tempDate.getMonth();
        var oldDate = tempDate.getDate() - 1;
        var newYear = oldYear + count;
        var newDate = new Date(newYear, oldMonth, oldDate);
        //防止月份数不一致，进行微调
        while (newDate.getMonth() != oldMonth) {
            oldDate--;
            newDate = new Date(newYear, oldMonth, oldDate);
        }
        var y = newDate.getFullYear();
        var m = newDate.getMonth() + 1;
        var d = newDate.getDate();
        if (m <= 9) m = "0" + m;
        if (d <= 9) d = "0" + d;
        var cdate = y + "-" + m + "-" + d;
        return cdate;
        //return newDate;
        //var days=parseInt(years)*365;
        //return this.AddDays(date, days);
    }

    self.AddDays = function (date, days) {
        var nd = new Date(date);
        nd = nd.valueOf();
        nd = nd + days * 24 * 60 * 60 * 1000;
        nd = new Date(nd);
        //alert(nd.getFullYear() + "年" + (nd.getMonth() + 1) + "月" + nd.getDate() + "日");
        var y = nd.getFullYear();
        var m = nd.getMonth() + 1;
        var d = nd.getDate();
        if (m <= 9) m = "0" + m;
        if (d <= 9) d = "0" + d;
        var cdate = y + "-" + m + "-" + d;
        return cdate;
    }

    //转成string 再转回JSON 避免对象引用类型修改全局
    self.GetConditions = function (Conditions) {
        var Cond = '';
        Cond = JSON.parse(JSON.stringify(Conditions));
        return Cond;
    }
    //拼接查询条件  全局条件  当前条件
    self.ConnectConditions = function (GlobalConditions, CurrentConditions) {
        var conds = JSON.parse(JSON.stringify(GlobalConditions));

        if (self.isEmpty(conds)) {
            conds = [];
        }
        else {
            if (conds.length > 0 && conds[conds.length - 1]["Relationship"] !== "AND") {
                conds[conds.length - 1]["Relationship"] = "AND";
            }
        }
        if (self.isEmpty(CurrentConditions.length)) {//只有一个查询对象 直接push 返回
            conds.push(CurrentConditions);
            return conds;
        }

        for (var i = 0; i < CurrentConditions.length; i++) {
            conds.push(CurrentConditions[i]);
        }
        return conds;
    }

    //生成GUID
    self.newGuid = function () {
        var s = [];
        var hexDigits = "0123456789abcdef";
        for (var i = 0; i < 36; i++) {
            s[i] = hexDigits.substr(Math.floor(Math.random() * 0x10), 1);
        }
        s[14] = "4"; // bits 12-15 of the time_hi_and_version field to 0010
        s[19] = hexDigits.substr((s[19] & 0x3) | 0x8, 1); // bits 6-7 of the clock_seq_hi_and_reserved to 01
        s[8] = s[13] = s[18] = s[23] = "-";

        var uuid = s.join("");
        return uuid;
    };

    /*
        转base64
    */
    self.Base64_Encode = function (str) {
        var c1, c2, c3;
        var base64EncodeChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
        var i = 0, len = str.length, string = '';

        while (i < len) {
            c1 = str.charCodeAt(i++) & 0xff;
            if (i === len) {
                string += base64EncodeChars.charAt(c1 >> 2);
                string += base64EncodeChars.charAt((c1 & 0x3) << 4);
                string += "==";
                break;
            }
            c2 = str.charCodeAt(i++);
            if (i === len) {
                string += base64EncodeChars.charAt(c1 >> 2);
                string += base64EncodeChars.charAt(((c1 & 0x3) << 4) | ((c2 & 0xF0) >> 4));
                string += base64EncodeChars.charAt((c2 & 0xF) << 2);
                string += "=";
                break;
            }
            c3 = str.charCodeAt(i++);
            string += base64EncodeChars.charAt(c1 >> 2);
            string += base64EncodeChars.charAt(((c1 & 0x3) << 4) | ((c2 & 0xF0) >> 4));
            string += base64EncodeChars.charAt(((c2 & 0xF) << 2) | ((c3 & 0xC0) >> 6));
            string += base64EncodeChars.charAt(c3 & 0x3F);
        }
        return string;
    }

    //用于生成uuid
    var S4 = function () {
        return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
    };

    self.guid = function () {
        return (S4() + S4() + S4() + S4() + S4() + S4() + S4() + S4());
    };

    /*数组分组*/
    self.GroupArr = function (list, field) {
        var fieldList = [], att = [];
        list.map(function (e) {
            fieldList.push(e[field]);
        });
        //数组去重
        fieldList = fieldList.filter(function (e, i, self) {
            return self.indexOf(e) === i;
        });
        return fieldList;
    };

}

/**
 * js验证方法
 **/
Common.Validate = new function () {
    var self = this;
    //判断输入的字符是否为双精度    
    self.isDouble = function (val) {
        //var str = document.getElementById('str').value.trim();
        if (val.length != 0) {
            reg = /^[-\+]?\d+(\.\d+)?$/;
            if (!reg.test(val)) {
                return true;
                //alert("对不起，您输入的双精度类型格式不正确!");//请将“双精度类型”要换成你要验证的那个属性名称！    
            }
            return false;
        }
        return false;
    }
    //只允许输入整数或者小数判断
    self.isAmount = function (val) {
        if (val.length > 0 && val != undefined) {
            var reg = /^\d+$|^\d*\.\d+$/g;///^[0-9]+([.]{1}[0-9]+){0,1}$/;
            if (!reg.test(val)) {
                return true;
            }
        }
        return false;
    }
    //判断输入的字符是否为:a-z,A-Z,0-9    
    self.isString = function (val) {
        //var str = document.getElementById('str').value.trim();
        if (val.length != 0) {
            reg = /^[a-zA-Z0-9_]+$/;
            if (!reg.test(val)) {
                return true;
                //alert("对不起，您输入的字符串类型格式不正确!");//请将“字符串类型”要换成你要验证的那个属性名称！    
            }
            return false;
        }
        return false;
    }
    //小数点前后无限位验证
    self.isNums = function (val) {
        if (val.length > 0 && val != undefined) {
            var reg = /^(([^0][0-9]+|0)\.([0-9]{1,2})$)|^([^0][0-9]+|0)$/;
            if (!reg.test(val)) {
                return true;
            }
            return false;
        }
        return false;

    }

    //判断输入的字符是否为中文
    self.IsChinese = function (val) {
        //var str = document.getElementById('str').value.trim();
        if (val.length != 0) {
            reg = /^[\u0391-\uFFE5]+$/;
            if (!reg.test(str)) {
                return true;
                //alert("对不起，您输入的字符串类型格式不正确!");//请将“字符串类型”要换成你要验证的那个属性名称！    
            }
            return false;
        }
        return false;
    }

    //判断输入的EMAIL格式是否正确    
    self.IsEmail = function (val) {
        //var str = document.getElementById('str').value.trim();
        if (val.length != 0) {
            reg = /^\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/;
            if (!reg.test(str)) {
                return true;
                //alert("对不起，您输入的字符串类型格式不正确!");//请将“字符串类型”要换成你要验证的那个属性名称！    
            }
            return false;
        }
        return false;
    }

    //判断是否为日期格式
    self.IsDate = function (val) {
        try {
            var _validate = new Date(val);
            if (_validate === '' || _validate === undefined || _validate === null || _validate === "" || _validate.toString() === "Invalid Date") {
                return true;
            }
            return false;
        } catch (e) {
            return true;
        }
    };
}


Common.JqGrid = new function () {
    var self = this;

    /**获取表格选择行**/
    self.GetJqGridRowIndx = function (jgrid) {
        return $(jgrid).jqGrid('getGridParam', 'selrow');
    };

    /**获取JqGrid表格列值 jgrid：ID，code：列字段**/
    self.GetJqGridRowValue = function (jgrid, code) {
        var KeyValue = "";
        var selectedRowIds = $(jgrid).jqGrid("getGridParam", "selarrrow");
        if (selectedRowIds.length >= 1) {//selectedRowIds !== "" ||
            var len = selectedRowIds.length;
            for (var i = 0; i < len; i++) {
                var rowData = $(jgrid).jqGrid('getRowData', selectedRowIds[i]);
                KeyValue += rowData[code] + ",";
            }
            KeyValue = KeyValue.substr(0, KeyValue.length - 1);
        } else {
            var _rowData = $(jgrid).jqGrid('getRowData', $(jgrid).jqGrid('getGridParam', 'selrow'));
            KeyValue = _rowData[code];
        }
        return KeyValue;
    };

    /**获取JqGrid表格列值 jgrid：ID，code：列字段**/
    self.GetSingleSelectJqGridRow = function (jgrid) {
        return $(jgrid).jqGrid('getRowData', $(jgrid).jqGrid('getGridParam', 'selrow'));
    };

    /**获取JqGrid表格列值 jgrid：ID，RowIndx:行ID,code：列字段**/
    self.GetJqGridValue = function (jgrid, RowIndx, code) {
        var __rowData = $(jgrid).jqGrid('getRowData', RowIndx);
        return __rowData[code];
    };
};
