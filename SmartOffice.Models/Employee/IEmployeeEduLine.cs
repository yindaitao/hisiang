using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 教育经历
    /// </summary>
    public interface IEmployeeEduLine : IBusinessObjectBase , IMasterDataLine
    {
        #region properties

        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String CompanyId { get; set; }

        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String CompanyName { get; set; }

        /// <summary>
        /// 工号
        /// </summary>
        System.String  EmployeeId { get; set; }
        
        /// <summary>
        /// 专业
        /// </summary>
        System.String  StudyWay { get; set; }
        
        /// <summary>
        /// 毕业院校
        /// </summary>
        System.String  College { get; set; }
        
        /// <summary>
        /// 学历
        /// </summary>
        System.String  Academic { get; set; }
        
        /// <summary>
        /// 学历号码
        /// </summary>
        System.String  AcademicId { get; set; }
        
        /// <summary>
        /// 证书
        /// </summary>
        System.String  Certificate { get; set; }
        
        /// <summary>
        /// 证书附件
        /// </summary>
        System.String  CertificateAttachment { get; set; }
        
        /// <summary>
        /// 学历类型
        /// </summary>
        System.String  AcademicType { get; set; }
        
        /// <summary>
        /// 入学时间
        /// </summary>
        System.DateTime?  StartDate { get; set; }
        
        /// <summary>
        /// 毕业时间
        /// </summary>
        System.DateTime?  EndDate { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}