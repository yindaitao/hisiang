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
                    var criteria = {
                        type: options.Method,
                        Parameter: {
                            Conditions: [
                                { FieldName: "Year", Operation: "EQUAL", ConditionValue: options.baseObject.YearMonth.substr(0, 4), Relationship: "AND" },
                                { FieldName: "Month", Operation: "EQUAL", ConditionValue: options.baseObject.YearMonth.substr(options.baseObject.YearMonth.length - 2, 2), Relationship: "AND" },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: options.baseObject.InvCompanyId, Relationship: "AND" }
                            ]
                        }
                    };
                    Common.Utilities.ajax("api/Salary/GetRecords", JSON.stringify(criteria), function (response) {
                        app.loading(false);
                        if (response.RecordCount >= 1) {
                            Common.Utilities.InitNewObject(myModel.SalaryStatus, response.data[0], self.SalaryStatus);
                            self.SalaryStatus.Remarks(options.baseObject.Content);
                        }
                        else {
                            toastr.warning("查无薪资状态数据");
                            app.message(response.data);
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
                    Common.Utilities.ajax("api/Salary/Approve", ko.toJSON(self.SalaryStatus),
                        //执行成功
                        function (response) {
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
                            app.loading(false);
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