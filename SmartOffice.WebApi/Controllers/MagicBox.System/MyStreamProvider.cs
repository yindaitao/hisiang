using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Threading.Tasks;
using System.Web;

namespace MagicBox.Controllers
{
    /// <summary>
    /// 文件处理器
    /// </summary>
    public class MyStreamProvider : MultipartFormDataStreamProvider
    {
        public string FilePath { get; set; }
        /// <summary>
        /// 文件名
        /// </summary>
        public string FileName { get; set; }
        /// <summary>
        /// 原文件名
        /// </summary>
        public string OldFileName { get; set; }
        /// <summary>
        /// 扩展名
        /// </summary>
        public string Extension { get; set; }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="uploadPath"></param>
        public MyStreamProvider(string uploadPath) : base(uploadPath)
        {
            if (Directory.Exists(uploadPath) == false) Directory.CreateDirectory(uploadPath);
            FilePath = uploadPath;
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="headers"></param>
        /// <returns></returns>
        public override string GetLocalFileName(HttpContentHeaders headers)
        {
            //扩展名
            Extension = Path.GetExtension(headers.ContentDisposition.FileName.Replace("\"", string.Empty));
            //客户端文件全名
            var fileFullName = RootPath + headers.ContentDisposition.FileName.Replace("\"", string.Empty);
            //原文件名
            OldFileName = fileFullName.Substring(fileFullName.LastIndexOf("\\") + 1);
            //新文件名
            FileName = Guid.NewGuid().ToString("N").ToUpper() + "-" + DateTime.Now.ToString("yyyyMMddHHmmssfff") + Extension;//新名称
            return FileName;
        }
    }

    /// <summary>
    /// 不更新文件名处理器
    /// </summary>
    public class MyStreamOldFileProvider : MultipartFormDataStreamProvider
    {
        public string FilePath { get; set; }

        /// <summary>
        /// 原文件名
        /// </summary>
        public string OldFileName { get; set; }
        /// <summary>
        /// 扩展名
        /// </summary>
        public string Extension { get; set; }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="uploadPath"></param>
        public MyStreamOldFileProvider(string uploadPath) : base(uploadPath)
        {
            if (Directory.Exists(uploadPath) == false) Directory.CreateDirectory(uploadPath);
            FilePath = uploadPath;
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="headers"></param>
        /// <returns></returns>
        public override string GetLocalFileName(HttpContentHeaders headers)
        {
            //扩展名
            Extension = Path.GetExtension(headers.ContentDisposition.FileName.Replace("\"", string.Empty));
            //客户端文件全名
            var fileFullName = RootPath + "\\" + headers.ContentDisposition.FileName.Replace("\"", string.Empty);
            //原文件名
            OldFileName = fileFullName.Substring(fileFullName.LastIndexOf("\\") + 1);
            return OldFileName;
        }
    }

    public class myMultipartFormDataStreamProvider : MultipartFormDataStreamProvider
    {
        public string FilePath { get; set; }
        /// <summary>
        /// 文件名
        /// </summary>
        public string FileName { get; set; }
        /// <summary>
        /// 原文件名
        /// </summary>
        public string OldFileName { get; set; }
        /// <summary>
        /// 扩展名
        /// </summary>
        public string Extension { get; set; }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="uploadPath"></param>
        public myMultipartFormDataStreamProvider(string uploadPath) : base(uploadPath)
        {
            FilePath = uploadPath;
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="headers"></param>
        /// <returns></returns>
        public override string GetLocalFileName(HttpContentHeaders headers)
        {
            //扩展名
            Extension = Path.GetExtension(headers.ContentDisposition.FileName.Replace("\"", string.Empty));
            //客户端文件全名
            var fileFullName = headers.ContentDisposition.FileName.Replace("\"", string.Empty);
            //原文件名
            OldFileName = fileFullName;
            //新文件名
            FileName = Guid.NewGuid().ToString("N").ToUpper() + "-" + DateTime.Now.ToString("yyyyMMddHHmmssfff") + Extension;//新名称
            return FileName;
        }
    }

    /// <summary>
    /// 文件处理器
    /// </summary>
    public class MyMultipartFileData : MultipartFileData
    {
        /// <summary>
        /// 原文件名
        /// </summary>
        public string OldFileName { get; set; }
        public MyMultipartFileData(HttpContentHeaders Headers, string LocalFileName) : base(Headers, LocalFileName)
        {
            //客户端文件全名
            var fileFullName = Headers.ContentDisposition.FileName.Replace("\"", string.Empty);
            //原文件名
            OldFileName = fileFullName.Substring(fileFullName.LastIndexOf("\\") + 1);
        }

    }

}