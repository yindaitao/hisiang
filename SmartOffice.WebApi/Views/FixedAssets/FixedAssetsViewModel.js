require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        FixedAssetsModel: "Views/Models/FixedAssetsModel",
        ContractModel: "Views/Contract/ContractViewModel",

    },
});
define(['Enumerator', 'FixedAssetsModel', 'ContractViewModel', 'ContractModel'],
    function (Enumerator, FixedAssetsModel, ContractViewModel, ContractModel) {
        var FixedAssetsViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "FixedAssetsInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new FixedAssetsModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);
            self.CarryoverAmount = ko.observable();

            //
            self.FixedAssets = new myModel.FixedAssets({});

            //列表
            self.FixedAssetsLineGridView = new MagicBox.GridView();

            //列表
            self.FixedAssetsLineGridView2 = new MagicBox.GridView();

            //列表3【分摊明细】
            self.FixedAssetsLineGridView3 = new MagicBox.GridView();

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);
            //折旧明细
            self.FixedAssetDepreclationLineList = ko.observableArray();
            var flagData = ko.observable(false);
            //合计计算
            self.sum = {
                //分摊明细数量
                qtyTotal: ko.observable(0),
                //分摊明细金额
                amountTotal: ko.observable(0)
            }
            //分摊行合计
            self.lineTotal = ko.observable("");
            var FixedAssetList = []; 
            //ViewModel初始化
            self.initialize = function () {
                try {
                    /*-------------------------------------------------------------*/
                    //初始化数据
                    {
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.FixedAssets, "", self.FixedAssets);

                                    flagData(true);
                                }
                                break;
                            case "Base"://关联的单据打开
                                {
                                    dataloading(options.baseObject.AssetCode());
                                    
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    dataloading();
                                }
                                break;
                        }

                    }

                    //gridView 初始化
                    {

                        //gridView 初始化
                        self.FixedAssetsLineGridView.initializer({
                            objectName: "FixedAssetsLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.FixedAssetImageLine,
                            models: self.FixedAssets.FixedAssetImageLines,
                        });
                        //gridView 初始化
                        self.FixedAssetsLineGridView2.initializer({
                            objectName: " FixedAssetsLineGridView2",
                            tableId: self.modelId + "-gridview2",
                            isNavigator: false,
                            model: myModel.FixedAssetDepreclationLine,
                            models: self.FixedAssetDepreclationLineList,
                        });
                        //gridView 初始化
                        self.FixedAssetsLineGridView3.initializer({
                            objectName: " FixedAssetsLineGridView3",
                            tableId: self.modelId + "-gridview3",
                            isNavigator: false,
                            model: myModel.FixedAssetDividingLine,
                            models: self.FixedAssets.FixedAssetDividingLines,
                        });

                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State = self.FixedAssetsLineGridView.loading();
                            if (flagData() === true && State === false) {
                                if (self.FixedAssets.Activated() === "No"//单据已取消
                                ) {
                                    self.OrderDisable(true);
                                } else {
                                    self.OrderDisable(false);
                                }
                                app.loading(false);
                            }
                            else {
                                app.loading(true);
                            }
                        });
                    }

                    {
                        //总计金额
                        ko.computed(function () {
                            self.sum.qtyTotal(0)
                            self.sum.amountTotal(0);

                            //分摊明细
                            for (var i in self.FixedAssets.FixedAssetDividingLines()) {
                                var line = self.FixedAssets.FixedAssetDividingLines()[i];
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.qtyTotal((self.sum.qtyTotal() + Common.Convert.ToDouble(line.Count())).Digits2());
                                    self.sum.amountTotal((self.sum.amountTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }

                            //行合计
                            self.lineTotal("");
                            self.lineTotal("行合计：" + self.sum.qtyTotal());


                            //记录状态
                            var uiStatus = self.FixedAssets.UIStatus();
                            var status = self.FixedAssets.Status();

                            //回写状态
                            self.FixedAssets.UIStatus(uiStatus);
                            self.FixedAssets.Status(status);

                        });
                    }

                    /*-------------------------------------------------------------*/
                    //TODO

                    //监听
                    {
                      
                        self.FixedAssets.DprStartData.subscribe(function (newValue) {
                            if (!Common.Utilities.isEmpty(newValue)) {
                                // 获取折旧开始日期
                                var currentDate = new Date(newValue);
                                //// 要添加的月数
                                var monthsToAdd = 12 * self.FixedAssets.UsefulLife() - 1; // 用使用年限计算

                                //// 更新日期对象
                                currentDate.setMonth(currentDate.getMonth() + parseInt(monthsToAdd));

                                var month = 0;
                                if (currentDate.getMonth() + 1 < 10) {
                                    month = "0" + (currentDate.getMonth() + 1);
                                } else {
                                    month = currentDate.getMonth() + 1;
                                }
                                var date = 0;
                                if (currentDate.getDate() < 10) {
                                    date = "0" + currentDate.getDate();
                                } else {
                                    date = currentDate.getDate();
                                }
                                self.FixedAssets.DprEndData(currentDate.getFullYear() + "-" + month + "-" + date);
                            }
                        }, self.FixedAssets.DprStartData);
                        self.FixedAssets.UsefulLife.subscribe(function (newValue) {
                            if (!Common.Utilities.isEmpty(newValue)) {
                                // 获取折旧开始日期
                                var currentDate = new Date(self.FixedAssets.DprStartData());
                                //// 要添加的月数
                                var monthsToAdd = 12 * newValue - 1; // 用使用年限计算

                                //// 更新日期对象    
                                currentDate.setMonth(currentDate.getMonth() + parseInt(monthsToAdd));

                                var month = 0;
                                if (currentDate.getMonth() + 1 < 10) {
                                    month = "0" + (currentDate.getMonth() + 1);
                                } else {
                                    month = currentDate.getMonth() + 1;
                                }
                                var date = 0;
                                if (currentDate.getDate() < 10) {
                                    date = "0" + currentDate.getDate();
                                } else {
                                    date = currentDate.getDate();
                                }
                                self.FixedAssets.DprEndData(currentDate.getFullYear() + "-" + month + "-" + date);
                            }
                        }, self.FixedAssets.UsefulLife);
                        self.FixedAssets.UsefulLife.subscribe(function (newValue) {
                            if (!Common.Utilities.isEmpty(newValue)) {
                                //计算剩余时限
                                var RemainLife = 0;
                                if (self.FixedAssetDepreclationLineList().length > 0) {
                                    for (var i in self.FixedAssetDepreclationLineList()) {
                                        var line = self.FixedAssetDepreclationLineList()[i];
                                        if (line.LineStatus == "Y") {
                                            FixedAssetList.push(line);
                                            RemainLife += 1; //累计折旧了多少个月
                                        }
                                    }
                                }
                                if (RemainLife > 0) {
                                    RemainLife = self.FixedAssetDepreclationLineList().length - RemainLife;
                                    self.FixedAssets.RemainLife(RemainLife);
                                }
                                else {
                                    self.FixedAssets.RemainLife(self.FixedAssetDepreclationLineList().length);
                                }
                                var min;
                                if (FixedAssetList.length > 0) {
                                    min = FixedAssetList[0].CarryoverAmount;
                                    //已经折旧过的月份里，取最小的结转金额
                                    for (var i in FixedAssetList) {
                                        if (FixedAssetList[i].CarryoverAmount < min) {
                                            min = FixedAssetList[i].CarryoverAmount;
                                        }
                                    }
                                }
                                self.CarryoverAmount(min);
                            }
                        }, self.FixedAssets.RemainLife);

                        self.FixedAssets.OrDpAcc.subscribe(function (newValue) {
                            if (!Common.Utilities.isEmpty(newValue)) {

                                var SalvageVal = Number((self.FixedAssets.APC() - newValue)).Digits2();
                                self.FixedAssets.SalvageVal(SalvageVal);
                            }
                        }, self.FixedAssets.OrDpAcc);
                    }
                }
                catch (e) {
                    app.message(e);
                }
            };
            /*=================================================================================================*/


            var dataloading = function (AssetCode) {
                var code = "";
                if (!Common.Utilities.isEmpty(AssetCode)) {
                    code = AssetCode;
                } else {
                    code = options.baseObject.AssetCode();
                }

                var criteria = {
                    type: "Search",
                    Parameter: {
                        Conditions: [
                            { FieldName: "AssetCode", Operation: "EQUAL", ConditionValue: code }
                        ]
                    }
                };
                Common.Utilities.ajax("api/FixedAssets/GetRecords", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        Common.Utilities.InitNewObject(myModel.FixedAssets, response.data[0], self.FixedAssets);
                        var cri = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: [
                                    { FieldName: "ItemCode", Operation: "EQUAL", ConditionValue: self.FixedAssets.AssetCode(), Relationship: "AND" },
                                ],
                                Sorts: [
                                    { FieldName: "DepreclationDate", type: "Ascending" }
                                ]
                            }
                        }
                       
                        Common.Utilities.ajax("api/View_Depreclation/GetRecords", JSON.stringify(cri), function (response) {
                            if (response.RecordCount >= 1) {
                                self.FixedAssetDepreclationLineList(response.data);
                                //加载折旧明细
                                self.FixedAssetsLineGridView2.dataLoading({
                                    model: myModel.FixedAssetDepreclationLine,
                                    models: self.FixedAssetDepreclationLineList,
                                });
                                //计算剩余时限
                                var RemainLife = 0;
                                if (self.FixedAssetDepreclationLineList().length > 0) {
                                    for (var i in self.FixedAssetDepreclationLineList()) {
                                        var line = self.FixedAssetDepreclationLineList()[i];
                                        if (line.LineStatus == "Y") {
                                            FixedAssetList.push(line);
                                        }
                                    }
                                }
                                var min;
                                if (FixedAssetList.length > 0) {
                                    min = FixedAssetList[0].CarryoverAmount;
                                    //已经折旧过的月份里，取最小的结转金额
                                    for (var i in FixedAssetList) {
                                        if (FixedAssetList[i].CarryoverAmount < min) {
                                            min = FixedAssetList[i].CarryoverAmount;
                                        }
                                    }
                                }
                                self.CarryoverAmount(min);
                            }
                            flagData(true);
                        }, function (error) {
                            throw error;
                        });
                    }

                });
                }


            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.FixedAssetsClose(args);
                        }
                    });
                }
                else {
                    app.FixedAssetsClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                getNewAssetCode();
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
                bindUIModel.Activated("Yes");
            };

            //事件处理
            {

                //删除事件
                self.deleteEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.FixedAssets.UIStatus("Delete");
                                self.saveEvent();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        if (Common.Utilities.isEmpty(self.FixedAssets.AssetCode())) {
                            app.message("请输入资产编码");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.FixedAssets.AssetName())) {
                            app.message("请输入资产名称");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.FixedAssets.AssetTypeCode())) {
                            app.message("请输入资产类别");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.FixedAssets.Location())) {
                            app.message("请输入存放位置");
                            return false;
                        }
                        //验证明细内容-分摊明细
                        {
                            var isNull = false;
                            ko.utils.arrayForEach(self.FixedAssets.FixedAssetDividingLines(), function (data, index) {
                                if (Common.Utilities.isEmpty(data.EmployeeId())) {
                                    app.message("分摊明细,第" + (index + 1) + "行，请选择分摊人员");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.Amount())) {
                                    app.message("分摊明细,第" + (index + 1) + "行，请输入分摊金额");
                                    isNull = true;
                                    return false;
                                }
                            });
                            if (isNull) {
                                return false;
                            }
                        }
                        if (self.FixedAssets.FixedAssetDividingLines().length > 0) {
                            //分摊总金额是否等于报销总金额
                            if (Number(self.FixedAssets.OrDpAcc()) !== self.sum.amountTotal().Digits2()) {
                                app.message("分摊金额不等于折旧金额");
                                return false;
                            }
                        }
                        
                        //子对象删除行处理
                        DeleteDataList.forEach(function (line) {
                            self.FixedAssets.FixedAssetsLines().push(line);
                        });
                        DeleteDataList1.forEach(function (line) {
                            self.FixedAssets.FixedAssetDividingLines().push(line);
                        });


                        Common.Utilities.ajax("api/FixedAssets/Save", ko.toJSON(self.FixedAssets),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.FixedAssets, response.data, self.FixedAssets);
                                    self.FixedAssets.UIStatus("Modify");
                                    if (options.Method === "Search") {
                                        self.isSave(false);
                                        app.loading(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.FixedAssets(response.data));
                                        self.isSave(false);
                                    }
                                    toastr.success('保存成功!');
                                    app.loading(false);
                                    if (options.callback) {
                                        options.callback();
                                    }
                                }
                                else {
                                    app.message(response.data);
                                }
                            },
                            //执行错误
                            function (e) {
                                app.message(e);
                            }
                        );
                    } catch (e) {
                        app.message(e);
                    }
                };

                //保存事件
                self.cleanAssetEvent = function () {
                    try {
                        app.loading(true);
                        
                        Common.Utilities.ajax("api/FixedAssets/cleanAsset", ko.toJSON(self.FixedAssets),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.FixedAssets, response.data, self.FixedAssets);
                                    if (options.Method === "Search") {
                                        self.isSave(false);
                                        app.loading(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.FixedAssets(response.data));
                                        self.isSave(false);
                                    }
                                    toastr.success('保存成功!');
                                    app.loading(false);
                                    if (options.callback) {
                                        options.callback();
                                    }
                                }
                                else {
                                    app.message(response.data);
                                }
                            },
                            //执行错误
                            function (e) {
                                app.message(e);
                            }
                        );
                    } catch (e) {
                        app.message(e);
                    }
                };

                //获取一个新编码
                self.getNewAssetCodeEvent = function () {
                    getNewAssetCode();
                }

                var getNewAssetCode = function () {
                    try {
                        var newCode = Common.Utilities.ajaxAsync("api/FixedAssets/GetAssetCode", null);
                        self.FixedAssets.AssetCode(newCode);
                    } catch (e) {
                        app.message(e);
                    }
                }
                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.FixedAssets, "", self.FixedAssets);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //gridview添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            self.FixedAssetsLineGridView.addRow({
                                AssetCode: self.FixedAssets.AssetCode(),
                                CompanyId: "seajet",
                                LineNum: Common.Utilities.GetNextLineNum(self.FixedAssets.FixedAssetImageLines().concat(DeleteDataList)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.FixedAssets.FixedAssetImageLines().concat(DeleteDataList)),
                                UploadDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                                UploadUserId: app.user.userId(),
                                UploadUser: app.user.userName(),
                                Imgs: "",
                                ImgName: "",
                                UIStatus: "New",
                                ObjectType: "FixedAssets"
                            });
                            if (self.FixedAssets.UIStatus() === "Original")
                                self.FixedAssets.UIStatus("Modify");
                            self.isSave(true);
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //删除行-销售订单行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.FixedAssetsLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.FixedAssets.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.FixedAssetsLineGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //gridview(分摊明细)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList1 = [];

                    //添加行
                    self.newLineEvent1 = function () {
                        try {
                            self.FixedAssetsLineGridView3.addRow({
                                AssetCode: self.FixedAssets.AssetCode(),
                                LineNum: Common.Utilities.GetNextLineNum(self.FixedAssets.FixedAssetDividingLines().concat(DeleteDataList1)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.FixedAssets.FixedAssetDividingLines().concat(DeleteDataList1)),
                                Count: 1,
                                Amount: 0,
                                DocDate: (new Date()).format("yyyy-MM-dd"),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行
                    self.deleteLineEvent1 = function () {
                        try {
                            var line = self.FixedAssetsLineGridView3.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList1.push(line);
                                self.FixedAssets.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.FixedAssetsLineGridView3.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }


                }
            }






            //漏斗事件
            {
                /////////////记账公司/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectCompanyEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/AccountingCompany/GetRecords",
                                isSingle: true,
                                title: "记账公司",
                                searchField: "记账公司名称",
                                primaryKey: "ACName",
                                init: {
                                    fields: [
                                        { name: "ShortName", description: "简称", width: 100 },
                                        { name: "ACName", description: "记账公司名称", width: 250 },
                                        { name: "FSType", description: "财务系统", width: 100 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ACCode = ko.observable(entity.ACCode);
                                    myself.ACName = ko.observable(entity.ACName);
                                    myself.ShortName = ko.observable(entity.ShortName);
                                    myself.FSType = ko.observable(entity.FSType);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.InvCompanyId(selectedData.ACCode);
                                    obj.InvCompanyName(selectedData.ACName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.InvCompanyId(null);
                                        obj.InvCompanyName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCompanyEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.InvCompanyId(null);
                                obj.InvCompanyName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "ACName", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/CostType/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.InvCompanyId(response.data[0].ACCode);
                                    obj.InvCompanyName(response.data[0].ACName);
                                } else {
                                    self.selectCompanyEvent(obj, conditions);
                                }
                            } else {
                                obj.InvCompanyId(null);
                                obj.InvCompanyName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    };
                }

                /////////////所属部门/////////////////////////////////////////////////////////
                {
                    //选择部门
                    self.selectDepartmentEvent = function (obj) {
                        try {
                            app.loading(true);
                            var treeId = "#" + self.modelId + "-Organizationtree";
                            MagicBox.Tree.initializer(treeId);
                            var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/User/Organization.html");
                            //使用正则全部匹配
                            var reg = new RegExp("HtmlStringTemplate", "g");
                            var newString = self.modelId;
                            htmlContent = htmlContent.replace(reg, newString);

                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: [
                                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() },
                                    ],
                                },
                            };

                            var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTree", criteria);
                            var organizationUser = ko.mapping.fromJS(result);

                            var args = {
                                init: {
                                    title: "组织机构",
                                    data: {
                                        organizationUser: organizationUser,
                                    },
                                    htmlContent: htmlContent
                                },
                                bindEventHandle: {
                                    confirm: function () {
                                        var thisSelf = this;
                                        var element = $(treeId + ".tree .selectedItem");
                                        var line = ko.dataFor(element[0]);
                                        obj.InvOrganizationCode(line.code());
                                        obj.InvOrganizationName(line.name());
                                        thisSelf.closing();
                                    },
                                    cancel: function () {
                                        var thisSelf = this;
                                        thisSelf.closing();
                                    }
                                }
                            };
                            Common.message.ShowCustomer(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //清理选择部门
                    self.changeDepartmentEvent = function (obj, value) {
                        if (Common.Utilities.isEmpty(value)) {
                            obj.InvOrganizationCode(null);
                            obj.InvOrganizationName(null);
                            return;
                        }
                        app.loading(true);
                        var conditions = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                        ];
                        //获取执行人
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: conditions,
                            },
                        };
                        var response = Common.Utilities.ajaxAsync("api/Organization/GetOrganizations", criteria);
                        if (response.RecordCount >= 1) {
                            if (response.RecordCount === 1) {
                                obj.InvOrganizationCode(response.data[0].Code);
                                obj.InvOrganizationName(response.data[0].Name);
                                app.loading(false);
                            } else {
                                self.selectDepartmentEvent(obj, conditions);
                            }
                        } else {
                            obj.InvOrganizationCode(null);
                            obj.InvOrganizationName(null);
                            app.message("您输入的值不存在，请重新输入");
                        }
                    }
                }
                {
                    //汇报对象
                    self.selectBankEvent = function (obj, conditions) {
                        try {
                            var args = {
                                url: "api/AccountBank/GetRecords",
                                isSingle: true,
                                title: "开户行",
                                searchField: "开户行",
                                primaryKey: "BankName",
                                init: {
                                    fields: [
                                        { name: "BankName", description: "开户行", width: 280 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.BankName = ko.observable(entity.BankName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.Bank(selectedData.BankName);
                                },
                                noSelectedValueCallBack: function () {
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeBankEvent = function (obj, value) {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "BankName", Operation: "CONTAIN", ConditionValue: obj.Bank() }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/AccountBank/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.Bank(response.data[0].BankName);
                                } else {
                                    self.selectBankEvent(obj, conditions);
                                }
                            } else {
                                obj.Bank(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }

                /////////////费用类型/////////////////////////////////////////////////////////
                {
                    //费用类型
                    self.selectCostTypeNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/CostType/GetRecords",
                                isSingle: true,
                                title: "费用类型",
                                searchField: "费用名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "费用编码", width: 80 },
                                        { name: "Name", description: "费用名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(entity.Code);
                                    myself.Name = ko.observable(entity.Name);
                                    myself.Type = ko.observable(entity.Type);
                                    myself.ShareType = ko.observable(entity.ShareType);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.CostTypeCode(selectedData.Code);
                                    obj.CostTypeName(selectedData.Name);
                                    if (obj.CostTypeCode() === "GDZCTX1") {
                                        self.FixedAssets.AssetTypeCode("CompanyExpenses");
                                    } else if (obj.CostTypeCode() === "GDZCTX2") {
                                        self.FixedAssets.AssetTypeCode("AffiliationFees");
                                    } else if (obj.CostTypeCode() === "GDZCTX3") {
                                        self.FixedAssets.AssetTypeCode("HousingExpenses");
                                    }
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.CostTypeCode(null);
                                        obj.CostTypeName(null);
                                        obj.CostTypeType(null);

                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCostTypeNameEvent = function (obj, value) {
                        try {
                            ////重新选择时清空一下之前的值
                            //obj.ReimbursementType(null);
                            //obj.ShareType(null);
                            if (Common.Utilities.isEmpty(value)) {
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                obj.CostTypeType(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/CostType/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.CostTypeCode(response.data[0].Code);
                                    obj.CostTypeName(response.data[0].Name);
                                    if (obj.CostTypeCode() === "GDZCTX1") {
                                        self.FixedAssets.AssetTypeCode("CompanyExpenses");
                                    } else if (obj.CostTypeCode() === "GDZCTX2") {
                                        self.FixedAssets.AssetTypeCode("AffiliationFees");
                                    } else if (obj.CostTypeCode() === "GDZCTX3") {
                                        self.FixedAssets.AssetTypeCode("HousingExpenses");
                                    }
                                } else {
                                    self.selectCostTypeNameEvent(obj, conditions);
                                }
                            } else {
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                obj.CostTypeType(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }

                /////////////分摊选择人员/////////////////////////////////////////////////////////
                {
                    //获取执行人
                    self.selectUserEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: "seajet", Relationship: "AND" },
                                { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L", Relationship: "AND" },
                                { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "W", Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Employee/GetRecords",
                                isSingle: true,
                                title: "选择分摊人员",
                                searchField: "姓名",
                                primaryKey: "EmployeeName",
                                init: {
                                    fields: [
                                        { name: "EmployeeName", description: "姓名", width: 100 },
                                        { name: "OrganizationName", description: "部门名称", width: 100 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.EmployeeId = ko.observable(entity.EmployeeId);
                                    myself.EmployeeName = ko.observable(entity.EmployeeName);
                                    myself.OrganizationCode = ko.observable(entity.OrganizationCode);
                                    myself.OrganizationName = ko.observable(entity.OrganizationName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    line.EmployeeId(selectedData.EmployeeId);
                                    line.EmployeeName(selectedData.EmployeeName);
                                    line.InvOrganizationCode(selectedData.OrganizationCode);
                                    line.InvOrganizationName(selectedData.OrganizationName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        line.EmployeeId(null);
                                        line.EmployeeName(null);
                                        line.InvOrganizationCode(null);
                                        line.InvOrganizationName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeUserEvent = function (line, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                line.EmployeeId(null);
                                line.EmployeeName(null);
                                line.InvOrganizationCode(null);
                                line.InvOrganizationName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: "seajet", Relationship: "AND" },
                                { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L", Relationship: "AND" },
                                { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "W", Relationship: "AND" },
                                { FieldName: "EmployeeName", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/Employee/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.EmployeeId(response.data[0].EmployeeId);
                                    line.EmployeeName(response.data[0].EmployeeName);
                                    line.InvOrganizationCode(response.data[0].OrganizationCode);
                                    line.InvOrganizationName(response.data[0].OrganizationName);
                                } else {
                                    self.selectUserEvent(line, conditions);
                                }
                            } else {
                                line.EmployeeId(null);
                                line.EmployeeName(null);
                                line.InvOrganizationCode(null);
                                line.InvOrganizationName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }
            }

        };
        return FixedAssetsViewModel;
    });