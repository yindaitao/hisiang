using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 分摊人员验证
    /// </summary>
    public interface IV_CheckUserInfoForDividing : IBusinessObjectBase , ISimple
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
        /// 公司编码
        /// </summary>
        System.String  companycode { get; set; }
        
        /// <summary>
        /// 公司名称
        /// </summary>
        System.String  companyname { get; set; }
        
        /// <summary>
        /// 部门编码
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// 用户主键
        /// </summary>
        System.String  UserId { get; set; }
        
        /// <summary>
        /// 用户名称
        /// </summary>
        System.String  UserName { get; set; }
        
        /// <summary>
        /// 数量
        /// </summary>
        System.String  count { get; set; }
        
        /// <summary>
        /// 分摊日期
        /// </summary>
        System.String  dtime { get; set; }
        
        /// <summary>
        /// 分摊金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}