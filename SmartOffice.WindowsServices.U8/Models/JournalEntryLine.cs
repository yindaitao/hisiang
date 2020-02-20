using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.WindowsServices.U8.Models
{
    public class JournalEntryLine
    {
        /// <summary>
        /// 凭证行号
        /// </summary>
        public int entry_id { get; set; }

        /// <summary>
        /// 科目编码
        /// </summary>
        public string account_code { get; set; }

        /// <summary>
        /// 摘要
        /// </summary>
        public string abstractName { get; set; }

        /// <summary>
        ///  本币借方发生额 	*与本币贷方发生额不能同时为空
        /// </summary>
        public decimal natural_debit_currency { get; set; }

        /// <summary>
        ///  本币贷方发生额   *与本币借方发生额不能同时为空
        /// </summary>
        public decimal natural_credit_currency { get; set; }

        #region auxiliary_accounting    辅助核算

        /// <summary>
        /// nvarchar(12)   部门* 科目有部门核算时不能为空
        /// </summary>
        public string dept_id { get; set; }



        /// <summary>
        /// nvarchar(8)    人员* 科目有个人核算时不能为空
        /// </summary>
        public string cperson_id { get; set; }


        /// <summary>
        /// nvarchar(20)   客户* 科目有客户核算时不能为空
        /// </summary>
        public string ccus_id { get; set; }



        /// <summary>
        /// nvarchar(12)   供应商* 科目有供应商核算时不能为空
        /// </summary>
        public string csup_id { get; set; }



        /// <summary>
        /// nvarchar(2)     项目大类* 科目有项目核算时不能为空
        /// </summary>
        public string item_class { get; set; }



        /// <summary>
        /// nvarchar(20)   项目档案* 科目有项目核算时不能为空
        /// </summary>
        public string citem_id { get; set; }




        /// <summary>
        /// operator  	nvarchar(20)   业务员
        /// </summary>
        public string SaleName { get; set; }
        #endregion

        #region detail 现金流明细
        public IList<JournalEntryLineCashFlow> cashFlows { get; set; }
        #endregion

        #region 科目备查簿
        public IList<JournalEntryLineStatement> Statements { get; set; }
        #endregion
    }
}
