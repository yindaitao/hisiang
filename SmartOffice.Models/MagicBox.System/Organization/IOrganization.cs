using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 组织架构
    /// </summary>
    public interface IOrganization : IBusinessObjectBase , IMasterData
    {
        #region properties
        
        /// <summary>
        /// 显示顺序
        /// </summary>
        System.Int32?  VisOrder { get; set; }
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  Name { get; set; }

        /// <summary>
        /// 类型
        /// </summary>
        MagicBoxEnumerator.emOrganizationType OrganizationType { get; set; }
        /// <summary>
        /// 上级编码
        /// </summary>
        System.String ParentCode { get; set; }

        System.String ParentName { get; set; }

        /// <summary>
        /// 公司编码
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 公司名称
        /// </summary>
        System.String  CompanyName { get; set; }
        

        #endregion
        #region Collection
		
        #endregion
    }
}