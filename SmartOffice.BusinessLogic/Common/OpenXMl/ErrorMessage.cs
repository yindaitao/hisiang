using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FreightForwarderResourcePlanning.BusinessLogic.Common.OpenXMl
{
    public class ErrorMessage
    {
        private int excelCount;//总行数
        private int succeedCount;//成功行数
        private int defeatedCount;//失败行数
        private string message;//错误信息

        public int ExcelCount
        {
            get
            {
                return excelCount;
            }

            set
            {
                excelCount = value;
            }
        }

        public int SucceedCount
        {
            get
            {
                return succeedCount;
            }

            set
            {
                succeedCount = value;
            }
        }

        public int DefeatedCount
        {
            get
            {
                return defeatedCount;
            }

            set
            {
                defeatedCount = value;
            }
        }

        public string Message
        {
            get
            {
                return message;
            }

            set
            {
               message = value;
            }
        }
    }
}
