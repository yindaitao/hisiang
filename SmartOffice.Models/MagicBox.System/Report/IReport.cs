using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 报表
    /// </summary>
    public interface IReport : IBusinessObjectBase , IDocument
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
        /// 付费的客户公司Id
        /// </summary>
        System.String CompanyId { get; set; }

        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String CompanyName { get; set; }

        /// <summary>
        /// 报表名称
        /// </summary>
        System.String  ReportName { get; set; }
        
        /// <summary>
        /// 报表内容
        /// </summary>
        System.String  ReportContent { get; set; }

        /// <summary>
        /// 模板（格式）文件名称
        /// </summary>
        System.String TemplateName { get; set; }

        /// <summary>
        /// 模板（格式）文件
        /// </summary>
        System.String TemplateFilePath { get; set; }

        #endregion
        #region Collection

        /// <summary>
        /// 报表参数集合
        /// </summary>
        IReportParameters ReportParameters { get; }
		
        #endregion
    }
}