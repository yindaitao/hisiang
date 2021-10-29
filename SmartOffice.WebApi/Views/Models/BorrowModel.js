/**************************************************************
    MagicBox自动生成
    "Borrow" - 费用支出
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


        //借款单
        myModel.Borrow = function (entity) {
            var self = this;

            self.Status = ko.observable(false);

            //复选框
            self.Choosed = ko.observable(entity.Choosed);
            self.Choosed.subscribe(function (oldValue) {
                //todo
            }, self.Choosed, "beforeChange");
            self.Choosed.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Choosed);


            //单据编号
            self.DocEntry = ko.observable(entity.DocEntry);
            self.DocEntry.subscribe(function (oldValue) {
                //todo
            }, self.DocEntry, "beforeChange");
            self.DocEntry.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.DocEntry);

            //单据编码
            self.DocNum = ko.observable(entity.DocNum);
            self.DocNum.subscribe(function (oldValue) {
                //todo
            }, self.DocNum, "beforeChange");
            self.DocNum.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.DocNum);

            //对象
            self.ObjectType = ko.observable(entity.ObjectType);
            self.ObjectType.subscribe(function (oldValue) {
                //todo
            }, self.ObjectType, "beforeChange");
            self.ObjectType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ObjectType);

            //创建人Id
            self.CreatorId = ko.observable(entity.CreatorId);
            self.CreatorId.subscribe(function (oldValue) {
                //todo
            }, self.CreatorId, "beforeChange");
            self.CreatorId.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CreatorId);

            //创建人名称
            self.Creator = ko.observable(entity.Creator);
            self.Creator.subscribe(function (oldValue) {
                //todo
            }, self.Creator, "beforeChange");
            self.Creator.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Creator);

            //创建时间
            self.CreateDate = ko.observable(entity.CreateDate);
            self.CreateDate.subscribe(function (oldValue) {
                //todo
            }, self.CreateDate, "beforeChange");
            self.CreateDate.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CreateDate);

            //更新人Id
            self.UpdatorId = ko.observable(entity.UpdatorId);
            self.UpdatorId.subscribe(function (oldValue) {
                //todo
            }, self.UpdatorId, "beforeChange");
            self.UpdatorId.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.UpdatorId);

            //更新人名称
            self.Updator = ko.observable(entity.Updator);
            self.Updator.subscribe(function (oldValue) {
                //todo
            }, self.Updator, "beforeChange");
            self.Updator.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Updator);

            //更新时间
            self.UpdateDate = ko.observable(entity.UpdateDate);
            self.UpdateDate.subscribe(function (oldValue) {
                //todo
            }, self.UpdateDate, "beforeChange");
            self.UpdateDate.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.UpdateDate);

            //数据版本
            self.Version = ko.observable(entity.Version);
            self.Version.subscribe(function (oldValue) {
                //todo
            }, self.Version, "beforeChange");
            self.Version.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Version);

            //取消
            self.Canceled = ko.observable(entity.Canceled);
            self.Canceled.subscribe(function (oldValue) {
                //todo
            }, self.Canceled, "beforeChange");
            self.Canceled.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Canceled);

            //关闭
            self.Closed = ko.observable(entity.Closed);
            self.Closed.subscribe(function (oldValue) {
                //todo
            }, self.Closed, "beforeChange");
            self.Closed.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Closed);

            //单据审批状态
            self.DocStatus = ko.observable(entity.DocStatus);
            self.DocStatus.subscribe(function (oldValue) {
                //todo
            }, self.DocStatus, "beforeChange");
            self.DocStatus.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.DocStatus);

            //付费的客户公司Id
            self.CompanyId = ko.observable(entity.CompanyId);
            self.CompanyId.subscribe(function (oldValue) {
                //todo
            }, self.CompanyId, "beforeChange");
            self.CompanyId.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CompanyId);

            //付费的客户公司
            self.CompanyName = ko.observable(entity.CompanyName);
            self.CompanyName.subscribe(function (oldValue) {
                //todo
            }, self.CompanyName, "beforeChange");
            self.CompanyName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CompanyName);

            //部门编码
            self.OrganizationCode = ko.observable(entity.OrganizationCode);
            self.OrganizationCode.subscribe(function (oldValue) {
                //todo
            }, self.OrganizationCode, "beforeChange");
            self.OrganizationCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.OrganizationCode);

            //部门名称
            self.OrganizationName = ko.observable(entity.OrganizationName);
            self.OrganizationName.subscribe(function (oldValue) {
                //todo
            }, self.OrganizationName, "beforeChange");
            self.OrganizationName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.OrganizationName);

            //审批意见
            self.ApproveComments = ko.observable(entity.ApproveComments);
            self.ApproveComments.subscribe(function (oldValue) {
                //todo
            }, self.ApproveComments, "beforeChange");
            self.ApproveComments.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ApproveComments);

            //审批流水号
            self.ApproveNoteEntry = ko.observable(entity.ApproveNoteEntry);
            self.ApproveNoteEntry.subscribe(function (oldValue) {
                //todo
            }, self.ApproveNoteEntry, "beforeChange");
            self.ApproveNoteEntry.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ApproveNoteEntry);

            //备注
            self.Remarks = ko.observable(entity.Remarks);
            self.Remarks.subscribe(function (oldValue) {
                //todo
            }, self.Remarks, "beforeChange");
            self.Remarks.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Remarks);

            //审批次数
            self.ApprovalCount = ko.observable(entity.ApprovalCount);
            self.ApprovalCount.subscribe(function (oldValue) {
                //todo
            }, self.ApprovalCount, "beforeChange");
            self.ApprovalCount.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ApprovalCount);

            //标记审批中
            self._IsApproving = ko.observable(entity._IsApproving);
            self._IsApproving.subscribe(function (oldValue) {
                //todo
            }, self._IsApproving, "beforeChange");
            self._IsApproving.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self._IsApproving);

            //支付方式
            self.PayType = ko.observable(entity.PayType);
            self.PayType.subscribe(function (oldValue) {
                //todo
            }, self.PayType, "beforeChange");
            self.PayType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PayType);

            //备用金账户
            self.IsPettyCash = ko.observable(entity.IsPettyCash);
            self.IsPettyCash.subscribe(function (oldValue) {
                //todo
            }, self.IsPettyCash, "beforeChange");
            self.IsPettyCash.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.IsPettyCash);

            //备用金来源账户编码
            self.PettyCashFromCode = ko.observable(entity.PettyCashFromCode);
            self.PettyCashFromCode.subscribe(function (oldValue) {
                //todo
            }, self.PettyCashFromCode, "beforeChange");
            self.PettyCashFromCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PettyCashFromCode);

            //备用金来源账户名称
            self.PettyCashFromName = ko.observable(entity.PettyCashFromName);
            self.PettyCashFromName.subscribe(function (oldValue) {
                //todo
            }, self.PettyCashFromName, "beforeChange");
            self.PettyCashFromName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PettyCashFromName);

            //备用金账户编码
            self.PettyCashCode = ko.observable(entity.PettyCashCode);
            self.PettyCashCode.subscribe(function (oldValue) {
                //todo
            }, self.PettyCashCode, "beforeChange");
            self.PettyCashCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PettyCashCode);

            //备用金账户名称
            self.PettyCashName = ko.observable(entity.PettyCashName);
            self.PettyCashName.subscribe(function (oldValue) {
                //todo
            }, self.PettyCashName, "beforeChange");
            self.PettyCashName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PettyCashName);

            //最终状态
            self.FinalState = ko.observable(entity.FinalState);
            self.FinalState.subscribe(function (oldValue) {
                //todo
            }, self.FinalState, "beforeChange");
            self.FinalState.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.FinalState);

            //预计还款时间
            self.BackDate = ko.observable(entity.BackDate);
            self.BackDate.subscribe(function (oldValue) {
                //todo
            }, self.BackDate, "beforeChange");
            self.BackDate.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BackDate);

            //费用类型Code
            self.CostTypeCode = ko.observable(entity.CostTypeCode);
            self.CostTypeCode.subscribe(function (oldValue) {
                //todo
            }, self.CostTypeCode, "beforeChange");
            self.CostTypeCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CostTypeCode);

            //费用类型名称
            self.CostTypeName = ko.observable(entity.CostTypeName);
            self.CostTypeName.subscribe(function (oldValue) {
                //todo
            }, self.CostTypeName, "beforeChange");
            self.CostTypeName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CostTypeName);

            //所属公司Id
            self.InvCompanyId = ko.observable(entity.InvCompanyId);
            self.InvCompanyId.subscribe(function (oldValue) {
                //todo
            }, self.InvCompanyId, "beforeChange");
            self.InvCompanyId.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.InvCompanyId);

            //所属公司
            self.InvCompanyName = ko.observable(entity.InvCompanyName);
            self.InvCompanyName.subscribe(function (oldValue) {
                //todo
            }, self.InvCompanyName, "beforeChange");
            self.InvCompanyName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.InvCompanyName);

            //所属部门Id
            self.InvOrganizationCode = ko.observable(entity.InvOrganizationCode);
            self.InvOrganizationCode.subscribe(function (oldValue) {
                //todo
            }, self.InvOrganizationCode, "beforeChange");
            self.InvOrganizationCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.InvOrganizationCode);

            //所属部门名称
            self.InvOrganizationName = ko.observable(entity.InvOrganizationName);
            self.InvOrganizationName.subscribe(function (oldValue) {
                //todo
            }, self.InvOrganizationName, "beforeChange");
            self.InvOrganizationName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.InvOrganizationName);

            //未清金额
            self.OpenAmount = ko.observable(entity.OpenAmount);
            self.OpenAmount.subscribe(function (oldValue) {
                //todo
            }, self.OpenAmount, "beforeChange");
            self.OpenAmount.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.OpenAmount);

            //金额
            self.Amount = ko.observable(entity.Amount);
            self.Amount.subscribe(function (oldValue) {
                //todo
            }, self.Amount, "beforeChange");
            self.Amount.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Amount);

            //基础单据类型
            self.BaseType = ko.observable(entity.BaseType);
            self.BaseType.subscribe(function (oldValue) {
                //todo
            }, self.BaseType, "beforeChange");
            self.BaseType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BaseType);

            //基础单据
            self.BaseEntry = ko.observable(entity.BaseEntry);
            self.BaseEntry.subscribe(function (oldValue) {
                //todo
            }, self.BaseEntry, "beforeChange");
            self.BaseEntry.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BaseEntry);

            //支付方式
            self.PaymentType = ko.observable(entity.PaymentType);
            self.PaymentType.subscribe(function (oldValue) {
                //todo
            }, self.PaymentType, "beforeChange");
            self.PaymentType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PaymentType);

            //凭证号
            self.VoucherNo = ko.observable(entity.VoucherNo);
            self.VoucherNo.subscribe(function (oldValue) {
                //todo
            }, self.VoucherNo, "beforeChange");
            self.VoucherNo.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.VoucherNo);

            //受理银行
            self.BankCode = ko.observable(entity.BankCode);
            self.BankCode.subscribe(function (oldValue) {
                //todo
            }, self.BankCode, "beforeChange");
            self.BankCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BankCode);

            //受理银行
            self.BankName = ko.observable(entity.BankName);
            self.BankName.subscribe(function (oldValue) {
                //todo
            }, self.BankName, "beforeChange");
            self.BankName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BankName);

            //银行账户
            self.BankAccount = ko.observable(entity.BankAccount);
            self.BankAccount.subscribe(function (oldValue) {
                //todo
            }, self.BankAccount, "beforeChange");
            self.BankAccount.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BankAccount);

            //手续费币种
            self.CommiessionCurrency = ko.observable(entity.CommiessionCurrency);
            self.CommiessionCurrency.subscribe(function (oldValue) {
                //todo
            }, self.CommiessionCurrency, "beforeChange");
            self.CommiessionCurrency.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CommiessionCurrency);

            //手续费
            self.Commiession = ko.observable(entity.Commiession);
            self.Commiession.subscribe(function (oldValue) {
                //todo
            }, self.Commiession, "beforeChange");
            self.Commiession.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Commiession);

            //支付水单
            self.Attachments = ko.observable(entity.Attachments);
            self.Attachments.subscribe(function (oldValue) {
                //todo
            }, self.Attachments, "beforeChange");
            self.Attachments.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Attachments);

            //单据还款状态
            self.ItemStatus = ko.observable(entity.ItemStatus);
            self.ItemStatus.subscribe(function (oldValue) {
                //todo
            }, self.ItemStatus, "beforeChange");
            self.ItemStatus.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ItemStatus);

            //付款日期
            self.PayDate = ko.observable(entity.PayDate);
            self.PayDate.subscribe(function (oldValue) {
                //todo
            }, self.PayDate, "beforeChange");
            self.PayDate.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PayDate);

            //是否记账
            self.IsJE = ko.observable(entity.IsJE);
            self.IsJE.subscribe(function (oldValue) {
                //todo
            }, self.IsJE, "beforeChange");
            self.IsJE.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.IsJE);

            //财务凭证号
            self.JournalEntry = ko.observable(entity.JournalEntry);
            self.JournalEntry.subscribe(function (oldValue) {
                //todo
            }, self.JournalEntry, "beforeChange");
            self.JournalEntry.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.JournalEntry);

            //是否记账
            self.WriteoffAco = ko.observable(entity.WriteoffAco);
            self.WriteoffAco.subscribe(function (oldValue) {
                //todo
            }, self.WriteoffAco, "beforeChange");
            self.WriteoffAco.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.WriteoffAco);
            //UI状态
            self.UIStatus = ko.observable(entity.UIStatus);
            self.UIStatus.subscribe(function (oldValue) {
                //todo
            }, self.UIStatus, "beforeChange");
            self.UIStatus.subscribe(function (newValue) {
                if (newValue === "Original") {
                    self.Status(false);
                    myModel.Status(false);
                }
                else {
                    self.Status(true);
                    myModel.Status(true);
                }
            }, self.UIStatus);

            /***************************************************************************/

            /***************************************************************************/
        };

    }
    return entityModel;
});
