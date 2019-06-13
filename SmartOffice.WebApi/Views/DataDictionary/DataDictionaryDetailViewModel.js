require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        DataDictionaryDetailModel: "Views/Models/Base_DataDictionaryDetailModel",
    }
});
define(['Enumerator', 'DataDictionaryDetailModel'],
    function (Enumerator, DataDictionaryDetailModel) {
        var DataDictionaryDetailViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "DataDictionaryDetailInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new DataDictionaryDetailModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //有效无效
            self.isChecked = ko.observable(true);

            //收款核销
            self.DataDictionaryDetail = new myModel.Base_DataDictionaryDetail({});

            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.DataDictionaryDetailId(Common.Utilities.newGuid());
                bindUIModel.SortCode(Common.Utilities.GetMaxDocEntry("DataDictionaryDetail"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Version(1);
                bindUIModel.IsTree(1);
                bindUIModel.Enabled(1);
                bindUIModel.DeleteMark(1);
                bindUIModel.UIStatus("New");
                bindUIModel.Activated("Yes");
                //bindUIModel.DocStatus("Open");
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));

                //bindUIModel.OrganizationCode(app.user.organization());
            }

            self.initialize = function () {
                app.loading(false);
                switch (options.Method) {
                    case "New":
                        CreateNewObject(myModel.Base_DataDictionaryDetail, "", self.DataDictionaryDetail);
                        if (Common.Utilities.isEmpty(options.baseObject)) {
                            $("#ParentId").val("1809a8f0-7f9a-4213-89f6-3ce92e0b34b4");
                            $('#ParentName').val("根目录");
                            self.DataDictionaryDetail.ParentId("1809a8f0-7f9a-4213-89f6-3ce92e0b34b4");
                        }
                        break;
                    case "Search":
                        console.log(options.baseObject);
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                Conditions: [
                                    { FieldName: "DataDictionaryDetailId", Operation: "EQUAL", ConditionValue: options.baseObject.DataDictionaryDetailId() }
                                ]
                            }
                        };
                        Common.Utilities.ajax("api/DataDictionaryDetail/GetRecords", JSON.stringify(criteria), function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myModel.Base_DataDictionaryDetail, response.data[0], self.DataDictionaryDetail);
                                if (self.DataDictionaryDetail.Activated() === "No") {
                                    self.isChecked(false);
                                }

                                var _criteria = {
                                    type: "Search",
                                    Parameter: {
                                        Conditions: [
                                            { FieldName: "DataDictionaryId", Operation: "EQUAL", ConditionValue: self.DataDictionaryDetail.DataDictionaryId() }
                                        ]
                                    }
                                };
                                Common.Utilities.ajax("api/DataDictionary/GetRecords", JSON.stringify(_criteria), function (res) {
                                    if (res.RecordCount >= 1) {
                                        $("#ParentId").val(res.data[0].DataDictionaryId);
                                        $('#ParentName').val(res.data[0].FullName);
                                    } else {
                                        $("#ParentId").val("");
                                        $('#ParentName').val("");
                                    }
                                }, function (error) {
                                    throw error;
                                });
                            }
                        }, function (error) {
                            throw error;
                        });
                        break;
                }
            };

            self.comboBoxTreeClick = function () {
                var objId = "ParentName";
                self.comboBoxTree("ParentName", "160px");
                var itemtree = {
                    onnodeclick: function (item) {
                        $("#ParentId").val(item.id);
                        $('#ParentName').val(item.text);
                    }
                };
                Common.Utilities.ajax("api/DataDictionary/TreeJson", JSON.stringify({}), function (response) {
                    if (response.RecordCount >= 1) {
                        var root = {
                            "id": "0",
                            "text": "根目录",
                            "value": "0",
                            "isexpand": true,
                            "hasChildren": true
                        };
                        root["ChildNodes"] = JSON.parse(response.data);
                        itemtree.data = JSON.parse(response.data);
                        $("#comboBoxTree" + objId).treeview(itemtree);
                    }
                }, function (error) {
                    throw error;
                });
            };

            self.comboBoxTree = function (Objkey, height) {
                $(".ui_state_highlight").focus();
                var width = $("#" + Objkey).width(); console.log("1");

                $("#" + Objkey).css('ime-mode', 'disabled'); console.log("2");
                $("#" + Objkey).bind("contextmenu", function () { return false; }); console.log("3");
                $("#" + Objkey).keypress(function (e) { return false; }); console.log("4");
                if ($('#' + Objkey).attr('readonly') == 'readonly') { return false; } console.log("5");
                if ($('#' + Objkey).attr('disabled') == 'disabled') { return false; } console.log("6");
                var X = $("#" + Objkey).offset().top - 1; console.log("7");
                var Y = $("#" + Objkey).offset().left - 1; console.log("8");
                var comboBoxTree = "comboBoxTree" + Objkey;
                if ($("#" + comboBoxTree).attr("id") == undefined) {
                    $('body').append('<div id="' + comboBoxTree + '" style="overflow: auto;border: 1px solid #ccc;border-top:none;width:' + width + 'px;height:' + height + ';position: absolute; background-color: #fff; display: none;"></div>');
                }
                $("#" + comboBoxTree).css("left", Y).css("top", X + $("#" + Objkey).height() + 2).css("z-index", "9999").slideDown(100);
                console.log("9999");
                //任意键关闭
                document.onclick = function (e) {
                    var e = e ? e : window.event;
                    var tar = e.srcElement || e.target;
                    if (tar.id != '' + comboBoxTree + '') {
                        if ($(tar).hasClass("bbit-tree-ec-icon")) {
                            return false;
                        }
                        if ($(tar).attr("id") == Objkey) {
                            return false;
                        } else {
                            $("#" + comboBoxTree).slideUp(100);
                        }
                    }
                };
            };

            //明细-重置
            self.resetEvent = function () {
                CreateNewObject(myModel.Base_DataDictionaryDetail, "", self.DataDictionaryDetail);
            };

            //明细-保存前验证
            self.validateData = function () {
                if (self.DataDictionaryDetail.UIStatus() === "New") {
                    var _criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "Code", Operation: "EQUAL", ConditionValue: self.DataDictionaryDetail.Code(), RelationShip: "AND" },
                                { FieldName: "DataDictionaryId", Operation: "EQUAL", ConditionValue: $("#ParentId").val() }
                            ]
                        }
                    };
                    Common.Utilities.ajax("api/DataDictionaryDetail/GetRecords", JSON.stringify(_criteria), function (res) {
                        if (res.RecordCount >= 1) {
                            toastr.warning("同【" + $('#ParentName').val() + "】下已有该项目值"); return false;
                        } else {
                            self.saveEvent();
                        }
                    }, function (error) {
                        throw error;
                    });
                } else {
                    self.saveEvent();
                }
            };

            //保存
            self.saveEvent = function () {
                try {
                    if (Common.Utilities.isEmpty(self.DataDictionaryDetail.FullName())) {
                        toastr.warning("项目名称不允许为空"); return false;
                    }
                    if (Common.Utilities.isEmpty(self.DataDictionaryDetail.Code())) {
                        toastr.warning("项目值不允许为空"); return false;
                    }

                    //有效无效赋值
                    if (self.isChecked()) {
                        self.DataDictionaryDetail.Activated("Yes");
                    }
                    if (!self.isChecked()) {
                        self.DataDictionaryDetail.Activated("No");
                    }

                    self.DataDictionaryDetail.DataDictionaryId($("#ParentId").val());
                    if (Common.Utilities.isEmpty(self.DataDictionaryDetail.DataDictionaryId())) {
                        toastr.warning("请选择所属上级"); return false;
                    }
                    if (self.DataDictionaryDetail.UIStatus() === "Modify") {
                        self.DataDictionaryDetail.UpdatorId(app.user.userId());
                    }
                    app.loading(true);
                    Common.Utilities.ajax("api/DataDictionaryDetail/Save", ko.toJSON(self.DataDictionaryDetail),
                        //执行成功
                        function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myModel.Base_DataDictionaryDetail, response.data, self.DataDictionaryDetail);
                                self.DataDictionaryDetail.UIStatus("Modify");
                                if (options.callback) {
                                    options.callback();
                                }
                                toastr.success('保存成功!'); app.loading(false);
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

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                app.DataDictionaryClose(args);
            };
        };
        return DataDictionaryDetailViewModel;
    });