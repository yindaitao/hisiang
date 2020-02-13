using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 打印报表
    /// </summary>
    public interface IPrintReport : IBusinessObjectBase , IMasterData
    {
        #region properties
        
        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String  Creator { get; set; }
        
        /// <summary>
        /// 更新人名称
        /// </summary>
        System.String  Updator { get; set; }
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyName { get; set; }
        
        /// <summary>
        /// 报表类型
        /// </summary>
        MagicBoxEnumerator.emReportType  ReportType { get; set; }
        
        /// <summary>
        /// 报表Id
        /// </summary>
        System.String  ReportId { get; set; }
        
        /// <summary>
        /// 单据类型
        /// </summary>
        System.String  DocType { get; set; }
        
        /// <summary>
        /// 单据描述
        /// </summary>
        System.String  DocTypeName { get; set; }
        
        /// <summary>
        /// 单据描述
        /// </summary>
        System.String  DocDscr { get; set; }
        
        /// <summary>
        /// 报表SQL
        /// </summary>
        System.String  ReportSQL { get; set; }
        
        /// <summary>
        /// 文件名
        /// </summary>
        System.String  ReportPath { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}