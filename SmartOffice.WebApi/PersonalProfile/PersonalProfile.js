define(function () {
    /*
            options:
                url:加载数据的地址。
                type:请求类型；POST；GET；
                isSingle:是否是单选，默认是多选。
                factory:选择窗体返回事件。
                title:标题，默认是”列表“。
    */
    return function PersonalProfile(app, options) {
        var self = this;
        self.myName = "PersonalProfileInfo";
        //模块Id
        self.modelId = options.modelId;

        self.PersonalProfile = {
            SickLeave: ko.observable(),
            PersonLeave: ko.observable(),
            yearHoliday: {
                holidays: ko.observable(),
                restDays: ko.observable()
            },
            famliyHoliday: {
                holidays: ko.observable(),
                restDays: ko.observable()
            },
            diseaeHoliday: {
                holidays: ko.observable(),
                restDays: ko.observable()
            },
            leave: {
                hours: ko.observable(),
                days: ko.observable()
            },
            extraWork: {
                G: {
                    hours: ko.observable(),
                    meals: ko.observable()
                },
                R: {
                    hours: ko.observable(),
                    meals: ko.observable()
                },
                H: {
                    hours: ko.observable(),
                    meals: ko.observable()
                }
            },
            goout: ko.observable(),
            trip: ko.observable(),
            workRecord: {
                late: ko.observable(),
                early: ko.observable(),
                absence: ko.observable()
            },
            StandardAttendanceCount: ko.observable(),
            ActualAttendanceCount: ko.observable(),
            LeaveWithSalaryLast: ko.observable(),
            LeaveWithSalaryTotal: ko.observable()
        };
        self.currentDate = ko.observable(),

        /*-------------------------------------------------------------------------------*/
        self.initialize = function () {
            try {

                //获取当前用户当前月份的考勤汇总
                {
                    self.currentDate((new Date()).format("yyyy-MM"));
                    var ajaxJson = {
                        ARDate: self.currentDate()
                    };
                    Common.Utilities.ajax("api/AttendanceRecord/GetAttendanceRecordsBySelectMonth", JSON.stringify(ajaxJson), function (res) {
                        if (res.RecordCount > 0) {
                            self.PersonalProfile.SickLeave(res.data.SickLeave);
                            self.PersonalProfile.PersonLeave(res.data.PersonLeave);
                            //年假，亲情假，带薪病假
                            self.PersonalProfile.LeaveWithSalaryLast(res.data.LeaveWithSalaryLast);
                            self.PersonalProfile.LeaveWithSalaryTotal(res.data.LeaveWithSalaryTotal);
                            self.PersonalProfile.workRecord.late(res.data.Late);
                            self.PersonalProfile.workRecord.early(res.data.Early);
                            self.PersonalProfile.workRecord.absence(res.data.NeglectWork);
                            self.PersonalProfile.extraWork.G.hours(res.data.GExtraWorkHours);
                            self.PersonalProfile.extraWork.G.meals(res.data.GExtraWorkMeal);
                            self.PersonalProfile.extraWork.H.hours(res.data.RExtraWorkHours);
                            self.PersonalProfile.extraWork.H.meals(res.data.RExtraWorkMeal);
                            self.PersonalProfile.extraWork.R.hours(res.data.HExtraWorkHours);
                            self.PersonalProfile.extraWork.R.meals(res.data.HExtraWorkMeal);
                            self.PersonalProfile.StandardAttendanceCount(res.data.StandardAttendanceCount);
                            self.PersonalProfile.ActualAttendanceCount(res.data.ActualAttendanceCount);
                        }
                    }, function (error) {
                        app.message(error);
                    });
                }
                app.loading(false);
            } catch (e) {
                app.message(e);
            }
        };


        self.closing = function (data, event) {
            var args = {
                modelId: self.modelId,
            };
            app.PersonalProfileClose(args);
        };

    }
});