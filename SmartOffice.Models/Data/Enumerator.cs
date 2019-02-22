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

        
    }
}

