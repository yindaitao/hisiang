using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 开户行
    /// </summary>
    public interface IAccountBank : IBusinessObjectBase , ISimple
    {
        #region properties
        
        /// <summary>
        /// 银行名称
        /// </summary>
        System.String  Bankname { get; set; }
        
        /// <summary>
        /// 联行号
        /// </summary>
        System.String  Associatedbanknumber { get; set; }
        
        /// <summary>
        /// 省
        /// </summary>
        System.String  Province { get; set; }
        
        /// <summary>
        /// 市
        /// </summary>
        System.String  City { get; set; }
        
        /// <summary>
        /// 银行类型
        /// </summary>
        System.String  Banktype { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}