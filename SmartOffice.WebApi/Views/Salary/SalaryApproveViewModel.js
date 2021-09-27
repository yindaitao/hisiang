require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        SalaryStatusModel: "Views/Models/SalaryStatusModel",
    }
});
define(['Enumerator', 'SalaryStatusModel'],
    function (Enumerator, SalaryStatusModel) {
        var SalaryApproveViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "SalaryApprove";

            //Model
            var myModel = new SalaryStatusModel();

            //绑定对象到UI
            self.SalaryStatus = new myModel.SalaryStatus({});

            var SalaryStatusList = [];
            //对象的唯一Id
            self.modelId = options.modelId;

            self.initialize = function () {
                try {
                    self.getSalaryStatusData();
                }
                catch (e) {
                    app.message(e);
                }
            };

            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("Modify");
                bindUIModel.Remarks(options.baseObject.Content);
            };

            {
                //获取SalaryStatus
                self.getSalaryStatusData = function () {
                    app.loading(true);
                    var cons = [
                        { FieldName: "Year", Operation: "EQUAL", ConditionValue: options.baseObject.YearMonth.substr(0, 4), Relationship: "AND" },
                        { FieldName: "Month", Operation: "EQUAL", ConditionValue: options.baseObject.YearMonth.substr(options.baseObject.YearMonth.length - 2, 2), Relationship: "AND" },
                        { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: options.baseObject.InvCompanyId, Relationship: "AND" },
                        { FieldName: "Approve", Operation: "EQUAL", ConditionValue: 'N', Relationship: "OR", BracketOpenNum: 1 },//没提交审批 或审批拒绝
                        { FieldName: "ApproveStatus", Operation: "EQUAL", ConditionValue: 'R', Relationship: "AND", BracketCloseNum: 1 }
                    ];
                    for (var i = 0; i < options.baseObject.ChoosedObj.length; i++) {
                        var chosObj = options.baseObject.ChoosedObj[i];
                        var maxCount = options.baseObject.ChoosedObj.length - 1;
                        var con = { FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: chosObj.solution};

                        if (i == 0)//开始括号
                        {
                            con.BracketOpenNum = 1;
                            //con.Relationship = Relationship.OR;
                        }
                        if (i == maxCount)//结束括号
                        {
                            con.BracketCloseNum = 1;
                            con.Relationship = 'AND';
                        }
                        if (i != 0 && i != maxCount)//中间
                        {
                            con.Relationship = 'OR';
                        }
                        cons.push(con);
                    }
                    var criteria = {
                        type: options.Method,
                        Parameter: {
                            Conditions: cons
                        }
                    };
                    Common.Utilities.ajax("api/Salary/GetRecords_Auth", JSON.stringify(criteria), function (response) {
                        app.loading(false);
                        if (response.RecordCount >= 1) {
                            Common.Utilities.InitNewObject(myModel.SalaryStatus, response.data[0], self.SalaryStatus);
                            self.SalaryStatus.Remarks(options.baseObject.Content);
                            SalaryStatusList = response.data;
                            for (var i = 0; i < SalaryStatusList.length; i++) {
                                SalaryStatusList[i].Remarks = options.baseObject.Content;
                            }
                        }
                        else {
                            toastr.warning("查无薪资状态数据");
                            //app.message(response.data[0]);
                            self.closing();
                        }
                    }, function (error) {
                        app.message(error);
                    });
                };

                //提交审批
                self.confirm = function () {
                    app.loading(true);
                    self.SalaryStatus.Approve("Yes");
                    self.SalaryStatus.ApproveStatus("Pending");
                    for (var i = 0; i < SalaryStatusList.length; i++) {
                        SalaryStatusList[i].SalaryStatus = 'Yes';
                        SalaryStatusList[i].ApproveStatus = 'Pending';
                    }
                    Common.Utilities.ajax("api/Salary/Approve", ko.toJSON(SalaryStatusList),
                        //执行成功
                        function (response) {
                            app.loading(false);
                            if (response.RecordCount >= 1) {
                                toastr.success("提交审批成功");
                                Common.Utilities.InitNewObject(myModel.SalaryStatus, response.data[0], self.SalaryStatus);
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
                    this.closing();
                };
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app.SalaryApproveClose(args);
            };

        };
        return SalaryApproveViewModel;
    });