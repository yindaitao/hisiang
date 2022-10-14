// Support three module loading scenarios
if (typeof define === 'function' && define['amd']) {
    // [2] AMD anonymous module
    define();
}
var MagicBox = MagicBox || {};
MagicBox.GridView = function () {
    var self = this;
    var parameters = {
        objectName: null,//对象名
        tableId: "",// Hmtl里Grid的ID。
        isAuto: false,//自动生成列,默认值是false
        fields: null,//如果是自动生成列，此属性是用来存储字段的集合
        displayCount: 15,//默认显示多少行,默认显示15行        
        url: "",//数据地址
        type: "",//GET、POST；默认POST
        dataType: "",//默认json
        contentType: "",//默认application/json
        data: null,//提交的数据。
        model: "",//业务对象
        models: "",//业务对象集合
        isNavigator: true,//是否显示导航        
        isSynchronize: true,//是否同步方式,默认是异步加载。
        loadChildObject: undefined,//加载model对象的子对象
        gridObject: null,//GridView 的数据对象
        lineIsEdit: null,//是否可以对此行的单元格进行编辑，默认true可以编辑。
        requestDataType: null,//请求数据的类型，WebAPIRequest对象的type类型参数
        dataLoadCompleted: null,//数量加载成功后执行回调
        issum: null,//加载完成回调函数
        callback: null//回调函数
    };
    /*----------------------------------------------------------------*/
    //初始化绑定对象
    /*----------------------------------------------------------------*/
    self.selectedRow = null;//被选中的行
    self.selectedRowIndex = null;//被选中行的Id
    self.isSelected = ko.observable(false).extend({ notify: 'always' });//选中行状态
    self.loading = ko.observable(false);//加载数据

    self.isPageEdit = ko.observable(false);
    self.displayTypes = ['10', '15', '20', '30', '50', '100', '200'];//显示列表项    
    self.displayCount = ko.observable(15);//显示多少条    
    self.pages = ko.observable(1);//共有多少页    
    self.currentPage = ko.observable(1);//当前页    
    self.records = ko.observable(1);//共多少条记录
    /*----------------------------------------------------------------*/


    /*----------------------------------------------------------------*/
    //表格对象
    /*----------------------------------------------------------------*/
    var columnhead = function (visOrder, title, width, databind, colType, comment, isVisible, field, fieldtype, fieldemname, flag) {
        this.visOrder = visOrder;
        this.title = title;
        this.width = width;
        this.databind = databind;
        this.colType = colType;
        this.comment = comment;//注释内容   
        this.isVisible = isVisible;//是否可见
        this.field = field;//绑定字段
        this.fieldtype = fieldtype;//是否是枚举字段
        this.fieldemname = fieldemname;//查询时枚举的对象名称
        this.flag = flag;           //是否是区间查询
    };
    var columnbody = function (visOrder, databind, element, width, controlType, isCounter, fieldType, comment, isValid, isVisible) {
        this.visOrder = visOrder;
        this.databind = databind;
        this.element = element;
        this.width = width;
        this.controlType = controlType;//控件类型
        this.isCounter = isCounter;//是否记数列
        this.fieldType = fieldType;//字段类型
        this.comment = comment;//注释内容
        this.isValid = isValid;//是否验证
        this.isVisible = isVisible;//是否可见
    };
    var columnfoot = function (visOrder, title, databind, element, colspan, width) {
        this.visOrder = visOrder;
        this.title = title;
        this.databind = databind;
        this.element = element;
        this.colspan = colspan;
        this.width = width;
    };
    var tableObject = function (databind, linebind, columnheads, columnbodys, columnbodyComments, columnfoots, gridclass, gridDataBind) {
        this.dataBind = databind;
        this.lineBind = linebind;
        this.columnheads = columnheads;
        this.columnbodys = columnbodys;
        this.columnbodyComments = columnbodyComments;
        this.columnfoots = columnfoots;
        this.gridclass = gridclass;
        this.gridDataBind = gridDataBind;
    };
    /*----------------------------------------------------------------*/

    /*----------------------------------------------------------------*/
    //解析表头
    /*----------------------------------------------------------------*/
    var ParserTableHead = function (table) {
        /*----------------------------------------------------------------*/
        var columnheads = [];//定义表头列集合
        var colheads = table.find("table > thead > tr");//获取table中表头的列

        var n = 0;
        var isComment = false;
        for (var i = 0; i < colheads[0].childNodes.length; i++) {
            if (colheads[0].childNodes[i].nodeType === 3) continue;
            var content;//注释内容
            var col;//行对象
            //内容
            if (colheads[0].childNodes[i].nodeType === 1) {
                content = colheads[0].childNodes[i].outerHTML;
                var obj = $(content);
                var colType = null;
                if (isComment) colType = "foreach";
                var enable = null;
                if (obj.attr("enable")) enable = obj.attr("enable");
                var field = null;
                if (Common.Utilities.isEmpty(obj.attr("data-field")) === false) {
                    field = obj.attr("data-field");
                }
                var emtype = null;
                if (Common.Utilities.isEmpty(obj.attr("data-emtype")) === false) {
                    emtype = obj.attr("data-emtype");
                }
                var emname = null;
                if (Common.Utilities.isEmpty(obj.attr("data-emname")) === false) {
                    emname = obj.attr("data-emname");
                }

                var flag = null;
                if (Common.Utilities.isEmpty(obj.attr("data-flag")) === false) {
                    flag = obj.attr("data-flag");
                }
                col = new columnhead(n, obj.html(), obj.attr("width"), obj.attr("data-bind"), colType, null, enable, field, emtype, emname, flag);
            }
            //注释内容
            if (colheads[0].childNodes[i].nodeType === 8) {
                content = colheads[0].childNodes[i].text;//内容
                //Chrome、FireFox、safair都无法取到Text的值。
                if (content === undefined)
                    content = "<!-- " + colheads[0].childNodes[i].textContent + " -->";//注释内容
                col = new columnhead(n, null, null, null, "Comment", content, null, '', '', '');
                isComment = true;
            }
            columnheads.push(col);
            n++;
        }
        return columnheads;
    };
    //解析表体
    var ParserTableBody = function (table, columnheads) {
        var columnbodys = [];//定义表体列集合
        n = 0;
        var colbodys = table.find("table > tbody > tr:first");//获取table中表体的列
        for (var i = 0; i < colbodys[0].childNodes.length; i++) {
            if (colbodys[0].childNodes[i].nodeType === 3) continue;
            var curcol;
            if (colbodys[0].childNodes[i].nodeType === 1) {//内容
                content = colbodys[0].childNodes[i].outerHTML;
                curcol = $(content);

                var bindvalue = "";
                var controlType = "";
                var isCounter = -1;
                var fieldType = "";
                var isValid = "";
                if (curcol.attr("data-bind") !== undefined) {
                    bindvalue = curcol.attr("data-bind").valueOf();
                    controlType = curcol[0].nodeName;
                    if (curcol.attr("data-type") !== undefined)
                        fieldType = curcol.attr("data-type").valueOf();
                    else
                        fieldType = "text";
                    if (bindvalue.split(":")[1].substr(0, 6) === "$index") {
                        isCounter = table.find("table > tbody > tr").length;
                    }
                    if (curcol.attr("Valid") !== undefined)
                        isValid = "Valid";
                }
                else {
                    if (curcol.find("[data-bind],[params*='bindField']").length <= 0) {
                        bindvalue = curcol.html();
                        controlType = curcol[0].children[0].nodeName;
                    } else {
                        if (curcol.find("[data-bind],[params*='bindField']").attr("data-bind") !== undefined) {
                            bindvalue = curcol.find("[data-bind]").attr("data-bind").valueOf();
                            controlType = curcol.find("[data-bind]")[0].nodeName;
                        }
                        else {
                            bindvalue = curcol.find("[data-bind],[params*='bindField']").attr("params").valueOf();
                            controlType = curcol.find("[data-bind],[params*='bindField']")[0].nodeName;
                        }
                        if (bindvalue.split(":")[1] === "$index") {
                            isCounter = table.find("table > tbody > tr").length;
                        }
                    }
                }
            }
            var col;
            if (colbodys[0].childNodes[i].nodeType === 8) {//注释内容
                content = colbodys[0].childNodes[i].text;//内容
                //Chrome、FireFox、safair都无法取到Text的值。
                if (content === undefined)
                    content = "<!-- " + colbodys[0].childNodes[i].textContent + " -->";//注释内容
                col = new columnbody(n, null, null, null, "Comment", null, null, content, null, null);
            } else {
                var enable = null;
                if (curcol.attr("enable")) enable = curcol.attr("enable");
                col = new columnbody(n, bindvalue
                    , $(colbodys[0].childNodes[i].outerHTML)[0].innerHTML.replace("\n", "").trim()
                    , columnheads[n].width, controlType, isCounter, fieldType, null, isValid, enable);
            }
            columnbodys.push(col);
            n++;
        }
        return columnbodys;
    };
    //解析表尾
    var ParserTableFoot = function (table, columnheads) {
        var columnfoots = [];
        var colfoots = table.find("table > tfoot > tr > td");
        var n = 0;
        var colindex = 0;
        for (var i = 0; i < colfoots.length; i++) {
            colindex = n;
            var bindvalue = "";
            if (colfoots[i].attributes["data-bind"])
                bindvalue = colfoots[i].attributes["data-bind"].value;
            //计算每个单元格的宽度
            var colspanvalue = "";
            if (colfoots[i].attributes["colspan"])
                colspanvalue = colfoots[i].attributes["colspan"].value
            var width = 0;
            for (var j = 0; j < colspanvalue; j++) {
                width += parseInt(columnheads[n].width);
                n++;
            }
            if (colspanvalue === "") {
                width = columnheads[n].width;
                n++;
            } else {
                width += parseInt(colspanvalue) - 1;
            }
            var col = new columnfoot(colindex, colfoots[i].innerText, bindvalue, colfoots[i].innerHTML.replace("\n", "").trim(), colspanvalue, width);
            columnfoots.push(col);
        }
        return columnfoots;
    };
    //解析Table结构
    var ParserTableStructure = function () {
        var table = $("#" + parameters.tableId);
        /*----------------------------------------------------------------*/
        var columnheads = ParserTableHead(table);//表头
        /*----------------------------------------------------------------*/
        var columnbodys = ParserTableBody(table, columnheads);//表体

        var bodyCommentContent = "";
        if (table.find("table > tbody")[0].childNodes[0].nodeType === 3) {
            bodyCommentContent = table.find("table > tbody")[0].childNodes[0].nextSibling.textContent;
        }
        /*----------------------------------------------------------------*/
        var columnfoots = ParserTableFoot(table, columnheads);//表尾
        /*----------------------------------------------------------------*/
        var tablebind = table.find("table > tbody").attr("data-bind");
        var linebind = table.find("table > tbody > tr").attr("data-bind") ? table.find("table > tbody > tr").attr("data-bind") : undefined;
        //var gridclass = table.find("div").attr("class");
        var gridclass = table[0].className;
        var gridDataBind = table.attr("data-bind") ? "data-bind=\"" + table.attr("data-bind") + "\"" : undefined;
        parameters.gridObject = new tableObject(tablebind, linebind, columnheads, columnbodys, bodyCommentContent, columnfoots, gridclass, gridDataBind);
    };
    /*----------------------------------------------------------------*/

    /*----------------------------------------------------------------*/
    //创建表头
    var CreateHead = function () {
        //head
        $("#" + parameters.tableId).replaceWith("<div id = '" + parameters.tableId + "' class = 'MagicBox-GridView  " + parameters.gridObject.gridclass + "' " + parameters.gridObject.gridDataBind + "><div class = 'MagicBox-GridView-title'></div><div class = 'MagicBox-GridView-body'></div><div class = 'MagicBox-GridView-foot'></div><div class = 'page'></div></div>");
        $("#" + parameters.tableId + " .MagicBox-GridView-title").append("<table id='tb'><thead><tr></tr></thead></table>");
        for (var col in parameters.gridObject.columnheads) {
            //注释
            if (parameters.gridObject.columnheads[col].colType === "Comment") {
                $("#" + parameters.tableId + " .MagicBox-GridView-title > table > thead > tr").append(parameters.gridObject.columnheads[col].comment);
            }
            else {//正常列
                var databind = "";
                if (parameters.gridObject.columnheads[col].databind !== undefined) {
                    databind = "data-bind = '" + parameters.gridObject.columnheads[col].databind + "'";
                }
                var column = parameters.gridObject.columnheads[col];
                var thbind = "";
                if (column.isVisible) {
                    thbind = " data-bind=\"style:{display: " + column.isVisible + " ? 'none' : 'block'}\"";
                }
                var htmlString = "<th" + thbind + ">"
                    + "<div data-field='" + column.field + "' data-emtype='" + column.fieldtype + "' data-emname='" + column.fieldemname + "'  data-flag='" + column.flag + "'' style='width:" + parameters.gridObject.columnheads[col].width + "px;' "
                    + databind + " class='cell-nowrap'>"
                    + parameters.gridObject.columnheads[col].title
                    + "</div>"
                    + "<div class='column-splitter'/>"
                    + "</th>";
                $("#" + parameters.tableId + " .MagicBox-GridView-title > table > thead > tr").append(htmlString);
            }
        }
    };
    //创建body
    var CreateBody = function () {
        //添加tbody
        $("#" + parameters.tableId + " .MagicBox-GridView-body").append("<table><tbody></tbody></table>");
        //添加tbody绑定
        $("#" + parameters.tableId + " .MagicBox-GridView-body > table > tbody").attr("data-bind", parameters.gridObject.dataBind);
        //添加tr
        if (parameters.gridObject.columnbodyComments.trim() !== "") {
            $("#" + parameters.tableId + " .MagicBox-GridView-body > table > tbody").append("<!--" + parameters.gridObject.columnbodyComments + "-->" +
                "<tr></tr>" +
                "<!-- /ko -->");
        } else {
            $("#" + parameters.tableId + " .MagicBox-GridView-body > table > tbody").append("<tr></tr>");
        }
        //添加tr绑定
        if (parameters.gridObject.lineBind)
            $("#" + parameters.tableId + " .MagicBox-GridView-body > table > tbody > tr").attr("data-bind", parameters.gridObject.lineBind);

        var n = 0;
        for (var col in parameters.gridObject.columnbodys) {
            if (parameters.gridObject.columnbodys[col].controlType === "Comment") {
                $("#" + parameters.tableId + " .MagicBox-GridView-body > table > tbody > tr").append(parameters.gridObject.columnbodys[col].comment);
            }
            else {
                var databind = "";
                var element = "";
                if (parameters.gridObject.columnbodys[col].databind !== "")
                    databind = "data-bind = '" + parameters.gridObject.columnbodys[col].databind + "'";
                if (parameters.gridObject.columnbodys[col].element !== "")
                    element = parameters.gridObject.columnbodys[col].element;
                if (element !== "")
                    databind = "";
                var datatype = "";
                if (parameters.gridObject.columnbodys[col].fieldType !== "text") {
                    datatype = "data-type = '" + parameters.gridObject.columnbodys[col].fieldType + "'";
                }
                var valid = "";
                if (parameters.gridObject.columnbodys[col].isValid !== undefined && parameters.gridObject.columnbodys[col].isValid !== "") {
                    valid = "Valid='" + parameters.gridObject.columnbodys[col].isValid + "'";
                }

                var colwidth = parameters.gridObject.columnbodys[col].width;
                var column = parameters.gridObject.columnbodys[col];
                var tdbind = "";
                if (column.isVisible) {
                    tdbind = " data-bind=\"style:{display: " + column.isVisible + " ? 'none' : 'block'}\"";
                }
                var htmlString = "<td" + tdbind + ">"
                    + "<div class='cell-nowrap' style='width:" + parseInt(colwidth) + "px;'" + datatype + " " + valid + ">"
                    + "</div>"
                    + "</td>";
                var currentElement = $("#" + parameters.tableId + " .MagicBox-GridView-body > table > tbody > tr").append(htmlString);

                if (databind !== "")
                    $("#" + parameters.tableId + " .MagicBox-GridView-body > table > tbody > tr > td:eq(" + n + ") > div").append("<span " + databind + "></span>");
                if (element !== "")
                    $("#" + parameters.tableId + " .MagicBox-GridView-body > table > tbody > tr > td:eq(" + n + ") > div").append(element);
                n++;
            }
        }
    };
    //创建foot
    var CreateFoot = function () {
        $("#" + parameters.tableId + " .MagicBox-GridView-foot").append("<table><tfoot><tr></tr></tfoot></table>");
        //如果没有foot模板，则去掉多余空间
        if (parameters.gridObject.columnfoots.length <= 0) {
            $("#" + parameters.tableId).attr("style", "padding-bottom : 94px;");
            $("#" + parameters.tableId + " .MagicBox-GridView-foot").css("height", "0");
        }
        for (var col in parameters.gridObject.columnfoots) {
            var databind = "";
            var element = "";
            if (parameters.gridObject.columnfoots[col].databind !== "")
                databind = "data-bind = '" + parameters.gridObject.columnfoots[col].databind + "'"
            if (parameters.gridObject.columnfoots[col].element !== "")
                element = parameters.gridObject.columnfoots[col].element;
            $("#" + parameters.tableId + " .MagicBox-GridView-foot > table > tfoot > tr")
                .append("<td colspan='"
                    + parameters.gridObject.columnfoots[col].colspan
                    + "'><a style='width:"
                    + parameters.gridObject.columnfoots[col].width
                    + "px;' class='cell-nowrap " + parameters.tableId + "-column" + parameters.gridObject.columnfoots[col].colspan + "' "
                    + databind + "></a></td>");
            $("#" + parameters.tableId + " .MagicBox-GridView-foot > table > tfoot > tr > td[class='" + parameters.tableId + "-foot" + parameters.gridObject.columnfoots[col].visOrder + "'] > a").append(element);
        }
    };
    //Navigator
    var CreateNavigator = function () {
        if (parameters.isNavigator === undefined || parameters.isNavigator === true) {
            //当前显示多少条
            var html = "<select class='form-control displaycount' data-bind='enable:" + parameters.objectName + ".isPageEdit,options:" + parameters.objectName + ".displayTypes,value:" + parameters.objectName + ".displayCount,event:{change:" + parameters.objectName + ".displayCountChange}'></select>";
            html += "<span class='separator'/>";//分隔线
            //|<<
            html += "<button class='btn btn-default btn-sm' data-bind='enable:" + parameters.objectName + ".isPageEdit,enable:parseInt(" + parameters.objectName + ".pages()) > 1 && parseInt(" + parameters.objectName + ".currentPage()) !== 1,click:" + parameters.objectName + ".fristPage'>&nbsp&nbsp&nbsp|<<&nbsp&nbsp&nbsp</button>";
            //<<
            html += "<button class='btn btn-default btn-sm' data-bind='enable:" + parameters.objectName + ".isPageEdit,enable:parseInt(" + parameters.objectName + ".pages()) > 1 && parseInt(" + parameters.objectName + ".currentPage()) !== 1,click:" + parameters.objectName + ".previousPage'>&nbsp&nbsp&nbsp&nbsp<&nbsp&nbsp&nbsp&nbsp</button>";
            //当前显示
            html += "<input type='text' class='currentpage input-xs' data-bind='enable:" + parameters.objectName + ".isPageEdit,value:" + parameters.objectName + ".currentPage,event:{keypress:" + parameters.objectName + ".currentPageEnterKey}' />";
            //显示页数
            html += "<span>&nbsp/&nbsp</span><input type='text' class='currentpage input-xs' disabled data-bind='value:" + parameters.objectName + ".pages'></input>";
            //>>
            html += "<button class='btn btn-default btn-sm' data-bind='enable:" + parameters.objectName + ".isPageEdit,enable:parseInt(" + parameters.objectName + ".pages()) > 1  && parseInt(" + parameters.objectName + ".currentPage()) !== parseInt(" + parameters.objectName + ".pages()),click:" + parameters.objectName + ".nextPage'>&nbsp&nbsp&nbsp&nbsp>&nbsp&nbsp&nbsp&nbsp</button>";
            //>>|
            html += "<button class='btn btn-default btn-sm' data-bind='enable:" + parameters.objectName + ".isPageEdit,enable:parseInt(" + parameters.objectName + ".pages()) > 1  && parseInt(" + parameters.objectName + ".currentPage()) !== parseInt(" + parameters.objectName + ".pages()),click:" + parameters.objectName + ".lastPage'>&nbsp&nbsp&nbsp>>|&nbsp&nbsp&nbsp</button>";
            html += "<span class='separator'/>";
            //刷新
            html += "<button class='btn btn-default btn-sm' data-bind='enable:" + parameters.objectName + ".isPageEdit,click:" + parameters.objectName + ".refresh'>刷新</button>";
            html += "<span class='separator'/>";
            html += "<span class='datainfo'>每页 <span data-bind='text:" + parameters.objectName + ".displayCount'/> 条，共 <span data-bind='text:" + parameters.objectName + ".records'/> 条</span>";
        }
        else {
            //如果没有foot模板，则去掉多余空间
            if (parameters.gridObject.columnfoots.length <= 0) {
                $("#" + parameters.tableId).attr("style", "padding-bottom : 46px;");
            } else {
                $("#" + parameters.tableId).attr("style", "padding-bottom : 84px;");
            }
            $("#" + parameters.tableId + " .page").attr("style", "padding-top : 0;")
            $("#" + parameters.tableId + " .page").css("height", "0");
        }
        $("#" + parameters.tableId + " .page").append(html);
    };
    //生成WebGrid的HTML结构 
    var CreateWebGrid = function () {
        //head
        CreateHead();
        //body
        CreateBody();
        //footer
        CreateFoot();
        //Navigator
        CreateNavigator();
    };
    /*----------------------------------------------------------------*/

    /*----------------------------------------------------------------*/
    //水平滚动事件 
    var ScrollEvent = function () {
        $("#" + parameters.tableId + " .MagicBox-GridView-body").on("scroll", function (event) {
            var $css = { 'left': -event.target.scrollLeft };
            $("#" + parameters.tableId + " .MagicBox-GridView-title  thead").css($css);
            $("#" + parameters.tableId + " .MagicBox-GridView-foot  tfoot").css($css);
        });
    };

    //调整列宽
    var ResizeColumnEvent = function () {
        $("#" + parameters.tableId).delegate(".column-splitter", "mousedown", function (event) {
            var mouse_x = parseInt(event.pageX);
            var obj = $(this);
            $(document).bind("mousemove", function (ev) {
                var offset_x = parseInt(ev.pageX) - parseInt(mouse_x);
                mouse_x = parseInt(ev.pageX);
                setColumnWidth(offset_x, obj);
                self.IsEditWidth(true);
            });
            $(document).bind("mouseup", function () {
                $(this).unbind("mousemove");
            });
        });
        var setColumnWidth = function (width, obj) {
            //表头
            var current = obj.prev();
            var colwidth = parseInt(current.parent().width()) + parseInt(width);
            current.css({ "width": colwidth });

            //获取当前列
            var currentIndex = obj.parent().parent().find("th").index(obj.parent());

            //表体
            var rowCurrent = obj.parents('.MagicBox-GridView-title').siblings(".MagicBox-GridView-body").find("table").find("td:nth-child(" + (parseInt(currentIndex) + 1) + ")").find("div");
            var bodyColWidth = (parseInt(rowCurrent.parent().width()) + parseInt(width));
            rowCurrent.css({ "width": bodyColWidth });

            //表尾
            var n = 0
            var colIndex = 0;
            var footColumn = obj.parents('.MagicBox-GridView-title').siblings(".MagicBox-GridView-foot").find("table").find("td");
            if (footColumn.length > 0) {
                for (var col in footColumn) {
                    if (n >= (parseInt(currentIndex) + 1))
                        break;
                    var colspan = footColumn[col].getAttribute("colspan");
                    if (colspan)
                        n += parseInt(colspan);
                    else
                        n++;
                    colIndex++;
                }
                var footRowCurrent = obj.parents('.MagicBox-GridView-title').siblings(".MagicBox-GridView-foot").find("table").find("td:nth-child(" + colIndex + ")").find("a");
                var footColWidth = parseInt(footRowCurrent.parent().width()) + parseInt(width);
                footRowCurrent.css({ "width": footColWidth });
            }
        }
    };

    //添加事件
    var RegisteringEvent = function () {
        //水平滚动条
        ScrollEvent();
        //调整列宽
        ResizeColumnEvent();

        //选中的行
        $("#" + parameters.tableId + " tbody").delegate("td", "click", function (event) {
            //td div 单据格
            var element = $(this);
            //tr 行
            var line = element.parent();
            //行对象
            var lineObject = ko.dataFor(this);
            //行号
            var index = line.index();
            //选中的行
            self.selectRow(index, lineObject);
        });
        //当点击左上角按钮时，清楚选中的项
        $("#" + parameters.tableId + " .MagicBox-GridView-title").delegate("tr>th:first", "click", function (event) {
            self.clearSelectedRow();
            $("#" + parameters.tableId + " .MagicBox-GridView-body .MagicBox-GridView-body-selectedCell").removeClass("MagicBox-GridView-body-selectedCell");
        });

        //当着焦点单元格键盘
        $("#" + parameters.tableId + " .MagicBox-GridView-body tbody").delegate("select", "keydown", function (event) {
            if (event.keyCode === 13) {
                var rowIndex = $(this).parent().parent().parent().index();
                var columnIndex = $(this).parent().parent().parent().find("td").index($(this).parent().parent());

                var count = $("#" + parameters.tableId + " .MagicBox-GridView-body tbody > tr").length;
                if (rowIndex < count) {
                    rowIndex += 1;
                    $("#" + parameters.tableId + " .MagicBox-GridView-body tbody > tr:eq(" + rowIndex + ") > td:eq(10) select").focus();
                }
            }
        });

        //当前焦点单元格键盘
        $("#" + parameters.tableId + " .MagicBox-GridView-body tbody").delegate("select,input,button,a", "keydown", function (event) {
            var rowIndex = $(this).parent().parent().parent().index();
            var columnIndex = $(this).parent().parent().parent().find("td").index($(this).parent().parent());
            var count = $("#" + parameters.tableId + " .MagicBox-GridView-body tbody > tr").length;
            var edits = $("#" + parameters.tableId + " .MagicBox-GridView-body tbody > tr:eq(" + rowIndex + ")").find("select,input,button,a");
            if ($(this)[0].nodeName === "SELECT") {
                if (event.keyCode === 13) {
                    if (rowIndex < count) {
                        rowIndex += 1;
                        $("#" + parameters.tableId + " .MagicBox-GridView-body tbody > tr:eq(" + rowIndex + ") > td:eq(" + columnIndex + ") select").focus();
                    }
                }
                //if (event.keyCode === 37) {//左键头
                //    if (columnIndex > 0) {
                //        columnIndex -= 1;
                //        edits[columnIndex].focus();
                //    }
                //}
                //if (event.keyCode === 39) {//右键头
                //    if (columnIndex < edits.length) {
                //        columnIndex += 1;
                //        edits[columnIndex].focus();
                //    }
                //}
            }
            if ($(this)[0].nodeName === "A") {
                //if (event.keyCode === 37) {//左键头
                //    if (columnIndex > 0) {
                //        columnIndex -= 1;
                //        edits[columnIndex].focus();
                //    }
                //}
                if (event.keyCode === 38) {//上键头
                    if (rowIndex > 0) {
                        rowIndex -= 1;
                        $("#" + parameters.tableId + " .MagicBox-GridView-body tbody > tr:eq(" + rowIndex + ") > td:eq(" + columnIndex + ") a").focus();
                    }
                }
                //if (event.keyCode === 39) {//右键头
                //    if (columnIndex < edits.length) {
                //        columnIndex += 1;
                //        edits[columnIndex].focus();
                //    }
                //}
                if (event.keyCode === 40) {//下键头
                    if (rowIndex < count) {
                        rowIndex += 1;
                        $("#" + parameters.tableId + " .MagicBox-GridView-body tbody > tr:eq(" + rowIndex + ") > td:eq(" + columnIndex + ") a").focus();
                    }
                }
            }
            if ($(this)[0].nodeName === "INPUT") {
                //if (event.keyCode === 37) {//左键头
                //    if (columnIndex > 0) {
                //        columnIndex -= 1;
                //        edits[columnIndex].focus();
                //    }
                //}
                if (event.keyCode === 38) {//上键头
                    if (rowIndex > 0) {
                        rowIndex -= 1;
                        $("#" + parameters.tableId + " .MagicBox-GridView-body tbody > tr:eq(" + rowIndex + ") > td:eq(" + columnIndex + ") input").focus();
                    }
                }
                //if (event.keyCode === 39) {//右键头
                //    if (columnIndex < edits.length) {
                //        columnIndex += 1;
                //        edits[columnIndex].focus();
                //    }
                //}
                if (event.keyCode === 40) {//下键头
                    if (rowIndex < count) {
                        rowIndex += 1;
                        $("#" + parameters.tableId + " .MagicBox-GridView-body tbody > tr:eq(" + rowIndex + ") > td:eq(" + columnIndex + ") input").focus();
                    }
                }
            }
            if ($(this)[0].nodeName === "BUTTON") {
                //if (event.keyCode === 37) {//左键头
                //    if (columnIndex > 0) {
                //        columnIndex -= 1;
                //        edits[columnIndex].focus();
                //    }
                //}
                if (event.keyCode === 38) {//上键头
                    if (rowIndex > 0) {
                        rowIndex -= 1;
                        $("#" + parameters.tableId + " .MagicBox-GridView-body tbody > tr:eq(" + rowIndex + ") > td:eq(" + columnIndex + ") button").focus();
                    }
                }
                //if (event.keyCode === 39) {//右键头
                //    if (columnIndex < edits.length) {
                //        columnIndex += 1;
                //        edits[columnIndex].focus();
                //    }
                //}
                if (event.keyCode === 40) {//下键头
                    if (rowIndex < count) {
                        rowIndex += 1;
                        $("#" + parameters.tableId + " .MagicBox-GridView-body tbody > tr:eq(" + rowIndex + ") > td:eq(" + columnIndex + ") button").focus();
                    }
                }
            }
        });

        //当前焦点所在的单元格
        $("#" + parameters.tableId + " .MagicBox-GridView-body tbody").delegate("select,input,button,a", "focus", function (event) {
            $("#" + parameters.tableId + " .MagicBox-GridView-body .MagicBox-GridView-body-selectedCell").removeClass("MagicBox-GridView-body-selectedCell");
            $(this).parent().parent().addClass("MagicBox-GridView-body-selectedCell");
        });

        //当前焦点所在的单元格
        $("#" + parameters.tableId + " .MagicBox-GridView-body tbody").delegate("select,input,button,a", "focusout", function (event) {
            $("#" + parameters.tableId + " .MagicBox-GridView-body .MagicBox-GridView-body-selectedCell").removeClass("MagicBox-GridView-body-selectedCell");
        });
    };
    /*----------------------------------------------------------------*/

    /*----------------------------------------------------------------*/
    //初始化
    /*----------------------------------------------------------------*/

    /*  options参数说明：
            objectName://对象名
            tableId:Hmtl里Grid的ID。
            isAuto:自动生成列,默认是false。
            fields: null,//如果是自动生成列，此属性是用来存储字段的集合
            displayCount:每天显示的条数，默认显示15条。
            isNavigator:是否显示导航，默认true显示导航。
            model:JS对象，Grid行的对象。
            models:JS对象，Grid的对象。
    */
    self.initializer = function (options) {
        /*----------------------*/
        //初始化变量
        parameters.objectName = options === undefined || options.objectName === undefined ? null : options.objectName;//对象名
        parameters.isAuto = options === undefined || options.isAuto === undefined ? false : options.isAuto;
        parameters.displayCount = options === undefined || options.displayCount === undefined ? 15 : options.displayCount;
        self.displayCount(parameters.displayCount, "Initialize");
        parameters.isNavigator = options === undefined || options.isNavigator === undefined ? true : options.isNavigator;
        parameters.tableId = options === undefined || options.tableId === undefined ? undefined : options.tableId;
        parameters.model = options === undefined || options.model === undefined ? null : options.model;
        parameters.models = options === undefined || options.models === undefined ? null : options.models;
        parameters.fields = options === undefined || options.fields === undefined ? null : options.fields;
        parameters.lineIsEdit = options === undefined || options.lineIsEdit === undefined ? null : options.lineIsEdit;
        parameters.issum = options === undefined || options.issum === undefined ? null : options.issum;
        /*----------------------*/
        //判断HTML中是否已创建过html代码
        if ($("#" + parameters.tableId + " .MagicBox-GridView-body").length <= 0) {
            //解析表结构
            ParserTableStructure();
            //生成HTML
            CreateWebGrid();
        }
        //事件
        RegisteringEvent();


    };

    //重新设置Models
    self.SetModels = function (options) {
        parameters.models = options === undefined || options.models === undefined ? null : options.models;
    };

    //添加行  是否插入在第一行 默认是
    self.addRow = function (newData, ifFirst, callbackObj) {
        var newRow = new parameters.model(newData, callbackObj);
        if (ifFirst === true) {
            parameters.models.splice(0, 0, newRow);
        }
        else {
            parameters.models.splice(parameters.models().length, 0, newRow);//
        }
        return newRow;
    }
    //插入行
    self.insertRow = function (newData, rowIndex, callbackObj) {
        var newRow = new parameters.model(newData, callbackObj);
        parameters.models.splice(rowIndex, 0, newRow);
        return newRow;
    }

    //选中行
    self.selectRow = function (index, obj) {
        $("#" + parameters.tableId + " tbody > tr:not(" + index + ")").removeClass("selectedrow");
        $("#" + parameters.tableId + " tbody > tr:eq(" + index + ")").addClass("selectedrow");

        self.selectedRow = obj;
        self.selectedRowIndex = index;
        self.isSelected(true);
    };

    //获取表格记录总条数
    self.GetRecords = function () {
        return self.records();
    };

    //清除选择中
    self.clearSelectedRow = function () {
        self.selectedRow = undefined;
        self.selectedRowIndex = undefined;
        $("#" + parameters.tableId + " tbody > tr").removeClass("selectedrow");
        self.isSelected(false);
    }

    //删除行
    self.deleteRow = function () {
        parameters.models.remove(self.selectedRow);
        self.clearSelectedRow();
    };

    /******************************************/
    //初始数据
    /******************************************/

    /*  options参数说明：
            url:显示数据的URL地址。
            type:GET、POST；默认POST
            dataType:默认json
            contentType:默认application/json
            data:提交的数据（JS对象）。
            isSynchronize:数据加载是否是同步，默认true异步加载。
            model:JS对象，Grid行的对象。
            models:JS对象，Grid的对象。
            loadChildObject:加载model对象的子对象
            lineIsEdit:是否可以对此行的单元格进行编辑，默认true可以编辑。
                {
                    field: "ChargeOrderStatus",用来判断的字段
                    Operation: "EQUAL",等于，不等于
                    fieldValue: ["Bill", "Statement", "Invoice", "Payment", "Reconciliation"],用来判断的字段的值.
                }
            requestDataType:请求数据的类型，WebAPIRequest对象的type类型参数
            dataLoadCompleted：数据加载成功后，执行回调函数
    */
    self.dataLoading = function (options) {
        try {
            parameters.url = options === undefined || options.url === undefined ? null : options.url;
            parameters.type = options === undefined || options.type === undefined ? "POST" : options.type;
            parameters.dataType = options === undefined || options.dataType === undefined ? "json" : options.dataType;
            parameters.contentType = options === undefined || options.contentType === undefined ? "application/json" : options.contentType;
            parameters.data = options === undefined || options.data === undefined ? null : options.data;
            parameters.model = parameters.model !== null ? parameters.model : options === undefined || options.model === undefined ? null : options.model;
            parameters.models = parameters.models !== null ? parameters.models : ((options === undefined || options.models === undefined) ? null : options.models);
            parameters.isSynchronize = options === undefined || options.isSynchronize === undefined ? true : options.isSynchronize;
            parameters.loadChildObject = options === undefined || options.loadChildObject === undefined ? null : options.loadChildObject;
            parameters.lineIsEdit = options === undefined || options.lineIsEdit === undefined ? null : options.lineIsEdit;
            parameters.requestDataType = options === undefined || options.requestDataType === undefined ? "Initialize" : options.requestDataType;
            parameters.dataLoadCompleted = options.dataLoadCompleted;
            parameters.issum = options === undefined || options.issum === undefined ? null : options.issum;
            parameters.callback = options === undefined || options.callback === undefined ? null : options.callback;
            //加载数据
            if (parameters.url !== null) {
                self.refresh();
            }
            //设备导航条可以使用
            self.isPageEdit(true);
        } catch (e) {
            //ToDo
            throw e;
        }
    };

    //刷新
    self.refresh = function () {
        try {
            self.loading(true);
            var data = {
                //初始化
                type: parameters.requestDataType,// "Initialize",
                //每页显示多少行
                rowsPerPage: parameters.isNavigator === true ? self.displayCount() : null,
                //显示第几页
                pageIndex: parameters.isNavigator === true ? 1 : null,
                //其他的参数
                Parameter: parameters.data
            };
            //获取数据
            $.ajax({
                url: parameters.url,
                type: parameters.type,
                dataType: parameters.dataType,
                contentType: parameters.contentType,
                data: JSON.stringify(data),
                async: parameters.isSynchronize,
            }).done(function (result) {
                //获取总记录数
                var n = parseInt(result.RecordCount);
                self.records(n);
                setPageCount();
                //当前页
                self.currentPage(1);
                //如果是自动生成列，那么就需要设置字段集合对象
                if (parameters.isAuto) {
                    parameters.fields(result.fields);
                }
                setData(result.data);
                //执行回调函数
                if (parameters.dataLoadCompleted !== undefined) {
                    parameters.dataLoadCompleted.Callback(parameters.dataLoadCompleted.state, parameters.models);
                }
                self.loading(false);
            }).fail(function (error) {
                self.loading(false);
                alert(error.responseText);
                throw error;
            });
        } catch (e) {
            throw e;
        }
    };

    //刷新
    self.refreshForAutoType = function (entities) {
        try {
            console.log("ddddddddddddddddddddddddddddddddddddddddddddd");
            self.loading(true);
            //获取总记录数
            var n = parseInt(entities.length);
            self.records(n);
            setPageCount();
            //当前页
            self.currentPage(1);

            setData(entities);
            //执行回调函数
            if (parameters.dataLoadCompleted !== undefined) {
                parameters.dataLoadCompleted.Callback(parameters.dataLoadCompleted.state, parameters.models);
            }
            self.loading(false);
        } catch (e) {
            throw e;
        }
    };
    /******************************************/

    self.RefreshLocalData = function (entities) {
        try {
            if (parameters.isAuto) {
                parameters.models(null);
                //加合计行
                if (parameters.issum && entities.length > 1) {
                    let _item = {}; let num = 0;
                    ko.utils.arrayForEach(parameters.fields(), function (item, index) {
                        if (item.issum) {
                            num = 0;
                            ko.utils.arrayForEach(entities, function (itm, idx) {
                                itm[item.Name] = parseFloat(itm[item.Name]).toString() === 'NaN' ? 0 : itm[item.Name];
                                num += parseFloat(itm[item.Name]).toString() === 'NaN' ? 0 : parseFloat(itm[item.Name]);
                            });
                            _item[item.Name] = parseFloat(num).toFixed(2);
                        }
                    });
                    _item["IsSumLine"] = true;
                    entities.push(_item);
                }

                parameters.models(entities);
            }
            else {
                //加载指定的子对象
                if (parameters.loadChildObject && entities.length > 0)
                    entities = entities[0][parameters.loadChildObject];
                var mapping = ko.utils.arrayMap(entities, function (child) {
                    var newNode = new parameters.model(child);
                    return newNode;
                });
                parameters.models(mapping);
            }
            self.clearSelectedRow();
            /*-----------------------------------------*/
            //当列宽有调整时，保持调整后列宽
            if (self.IsEditWidth()) {
                ResetWidth();
            }
            /*-----------------------------------------*/

        } catch (e) {
            alert(e);
            throw e;
        }
    };

    //设置总页数
    var setPageCount = function () {
        self.pages(Math.ceil(self.records() / self.displayCount()));
    };

    //加载数据
    var setData = function (entities) {
        try {
            if (parameters.isAuto) {
                parameters.models(null);
                //加合计行
                if (parameters.issum && entities.length > 1) {
                    let _item = {}; let num = 0;
                    ko.utils.arrayForEach(parameters.fields(), function (item, index) {
                        if (item.issum) {
                            num = 0;
                            ko.utils.arrayForEach(entities, function (itm, idx) {
                                itm[item.Name] = parseFloat(itm[item.Name]).toString() === 'NaN' ? 0 : itm[item.Name];
                                num += parseFloat(itm[item.Name]).toString() === 'NaN' ? 0 : parseFloat(itm[item.Name]);
                            });
                            _item[item.Name] = parseFloat(num).toFixed(2);
                        }
                    });
                    _item["IsSumLine"] = true;
                    entities.push(_item);
                }

                parameters.models(entities);
            }
            else {
                //加载指定的子对象
                if (parameters.loadChildObject && entities.length > 0)
                    entities = entities[0][parameters.loadChildObject];
                var mapping = ko.utils.arrayMap(entities, function (child) {
                    /*************cfz-start**************/
                    if (!Common.Utilities.isEmpty(child.Approve)) {
                        var oladStatus = child.ApproveStatus;
                        if (child.Approve === "Yes") {
                            if (child.ApproveStatus === "Pending" && child.Closed === "No" && child.DocStatus === "Open" && child._IsApproving === "Yes") {
                                child.ApproveStatus = "SApproving";
                            }
                            if (child.ApproveStatus === "Rejected") {
                                child.ApproveStatus === "Rejected";
                            }
                        }
                        if (child.Approve === "Yes" && child.Closed === "Yes" && child.DocStatus === "Close") {
                            child.ApproveStatus = oladStatus;
                        }
                        if (child.Approve === "No") {
                            if (child.ApproveStatus === "Rejected") {
                                child.ApproveStatus === "Rejected";
                            } else if (child.ApproveStatus === "Approved") {
                                child.ApproveStatus = "Approved";
                            } else {
                                child.ApproveStatus = "Draftsaving";
                            }
                        }
                        //else {
                        //    child.ApproveStatus = oladStatus;
                        //}
                    }
                    /*************cfz-end**********************/

                    var newNode = new parameters.model(child);
                    return newNode;
                });
                parameters.models(mapping);
            }
            self.clearSelectedRow();
            /*-----------------------------------------*/
            //当列宽有调整时，保持调整后列宽
            if (self.IsEditWidth()) {
                ResetWidth();
            }
            /*-----------------------------------------*/

        } catch (e) {
            alert(e);
            throw e;
        }
    };

    //导航
    var navigator = function (page) {
        try {
            self.loading(true);

            var data = {
                //导航
                type: "Navigater",
                //每页显示多少行
                rowsPerPage: parameters.isNavigator === true ? self.displayCount() : null,
                //显示第几页
                pageIndex: parameters.isNavigator === true ? page : null,
                //其他的参数
                Parameter: parameters.data,
            }
            /*-----------------------------------------*/
            //获取数据
            $.ajax({
                url: parameters.url,
                type: parameters.type,
                dataType: parameters.dataType,
                contentType: parameters.contentType,
                data: JSON.stringify(data),
                async: parameters.isSynchronize,
            }).done(function (result) {
                if (result.RecordCount > 0) {
                    setData(result.data);
                    /*-----------------------------------------*/
                    //获取总记录数
                    var n = parseInt(result.RecordCount);
                    self.records(n);
                    setPageCount();

                    //当前页
                    self.currentPage(page);
                }
                else {
                    self.pages(1);
                    self.currentPage(1);
                }
                /*-----------------------------------------*/
                //执行回调函数
                if (parameters.dataLoadCompleted !== undefined) {
                    parameters.dataLoadCompleted.Callback(parameters.dataLoadCompleted.state, parameters.models);
                }
                /*-----------------------------------------*/
                self.loading(false);
            }).fail(function (error) {
                self.loading(false);
                throw error;
            });
        } catch (e) {
            throw e;
        }
    }

    //第一页
    self.fristPage = function () {
        navigator(1);
    };

    //上一页
    self.previousPage = function () {
        navigator(parseInt(self.currentPage()) - 1);
    };

    //下一页
    self.nextPage = function () {
        navigator(parseInt(self.currentPage()) + 1);
    };

    //最后一页
    self.lastPage = function () {
        navigator(self.pages());
    };

    //当前页Input Box按下回车键时发生
    self.currentPageEnterKey = function (obj, event) {
        if ((event.keyCode < 48 || event.keyCode > 57) && event.keyCode !== 13) {
            event.cancelable = false;
            return false;
        }

        if (event.charCode === 13) {
            var value = $("#" + parameters.tableId + " .currentpage").val();
            if (value >= 1 && value <= self.pages()) {
                navigator(value);
            }
            else {
                $("#" + parameters.tableId + " .currentpage").val(self.currentPage());
            }
        }
        else {
            return true;
        }
    };

    //显示多少条变化时
    self.displayCountChange = function (data, event) {
        if (parameters.url === "") return;
        navigator(1);
    };

    //重绘表格大小
    self.ResetGridViewWH = function () {
        ResetWidth();
    };

    /*
    *当列宽有调整时，保持调整后列宽
    */
    self.IsEditWidth = ko.observable(false);
    var ResetWidth = function () {
        var title_table = $("#" + parameters.tableId + " .MagicBox-GridView-title > table tr")[0];
        var boty_table = $("#" + parameters.tableId + " .MagicBox-GridView-body > table");
        //   var foot_table = $("#" + parameters.tableId + " table")[2];
        for (var i = 0; i < title_table.cells.length; i++) {
            var cell = title_table.cells[i];
            var width = $(cell.childNodes[0]).width();
            $(boty_table).find("tr").find("td:eq(" + i + ") > div").width(width);
        }
    }
    /******************************************************/
}
