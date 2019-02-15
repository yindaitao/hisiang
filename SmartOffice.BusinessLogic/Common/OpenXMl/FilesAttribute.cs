using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace NewMediaOperationalPlatform.BusinessLogic
{
    public class FilesAttribute
    {
        //原文件名称
        private string oldFileName;
        //服务器文件名称
        private string newFileName;
        //文件类型
        private string fileType;
        //文件大小
        private string fileSize;
        //文件路径
        private string filePath;
        //业务类型
        private string businessType;
        public string OldFileName
        {
            get
            {
                return oldFileName;
            }

            set
            {
                oldFileName = value;
            }
        }

        public string NewFileName
        {
            get
            {
                return newFileName;
            }

            set
            {
                newFileName = value;
            }
        }

        public string FileType
        {
            get
            {
                return fileType;
            }

            set
            {
                fileType = value;
            }
        }

        public string FileSize
        {
            get
            {
                return fileSize;
            }

            set
            {
                fileSize = value;
            }
        }

        public string FilePath
        {
            get
            {
                return filePath;
            }

            set
            {
                filePath = value;
            }
        }

        public string BusinessType
        {
            get
            {
                return businessType;
            }

            set
            {
                businessType = value;
            }
        }
    }
}
