/**************************************************************
    MagicBox自动生成
    "ReportSetting" - 报表
***************************************************************/
require.config({
    //版本号
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {

    },
});
define([], function () {
    var entityModel = function () {
        //数据model
        var myModel = this;

        //Model状态
        myModel.Status = ko.observable(false);

        //报表字段链接关系
        myModel.ReportFieldLinkObject = function (entity) {
            var self = this;

            //单据编号
            self.DocEntry = ko.observable(entity.DocEntry);
            self.DocEntry.subscribe(function (oldValue) {
                //todo
            }, self.DocEntry, "beforeChange");
            self.DocEntry.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.DocEntry);

            //行号
            self.LineNum = ko.observable(entity.LineNum);
            self.LineNum.subscribe(function (oldValue) {
                //todo
            }, self.LineNum, "beforeChange");
            self.LineNum.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.LineNum);

            //对象
            self.ObjectType = ko.observable(entity.ObjectType);
            self.ObjectType.subscribe(function (oldValue) {
                //todo
            }, self.ObjectType, "beforeChange");
            self.ObjectType.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.ObjectType);

            //顺序号
            self.VisibleOrder = ko.observable(entity.VisibleOrder);
            self.VisibleOrder.subscribe(function (oldValue) {
                //todo
            }, self.VisibleOrder, "beforeChange");
            self.VisibleOrder.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.VisibleOrder);

            //数据版本
            self.Version = ko.observable(entity.Version);
            self.Version.subscribe(function (oldValue) {
                //todo
            }, self.Version, "beforeChange");
            self.Version.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.Version);

            //备注
            self.Remarks = ko.observable(entity.Remarks);
            self.Remarks.subscribe(function (oldValue) {
                //todo
            }, self.Remarks, "beforeChange");
            self.Remarks.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.Remarks);

            //字段名称
            self.FieldName = ko.observable(entity.FieldName);
            self.FieldName.subscribe(function (oldValue) {
                //todo
            }, self.FieldName, "beforeChange");
            self.FieldName.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.FieldName);

            //链接对象
            self.BusinessObject = ko.observable(entity.BusinessObject);
            self.BusinessObject.subscribe(function (oldValue) {
                //todo
            }, self.BusinessObject, "beforeChange");
            self.BusinessObject.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.BusinessObject);

            //链接字段
            self.LinkField = ko.observable(entity.LinkField);
            self.LinkField.subscribe(function (oldValue) {
                //todo
            }, self.LinkField, "beforeChange");
            self.LinkField.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.LinkField);

            //可见
            self.visible = ko.observable(entity.visible);
            self.visible.subscribe(function (oldValue) {
                //todo
            }, self.visible, "beforeChange");
            self.visible.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.visible);

            //UI状态
            self.UIStatus = ko.observable(entity.UIStatus);
            self.UIStatus.subscribe(function (oldValue) {
                //todo
            }, self.UIStatus, "beforeChange");
            self.UIStatus.subscribe(function (newValue) {
                if (newValue === "Original")
                    myModel.Status(false);
            }, self.UIStatus);

            /***************************************************************************/

            /***************************************************************************/
        };

        //报表参数
        myModel.ReportParameter = function (entity) {
            var self = this;

            //单据编号
            self.DocEntry = ko.observable(entity.DocEntry);
            self.DocEntry.subscribe(function (oldValue) {
                //todo
            }, self.DocEntry, "beforeChange");
            self.DocEntry.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.DocEntry);

            //行号
            self.LineNum = ko.observable(entity.LineNum);
            self.LineNum.subscribe(function (oldValue) {
                //todo
            }, self.LineNum, "beforeChange");
            self.LineNum.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.LineNum);

            //对象
            self.ObjectType = ko.observable(entity.ObjectType);
            self.ObjectType.subscribe(function (oldValue) {
                //todo
            }, self.ObjectType, "beforeChange");
            self.ObjectType.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.ObjectType);

            //顺序号
            self.VisibleOrder = ko.observable(entity.VisibleOrder);
            self.VisibleOrder.subscribe(function (oldValue) {
                //todo
            }, self.VisibleOrder, "beforeChange");
            self.VisibleOrder.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.VisibleOrder);

            //数据版本
            self.Version = ko.observable(entity.Version);
            self.Version.subscribe(function (oldValue) {
                //todo
            }, self.Version, "beforeChange");
            self.Version.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.Version);

            //备注
            self.Remarks = ko.observable(entity.Remarks);
            self.Remarks.subscribe(function (oldValue) {
                //todo
            }, self.Remarks, "beforeChange");
            self.Remarks.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.Remarks);

            //多值/单一值
            self.isSingle = ko.observable(entity.isSingle);
            self.isSingle.subscribe(function (oldValue) {
                //todo
            }, self.isSingle, "beforeChange");
            self.isSingle.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.isSingle);

            //参数类型
            self.ParameterType = ko.observable(entity.ParameterType);
            self.ParameterType.subscribe(function (oldValue) {
                //todo
            }, self.ParameterType, "beforeChange");
            self.ParameterType.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.ParameterType);

            //默认值
            self.DefaultValue = ko.observable(entity.DefaultValue);
            self.DefaultValue.subscribe(function (oldValue) {
                //todo
            }, self.DefaultValue, "beforeChange");
            self.DefaultValue.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.DefaultValue);

            //UI状态
            self.UIStatus = ko.observable(entity.UIStatus);
            self.UIStatus.subscribe(function (oldValue) {
                //todo
            }, self.UIStatus, "beforeChange");
            self.UIStatus.subscribe(function (newValue) {
                if (newValue === "Original")
                    myModel.Status(false);
            }, self.UIStatus);

            /***************************************************************************/

            //报表参数序列值 - 集合
            self.ReportParameterSequences = ko.observableArray(Common.Utilities.arrayModelmapping(entity.ReportParameterSequences, myModel.ReportParameterSequence));
            self.ReportParameterSequences.subscribe(function (oldValue) {
                //todo
            }, self.ReportParameterSequences, "beforeChange");
            self.ReportParameterSequences.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.ReportParameterSequences);

            //报表参数参考值 - 集合
            self.ReportParameterReferences = ko.observableArray(Common.Utilities.arrayModelmapping(entity.ReportParameterReferences, myModel.ReportParameterReference));
            self.ReportParameterReferences.subscribe(function (oldValue) {
                //todo
            }, self.ReportParameterReferences, "beforeChange");
            self.ReportParameterReferences.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.ReportParameterReferences);

            /***************************************************************************/
        };

        //报表参数序列值
        myModel.ReportParameterSequence = function (entity) {
            var self = this;

            //单据编号
            self.DocEntry = ko.observable(entity.DocEntry);
            self.DocEntry.subscribe(function (oldValue) {
                //todo
            }, self.DocEntry, "beforeChange");
            self.DocEntry.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.DocEntry);

            //行号
            self.LineNum = ko.observable(entity.LineNum);
            self.LineNum.subscribe(function (oldValue) {
                //todo
            }, self.LineNum, "beforeChange");
            self.LineNum.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.LineNum);

            //对象
            self.ObjectType = ko.observable(entity.ObjectType);
            self.ObjectType.subscribe(function (oldValue) {
                //todo
            }, self.ObjectType, "beforeChange");
            self.ObjectType.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.ObjectType);

            //顺序号
            self.VisibleOrder = ko.observable(entity.VisibleOrder);
            self.VisibleOrder.subscribe(function (oldValue) {
                //todo
            }, self.VisibleOrder, "beforeChange");
            self.VisibleOrder.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.VisibleOrder);

            //数据版本
            self.Version = ko.observable(entity.Version);
            self.Version.subscribe(function (oldValue) {
                //todo
            }, self.Version, "beforeChange");
            self.Version.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.Version);

            //备注
            self.Remarks = ko.observable(entity.Remarks);
            self.Remarks.subscribe(function (oldValue) {
                //todo
            }, self.Remarks, "beforeChange");
            self.Remarks.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.Remarks);

            //报表-参数-行号
            self.ParentLineNum = ko.observable(entity.ParentLineNum);
            self.ParentLineNum.subscribe(function (oldValue) {
                //todo
            }, self.ParentLineNum, "beforeChange");
            self.ParentLineNum.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.ParentLineNum);

            //代码
            self.Code = ko.observable(entity.Code);
            self.Code.subscribe(function (oldValue) {
                //todo
            }, self.Code, "beforeChange");
            self.Code.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.Code);

            //描述
            self.Name = ko.observable(entity.Name);
            self.Name.subscribe(function (oldValue) {
                //todo
            }, self.Name, "beforeChange");
            self.Name.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.Name);

            //UI状态
            self.UIStatus = ko.observable(entity.UIStatus);
            self.UIStatus.subscribe(function (oldValue) {
                //todo
            }, self.UIStatus, "beforeChange");
            self.UIStatus.subscribe(function (newValue) {
                if (newValue === "Original")
                    myModel.Status(false);
            }, self.UIStatus);

            /***************************************************************************/

            /***************************************************************************/
        };

        //报表参数参考值
        myModel.ReportParameterReference = function (entity) {
            var self = this;

            //单据编号
            self.DocEntry = ko.observable(entity.DocEntry);
            self.DocEntry.subscribe(function (oldValue) {
                //todo
            }, self.DocEntry, "beforeChange");
            self.DocEntry.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.DocEntry);

            //行号
            self.LineNum = ko.observable(entity.LineNum);
            self.LineNum.subscribe(function (oldValue) {
                //todo
            }, self.LineNum, "beforeChange");
            self.LineNum.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.LineNum);

            //对象
            self.ObjectType = ko.observable(entity.ObjectType);
            self.ObjectType.subscribe(function (oldValue) {
                //todo
            }, self.ObjectType, "beforeChange");
            self.ObjectType.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.ObjectType);

            //顺序号
            self.VisibleOrder = ko.observable(entity.VisibleOrder);
            self.VisibleOrder.subscribe(function (oldValue) {
                //todo
            }, self.VisibleOrder, "beforeChange");
            self.VisibleOrder.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.VisibleOrder);

            //数据版本
            self.Version = ko.observable(entity.Version);
            self.Version.subscribe(function (oldValue) {
                //todo
            }, self.Version, "beforeChange");
            self.Version.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.Version);

            //备注
            self.Remarks = ko.observable(entity.Remarks);
            self.Remarks.subscribe(function (oldValue) {
                //todo
            }, self.Remarks, "beforeChange");
            self.Remarks.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.Remarks);

            //报表-参数-行号
            self.ParentLineNum = ko.observable(entity.ParentLineNum);
            self.ParentLineNum.subscribe(function (oldValue) {
                //todo
            }, self.ParentLineNum, "beforeChange");
            self.ParentLineNum.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.ParentLineNum);

            //对象类型
            self.BusinessObject = ko.observable(entity.BusinessObject);
            self.BusinessObject.subscribe(function (oldValue) {
                //todo
            }, self.BusinessObject, "beforeChange");
            self.BusinessObject.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.BusinessObject);

            //返回字段
            self.ResultFieldName = ko.observable(entity.ResultFieldName);
            self.ResultFieldName.subscribe(function (oldValue) {
                //todo
            }, self.ResultFieldName, "beforeChange");
            self.ResultFieldName.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.ResultFieldName);

            //UI状态
            self.UIStatus = ko.observable(entity.UIStatus);
            self.UIStatus.subscribe(function (oldValue) {
                //todo
            }, self.UIStatus, "beforeChange");
            self.UIStatus.subscribe(function (newValue) {
                if (newValue === "Original")
                    myModel.Status(false);
            }, self.UIStatus);

            /***************************************************************************/

            /***************************************************************************/
        };


        //报表
        myModel.ReportSetting = function (entity) {
            var self = this;

            //单据编号
            self.DocEntry = ko.observable(entity.DocEntry);
            self.DocEntry.subscribe(function (oldValue) {
                //todo
            }, self.DocEntry, "beforeChange");
            self.DocEntry.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.DocEntry);

            //单据编码
            self.DocNum = ko.observable(entity.DocNum);
            self.DocNum.subscribe(function (oldValue) {
                //todo
            }, self.DocNum, "beforeChange");
            self.DocNum.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.DocNum);

            //对象
            self.ObjectType = ko.observable(entity.ObjectType);
            self.ObjectType.subscribe(function (oldValue) {
                //todo
            }, self.ObjectType, "beforeChange");
            self.ObjectType.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.ObjectType);

            //创建人
            self.CreatorId = ko.observable(entity.CreatorId);
            self.CreatorId.subscribe(function (oldValue) {
                //todo
            }, self.CreatorId, "beforeChange");
            self.CreatorId.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.CreatorId);

            //创建人
            self.Creator = ko.observable(entity.Creator);
            self.Creator.subscribe(function (oldValue) {
                //todo
            }, self.Creator, "beforeChange");
            self.Creator.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.Creator);

            //创建时间
            self.CreateDate = ko.observable(entity.CreateDate);
            self.CreateDate.subscribe(function (oldValue) {
                //todo
            }, self.CreateDate, "beforeChange");
            self.CreateDate.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.CreateDate);

            //更新人
            self.UpdatorId = ko.observable(entity.UpdatorId);
            self.UpdatorId.subscribe(function (oldValue) {
                //todo
            }, self.UpdatorId, "beforeChange");
            self.UpdatorId.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.UpdatorId);

            //更新人
            self.Updator = ko.observable(entity.Updator);
            self.Updator.subscribe(function (oldValue) {
                //todo
            }, self.Updator, "beforeChange");
            self.Updator.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.Updator);

            //更新时间
            self.UpdateDate = ko.observable(entity.UpdateDate);
            self.UpdateDate.subscribe(function (oldValue) {
                //todo
            }, self.UpdateDate, "beforeChange");
            self.UpdateDate.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.UpdateDate);

            //数据版本
            self.Version = ko.observable(entity.Version);
            self.Version.subscribe(function (oldValue) {
                //todo
            }, self.Version, "beforeChange");
            self.Version.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.Version);

            //备注
            self.Remarks = ko.observable(entity.Remarks);
            self.Remarks.subscribe(function (oldValue) {
                //todo
            }, self.Remarks, "beforeChange");
            self.Remarks.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.Remarks);

            //可用
            self.Activated = ko.observable(entity.Activated);
            self.Activated.subscribe(function (oldValue) {
                //todo
            }, self.Activated, "beforeChange");
            self.Activated.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.Activated);

            //报表名称
            self.ReportName = ko.observable(entity.ReportName);
            self.ReportName.subscribe(function (oldValue) {
                //todo
            }, self.ReportName, "beforeChange");
            self.ReportName.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.ReportName);

            //报表内容
            self.ReportContent = ko.observable(entity.ReportContent);
            self.ReportContent.subscribe(function (oldValue) {
                //todo
            }, self.ReportContent, "beforeChange");
            self.ReportContent.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.ReportContent);


            //UI状态
            self.UIStatus = ko.observable(entity.UIStatus);
            self.UIStatus.subscribe(function (oldValue) {
                //todo
            }, self.UIStatus, "beforeChange");
            self.UIStatus.subscribe(function (newValue) {
                if (newValue === "Original")
                    myModel.Status(false);
            }, self.UIStatus);

            /***************************************************************************/

            //报表字段链接关系 - 集合
            self.ReportFieldLinkObjects = ko.observableArray(Common.Utilities.arrayModelmapping(entity.ReportFieldLinkObjects, myModel.ReportFieldLinkObject));
            self.ReportFieldLinkObjects.subscribe(function (oldValue) {
                //todo
            }, self.ReportFieldLinkObjects, "beforeChange");
            self.ReportFieldLinkObjects.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.ReportFieldLinkObjects);

            //报表参数 - 集合
            self.ReportParameters = ko.observableArray(Common.Utilities.arrayModelmapping(entity.ReportParameters, myModel.ReportParameter));
            self.ReportParameters.subscribe(function (oldValue) {
                //todo
            }, self.ReportParameters, "beforeChange");
            self.ReportParameters.subscribe(function (newValue) {
                if (self.UIStatus() === "Original") {
                    self.UIStatus("Modify");
                    myModel.Status(true);
                }
            }, self.ReportParameters);

            /***************************************************************************/
        };

    }
    return entityModel;
});
