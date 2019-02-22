using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 权限
    /// </summary>
    public interface IAuthorization : IBusinessObjectBase , IMasterData
    {
        #region properties
        
        /// <summary>
        /// 编码
        /// </summary>
        System.Int32  UniqueId { get; set; }
        
        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String  Creator { get; set; }
        
        /// <summary>
        /// 更新人名称
        /// </summary>
        System.String  Updator { get; set; }
        
        /// <summary>
        /// 用户ID
        /// </summary>
        System.Int32  UserId { get; set; }
        
        /// <summary>
        /// 权限类型
        /// </summary>
        MagicBoxEnumerator.emAuthType  AuthorizationType { get; set; }
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  AuthorizationCode { get; set; }
        
        /// <summary>
        /// 是否可见
        /// </summary>
        MagicBoxEnumerator.emYesOrNo  isVisible { get; set; }
        
        /// <summary>
        /// 添加
        /// </summary>
        MagicBoxEnumerator.emYesOrNo  isNew { get; set; }
        
        /// <summary>
        /// 删除
        /// </summary>
        MagicBoxEnumerator.emYesOrNo  isDelete { get; set; }
        
        /// <summary>
        /// 修改
        /// </summary>
        MagicBoxEnumerator.emYesOrNo  isModify { get; set; }
        
        /// <summary>
        /// 查找
        /// </summary>
        MagicBoxEnumerator.emYesOrNo  isSearch { get; set; }
        
        /// <summary>
        /// 打印
        /// </summary>
        MagicBoxEnumerator.emYesOrNo  isPrint { get; set; }
        
        /// <summary>
        /// 导出
        /// </summary>
        MagicBoxEnumerator.emYesOrNo  isExport { get; set; }
        
        /// <summary>
        /// 导入
        /// </summary>
        MagicBoxEnumerator.emYesOrNo  isImport { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}