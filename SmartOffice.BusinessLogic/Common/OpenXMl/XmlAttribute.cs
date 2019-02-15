using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace OfficeOpenXMLTest
{
    public class XmlAttribute
    {
        //列名
        private string name;
        //描述
        private string description;
        //列类型
        private string dbType;
        //默认值
        private string defaultValue;
        //Excel 引用列
        private string excelIndex;
        //Excel 上一引用列
        private string prevExcelIndex;
        //分隔符
        private string separator;
        //取分隔符中第几个值
        private string separatorIndex;
        //是否包含外键
        private string convert;
        //外键值
        private string convertValue;
        //是否为空
        private string isNoNull;
        //结束标签
        private string childEnd;
        public string Name
        {
            get
            {
                return name;
            }

            set
            {
                name = value;
            }
        }

        public string Description
        {
            get
            {
                return description;
            }

            set
            {
                description = value;
            }
        }

        public string DbType
        {
            get
            {
                return dbType;
            }

            set
            {
                dbType = value;
            }
        }

        public string DefaultValue
        {
            get
            {
                return defaultValue;
            }

            set
            {
                defaultValue = value;
            }
        }

        public string ExcelIndex
        {
            get
            {
                return excelIndex;
            }

            set
            {
                excelIndex = value;
            }
        }

        public string Separator
        {
            get
            {
                return separator;
            }

            set
            {
                separator = value;
            }
        }

        public string SeparatorIndex
        {
            get
            {
                return separatorIndex;
            }

            set
            {
                separatorIndex = value;
            }
        }

        public string Convert
        {
            get
            {
                return convert;
            }

            set
            {
                convert = value;
            }
        }

        public string ConvertValue
        {
            get
            {
                return convertValue;
            }

            set
            {
                convertValue = value;
            }
        }

        public string IsNoNull
        {
            get
            {
                return isNoNull;
            }

            set
            {
                isNoNull = value;
            }
        }

        public string PrevExcelIndex
        {
            get
            {
                return prevExcelIndex;
            }

            set
            {
                prevExcelIndex = value;
            }
        }

        public string ChildEnd
        {
            get
            {
                return childEnd;
            }

            set
            {
                childEnd = value;
            }
        }
    }
}
