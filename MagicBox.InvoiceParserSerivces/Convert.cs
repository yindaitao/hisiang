using iTextSharp.text.pdf;
using Spire.Pdf;
using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Imaging;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.InvoiceParserSerivces
{
    public class ConvertEx
    {
        #region base64 Converter
        /// <summary>
        /// base64 转 Image
        /// </summary>
        /// <param name="base64"></param>
        public static void Base64ToImage(string base64, string fileName)
        {
            base64 = base64.Replace("data:image/png;base64,", "").Replace("data:image/jgp;base64,", "").Replace("data:image/jpg;base64,", "").Replace("data:image/jpeg;base64,", "");//将base64头部信息替换
            byte[] bytes = Convert.FromBase64String(base64);
            MemoryStream memStream = new MemoryStream(bytes);
            Image mImage = Image.FromStream(memStream);
            Bitmap bp = new Bitmap(mImage);
            bp.Save(fileName, ImageFormat.Jpeg);//注意保存路径
        }

        /// <summary>
        /// 获取Image图片格式
        /// </summary>
        /// <param name="_img"></param>
        /// <param name="format"></param>
        /// <returns></returns>
        private static ImageFormat GetImageFormat(Image _img)
        {
            string format = string.Empty;
            if (_img.RawFormat.Equals(ImageFormat.Jpeg))
            {
                format = ".jpg";
                return ImageFormat.Jpeg;
            }
            if (_img.RawFormat.Equals(ImageFormat.Gif))
            {
                format = ".gif";
                return ImageFormat.Gif;
            }
            if (_img.RawFormat.Equals(ImageFormat.Png))
            {
                format = ".png";
                return ImageFormat.Png;
            }
            if (_img.RawFormat.Equals(ImageFormat.Bmp))
            {
                format = ".bmp";
                return ImageFormat.Bmp;
            }
            format = string.Empty;
            return null;
        }

        /// <summary>
        /// Image 转成 base64
        /// </summary>
        /// <param name="fileFullName"></param>
        public static string ImageToBase64(string fileFullName)
        {
            var base64String = string.Empty;
            using (var fs = new FileStream(fileFullName, FileMode.Open))
            {
                var img = Image.FromStream(fs);
                base64String = ImageToBase64(img);
            }
            return base64String;
        }


        public static String getFileBase64(String fileName)
        {
            var baser64 = string.Empty;
            using (FileStream filestream = new FileStream(fileName, FileMode.Open))
            {
                byte[] arr = new byte[filestream.Length];
                filestream.Read(arr, 0, (int)filestream.Length);
                baser64 = Convert.ToBase64String(arr);
                filestream.Close();
            }
            return baser64;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="img"></param>
        /// <returns></returns>
        public static String getFileBase64(Image img)
        {
            var base64String = string.Empty;
            var bmp = new Bitmap(img);
            using (MemoryStream ms = new MemoryStream())
            {
                bmp.Save(ms, ImageFormat.Png);
                byte[] arr = new byte[ms.Length];
                ms.Position = 0;
                ms.Read(arr, 0, (int)ms.Length);
                base64String = Convert.ToBase64String(arr);
            }
            return base64String;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="img"></param>
        /// <returns></returns>
        public static string ImageToBase64(Image img)
        {
            var base64String = string.Empty;
            var imgType = GetImageFormat(img);
            var bmp = new Bitmap(img);
            using (MemoryStream ms = new MemoryStream())
            {
                if (imgType == null || imgType == ImageFormat.Png)
                {
                    bmp.Save(ms, ImageFormat.Png);
                }
                if (imgType == ImageFormat.Jpeg)
                {
                    bmp.Save(ms, ImageFormat.Jpeg);
                }
                byte[] arr = new byte[ms.Length];
                ms.Position = 0;
                ms.Read(arr, 0, (int)ms.Length);
                base64String = Convert.ToBase64String(arr);
                if (imgType == null || imgType == ImageFormat.Png)
                {
                    base64String = "data:image/png;base64," + base64String;
                }
                if (imgType == ImageFormat.Jpeg)
                {
                    base64String = "data:image/jpeg;base64," + base64String;
                }
            }
            return base64String;
        }
        #endregion

        #region PDF to image

        /// <summary>
        /// PDF转图片
        /// </summary>
        /// <param name="pdfPath"></param>
        /// <param name="dpi"></param>
        /// <returns></returns>
        public static Image PDFToImage(string pdfPath)
        {
            PdfReader reader = new PdfReader(pdfPath);
            int iPageNum = reader.NumberOfPages; //文件页数
            reader.Close();

            Image bmp = null;
            if (iPageNum>=10)//免费版超过10页没法转换 
            {

            }
            else//不支持10页以上
            {
                //初始化一个PdfDocument类实例,并加载PDF文档
                var doc = new Spire.Pdf.PdfDocument();
                doc.LoadFromFile(pdfPath);

                //将PDF页转换成Bitmap图形
                bmp = doc.SaveAsImage(0);
            }
            

            return bmp;
        }

        /// <summary>
        /// PDF转图片
        /// </summary>
        /// <param name="pdfPath"></param>
        /// <param name="dpi"></param>
        /// <returns></returns>
        public static void PDFToImage(string pdfPath, string imagePath)
        {
            //初始化一个PdfDocument类实例,并加载PDF文档
            var doc = new Spire.Pdf.PdfDocument();
            doc.LoadFromFile(pdfPath);

            ////将PDF页转换成Bitmap图形
            //doc.SaveToFile(imagePath);

            // 遍历PDF每一页
            for (int i = 0; i < doc.Pages.Count; i++)
            {
                //将PDF页转换成Bitmap图形
                System.Drawing.Image bmp = doc.SaveAsImage(i);

                //将Bitmap图形保存为Png格式的图片
                string fileName = imagePath + string.Format("\\Page-{0}.png", i + 1);
                bmp.Save(fileName, System.Drawing.Imaging.ImageFormat.Png);
            }

        }


        #endregion
    }
}
