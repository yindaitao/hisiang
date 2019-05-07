using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 费用报销申请明细
    /// </summary>
    public interface IRepaymentBorrowDetailLine : IBusinessObjectBase , ISimple
    {
        #region properties
        
        /// <summary>
        /// 单据编号
        /// </summary>
        System.Int32  DocEntry { get; set; }
        
        /// <summary>
        /// 行号
        /// </summary>
        System.Int32  LineNum { get; set; }
        
        /// <summary>
        /// 顺序号
        /// </summary>
        System.Int32  VisibleOrder { get; set; }
        
        /// <summary>
        /// 行状态
        /// </summary>
        Enumerator.emLineStatus  LineStatus { get; set; }
        
        /// <summary>
        /// 关闭
        /// </summary>
        Enumerator.emYesOrNo  Closed { get; set; }
        
        /// <summary>
        /// 取消
        /// </summary>
        Enumerator.emYesOrNo  Canceled { get; set; }
        
        /// <summary>
        /// 明细单据编号
        /// </summary>
        System.Int32?  ADocEntry { get; set; }
        
        /// <summary>
        /// 明细单据行号
        /// </summary>
        System.Int32?  ALineNum { get; set; }
        
        /// <summary>
        /// 报销单单据日期
        /// </summary>
        System.DateTime?  BCreateDate { get; set; }
        
        /// <summary>
        /// 明细偿还金额
        /// </summary>
        System.Decimal  ARepaymentAmount { get; set; }
        
        /// <summary>
        /// 报销单单号
        /// </summary>
        System.Int32?  BDocEntry { get; set; }
        
        
        /// <summary>
        /// 报销单单据类型
        /// </summary>
        System.String  BObjType { get; set; }
        
        /// <summary>
        /// 报销单单据类型名称
        /// </summary>
        System.String  BObjTypeName { get; set; }
        
        /// <summary>
        /// 最终状态
        /// </summary>
        Enumerator.emFinalState  BFinalState { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}