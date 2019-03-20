using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Common.Attribute;

namespace SmartOffice
{
    public class Enumerator : MagicBox.Core.Data.Enumerator
    {
        /// <summary>
        /// UI对象状态
        /// </summary>
        public enum emUIStatus
        {
            /// <summary>
            /// 原对象
            /// </summary>
            Original,
            /// <summary>
            /// 新对象
            /// </summary>
            New,
            /// <summary>
            /// 修改的对象
            /// </summary>
            Modify,
            /// <summary>
            /// 删除的对象
            /// </summary>
            Delete,
        }
        /// <summary>
        /// 菜单类型
        /// </summary>
        public enum emMenuType
        {
            
            [Value("S")]
            [Description("系统")]
            System,
            
            [Value("U")]
            [Description("自定义")]
            User,
            
        }
        
        /// <summary>
        /// 菜单数据类型
        /// </summary>
        public enum emMenuDataType
        {
            
            [Value("C")]
            [Description("集合菜单")]
            Collection,
            
            [Value("M")]
            [Description("功能菜单")]
            Menu,
            
            [Value("O")]
            [Description("单据对象")]
            Object,
            
            [Value("R")]
            [Description("报表")]
            Report,
            
        }
        /// <summary>
        /// 排序规则
        /// </summary>
        public enum SortType
        {

            [Value("A")]
            [Description("正序")]
            Ascending,

            [Value("D")]
            [Description("倒序")]
            Descending,

        }

        /// <summary>
        /// 请假类型
        /// </summary>
        public enum emLeaveType
        {

            [Value("A")]
            [Description("年假")]
            Annual,

            [Value("C")]
            [Description("事假")]
            Compassionate,

            [Value("S")]
            [Description("病假")]
            Sick,

            [Value("L")]
            [Description("调休")]
            Lieu,

            [Value("M")]
            [Description("产假")]
            Maternity,

            [Value("P")]
            [Description("陪产假")]
            Paternity,

            [Value("R")]
            [Description("婚假")]
            Marriage,

            [Value("O")]
            [Description("例假")]
            Official,

            [Value("F")]
            [Description("丧假")]
            Funeral,

            [Value("B")]
            [Description("哺乳假")]
            Breastfeeding,

        }
        /// <summary>
        /// 性别
        /// </summary>
        public enum emManOrWoman
        {

            [Value("M")]
            [Description("男")]
            Man,

            [Value("W")]
            [Description("女")]
            Woman,

        }
    }
}

