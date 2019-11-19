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
            }
        };

        /*-------------------------------------------------------------------------------*/
        self.initialize = function () {
            try {

                //获取我的年假及剩余天数
                {
                    Common.Utilities.ajax("api/HolidayType/GetRestDays", '01', function (res) {
                        if (res.RecordCount > 0) {
                            self.PersonalProfile.yearHoliday.holidays(res.data.holidays);
                            self.PersonalProfile.yearHoliday.restDays(res.data.restDays);
                        }
                    }, function (error) {
                        app.message(error);
                    });
                }

                //获取我的亲情假及剩余天数
                {
                    Common.Utilities.ajax("api/HolidayType/GetRestDays", '03', function (res) {
                        if (res.RecordCount > 0) {
                            self.PersonalProfile.famliyHoliday.holidays(res.data.holidays);
                            self.PersonalProfile.famliyHoliday.restDays(res.data.restDays);
                        }
                    }, function (error) {
                        app.message(error);
                    });
                }

                //获取我的病假及剩余天数
                {
                    Common.Utilities.ajax("api/HolidayType/GetRestDays", '05', function (res) {
                        if (res.RecordCount > 0) {
                            self.PersonalProfile.diseaeHoliday.holidays(res.data.holidays);
                            self.PersonalProfile.diseaeHoliday.restDays(res.data.restDays);
                        }
                    }, function (error) {
                        app.message(error);
                    });
                }

                //获取指定用户的请假时长
                {
                    Common.Utilities.ajax("api/HolidayType/GetCurrentMonthLeave", null, function (res) {
                        if (res.RecordCount > 0) {
                            self.PersonalProfile.leave.hours(res.data.hours);
                            self.PersonalProfile.leave.days(res.data.days);
                        }
                    }, function (error) {
                        app.message(error);
                    });
                }

                //获取指定用户当前月份的请假时长
                {
                    Common.Utilities.ajax("api/HolidayType/GetCurrentMonthLeave", null, function (res) {
                        if (res.RecordCount > 0) {
                            self.PersonalProfile.leave.hours(res.data.hours);
                            self.PersonalProfile.leave.days(res.data.days);
                        }
                    }, function (error) {
                        app.message(error);
                    });
                }

                //获取指定用户当前月份的加班时长及餐补
                {
                    Common.Utilities.ajax("api/HolidayType/GetCurrentMonthExtraWorkAndMeals", null, function (res) {
                        if (res.RecordCount > 0) {
                            self.PersonalProfile.extraWork.G.hours(res.data[0].hours);
                            self.PersonalProfile.extraWork.G.meals(res.data[0].meals);
                            self.PersonalProfile.extraWork.H.hours(res.data[1].hours);
                            self.PersonalProfile.extraWork.H.meals(res.data[1].meals);
                            self.PersonalProfile.extraWork.R.hours(res.data[2].hours);
                            self.PersonalProfile.extraWork.R.meals(res.data[2].meals);
                        }
                    }, function (error) {
                        app.message(error);
                    });
                }
                //获取指定用户当前月份的外出次数，出差天数，迟到，早退，旷工
                {
                    Common.Utilities.ajax("api/HolidayType/GetCurrentMonthGooutAndTrip", null, function (res) {
                        if (res.RecordCount > 0) {
                            self.PersonalProfile.goout(res.data.Goout);
                            self.PersonalProfile.trip(res.data.Trip);
                            self.PersonalProfile.workRecord.late(res.data.Late);
                            self.PersonalProfile.workRecord.early(res.data.Early);
                            self.PersonalProfile.workRecord.absence(res.data.Absence);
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