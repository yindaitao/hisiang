using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 员工主数据
    /// </summary>
    public interface IEmployee : IBusinessObjectBase , IMasterData
    {
        #region properties
        
        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String  Creator { get; set; }
        
        /// <summary>
        /// 更新人名称
        /// </summary>
        System.String  Updator { get; set; }
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyName { get; set; }
        
        /// <summary>
        /// 用户编码
        /// </summary>
        System.Int32?  UserId { get; set; }
        
        /// <summary>
        /// 用户编码名称
        /// </summary>
        System.String  UserName { get; set; }
        
        /// <summary>
        /// 工号
        /// </summary>
        System.String  EmployeeId { get; set; }
        
        /// <summary>
        /// 姓名
        /// </summary>
        System.String  EmployeeName { get; set; }
        
        /// <summary>
        /// 英文名
        /// </summary>
        System.String  ForeignName { get; set; }
        
        /// <summary>
        /// 钉钉UserID
        /// </summary>
        System.String  DingDingId { get; set; }
        
        /// <summary>
        /// 移动电话1
        /// </summary>
        System.String  Mobile1 { get; set; }
        
        /// <summary>
        /// 移动电话2
        /// </summary>
        System.String  Mobile2 { get; set; }
        
        /// <summary>
        /// 微信1
        /// </summary>
        System.String  WeChat1 { get; set; }
        
        /// <summary>
        /// 微信2
        /// </summary>
        System.String  WeChat2 { get; set; }
        
        /// <summary>
        /// QQ1
        /// </summary>
        System.String  QQ1 { get; set; }
        
        /// <summary>
        /// QQ2
        /// </summary>
        System.String  QQ2 { get; set; }
        
        /// <summary>
        /// 个人邮箱
        /// </summary>
        System.String  Email { get; set; }
        
        /// <summary>
        /// 国籍
        /// </summary>
        System.String  Country { get; set; }
        
        /// <summary>
        /// 性别
        /// </summary>
        Enumerator.emSex?  Sex { get; set; }
        
        /// <summary>
        /// 证件类型
        /// </summary>
        System.String  CardType { get; set; }
        
        /// <summary>
        /// 证件号码
        /// </summary>
        System.String  IdentityId { get; set; }
        
        /// <summary>
        /// 证件有效期
        /// </summary>
        System.DateTime?  CardValidDate { get; set; }
        
        /// <summary>
        /// 证件附件
        /// </summary>
        System.String  CardAttachment { get; set; }
        
        /// <summary>
        /// 户口性质
        /// </summary>
        Enumerator.emRegistStatus?  RegistStatus { get; set; }
        
        /// <summary>
        /// 户口所在地
        /// </summary>
        System.String  RegisterAddress { get; set; }
        
        /// <summary>
        /// 住址
        /// </summary>
        System.String  Address { get; set; }
        
        /// <summary>
        /// 出生地
        /// </summary>
        System.String  NativePlace { get; set; }
        
        /// <summary>
        /// 生育状况
        /// </summary>
        Enumerator.emYesOrNo?  ProCreativeStatus { get; set; }
        
        /// <summary>
        /// 出生日期
        /// </summary>
        System.DateTime?  Birthday { get; set; }
        
        /// <summary>
        /// 年龄
        /// </summary>
        System.Int32?  Age { get; set; }
        
        /// <summary>
        /// 血型
        /// </summary>
        System.String  BloodType { get; set; }
        
        /// <summary>
        /// 民族
        /// </summary>
        System.String  Nation { get; set; }
        
        /// <summary>
        /// 是否私人记账
        /// </summary>
        Enumerator.emYesOrNo  PrivateRequest { get; set; }
        
        /// <summary>
        /// 挂账用户编码
        /// </summary>
        System.String  BelongToUserId { get; set; }
        
        /// <summary>
        /// 用户编码名称
        /// </summary>
        System.String  BelongToUserName { get; set; }
        
        /// <summary>
        /// 婚姻状况
        /// </summary>
        Enumerator.emMaritalStatus?  MaritalStatus { get; set; }
        
        /// <summary>
        /// 紧急联系人
        /// </summary>
        System.String  EmergencyContact { get; set; }
        
        /// <summary>
        /// 紧急联系人电话
        /// </summary>
        System.String  EmergencyPhone { get; set; }
        
        /// <summary>
        /// 招聘渠道
        /// </summary>
        System.String  RecruitChannel { get; set; }
        
        /// <summary>
        /// 加班计薪项
        /// </summary>
        System.Int32  OvertimePayItem { get; set; }
        
        /// <summary>
        /// 政治面貌
        /// </summary>
        System.String  PoliticalStatus { get; set; }
        
        /// <summary>
        /// 入党时间
        /// </summary>
        System.DateTime?  PartyDate { get; set; }
        
        /// <summary>
        /// 存档机构
        /// </summary>
        System.String  Archive { get; set; }
        
        /// <summary>
        /// 居住证城市
        /// </summary>
        System.String  ResidentCity { get; set; }
        
        /// <summary>
        /// 居住证办理日期
        /// </summary>
        System.DateTime?  ResidentStartDate { get; set; }
        
        /// <summary>
        /// 居住证截止日期
        /// </summary>
        System.DateTime?  ResidentEndDate { get; set; }
        
        /// <summary>
        /// 有无违法乱纪行为
        /// </summary>
        System.String  Illegality { get; set; }
        
        /// <summary>
        /// 有无重大病史
        /// </summary>
        System.String  Hisstory { get; set; }
        
        /// <summary>
        /// 是否残疾烈属孤老
        /// </summary>
        System.String  SpecialBody { get; set; }
        
        /// <summary>
        /// 残疾烈属孤老证附件
        /// </summary>
        System.String  SpecialBodyAttachment { get; set; }
        
        /// <summary>
        /// 职位申请表
        /// </summary>
        Enumerator.emYesOrNo?  isJobTable { get; set; }
        
        /// <summary>
        /// 职位申请表附件
        /// </summary>
        System.String  JobTitleAttachment { get; set; }
        
        /// <summary>
        /// 转正表
        /// </summary>
        Enumerator.emYesOrNo  isRecruit { get; set; }
        
        /// <summary>
        /// 转正表附件
        /// </summary>
        System.String  RecruitAttachment { get; set; }
        
        /// <summary>
        /// 背景调查表
        /// </summary>
        Enumerator.emYesOrNo?  isCheck { get; set; }
        
        /// <summary>
        /// 背景调查表附件
        /// </summary>
        System.String  CheckAttachment { get; set; }
        
        /// <summary>
        /// 保密协议
        /// </summary>
        Enumerator.emYesOrNo?  isSecrecy { get; set; }
        
        /// <summary>
        /// 保密协议附件
        /// </summary>
        System.String  SecrecyAttachment { get; set; }
        
        /// <summary>
        /// 员工资料表
        /// </summary>
        Enumerator.emYesOrNo?  isData { get; set; }
        
        /// <summary>
        /// 员工资料表附件
        /// </summary>
        System.String  DataAttachment { get; set; }
        
        /// <summary>
        /// 体检证明
        /// </summary>
        Enumerator.emYesOrNo?  isPhysical { get; set; }
        
        /// <summary>
        /// 体检证明附件
        /// </summary>
        System.String  PhysicalAttachment { get; set; }
        
        /// <summary>
        /// 员工状态
        /// </summary>
        Enumerator.emEmployeeStatus  EmployeeStatus { get; set; }
        
        /// <summary>
        /// 入职日期
        /// </summary>
        System.DateTime?  StartDate { get; set; }
        
        /// <summary>
        /// 离职日期
        /// </summary>
        System.DateTime?  TermDate { get; set; }
        
        /// <summary>
        /// 离职原因
        /// </summary>
        System.String  TermReason { get; set; }
        
        /// <summary>
        /// 试用周期
        /// </summary>
        System.String  TrialPeriod { get; set; }
        
        /// <summary>
        /// 转证日期
        /// </summary>
        System.DateTime?  OfficalStartDate { get; set; }
        
        /// <summary>
        /// 角色/岗位
        /// </summary>
        System.String  RoleId { get; set; }
        
        /// <summary>
        /// 岗位
        /// </summary>
        System.String  JobTitle { get; set; }
        
        /// <summary>
        /// 岗位(手填)
        /// </summary>
        System.String  WriteJobTitle { get; set; }
        
        /// <summary>
        /// 工作邮箱
        /// </summary>
        System.String  OfficeEmail { get; set; }
        
        /// <summary>
        /// 固定电话
        /// </summary>
        System.String  Phone { get; set; }
        
        /// <summary>
        /// 聘用形式
        /// </summary>
        Enumerator.emEmployType?  EmployType { get; set; }
        
        /// <summary>
        /// 司龄
        /// </summary>
        System.Int32?  ComapnyAge { get; set; }
        
        /// <summary>
        /// 办公地点
        /// </summary>
        System.String  OfficeLocation { get; set; }
        
        /// <summary>
        /// 工龄
        /// </summary>
        System.Int32?  WorkingAge { get; set; }
        
        /// <summary>
        /// 所属公司Id
        /// </summary>
        System.String  InvCompanyId { get; set; }
        
        /// <summary>
        /// 记账公司
        /// </summary>
        System.String  InvCompanyName { get; set; }
        
        /// <summary>
        /// 部门代码
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  OrganizationName { get; set; }
        
        /// <summary>
        /// 首次参加工作时间
        /// </summary>
        System.DateTime?  FirstWorkTime { get; set; }
        
        /// <summary>
        /// 汇报对象
        /// </summary>
        System.String  SuperiorId { get; set; }
        
        /// <summary>
        /// 汇报对象
        /// </summary>
        System.String  SuperiorName { get; set; }
        
        /// <summary>
        /// 开户行
        /// </summary>
        System.String  BankName { get; set; }
        
        /// <summary>
        /// 卡号
        /// </summary>
        System.String  BankCard { get; set; }
        
        /// <summary>
        /// 银行卡附件
        /// </summary>
        System.String  BankCardAttachment { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 教育经历集合
        /// </summary>
        IEmployeeEduLines EmployeeEduLines { get; }
		
        /// <summary>
        /// 工作经历集合
        /// </summary>
        IEmployeeWorkingLines EmployeeWorkingLines { get; }
		
        /// <summary>
        /// 薪资情况集合
        /// </summary>
        IEmployeeSalarys EmployeeSalarys { get; }
		
        /// <summary>
        /// 薪资变动日志集合
        /// </summary>
        IEmployeeSalaryChangeLogs EmployeeSalaryChangeLogs { get; }
		
        #endregion
    }
}