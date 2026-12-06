/**
 * Built-in Simplified Chinese dictionary for grok.com/dashboard.
 *
 * Add a line as: English<TAB>简体中文
 * Lines starting with # are comments. Matching is trimmed exact text,
 * then case-insensitive, then the regex patterns below.
 * Custom translations from the options page override these entries.
 */
(function (root) {
  "use strict";

  if (root.GrokZh && root.GrokZh.createLookup) return;

  const RAW = `
# Actions
Save	保存
Cancel	取消
Delete	删除
Close	关闭
Confirm	确认
Continue	继续
Back	返回
Next	下一步
Previous	上一步
Submit	提交
Apply	应用
Reset	重置
Refresh	刷新
Retry	重试
Edit	编辑
Remove	移除
Add	添加
Create	创建
Update	更新
Rename	重命名
Duplicate	复制一份
Share	分享
Manage	管理
Configure	配置
Connect	连接
Disconnect	断开连接
Enable	启用
Disable	停用
Upgrade	升级
Downgrade	降级
Copy	复制
Copied	已复制
Copied!	已复制！
Paste	粘贴
Cut	剪切
Select	选择
Search	搜索
Filter	筛选
Sort	排序
Export	导出
Import	导入
Download	下载
Upload	上传
Open	打开
View	查看
Details	详情
Done	完成
Finish	完成
Start	开始
Stop	停止
Pause	暂停
Resume	继续
Skip	跳过
Dismiss	关闭
Got it	知道了
Learn more	了解更多
View all	查看全部
See all	查看全部
See more	查看更多
Show more	显示更多
Show less	收起
Expand	展开
Collapse	折叠
Expand all	全部展开
Collapse all	全部折叠
More	更多
Less	更少
Actions	操作
Options	选项
More options	更多选项
More actions	更多操作
Open menu	打开菜单
Close menu	关闭菜单
Close dialog	关闭对话框
Main menu	主菜单
Toggle sidebar	切换侧栏
Help	帮助
Support	支持
Documentation	文档
Docs	文档
Feedback	反馈
Give feedback	提交反馈
Report a problem	报告问题
Contact support	联系支持
Contact sales	联系销售
Contact us	联系我们
Talk to sales	联系销售
Change	更改
Clear	清除
Clear all	全部清除
Apply changes	应用更改
Save changes	保存更改
Discard	放弃
Discard changes	放弃更改
Unsaved changes	未保存的更改
You have unsaved changes	你有未保存的更改
Changes saved	更改已保存
Saved	已保存
Saved successfully	保存成功
Could not save	无法保存
Couldn't save	无法保存
Saving	正在保存
Saving...	正在保存…
Loading	加载中
Loading...	加载中…
Please wait	请稍候
Working...	正在处理…
Updating...	正在更新…
Creating...	正在创建…
Sending...	正在发送…
Removing...	正在移除…
Try again	请重试
Please try again	请重试
Something went wrong	出了点问题
Something went wrong. Please try again.	出了点问题，请重试。
Network error	网络错误
Please check your connection	请检查网络连接
Permission denied	没有权限
You do not have permission	你没有权限
You don't have permission to do that	你没有执行此操作的权限
Admins only	仅管理员
Only admins can change this	仅管理员可更改此项
Only admins can modify	仅管理员可修改
Only admins can modify these settings	仅管理员可修改这些设置
Only admins can see this page	只有管理员可以查看此页面
Only billing admins can view this page	只有账单管理员可以查看此页面
Contact your admin	请联系管理员
Contact an admin	请联系管理员
You can't change this setting	你无法更改此设置
Required	必填
Optional	可选
Required field	必填项
None	无
All	全部
Any	任意
Yes	是
No	否
OK	确定
Okay	确定
On	开
Off	关
Enabled	已启用
Disabled	已停用
Turn on	开启
Turn off	关闭
Active	活跃
Inactive	未激活
Pending	待处理
Status	状态
Success	成功
Error	错误
Warning	警告
Info	信息
Note	注意
Beta	测试版
Preview	预览
Recommended	推荐
Popular	热门
Default	默认
Custom	自定义
Advanced	高级
General	常规
New	新
Selected	已选择
Select all	全选
Deselect	取消选择
Deselect all	取消全选
Bulk actions	批量操作
Rows per page	每页行数
Previous page	上一页
Next page	下一页
of	/
Results	结果
No results	无结果
No results found	未找到结果
Type to search	输入以搜索
Clear search	清除搜索
Search...	搜索…
Loading results	正在加载结果
Refresh data	刷新数据
Last updated	最近更新
Auto refresh	自动刷新
Copy to clipboard	复制到剪贴板
Copied to clipboard	已复制到剪贴板
Link copied	链接已复制
Copy link	复制链接
Copy value	复制值
Show	显示
Hide	隐藏
Reveal	显示
Show details	显示详情
Hide details	隐藏详情
Copy details	复制详情
Show password	显示密码
Hide password	隐藏密码
Not found	未找到
Page not found	找不到页面
Go back	返回
Go to dashboard	前往仪表盘
Unauthorized	未授权
Forbidden	禁止访问
Too many requests	请求过多
Service unavailable	服务不可用
Bad request	错误的请求
Internal error	内部错误
Unknown error	未知错误
Error code	错误代码
Request ID	请求 ID
Timestamp	时间戳
Session expired	会话已过期
Please sign in again	请重新登录
Unknown	未知
Other	其他

# Navigation and product areas
Dashboard	仪表盘
Home	首页
Overview	概览
Settings	设置
Account	账户
Profile	个人资料
Preferences	偏好设置
Notifications	通知
Security	安全
Privacy	隐私
Billing	账单
Usage	用量
Members	成员
Team	团队
Teams	团队版
Workspace	工作区
Organization	组织
Integrations	集成
Models	模型
Model	模型
Insights	洞察
Analytics	分析
Spending	支出
Automations	自动化
Cloud Agents	云端代理
Cloud Agent	云端代理
Audit log	审计日志
Audit Log	审计日志
Activity	动态
Recent activity	最近动态
Recent changes	最近更改
Get started	开始使用
Quick start	快速开始
Quickstart	快速开始
What's new	新功能
Changelog	更新日志
View docs	查看文档
Read the docs	阅读文档
View pricing	查看价格
See plans	查看方案
Compare plans	比较方案
Pricing	价格
Features	功能
Guides	指南
Examples	示例
Playground	实验场
Limits	限制
Quotas	配额
Projects	项目
Project	项目
Environment	环境
Secrets	机密
Tools	工具
Resources	资源
Marketplace	市场
Skills	技能
Plugins	插件
Rules	规则
Repositories	仓库
Repository	仓库
Files	文件
Logs	日志
Checks	检查
Reviews	审查
Findings	发现
Policies	策略
Policy	策略
Compliance	合规
Directory	目录
Groups	群组
Group	群组
People	人员
Inbox	收件箱
Alerts	提醒
Updates	更新
Reports	报告
Admin	管理员
Admins	管理员
Member	成员
Owner	所有者
Role	角色
Roles	角色
Permissions	权限
Scope	权限范围
Scopes	权限范围
Plan	方案
Plans	方案
Subscription	订阅
The X Subscription	X 订阅
Current plan	当前方案
Free plan	免费方案
Individual	个人
Personal	个人
Work	工作
Enterprise	企业版
Business	商业版
Premium	高级版
Standard	标准版
Super	超级版
Ultra	旗舰版
Pro	专业版
Pro+	专业版 +
Plus	Plus
Hobby	爱好者版
Free	免费
Trial	试用
Beta access	测试访问

# Account, profile, sessions
Account settings	账户设置
Profile settings	个人资料设置
General settings	常规设置
Advanced settings	高级设置
Notification settings	通知设置
Billing settings	账单设置
Team settings	团队设置
Workspace settings	工作区设置
User settings	用户设置
My settings	我的设置
Preferences	偏好设置
Appearance	外观
Theme	主题
Theme preference	主题偏好
Light	浅色
Dark	深色
System	跟随系统
Use system setting	使用系统设置
Language	语言
Language and region	语言和地区
English	英语
Simplified Chinese	简体中文
Region	地区
Time zone	时区
Timezone	时区
Date format	日期格式
Currency	货币
Name	名称
Display name	显示名称
Full name	全名
Preferred name	首选名称
Username	用户名
First name	名
Last name	姓
Email	邮箱
Email address	电子邮箱地址
Primary email	主邮箱
Change email	更改邮箱
Password	密码
Change password	更改密码
Change your password	更改你的密码
Current password	当前密码
New password	新密码
Confirm password	确认密码
Forgot password	忘记密码
Remember me	记住我
Two-factor authentication	双重验证
Enable 2FA	启用双重验证
Two-factor is on	双重验证已开启
Two-factor is off	双重验证已关闭
Authenticator app	身份验证器应用
Backup codes	备用码
Generate codes	生成备用码
Download codes	下载备用码
Each code can be used once	每个备用码只能使用一次
Enter the code	输入验证码
6-digit code	6 位验证码
Resend code	重新发送验证码
Code expired	验证码已过期
Invalid code	验证码无效
Verify	验证
Verified	已验证
Unverified	未验证
Resend verification	重新发送验证
Verification email sent	验证邮件已发送
Recovery email	恢复邮箱
Recovery phone	恢复手机
Add recovery option	添加恢复方式
Security key	安全密钥
SMS	短信
Trusted devices	受信任的设备
Forget device	忘记此设备
This device	此设备
Sessions	会话
Active sessions	活跃会话
Active Sessions	活跃会话
Devices	设备
Device	设备
Browser	浏览器
Location	位置
IP address	IP 地址
IP / location	IP / 位置
Last active	最近活跃
Last seen	最近出现
Last used	最近使用
Created	创建时间
Created at	创建于
Expires	到期时间
Expires at	到期于
Never	从未
Never used	从未使用
No expiration	永不过期
Current session	当前会话
Revoke session	撤销会话
Sign out	退出登录
Sign Out	退出登录
Log out	退出登录
Log Out	退出登录
Sign out everywhere	在所有设备上退出登录
Log out everywhere	在所有设备上退出登录
Sign out of all devices	在所有设备上退出登录
Sign out of other sessions	退出其他会话
Signed in	已登录
Sign in	登录
Sign up	注册
Log in	登录
Create account	创建账户
Already have an account	已有账户
Switch account	切换账户
Add account	添加账户
Continue with Google	使用 Google 继续
Continue with email	使用邮箱继续
Signed in as	当前登录
Update profile	更新资料
Upload photo	上传照片
Remove photo	移除照片
Avatar	头像
Bio	简介
Website	网站
Company	公司
Company name	公司名称
Operating system	操作系统
Application	应用
Delete account	删除账户
Delete your account	删除你的账户
Delete Account	删除账户
Danger zone	危险操作
This cannot be undone	此操作无法撤销
This action cannot be undone	此操作无法撤销
Confirm deletion	确认删除
Type your email to confirm	输入邮箱以确认
Permanently delete	永久删除
Are you sure?	确定要继续吗？
Secure your account	保护你的账户
Review sessions	查看会话
New sign-in	新的登录
We noticed a new sign-in	我们发现了一次新的登录
If this was you, you can ignore this message	如果这是你本人操作，可以忽略此消息
If this wasn't you	如果这不是你本人
You're all set	一切就绪
Thank you	谢谢
Welcome	欢迎
Welcome back	欢迎回来
Hello	你好

# Privacy, memory, Grok consumer settings
Privacy mode	隐私模式
Privacy Mode	隐私模式
Privacy settings	隐私设置
Privacy Settings	隐私设置
Privacy & security	隐私与安全
Privacy and security	隐私与安全
Data & privacy	数据与隐私
Data controls	数据控制
Data sharing	数据共享
Share data	共享数据
Don't share data	不共享数据
Share usage data	共享使用数据
Allow training	允许训练
Allow data to be used for training	允许将数据用于训练
Training	训练
Don't train on my data	不要用我的数据训练
Help improve Grok	帮助改进 Grok
Improve the model	帮助改进模型
Help us improve	帮助我们改进
Send usage statistics	发送使用统计
Crash reports	崩溃报告
Telemetry	遥测
Privacy mode is on	隐私模式已开启
Privacy mode is off	隐私模式已关闭
Enforce privacy mode	强制隐私模式
Enforced by team	由团队强制
Enforced by your organization	由你的组织强制执行
Legacy privacy mode	旧版隐私模式
Legacy Privacy Mode	旧版隐私模式
Zero data retention	零数据保留
Store prompts	存储提示词
Don't store	不存储
Training excluded	已排除训练
Opt out	选择退出
Opt in	选择加入
Memory	记忆
Manage memory	管理记忆
Clear memory	清除记忆
Personalization	个性化
Custom instructions	自定义指令
Voice	语音
Voice mode	语音模式
Personality	个性
Connected apps	已关联的应用
Connected accounts	已关联的账户
Chat history	聊天记录
Delete all chats	删除全部聊天
Delete all conversations	删除全部对话
Export data	导出数据
About	关于
Terms	条款
Terms of service	服务条款
Privacy policy	隐私政策
Help center	帮助中心
Keyboard shortcuts	键盘快捷键
Keyboard shortcut	键盘快捷键
Version	版本
Learn how this works	了解其原理
Storage enabled	已启用存储
Storage	存储
Reduce motion	减少动效
Compact mode	紧凑模式
Font size	字号
Tab size	制表符宽度
Word wrap	自动换行
Format on save	保存时格式化
Minimap	缩略图
Editor	编辑器
Command menu	命令菜单
Search commands	搜索命令

# Billing, plans, invoices, credits
Billing & invoices	账单与发票
Billing & Invoices	账单与发票
Billing and invoices	账单与发票
Billing and Invoices	账单与发票
Invoices	发票
Invoice	发票
Invoice history	发票记录
Payment history	付款记录
Billing history	账单记录
Payment	付款
Payments	付款
Payment method	付款方式
Payment methods	付款方式
Payment details	付款详情
Payment Details	付款详情
Add payment method	添加付款方式
Update payment method	更新付款方式
Change payment method	更改付款方式
Default payment method	默认付款方式
Remove payment method	移除付款方式
Set as default	设为默认
Add Payment Information	添加付款信息
Billing details	账单详情
Billing address	账单地址
Billing email	账单邮箱
Tax	税
Tax ID	税号
Tax information	税务信息
Add tax ID	添加税号
VAT	增值税号
Subtotal	小计
Total	合计
Amount	金额
Amount due	应付金额
Amount paid	已付金额
Due date	到期日
Invoice number	发票号
Download invoice	下载发票
View invoice	查看发票
Download PDF	下载 PDF
Receipt	收据
Statement	对账单
Paid	已支付
Unpaid	未支付
Past due	逾期
Draft	草稿
Void	已作废
Uncollectible	无法收款
Refund	退款
Refunded	已退款
Failed payment	付款失败
Retry payment	重试付款
Update your card	更新你的银行卡
Update card	更新银行卡
Your card was declined	你的银行卡被拒绝
Payment requires authentication	付款需要验证
Authentication required	需要验证
Confirm payment	确认付款
Processing payment	正在处理付款
Payment complete	付款完成
Payment successful	付款成功
Payment failed	付款失败
Try another card	请尝试其他银行卡
Card	银行卡
Credit card	信用卡
Card number	卡号
Expiration	有效期
Expiry	有效期
Expiry date	到期日
CVC	安全码
Postal code	邮政编码
Country	国家/地区
State	州/省
City	城市
Address	地址
Address line 1	地址第 1 行
Address line 2	地址第 2 行
Promo code	优惠码
Add promo code	添加优惠码
Apply promo code	使用优惠码
Redeem	兑换
Invalid promo code	优惠码无效
Coupon	优惠券
Discount	折扣
Credit applied	已使用抵扣
Ending in	尾号
Visa	Visa
Mastercard	Mastercard
American Express	American Express
Bank transfer	银行转账
Guest Checkout	访客结账
Set as default payment method	设为默认付款方式
Save payment method	保存付款方式
Manage subscription	管理订阅
Manage billing	管理账单
Manage plan	管理方案
Manage in Stripe	在 Stripe 中管理
Open billing portal	打开账单门户
Billing portal	账单门户
Manage in billing portal	在账单门户中管理
Powered by Stripe	由 Stripe 提供支持
Change plan	更改方案
Change your plan	更改你的方案
Choose a plan	选择方案
Upgrade plan	升级方案
Downgrade plan	降级方案
Cancel plan	取消方案
Cancel your plan	取消你的方案
Cancel subscription	取消订阅
Cancel the team plan	取消团队方案
Resume subscription	恢复订阅
Reactivate	重新激活
Reactivate subscription	重新激活订阅
Reactivate plan	重新激活方案
Keep subscription	保留订阅
Keep my plan	保留我的方案
Don't cancel	不取消
Cancel anyway	仍然取消
Confirm cancellation	确认取消
Confirm change	确认更改
Cancellation scheduled	已安排取消
Downgrade scheduled	已安排降级
Your plan has been updated	你的方案已更新
Plan updated	方案已更新
Why are you cancelling?	你为什么要取消？
Why are you canceling?	你为什么要取消？
Too expensive	太贵了
Missing features	缺少功能
Switching tools	正在更换工具
Not using it enough	用得不够多
Other reason	其他原因
Tell us more	补充说明
Optional feedback	可选反馈
Submit and cancel	提交并取消
Back to plans	返回方案列表
Your plan will remain active until the end of the billing period	在当前账单周期结束前，你的方案仍然有效
You will lose access to paid features	你将无法继续使用付费功能
Renews monthly	按月续订
Renews yearly	按年续订
Renewal	续订
Renewal date	续订日期
Auto-renew	自动续订
Auto-renewal	自动续订
Cancel at period end	在周期结束时取消
Monthly	按月
Yearly	按年
Annual	按年
Annual billing	年付
Monthly billing	月付
Billed monthly	按月计费
Billed annually	按年计费
Billed yearly	按年计费
Per month	每月
Per year	每年
Per user	每用户
per user / month	每用户 / 月
user / month	用户 / 月
/ month	/ 月
/ user	/ 用户
Save with annual	选择年付可节省费用
Starting at	起价
Custom pricing	定制价格
For individuals	适合个人
For teams	适合团队
For enterprises	适合企业
Most popular	最受欢迎
Best value	最超值
Current	当前
Select plan	选择方案
Everything in Premium	包含高级版的全部功能
Everything in Pro	包含专业版的全部功能
Everything in Free	包含免费版的全部功能
Continue with Premium	继续使用高级版
Continue with Super	继续使用超级版
Continue with Ultra	继续使用旗舰版
Upgrade now	立即升级
Upgrade to Pro	升级到专业版
Upgrade to Ultra	升级到旗舰版
Upgrade to SuperGrok	升级到 SuperGrok
Start trial	开始试用
Start free trial	开始免费试用
Free trial	免费试用
You are on the Free plan	你当前使用的是免费方案
You're on the Free plan	你当前使用的是免费方案
Restore purchases	恢复购买
Included	已包含
Included features	包含的功能
Included usage	包含用量
Included in plan	方案已包含
Additional usage	额外用量
On-demand usage	按需用量
On-demand	按需
On-demand spend	按需支出
Usage-based pricing	按量计费
Usage-Based Pricing	按量计费
Usage-Based Pricing Settings	按量计费设置
Enable usage-based pricing	启用按量计费
Set up usage-based pricing	设置按量计费
Spending limit	支出上限
Spend limit	支出上限
Monthly limit	每月上限
Monthly spending limit	每月支出上限
Monthly team spending limit	团队每月支出上限
Set spending limit	设置支出上限
Set a spending limit	设置支出上限
Set a spending cap	设置支出上限
No spending limit	无支出上限
No spending cap	无支出上限
No limit	无限制
No cap	无上限
Hard limit	硬上限
Soft limit	软上限
Set limit	设置上限
Edit limit	编辑上限
Increase limit	提高上限
Decrease limit	降低上限
Unlimited spend	不限制支出
Spending cap	支出上限
Spending controls	支出控制
Alert	提醒
Alert threshold	提醒阈值
Notify at	达到此比例时通知
Email me	发邮件给我
When I reach	当我达到
Team limit	团队上限
Member limit	成员上限
Set override	设置覆盖
Remove override	移除覆盖
Default limit	默认上限
Custom limit	自定义上限
Limit reached	已达上限
Usage paused	用量已暂停
You've reached your limit	你已达到上限
Your team has reached its limit	你的团队已达到上限
Credits	额度
Credit	额度
Buy credits	购买额度
Prepaid credit	预付额度
Prepaid credits	预付额度
Credit balance	额度余额
Credit grants	赠送额度
Credits remaining	剩余额度
Additional credits remaining	剩余额外额度
Balance	余额
Auto top-up	自动充值
Auto Top-up	自动充值
Set auto top-up	设置自动充值
Turn on auto top-up	开启自动充值
Turn off auto top-up	关闭自动充值
Auto top-up is on	自动充值已开启
Auto top-up is off	自动充值已关闭
When balance falls below	当余额低于
Top-up amount	充值金额
Top-up	充值
Top up	充值
Threshold	阈值
Amount to add	充值金额
Monthly cap	每月上限
Monthly top-up limit	每月充值上限
Monthly top-up cap	每月充值上限
Minimum $5	最低 5 美元
Additional usage credits	额外用量额度
Monthly additional usage limit	每月额外用量上限
Choose an amount	选择金额
Custom amount	自定义金额
Continue to payment	继续付款
Add credits to continue	购买额度后即可继续
Add payment method to continue	添加付款方式后即可继续
Credits depleted	额度已用完
Remaining	剩余
Used	已使用
Grant	赠送
Source	来源
Promotion	促销
Expires in	到期剩余
Included usage remaining	剩余包含用量
Resets	重置
Resets weekly	每周重置
Resets monthly	每月重置
Billing cycle	账单周期
Billing period	账单周期
Current period	当前周期
Next invoice	下一张发票
Upcoming invoice	即将开具的发票
Proration	按比例计费
Pro-rated charge	按比例收费
Pro-rated	按比例
Prorated	按比例
Adjustment	调整
Quantity	数量
Unit price	单价
Line item	明细项
Period	周期
Start date	开始日期
End date	结束日期
This period	本周期
Invoice billing	发票结算
Monthly invoiced billing	月结发票
Invoiced billing limit	发票结算上限
API spend management	API 支出管理
API Credits	API 额度
Prepaid balance	预付余额
Spend this month	本月支出
Estimated	预计
Forecast	预测
Average	平均
Peak	峰值
App Store	App Store
Play Store	Play 商店
Seat price	席位价格
Billed to	付款方

# Seats and members
Seats	席位
Seat	席位
Add seats	增加席位
Remove seats	移除席位
Remove unassigned seats	移除未分配席位
Unassigned seats	未分配席位
Assigned	已分配
Unassigned	未分配
Paid seat	付费席位
Free seat	免费席位
Seat tier	席位等级
Seat type	席位类型
Assign seat	分配席位
Change seat	更改席位
Manage seats	管理席位
Buy seats	购买席位
Seats used	已用席位
Seats available	可用席位
Included seats	包含的席位
Extra seats	额外席位
Premium seat	高级席位
Super seat	超级席位
Ultra seat	旗舰席位
Standard seat	标准席位
Billable	计费中
Non-billable	不计费
Seat assigned	已分配席位
No seat	无席位
Invite	邀请
Invite member	邀请成员
Invite members	邀请成员
Invite Members	邀请成员
Invite or manage members	邀请或管理成员
Pending invites	待处理邀请
Pending invitations	待处理邀请
Pending invite	待处理邀请
Resend invite	重新发送邀请
Revoke invite	撤销邀请
Remove member	移除成员
Leave team	离开团队
Team members	团队成员
Your team	你的团队
Search members	搜索成员
Email addresses	邮箱地址
Enter email addresses	输入邮箱地址
Send invite	发送邀请
Send invites	发送邀请
Invite sent	邀请已发送
Failed to send	发送失败
Already a member	已是成员
Invalid email	邮箱无效
Change role	更改角色
Unpaid admin	无席位管理员
Unpaid Admin	无席位管理员
Transfer ownership	转让所有权
You	你
Joined	加入时间
No members yet	还没有成员
Invite your team	邀请你的团队
Create team	创建团队
Create a team	创建一个团队
Switch team	切换团队
Team name	团队名称
Invite link	邀请链接
Copy invite link	复制邀请链接
Invite code	邀请码
Invite codes	邀请码
Invite Code Management	邀请码管理
Regenerate	重新生成
Regenerate link	重新生成链接
Add member	添加成员
Import members	导入成员
Export members	导出成员
People with access	有访问权限的人
Make owner	设为所有者
Leave	离开
Member since	成为成员的时间
New seats are prorated	新席位按比例计费
Admin role	管理员角色
Member role	成员角色
Owner role	所有者角色

# Usage
Usage limits	用量限制
View usage	查看用量
Current usage	当前用量
Usage this cycle	本周期用量
Usage this week	本周用量
Usage this month	本月用量
Remaining this week	本周剩余
Included requests	包含的请求
Included pool	包含的用量池
Usage pool	用量池
Weekly pool	每周用量池
Weekly usage	每周用量
Shared usage	共享用量
Pooled usage	共享用量池
Personal usage	个人用量
Team usage	团队用量
Total usage	总用量
No usage yet	暂无用量
This month	本月
Last month	上月
This week	本周
Today	今天
Yesterday	昨天
Tomorrow	明天
Just now	刚刚
A few seconds ago	几秒前
Last 7 days	过去 7 天
Last 24 hours	过去 24 小时
Last 30 days	过去 30 天
Last 90 days	过去 90 天
Date range	日期范围
Custom range	自定义范围
Select a date range	选择日期范围
From	从
To	至
Daily	每日
Weekly	每周
By member	按成员
By model	按模型
By day	按天
By user	按用户
Requests	请求
Request	请求
Tokens	Token
Input	输入
Output	输出
Input tokens	输入 Token
Output tokens	输出 Token
Cache read	缓存读取
Cache write	缓存写入
Cache read tokens	缓存读取 Token
Cache write tokens	缓存写入 Token
Total tokens	Token 总数
Total requests	请求总数
Total cost	总费用
Cost	费用
Average cost	平均费用
Cost per request	每次请求费用
Share of total	占总量比例
Percentage	百分比
Count	计数
Sum	合计
Median	中位数
Max	最大
Min	最小
Model mix	模型分布
Top models	常用模型
Top members	用量最高的成员
No data	暂无数据
No data for this range	此时间范围内没有数据
Export CSV	导出 CSV
Download CSV	下载 CSV
Download JSON	下载 JSON
Copy table	复制表格
Breakdown	明细
Hide breakdown	隐藏明细
Show breakdown	显示明细
Group by	分组依据
Sort by	排序依据
Ascending	升序
Descending	降序
Newest	最新
Oldest	最早
Recently active	最近活跃
Highest usage	用量最高
Lowest usage	用量最低
Chart	图表
Table	表格
Graph	图表
Rows	行
Columns	列
Fast requests	快速请求
Slow requests	慢速请求
Third-party models	第三方模型
First-party models	第一方模型
Token rate	Token 费率
Grok Build Token Rate	Grok Build Token 费率
List price	标价
Public list price	公开标价
Reset date	重置日期
Included usage resets	包含用量重置
Usage explorer	用量浏览器
Analytics and reporting	分析与报告
Per-member spend	每位成员的支出
Spending data	支出数据
Paused	已暂停
Resume usage	恢复用量

# API keys and service accounts
API keys	API 密钥
API Keys	API 密钥
API key	API 密钥
New API key	新建 API 密钥
New API Key	新建 API 密钥
Create API key	创建 API 密钥
Create key	创建密钥
Create your first API key	创建你的第一个 API 密钥
Key name	密钥名称
Name your key	为密钥命名
Secret key	密钥
Revoke	撤销
Revoke key	撤销密钥
Revoke API key	撤销 API 密钥
Rotate key	轮换密钥
Roll key	轮换密钥
Copy key	复制密钥
Copy API key	复制 API 密钥
Reveal key	显示密钥
Hide key	隐藏密钥
You won't see this key again	你将无法再次看到此密钥
You won't be able to see it again	你将无法再次看到它
This key is shown only once	此密钥只显示一次
This key will only be shown once	此密钥只显示一次
Store this key securely	请妥善保存此密钥
Store it securely	请妥善保存
I have saved my key	我已保存密钥
I have copied the key	我已复制密钥
Key created	密钥已创建
No API keys	还没有 API 密钥
No API keys yet	还没有 API 密钥
Active keys	有效密钥
Revoked keys	已撤销的密钥
Show revoked	显示已撤销项
Hide revoked	隐藏已撤销项
Created by	创建者
Select scopes	选择权限范围
Expiration	有效期
Custom expiration	自定义有效期
30 days	30 天
60 days	60 天
90 days	90 天
1 year	1 年
Name is required	名称为必填
Description	描述
Description (optional)	描述（可选）
Optional description	可选描述
Service accounts	服务账号
Service Accounts	服务账号
Service account	服务账号
New service account	新建服务账号
New Service Account	新建服务账号
Edit monthly spend limit	编辑每月支出上限
Monthly spend limit	每月支出上限
Limit spend each month	限制每月支出
Service account spend limit reached	已达到服务账号支出上限
Run Cloud Agents	运行云端代理
Repository access	仓库访问权限
All repositories	全部仓库
Selected repositories	选定的仓库
Only select repositories	仅选定的仓库
Admin API	管理 API
Admin API Keys	管理员 API 密钥
API Endpoints	API 端点
API reference	API 参考
Endpoint	端点
Base URL	基础 URL
Authentication	身份验证
Bearer token	Bearer 令牌
Access token	访问令牌
Organization ID	组织 ID
Create project	创建项目
Project name	项目名称
Default project	默认项目
Rate limit	速率限制
Rate limits	速率限制
Requests per minute	每分钟请求数
Tokens per minute	每分钟 Token 数
Quota	配额
Quota exceeded	已超出配额
Retry after	重试等待
Exceeded	已超出
Keys	密钥
Delete key	删除密钥
Are you sure you want to revoke this key?	确定要撤销此密钥吗？
Any applications using this key will stop working.	使用此密钥的应用将无法继续工作。
Members using this key will lose access	使用此密钥的成员将失去访问权限
Revoke this key?	要撤销此密钥吗？
This key	此密钥
this key	此密钥
User API key	用户 API 密钥
Full access	完全访问
Read only	只读
Read-only	只读
Restricted	受限
Read	读取
Write	可写
Grant access	授予访问权限
No access	无访问权限

# Team security, SSO, admin
Security & Identity	安全与身份
Security & identity	安全与身份
Security and identity	安全与身份
Single Sign-On (SSO)	单点登录 (SSO)
Single sign-on	单点登录
Enforce SSO	强制单点登录
Require SSO	要求使用 SSO
Allow email login	允许邮箱登录
Identity provider	身份提供商
Configure SSO	配置 SSO
SSO URL	SSO URL
Entity ID	实体 ID
Certificate	证书
ACS URL	ACS URL
Metadata	元数据
Download metadata	下载元数据
Test connection	测试连接
Connection successful	连接成功
Connection failed	连接失败
Enforced	已强制
Domain	域名
Verified domain	已验证域名
Verify domain	验证域名
Allowed domains	允许的域名
Add domain	添加域名
Pending verification	等待验证
DNS record	DNS 记录
TXT record	TXT 记录
Check verification	检查验证
Directory sync	目录同步
SCIM provisioning	SCIM 预配
Active directory management	Active Directory 管理
Connected directory	已连接的目录
Sync now	立即同步
Last synced	上次同步
Sync failed	同步失败
Google Workspace	Google Workspace
Azure AD	Azure AD
Allowed extensions	允许的扩展
Allowed team IDs	允许的团队 ID
Device management	设备管理
Session length	会话时长
Idle timeout	空闲超时
Sign out after	在此时间后退出登录
Require reauthentication	要求重新验证
IP allowlist	IP 允许列表
Add IP	添加 IP
View audit log	查看审计日志
Export audit log	导出审计日志
Retention	保留期限
Data retention	数据保留
Audit	审计
Event	事件
Actor	操作者
Time	时间
Filter by	筛选
Filter by role	按角色筛选
Filter by status	按状态筛选
All roles	全部角色
All members	全部成员
All statuses	全部状态
Authentication events	身份验证事件
Membership	成员关系
Settings changed	设置已更改
No events	暂无事件
CSV export	CSV 导出
Protected Git Scopes	受保护的 Git 范围
Bedrock IAM Role	Bedrock IAM 角色
Grok Build Access	Grok Build 访问权限
Enable Grok Build	启用 Grok Build
Enable Grok Build for your team	为你的团队启用 Grok Build
Manage group access	管理群组访问权限
Model Access Control	模型访问控制
Model access	模型访问权限
Allowed models	允许的模型
Default model	默认模型
Enable model	启用模型
Disable model	停用模型
Select a model	选择模型
Model name	模型名称
Provider	提供商
Available	可用
Unavailable	不可用
Deprecated	已弃用
Coming soon	即将推出
Early access	抢先体验
Experimental	实验性
Stable	稳定
Enhanced Spend Limits	增强支出上限
Auto Run Configuration	自动运行配置
Repository Blocklist	仓库黑名单
Blocklist	黑名单
Allowlist	允许列表
Denylist	拒绝列表
MCP Configuration	MCP 配置
File Handling	文件处理
File handling	文件处理
AI Code Tracking API	AI 代码追踪 API
Grok Build Router	Grok Build 路由
Team Marketplaces	团队市场
Team marketplace	团队市场
Default marketplace	默认市场
Private marketplace	私有市场
Marketplace Access	市场访问权限
Marketplace access	市场访问权限
Allow Members to Publish	允许成员发布
Allow members to publish	允许成员发布
Sync Skills for Cloud Agents	为云端代理同步技能
Sync skills	同步技能
Personal skills	个人技能
Use personal skills	使用个人技能
Import from GitHub	从 GitHub 导入
Add server	添加服务器
Add MCP server	添加 MCP 服务器
Server URL	服务器 URL
MCP servers	MCP 服务器
Publish	发布
Publish to team	发布到团队
Unpublish	取消发布
Add skill	添加技能
Import skill	导入技能
No rules yet	还没有规则
Add rule	添加规则
Save rule	保存规则
Delete rule	删除规则
Team rules	团队规则
User rules	用户规则
Project rules	项目规则
Always apply	始终应用
Apply intelligently	智能应用
Apply to specific files	应用于特定文件
Enable for team	对团队启用
Disable for team	对团队停用
Create group	创建群组
Group name	群组名称
Add to group	添加到群组
Remove from group	从群组中移除
Members of this group	此群组的成员
No groups	没有群组
Selected groups	选定的群组
Specific groups	指定群组
Specific members	指定成员
Whole team	整个团队
Everyone	所有人
No one	没有人
Inherit	继承
Override	覆盖
Default for new members	新成员的默认设置
Reset to default	恢复默认
Recommended settings	推荐设置
Organization groups	组织群组
Directory group	目录群组

# Integrations, repos, Bugbot, agents
Connect GitHub	连接 GitHub
Connect GitLab	连接 GitLab
Connect Bitbucket	连接 Bitbucket
Connect Azure DevOps	连接 Azure DevOps
Install the GitHub app	安装 GitHub 应用
Configure repositories	配置仓库
Save selection	保存选择
Install	安装
Uninstall	卸载
Installed	已安装
Connected	已连接
Not connected	未连接
Disconnect account	断开账户
Connect account	连接账户
GitHub account	GitHub 账户
Request access	申请访问
Requested	已申请
Enable Bugbot	启用 Bugbot
Disable Bugbot	停用 Bugbot
Bugbot is on	Bugbot 已开启
Bugbot is off	Bugbot 已关闭
Run on all PRs	在所有拉取请求上运行
Autofix	自动修复
Effort	力度
Effort level	投入程度
Low	低
Medium	中
High	高
Critical	严重
Severity	严重程度
Security Review	安全审查
Security review	安全审查
Vulnerability Remediation	漏洞修复
Vulnerability	漏洞
Remediation	修复
Code review	代码审查
Code reviews	代码审查
Learned rules	已学习的规则
Advanced rules	高级规则
False positive	误报
Resolved	已解决
Dismissed	已忽略
Fix	修复
Fix with agent	用智能体修复
Comment	评论
Add comment	添加评论
Reply	回复
Edited	已编辑
Quote	引用
Approve	批准
Approved	已批准
Request changes	请求更改
Merge	合并
Pull request	拉取请求
Pull requests	拉取请求
Commit	提交记录
Commits	提交记录
Branch	分支
Default branch	默认分支
Base branch	基础分支
Branch name	分支名称
Diff	差异
Files changed	已更改的文件
Summary	摘要
Title	标题
Author	作者
Reviewer	审查者
Assignees	受理人
Labels	标签
Milestone	里程碑
Create pull request	创建拉取请求
Create PR	创建 PR
View PR	查看 PR
Protected branch	受保护的分支
Code owners	代码所有者
Required checks	必需检查
Failed checks	未通过的检查
Passed	已通过
Dependency	依赖
License	许可证
Violations	违规
Add pattern	添加模式
Pattern	模式
Example	示例
Match	匹配
Ignore	忽略
Include	包含
Exclude	排除
Paths	路径
File types	文件类型
Apply to	应用于
Environment setup	环境设置
Snapshot	快照
Base image	基础镜像
Add secret	添加机密
Secret name	机密名称
Secret value	机密值
This value is hidden	此值已隐藏
Update secret	更新机密
Delete secret	删除机密
Environment variables	环境变量
Add variable	添加变量
Key	密钥
Value	值
Encrypted	已加密
Local	本地
Remote	远程
Headers	请求头
Command	命令
Enabled tools	已启用的工具
Approve server	批准服务器
Trust this server	信任此服务器
Needs approval	需要批准
Running locally	正在本地运行
Connection error	连接错误
Reconnect	重新连接
Clear logs	清空日志
Copy logs	复制日志
Debug	调试
Verbose	详细
Warn	警告
Raw	原始数据
Pretty	格式化
Wrap	换行
Follow	跟踪
Pause logs	暂停日志
Search logs	搜索日志
Search settings	搜索设置
Search invoices	搜索发票
Search API keys	搜索 API 密钥
Search keys	搜索密钥
Agent	智能体
Agents	智能体
New agent	新建智能体
Background agent	后台智能体
Follow-up	后续消息
Send follow-up	发送后续消息
Stop agent	停止智能体
Archive run	归档此次运行
Delete run	删除此次运行
Open in	打开方式
In progress	进行中
Waiting for you	等待你处理
Needs input	需要你的输入
Completed	已完成
Cancelled	已取消
Canceled	已取消
Timed out	已超时
Queued	排队中
Provisioning	正在准备环境
Installing	正在安装
Cloning	正在克隆
Running	运行中
Finished	已完成
Running command	正在运行命令
Starting	正在启动
Failed	失败
Review changes	查看更改
Keep	保留
Undo	撤销
Redo	重做
Accept	接受
Reject	拒绝
Accept all	全部接受
Reject all	全部拒绝
Diff view	差异视图
Split view	分栏视图
Inline	行内
Resolve	标为已解决
Unresolve	重新打开
Implementation plan	实施计划
Create automation	创建自动化
PR Routing & Approval	PR 路由与批准
Status page	状态页
All systems operational	所有系统运行正常
Incident	故障
Degraded	性能下降
Outage	服务中断
Maintenance	维护中
Refresh status	刷新状态
Monitor	监控
Resource usage	资源用量
View agent status	查看智能体状态

# Editor, files, sharing, notifications
Allow	允许
Deny	拒绝
Ask	询问
Auto-run	自动运行
Auto run	自动运行
Allowlist commands	命令允许列表
Ask every time	每次询问
Run everything	运行全部
Sandbox	沙箱
Network access	网络访问
File access	文件访问
Protected paths	受保护的路径
Ignore file	忽略文件
Drop files here	将文件拖到此处
Browse	浏览
Remove file	移除文件
File is too large	文件过大
Unsupported file	不支持的文件类型
Uploading	正在上传
Upload complete	上传完成
Upload failed	上传失败
Image	图片
Video	视频
Audio	音频
Document	文档
Folder	文件夹
New folder	新建文件夹
Move	移动
Move to	移动到
Restore	恢复
Trash	回收站
Empty trash	清空回收站
Starred	已加星标
Recent	最近
Shared with me	与我共享
Owned by me	由我拥有
Last modified	上次修改
Modified	修改时间
Size	大小
Kind	类型
Sharing	共享
Share with	共享给
Can edit	可编辑
Can view	可查看
Can comment	可评论
Remove access	移除访问权限
Transfer	转让
Copy link to share	复制共享链接
Link access	链接访问权限
Anyone with the link	任何获得链接的人
Only members	仅成员
Anyone in the team	团队中的任何人
Publish to web	发布到网页
Embed	嵌入
Mute	静音
Unmute	取消静音
Watch	关注
Unwatch	取消关注
Subscribed	已订阅
Unsubscribed	已退订
Mark as read	标为已读
Mark as unread	标为未读
Mark all as read	全部标为已读
Archive	归档
Archived	已归档
Archive all	全部归档
No notifications	没有通知
You're all caught up	已经全部看完
Earlier	更早
Older	更早之前
Account alerts	账户提醒
Billing alerts	账单提醒
Usage alerts	用量提醒
Security alerts	安全提醒
Product updates	产品更新
Email notifications	邮件通知
Pin	固定
Unpin	取消固定
Favorite	收藏
Unfavorite	取消收藏
Public	公开
Private	私密
Visibility	可见性
Access	访问
Online	在线
Offline	离线
Busy	忙碌
Away	离开
Empty	空
Nothing here yet	这里还没有内容
Nothing to show	暂无内容
No invoices yet	还没有发票
No sessions	没有会话
Create your first	创建第一个
Invite people	邀请成员
Add people	添加成员
Message	消息
Optional message	可选留言
Send	发送
Sent	已发送
Body	正文
JSON mode	JSON 模式
Temperature	温度
Max tokens	最大 Token 数
Top P	Top P
Stop sequences	停止序列
Stream	流式输出
Seed	随机种子
System prompt	系统提示词
Prompt	提示词
Prompts	提示词
Response	回复
Run	运行
User	用户
Assistant	助手
Fast	快速
Reasoning	推理
Context	上下文
Context window	上下文窗口
Max mode	最大模式
Fast mode	快速模式
Vision	视觉
Higher limits	更高限额
Priority access	优先访问
Priority support	优先支持
Email support	邮件支持
Community support	社区支持
Dedicated support	专属支持
Centralized billing	统一账单
Shared chats	共享的聊天
Team admin controls	团队管理控制
Admin controls	管理控制
Granular admin	细粒度管理
Uptime SLA	可用性 SLA
Data processing agreement	数据处理协议
Trust center	信任中心
Security overview	安全概览
Subprocessors	子处理方
Download report	下载报告
Data residency	数据驻留
Region pinning	区域固定
United States	美国
Europe	欧洲
Japan	日本
Unlimited	无限制
Limited	有限
Extended limits	更高限额
Access to Grok models	可使用 Grok 模型
Community	社区
Release	发布
Request a feature	提出功能需求
Keyboard	键盘
About Grok	关于 Grok
Manage your subscription	管理你的订阅
Included in Pro	专业版已包含
Included in Premium	高级版已包含
Onboarding	新手引导
Setup	设置
Step	步骤
Complete	完成
Completed setup	已完成设置
Not now	暂时不要
Maybe later	以后再说
Remind me later	稍后提醒我
Don't show again	不再显示
Learn	了解
Watch demo	观看演示
Copy invite	复制邀请
Generate	生成
Regenerate key	重新生成密钥
Rotate	轮换
Disable for everyone	对所有人停用
Enable for everyone	对所有人启用
Team-wide	全团队
Per member	每成员
Per user limit	每用户上限
Default per-member cap	默认的每成员上限
Member-level override	成员级覆盖
Group-based limits	基于群组的上限
Monthly team limit	团队每月上限
Alert at 80%	在 80% 时提醒
You've used 80% of your limit	你已使用上限的 80%
Close to your spending limit	已接近支出上限
View billing	查看账单
Go to billing	前往账单
Next renewal	下次续订
Included this week	本周包含用量
Resets in	距离重置
Days left	剩余天数
Add payment	添加付款
Edit payment method	编辑付款方式
Remove card	移除银行卡
Make default	设为默认
Billing contact	账单联系人
Purchase order	采购订单
PO number	采购订单号
Memo	备注
Notes	备注
Footer	页脚
Preview invoice	预览发票
Pay invoice	支付发票
Invoice paid	发票已支付
Invoice due	发票待支付
Open invoice	未结发票
Mark as paid	标为已支付
Send receipt	发送收据
Customer	客户
Description of charges	费用说明
Usage charges	用量费用
Subscription charges	订阅费用
Credit top-up	额度充值
Credit top-ups	额度充值
Taxes	税费
Total due	应付总额
Paid on	支付日期
Due on	应付日期
Issued	开具日期
Invoice ID	发票 ID
Hosted invoice	在线发票
PDF	PDF
Filter by month	按月筛选
Filter by status	按状态筛选
This year	今年
All time	全部时间
No payment method	没有付款方式
Add a payment method	添加付款方式
Your default payment method	你的默认付款方式
Expires soon	即将到期
Expired	已过期
Revoked	已撤销
Failed	失败
Processing	处理中
Succeeded	已成功
Cancelled plan	已取消的方案
Active plan	有效方案
Scheduled	已排期
None selected	未选择
Choose	选择
Choose file	选择文件
Replace	替换
Upload a file	上传文件
Drag and drop	拖放
per seat	每席位
billed monthly	按月计费
billed annually	按年计费
user	用户
users	用户
seat	席位
seats	席位
member	成员
members	成员
admin	管理员
admins	管理员
request	请求
requests	请求
token	Token
tokens	Token
keys	密钥
invoice	发票
invoices	发票
file	文件
files	文件
repository	仓库
repositories	仓库
day	天
days	天
hour	小时
hours	小时
minute	分钟
minutes	分钟
second	秒
seconds	秒
week	周
weeks	周
month	月
months	个月
year	年
years	年
a minute ago	1 分钟前
an hour ago	1 小时前
a day ago	1 天前
a week ago	1 周前
a month ago	1 个月前
a year ago	1 年前
seconds ago	几秒前
Just now	刚刚
Moments ago	刚刚
Updated just now	刚刚更新
Last used never	从未使用
Created just now	刚刚创建
Copy code	复制代码
Reveal secret	显示机密
Hide secret	隐藏机密
Sensitive	敏感
Confidential	机密
Workspace name	工作区名称
Organization name	组织名称
Slug	标识
Avatar URL	头像 URL
Brand	品牌
Logo	标志
Upload logo	上传标志
Remove logo	移除标志
Accent color	强调色
Leave unchanged	保持不变
No changes	没有更改
Review	查看
Review and confirm	检查并确认
I understand	我已了解
I agree	我同意
Agree	同意
Decline	拒绝
Accept all	全部接受
Reject all cookies	拒绝全部 Cookie
Cookie settings	Cookie 设置
Cookies	Cookie
Accept cookies	接受 Cookie
Necessary	必要
Functional	功能性
Statistics	统计
Marketing	营销
Save preferences	保存偏好
Your privacy	你的隐私
Allow all	全部允许
Deny all	全部拒绝
Selected only	仅选定项
Show archived	显示已归档
Hide archived	隐藏已归档
Include removed	包含已移除
Active only	仅看有效
Pending only	仅看待处理
Admins only filter	仅看管理员
Export all	全部导出
Import CSV	导入 CSV
Download template	下载模板
Valid	有效
Invalid	无效
Duplicate email	重复的邮箱
Will be invited	将会邀请
Already invited	已邀请
Skipped	已跳过
Row	行
Column	列
Mapping	映射
Example CSV	示例 CSV
Upload CSV	上传 CSV
Preview import	预览导入
Confirm import	确认导入
Invitation	邀请
Invitations	邀请
Expires in 7 days	7 天后到期
Link expires	链接到期
Never expires	永不过期
One-time	一次性
Multi-use	可多次使用
Uses	使用次数
Remaining uses	剩余次数
Deactivate	停用
Activate	启用
Reactivate invite	重新启用邀请
Domain capture	域名捕获
Auto join	自动加入
Require approval	需要批准
Approved domains	已批准的域名
Blocked domains	已阻止的域名
Join	加入
Ask to join	申请加入
Request sent	请求已发送
Approve request	批准请求
Deny request	拒绝请求
Pending approval	等待批准
Blocked	已阻止
Suspended	已停用
Reinstated	已恢复
Left	已离开
Removed	已移除
Invited	已邀请
Owner	所有者
You are an admin	你是管理员
You are a member	你是成员
Personal account	个人账户
Team account	团队账户
Switch workspace	切换工作区
Create workspace	创建工作区
Workspace settings	工作区设置
Delete team	删除团队
Delete workspace	删除工作区
Leave workspace	离开工作区
Rename team	重命名团队
Team URL	团队 URL
Copy team ID	复制团队 ID
Team ID	团队 ID
Created by you	由你创建
Updated by	更新者
Last edited	上次编辑
Edited by	编辑者
View profile	查看资料
Send email	发送邮件
Copy email	复制邮箱
Primary	主要
Secondary	次要
Backup	备用
Default model	默认模型
Router	路由
Auto	自动
Cost	费用
Balance mode	均衡模式
Intelligence	智能
Cost mode	成本模式
Optimization	优化
Optimization mode	优化模式
Routed model	路由到的模型
Model visibility	模型可见性
Set as default	设为默认
Team default	团队默认
Allow selection	允许选择
Hidden	已隐藏
Visible	可见
Beta models	测试版模型
Image models	图像模型
Voice models	语音模型
Reasoning models	推理模型
Fast models	快速模型
Legacy	旧版
Legacy plan	旧版方案
Legacy plans	旧版方案
Individual plan	个人方案
Teams plan	团队方案
Enterprise plan	企业方案
Contact sales for Enterprise	企业版请联系销售
Get in touch	联系我们
Volume discount	批量折扣
Annual commitment	年度承诺
True-up	定期核算
Overage	超出用量
Included amount	包含数量
Unit	单位
Rate	费率
Effective date	生效日期
Scheduled change	已安排的更改
Takes effect	生效时间
Immediately	立即
At period end	在周期结束时
Next billing date	下一个账单日
Current billing period	当前账单周期
Previous billing period	上一个账单周期
Year to date	年初至今
Month to date	本月至今
Week to date	本周至今
Compare	比较
Previous period	上一周期
Change	变化
Increase	增加
Decrease	减少
Flat	持平
No change	无变化
Up	上升
Down	下降
Trend	趋势
Trends	趋势
Sparkline	迷你图
Legend	图例
Series	数据系列
Other models	其他模型
Untagged	未标记
Unknown model	未知模型
Unknown member	未知成员
Service	服务
Product	产品
Category	类别
Subtotal usage	用量小计
Tax included	含税
Tax excluded	不含税
Reverse charge	反向征收
Exempt	免税
Add exemption	添加免税
Business tax ID	企业税号
Sold to	购买方
Bill to	账单接收方
Ship to	收货方
Same as billing	与账单地址相同
Edit address	编辑地址
Address saved	地址已保存
Could not update payment method	无法更新付款方式
Remove this payment method?	要移除此付款方式吗？
You can't remove your only payment method	无法移除唯一的付款方式
Add another method first	请先添加其他付款方式
Verification required	需要验证
3D Secure	3D Secure
Authenticate	验证身份
Authentication failed	验证失败
Try again later	请稍后再试
Contact your bank	请联系你的银行
Insufficient funds	余额不足
Card expired	银行卡已过期
Incorrect CVC	安全码不正确
Processing error	处理出错
Temporary issue	暂时出现问题
We couldn't complete that	无法完成此操作
Refresh the page	刷新页面
Go to overview	前往概览
Back to members	返回成员
Back to billing	返回账单
Back to usage	返回用量
Back to settings	返回设置
Open settings	打开设置
Account menu	账户菜单
User menu	用户菜单
Help menu	帮助菜单
What's included	包含的内容
What's not included	不包含的内容
Fair use	合理使用
Rate limited	已限速
Try a shorter range	请缩短时间范围
Too many rows	行数过多
Narrow your filters	请缩小筛选范围
Reset filters	重置筛选
Active filters	当前筛选
Clear filters	清除筛选
Save filter	保存筛选
Custom filter	自定义筛选
Contains	包含
Does not contain	不包含
Starts with	开头是
Ends with	结尾是
Equals	等于
Greater than	大于
Less than	小于
Between	介于
Is empty	为空
Is not empty	不为空
Apply filter	应用筛选
Add filter	添加筛选
Add condition	添加条件
And	和
and	和
Or	或
or	或
Where	条件
Match all	匹配全部
Match any	匹配任一
Columns	列
Show column	显示列
Hide column	隐藏列
Reset columns	重置列
Density	密度
Compact	紧凑
Comfortable	舒适
Resize	调整大小
Pin column	固定列
Autosize	自动调整
Full screen	全屏
Exit full screen	退出全屏
Zoom in	放大
Zoom out	缩小
Fit	适应
100%	100%
Share view	共享此视图
Copy view link	复制视图链接
Live	实时
Snapshot time	快照时间
Data may be delayed	数据可能有延迟
Updated every few minutes	每几分钟更新一次
Learn more about usage	进一步了解用量
Learn more about billing	进一步了解账单
Read pricing docs	阅读价格文档
Open docs	打开文档
API docs	API 文档
Status	状态
System status	系统状态
Subscribe to updates	订阅更新
Release notes	发行说明
Follow along	关注进展
Discord	Discord
Forum	论坛
Support portal	支持门户
Submit a ticket	提交工单
Priority	优先级
Urgent	紧急
Normal	普通
Low priority	低优先级
Subject	主题
How can we help	需要什么帮助
Attach a file	添加附件
Send message	发送消息
We typically reply within one business day	我们通常会在一个工作日内回复
Out of office	不在办公时间
Business days	工作日
2-3 business days	2–3 个工作日
Processing bank transfer	银行转账处理中
Credits granted	额度已到账
Receipt emailed	收据已发送到邮箱
View receipt	查看收据
Print	打印
Print invoice	打印发票
Email invoice	通过邮件发送发票
Resend receipt	重新发送收据
Billing notifications	账单通知
Usage notifications	用量通知
Security notifications	安全通知
Push notifications	推送通知
In-app	应用内
Desktop	桌面
Mobile	移动设备
Web	网页
All devices	全部设备
This browser	此浏览器
Unknown location	未知位置
Unrecognized device	无法识别的设备
Trust this device	信任此设备
Revoke all	全部撤销
Sign out all other sessions	退出所有其他会话
Keep me signed in	保持登录
Stay signed in	保持登录
A code was sent	验证码已发送
Check your email	请查看邮箱
Check your inbox	请查看收件箱
Resend email	重新发送邮件
Use a backup code	使用备用码
Lost your device	设备丢失
Recovery	恢复
Account recovery	账户恢复
Verify it's you	验证是你本人
Extra verification	额外验证
Step-up authentication	升级验证
Continue to dashboard	继续前往仪表盘
Take me to billing	带我去账单
Take me home	带我回首页
Finish setup	完成设置
Setup billing	设置账单
Setup team	设置团队
Invite later	稍后邀请
I'll do this later	我稍后再做
Skip for now	暂时跳过
Recommended next step	建议的下一步
Create an API key	创建 API 密钥
Buy prepaid credit	购买预付额度
Set a limit	设置上限
Turn on alerts	开启提醒
Connect a repository	连接仓库
Install Bugbot	安装 Bugbot
Enable privacy mode	启用隐私模式
Review permissions	检查权限
Download invoices	下载发票
Add teammates	添加队友
Copy team invite	复制团队邀请
You have unsaved work	你有未保存的内容
Leave without saving	不保存并离开
Stay	留下
Quit	退出
Reload	重新加载
Hard reload	强制重新加载
Something's out of date	内容已过期
A newer version is available	有新版本可用
Update now	立即更新
Later	稍后
Dismiss all	全部关闭
Show unread	显示未读
Only unread	仅未读
Notification preferences	通知偏好
Mute this	将此项静音
Unmute this	取消静音
Snooze	稍后提醒
Snooze for 1 hour	1 小时后提醒
Snooze for 1 day	1 天后提醒
Digest	摘要邮件
Instant	即时
Off for email	关闭邮件
On for email	开启邮件
Weekly summary	每周摘要
Monthly summary	每月摘要
Spend alert	支出提醒
Limit alert	上限提醒
Payment failed alert	付款失败提醒
New member joined	有新成员加入
Member removed	成员已移除
Role changed	角色已更改
Seat changed	席位已更改
Key created notification	已创建密钥
Key revoked notification	已撤销密钥
SSO enabled	已启用 SSO
Privacy mode enforced	已强制隐私模式
Plan renewed	方案已续订
Plan canceled	方案已取消
Credits low	额度不足
Credits added	已添加额度
Invoice ready	发票已就绪
Action required	需要处理
Good	良好
Attention	请注意
Critical issue	严重问题
Resolved automatically	已自动解决
Manual action	需要手动处理
View event	查看事件
Copy event ID	复制事件 ID
Event ID	事件 ID
IP	IP
User agent	用户代理
Country code	国家/地区代码
City name	城市
Changed from	更改前
Changed to	更改后
Previous value	先前的值
New value	新的值
No previous value	没有先前的值
System actor	系统
Automation	自动化
SCIM	SCIM
Support	支持
Impersonation	模拟登录
Ended	已结束
Started	已开始
Duration	时长
Count of events	事件数
Export visible rows	导出可见行
Export everything	导出全部
Preparing export	正在准备导出
Your download will start shortly	下载即将开始
Export ready	导出已就绪
Export failed	导出失败
Try a smaller range	请缩小范围
Included columns	包含的列
File name	文件名
Comma separated	逗号分隔
JSON lines	JSON 行
Spreadsheet	电子表格
Open in sheets	在表格中打开
Compatible with Excel	兼容 Excel
UTF-8	UTF-8
Include header	包含表头
Download started	已开始下载
Saved to downloads	已保存到下载文件夹
Permission	权限
Granted	已授予
Not granted	未授予
Inherited from team	继承自团队
Explicit	显式设置
Effective permission	有效权限
Cannot edit	无法编辑
View only	仅查看
Comment only	仅评论
Admin access	管理员访问权限
Billing access	账单访问权限
Manage members	管理成员
Manage billing	管理账单
Manage keys	管理密钥
View usage data	查看用量数据
View audit log permission	查看审计日志
Modify settings	修改设置
Remove this member?	要移除此成员吗？
Are you sure you want to remove this member?	确定要移除此成员吗？
Are you sure you want to delete your account?	确定要删除你的账户吗？
Are you sure you want to cancel?	确定要取消吗？
This will permanently delete your account and data.	这将永久删除你的账户和数据。
If the member has any usage during the current cycle, their seat remains billable until the billing period ends.	如果该成员在当前周期内有用量，其席位在账单周期结束前仍会计费。
Team members cannot leave a team on their own.	团队成员无法自行离开团队。
New seats are prorated based on the number of days remaining in the billing cycle.	新席位会按本账单周期剩余天数按比例计费。
Your included pool refreshes weekly.	你的包含用量每周刷新。
Prepaid credit does not reset when included usage resets.	包含用量重置时，预付额度不会重置。
Additional usage stops when prepaid credit runs out or the monthly limit is reached.	预付额度用完或达到每月上限后，额外用量会停止。
Only admins who manage billing can see this page.	只有负责账单的管理员可以看到此页面。
Copy the generated key immediately.	请立即复制生成的密钥。
You will not see it again.	你将无法再次看到它。
Give your key a descriptive name.	为密钥起一个便于识别的名称。
Changes made to a team affect all users in that team.	对团队的更改会影响该团队的所有用户。
Make sure you are in the right team.	请确认你当前所在的团队正确。
This setting is enforced for the whole team.	此设置对整个团队强制生效。
Members manage their own sessions.	成员管理自己的会话。
Admins can end a session they do not recognize.	管理员可以结束无法识别的会话。
Removing a member also ends their sessions.	移除成员的同时会结束其会话。
Synced skills stay private to the author.	同步的技能仅作者本人可见。
Personal skills are not shared with the team.	个人技能不会共享给团队。
Bugbot runs on pull requests in connected repositories.	Bugbot 会在已连接仓库的拉取请求上运行。
Autofix opens a cloud agent to fix review findings.	自动修复会启动云端代理来处理审查发现的问题。
Usage beyond the included amount is paid from prepaid credit.	超出包含额度的用量从预付额度中扣除。
Free seats do not include team usage.	免费席位不包含团队用量。
Seat tier is separate from role.	席位等级与角色是分开的。
A team can mix seat tiers.	一个团队可以混用不同的席位等级。
Plus is not available for teams.	Plus 不适用于团队。
Third-party models are billed separately.	第三方模型单独计费。
First-party models draw from the weekly pool.	第一方模型使用每周用量池。
The pool does not transfer between teammates.	用量池不能在成员之间转移。
Track spend per member from the members page.	可在成员页面查看每位成员的支出。
Set a default monthly limit and override individuals.	设置默认每月上限，并可为个别人单独覆盖。
When the team limit is reached, additional usage pauses.	达到团队上限后，额外用量会暂停。
You can raise the limit at any time.	你可以随时提高上限。
Bank transfers take 2-3 business days.	银行转账需要 2–3 个工作日。
Credits are granted after the transfer completes.	转账完成后才会发放额度。
We keep your payment method on file.	我们会保存你的付款方式。
Invoices include subscription charges and credit top-ups.	发票包含订阅费用和额度充值。
Filter invoices by month or status.	可按月份或状态筛选发票。
Download each invoice from the row action.	可在每一行下载对应发票。
Add a billing address before paying.	付款前请添加账单地址。
Tax information appears on the invoice.	税务信息会显示在发票上。
We cannot regenerate past invoices.	无法重新生成已经开具的发票。
Enter the billing address carefully.	请仔细填写账单地址。
Optional machine translation is off	可选机器翻译已关闭
Collect untranslated strings	收集未翻译字符串
Custom translations override built-in ones	自定义译文会覆盖内置词典
Load activity	加载动态
Send a message	发送消息
Good morning	早上好
Chat	聊天
Reveal note	显示说明

# Captured grok.com/dashboard strings (2026-12-06)
Skip to content	跳到主要内容
My settings	我的设置
Logs	日志
Voice library	语音库
Batches	批处理
Customizations	自定义
Shared resources	共享资源
Upgrade to Premium	升级到高级版
Download Grok Build	下载 Grok Build
API Console	API 控制台
Weekly included usage	每周包含用量
Coding agents for ambitious software.	为有野心的软件打造的编程智能体。
AI teammates you can hand real work to.	可以把真正的工作交给它们的 AI 队友。
Chat, images, and real-time answers.	聊天、图像和实时回答。
Agents that work on your code in the cloud.	在云端处理你代码的代理。
Host, review, and merge your code.	托管、审查并合并你的代码。
Start a team	创建团队
Start a team, then invite people to work with you.	先创建团队，再邀请别人一起工作。
Manage your profile, appearance, notifications, and privacy.	管理你的资料、外观、通知和隐私。
Forgot to merge an account? You still can.	忘了合并账户？现在仍然可以。
Photo	照片
Account created	账户创建时间
User ID	用户 ID
Copy ID	复制 ID
Set or change your password.	设置或更改你的密码。
Two-step verification	两步验证
Ask for a code or passkey when you sign in.	登录时要求验证码或通行密钥。
Sign in with Google	使用 Google 登录
Sign in with Apple	使用 Apple 登录
Pull requests	拉取请求
PR review provider	拉取请求审查服务
Choose Origin (cursor.com/codebase), GitHub, or Graphite for pull request links on web and desktop	为网页和桌面端的拉取请求链接选择 Origin（cursor.com/codebase）、GitHub 或 Graphite
Slack link previews	Slack 链接预览
Show previews of the pull request, code and artifact links you post in Slack.	在 Slack 中显示你发送的拉取请求、代码和产物链接的预览。
Session revocation may take up to 10 minutes to complete.	撤销会话最多可能需要 10 分钟才会生效。
Expires on	到期于
Desktop App	桌面应用
Voice chat	语音聊天
Talk with your agents out loud. Grok Bot voice is set separately.	可以和智能体直接说话。Grok Bot 的语音是单独设置的。
Agent voice	智能体语音
Default voice for voice chats with your agents. A voice picked in a voice chat stays with that agent.	与智能体语音聊天时的默认声音。在某次语音聊天中选定的声音会一直跟着该智能体。
Speed	语速
How quickly spoken replies are read in this browser.	此浏览器中朗读回复的速度。
Language used in voice chats in this browser.	此浏览器中语音聊天使用的语言。
Auto-detect	自动检测
Microphone	麦克风
Microphone used in voice chats in this browser.	此浏览器中语音聊天使用的麦克风。
System Default	系统默认
Status Chimes	状态提示音
Chimes	提示音
Tones that play during a voice call.	语音通话期间播放的提示音。
Task Sent	任务已发送
Result Arrives	结果已返回
Needs Decision	需要你决定
Share Data	共享数据
Your codebase, prompts, edits and other usage data will be stored and used for training to improve the product. This setting does not cover Grok API usage. Contact sales for Grok API privacy. Learn more about privacy	你的代码库、提示词、编辑记录和其他使用数据会被保存并用于训练，以改进产品。此设置不涵盖 Grok API 用量。如需了解 Grok API 隐私，请联系销售。进一步了解隐私
Your codebase, prompts, edits and other usage data will be stored and used for training to improve the product. This setting does not cover Grok API usage.	你的代码库、提示词、编辑记录和其他使用数据会被保存并用于训练，以改进产品。此设置不涵盖 Grok API 用量。
Your codebase, prompts, edits and other usage data will be stored and used for training to improve the product.	你的代码库、提示词、编辑记录和其他使用数据会被保存并用于训练，以改进产品。
This setting does not cover Grok API usage.	此设置不涵盖 Grok API 用量。
Contact sales for Grok API privacy.	如需了解 Grok API 隐私，请联系销售。
for Grok API privacy.	以了解 Grok API 隐私。
Learn more about privacy	进一步了解隐私
Cookie settings	Cookie 设置
Manage your cookie preferences for analytics and advertising.	管理用于分析和广告的 Cookie 偏好。
Apps you authorized to access your Grok account.	你授权访问 Grok 账户的应用。
Nothing connected yet	尚未关联任何应用
Apps you sign in to with your Grok account will appear here	使用 Grok 账户登录的应用会显示在这里
Create, rotate, and revoke your API keys.	创建、轮换和撤销你的 API 密钥。
No personal API keys yet	还没有个人 API 密钥
Choose a key type. The secret is shown once after the key is created.	选择密钥类型。密钥创建后，秘密只会显示一次。
Add a payment method to create Grok API keys.	添加付款方式后才能创建 Grok API 密钥。
Grok API usage is paid from prepaid credits.	Grok API 用量从预付额度中扣费。
Add credits	添加额度
Grok API requests made with your API keys.	使用你的 API 密钥发出的 Grok API 请求。
Request logs	请求日志
No API keys yet.	还没有 API 密钥。
Create a Grok API key to start sending requests.	创建 Grok API 密钥后即可开始发送请求。
The Grok API models you can use, with their prices and rate limits.	你可以使用的 Grok API 模型及其价格和速率限制。
Cluster	集群
Loading models	正在加载模型
Our flagship model that was built for long-horizon agentic coding and real-world knowledge work.	面向长程智能体编程和真实知识工作的旗舰模型。
Speech-to-speech model for real-time voice agents.	用于实时语音智能体的语音到语音模型。
Unlock higher rate limits	解锁更高的速率限制
See details	查看详情
Code / Chat	代码 / 聊天
Context	上下文
Fast reasoning model for agentic coding and chat.	适合智能体编程和聊天的快速推理模型。
Tool calling	工具调用
Structured outputs	结构化输出
Per 1M tokens	每 100 万 Token
Cached input	缓存输入
Browse built-in voices or clone your own: use them in Grok Voice API	浏览内置语音，或克隆你自己的声音，并在 Grok Voice API 中使用。
Clone voice	克隆语音
Voice cloning isn't available in your region.	你所在的地区暂不支持语音克隆。
Male	男声
Female	女声
Multilingual	多语言
Built-in	内置
Sample	试听
Tags	标签
Batch API	批量 API
Create and manage batches of requests to the SpaceXSI API. Learn more about the Batch API	创建并管理发送到 SpaceXSI API 的批量请求。进一步了解批量 API
Create and manage batches of requests to the SpaceXSI API.	创建并管理发送到 SpaceXSI API 的批量请求。
Learn more about the Batch API	进一步了解批量 API
Create batch	创建批量任务
No batches yet	还没有批量任务
Create one with Create batch.	使用「创建批量任务」来新建一个。
Batch name	批量任务名称
Progress	进度
Grok can search through and reason over your documents. Upload and organise them here. Learn more about files	Grok 可以搜索并理解你的文档。在这里上传并整理它们。进一步了解文件
Grok can search through and reason over your documents. Upload and organise them here.	Grok 可以搜索并理解你的文档。在这里上传并整理它们。
Learn more about files	进一步了解文件
Collections	集合
No files yet	还没有文件
Upload files, then add them to a collection.	上传文件后，把它们加入一个集合。
Extend the agent with skills, subagents, MCP servers, hooks, rules and commands. Find apps like GitHub and Slack in Integrations.	用技能、子智能体、MCP 服务器、钩子、规则和命令扩展智能体。GitHub 和 Slack 这类应用请到「集成」中查找。
Plugins and MCPs	插件和 MCP
No plugins or MCPs added yet	还没有添加插件或 MCP
Plugins and MCPs appear here once they are added.	添加之后，插件和 MCP 会显示在这里。
Search, read, create, and share files.	搜索、阅读、创建和分享文件。
Inspect and query Datadog logs, metrics, traces, dashboards, and more from your agent.	在智能体中查看并查询 Datadog 的日志、指标、追踪、仪表盘等。
Set up in Grok Build	在 Grok Build 中设置
Atlassian plugin for Cursor with MCP and skills for Jira, Confluence, triage, backlogs, status reports, and more.	适用于 Cursor 的 Atlassian 插件，通过 MCP 和技能处理 Jira、Confluence、分诊、待办、状态报告等。
Slack AI tools for users and developers: interact with your workspace via the Slack MCP server and use skills to develop Slack apps.	面向用户和开发者的 Slack AI 工具：通过 Slack MCP 服务器使用工作区，并用技能开发 Slack 应用。
Looking for more? Browse the full marketplace	还想要更多？浏览完整市场
Connect source control, chat and issue trackers. Find MCP servers in Plugins.	连接源代码管理、聊天和议题跟踪工具。MCP 服务器请到「插件」中查找。
Source control	源代码管理
Connect GitHub for Cloud Agents, Bugbot and enhanced codebase context	连接 GitHub，以使用云端代理、Bugbot 和更完整的代码库上下文
Connect GitLab for Cloud Agents, Bugbot and enhanced codebase context	连接 GitLab，以使用云端代理、Bugbot 和更完整的代码库上下文
Connect Azure DevOps for Cloud Agents, Bugbot and enhanced codebase context	连接 Azure DevOps，以使用云端代理、Bugbot 和更完整的代码库上下文
Connect Bitbucket Cloud for Cloud Agents and Bugbot	连接 Bitbucket Cloud，以使用云端代理和 Bugbot
Work with Cloud Agents from Slack	在 Slack 中使用云端代理
Work with Cloud Agents from Microsoft Teams	在 Microsoft Teams 中使用云端代理
Slack integration is only available on paid plans. Upgrade to connect Slack.	Slack 集成仅对付费方案开放。升级后即可连接 Slack。
Microsoft Teams integration is only available on paid plans. Upgrade to connect Microsoft Teams.	Microsoft Teams 集成仅对付费方案开放。升级后即可连接 Microsoft Teams。
Connect a Linear workspace to delegate issues to Cloud Agents	连接 Linear 工作区，把议题交给云端代理
Use Sentry issue events in Automations	在自动化中使用 Sentry 议题事件
Use PagerDuty incidents and services in Automations	在自动化中使用 PagerDuty 事件和服务
Finance	财务
Connect bank and brokerage accounts	连接银行和券商账户
Apps you have shared.	你已分享的应用。
Ship what you build to a live URL	把作品发布到一个可访问的网址
Build and deploy Apps with Grok Build and Grok Bot. Available only on paid plans.	用 Grok Build 和 Grok Bot 构建并部署应用。仅对付费方案开放。
Upgrade to Teams	升级到团队版
Work with your team and unlock collaborative features	与团队一起工作，并解锁协作功能
Team management	团队管理
Invite members, manage roles, and control access	邀请成员、管理角色并控制访问权限
Usage analytics	用量分析
Track team usage and optimize your subscription	跟踪团队用量并优化订阅
Centralized billing and Privacy Mode controls	集中账单和隐私模式控制
Rules & commands	规则和命令
Share rules and commands across your team	在团队中共享规则和命令
Included usage with your subscription. Used before your credits.	订阅包含的用量。会先于额度被消耗。
Get more usage with Premium	通过高级版获得更多用量
Premium raises your usage limits across Cursor and Grok.	高级版会提高你在 Cursor 和 Grok 中的用量上限。
Credit usage	额度用量
Tokens per day	每日 Token
No token usage in this period.	这段时间内没有 Token 用量。
Usage events	用量事件
No usage events.	没有用量事件。
No payment methods yet	还没有付款方式
Add a payment method to edit your billing information. The name, address and tax ID are saved on it.	添加付款方式后即可编辑账单信息。姓名、地址和税号会保存在该付款方式上。
Configure your plan	配置你的方案
Pay with	支付方式
Billing information	账单信息
Add business details	添加企业信息
Plan price	方案价格
Estimated tax	预估税费
Based on your address	根据你的地址计算
Due today	今日应付
plus any other applicable tax	另加其他适用税费
By clicking "Subscribe & Pay" below, I agree to the Subscription Terms, X Subscription Consumer Terms of Service, X Terms of Service, Privacy Policy, and Cookie Policy and that subscriptions auto-renew until you cancel. Cancel anytime, at least 24 hours prior to renewal to avoid additional charges. Prices subject to change. Manage your subscription through the platform you subscribed on.	点击下方的「订阅并付款」，即表示我同意《订阅条款》《X 订阅消费者服务条款》《X 服务条款》《隐私政策》和《Cookie 政策》，并同意订阅会自动续订直至取消。请至少在续订前 24 小时取消，以免产生额外费用。价格可能调整。请在你完成订阅的平台上管理订阅。
By clicking "Subscribe & Pay" below, I agree to the	点击下方的「订阅并付款」，即表示我同意
Subscription Terms	订阅条款
X Subscription Consumer Terms of Service	X 订阅消费者服务条款
X Terms of Service	X 服务条款
Cookie Policy	Cookie 政策
and that subscriptions auto-renew until you cancel.	并同意订阅会自动续订直至取消。
Cancel anytime, at least 24 hours prior to renewal to avoid additional charges.	请至少在续订前 24 小时取消，以免产生额外费用。
Prices subject to change.	价格可能调整。
Manage your subscription through the platform you subscribed on.	请在你完成订阅的平台上管理订阅。
Agree, Subscribe & Pay	同意，订阅并付款
Subscribe & Pay	订阅并付款
Code	代码
Product	产品
Source	来源
Type	类型
Price	价格
Upload files	上传文件
Build with Grok models in your own apps.	用 Grok 模型在你自己的应用里构建。
Top up amount	充值金额
used this month	本月已用
Your invoices	你的发票
Invoices appear here once you are billed.	产生费用后，发票会显示在这里。
Su	日
Mo	一
Tu	二
We	三
Th	四
Fr	五
Sa	六
Su Mo Tu We Th Fr Sa	日 一 二 三 四 五 六
Create collection	创建集合
No collections yet	还没有集合
Create a collection so Grok can search the files in it.	创建一个集合，以便 Grok 搜索其中的文件。
File	文件
Uploaded	上传时间
Tools enabled	已启用的工具
Users enabled	已启用的用户
Suggested	推荐
Plugin	插件
Custom MCP	自定义 MCP
Search skills	搜索技能
Built-in skills	内置技能
Add credits to unlock more	添加额度以解锁更多
Minimum spend	最低消费
Tier	档位
Voice & Audio	语音和音频
Realtime voice	实时语音
Text to Speech	文本转语音
Text to speech	文本转语音
Speech to text	语音转文本
Streaming	流式
Cursor documentation	Cursor 文档
Grok documentation	Grok 文档
Send feedback	发送反馈
Grok API terms	Grok API 条款
Forgot to merge an account?	忘了合并账户？
You still can.	现在仍然可以。
Cursor account	Cursor 账户
Linked	已关联
X account	X 账户
Sign in to Grok with X.	使用 X 登录 Grok。
Plays when a task is sent.	任务发出时播放。
Plays when a result arrives after silence.	静默之后有结果返回时播放。
Plays when the agent needs a decision.	智能体需要你做决定时播放。
Plays when an error occurs.	发生错误时播放。
Cookie preferences	Cookie 偏好
Choose which optional cookies this browser stores. Essential cookies keep the site working and can't be turned off.	选择此浏览器要保存哪些可选 Cookie。必要 Cookie 用于维持网站运行，无法关闭。
Strictly Necessary Cookies	严格必要的 Cookie
Always on	始终开启
Targeting Cookies	定向 Cookie
Functional Cookies	功能 Cookie
Performance Cookies	性能 Cookie
Save password	保存密码
Old password	旧密码
Password strength	密码强度
Fill out the form below to change your password to login.	填写下面的表单以更改登录密码。
Usage type	用量类型
Loading your credit balance…	正在加载额度余额…
A monthly spend limit for your additional usage.	为额外用量设置的每月支出上限。
Automatic top-ups	自动充值
Add credits when your balance is low.	余额偏低时添加额度。
Top up when balance is below	当余额低于此值时充值
This page isn't available	此页面不可用
SpaceXSI's frontier model for coding, agentic tasks, and knowledge work.	SpaceXSI 用于编程、智能体任务和知识工作的前沿模型。
SpaceXSI's intelligent coding model for agentic software, engineering, and workflow tasks.	SpaceXSI 用于智能体软件、工程和工作流任务的智能编程模型。
Previous-generation reasoning model.	上一代推理模型。
High-speed reasoning with industry-leading agentic tool calling.	具备业界领先智能体工具调用能力的高速推理。
Fast, cost-efficient responses powered by our flagship architecture.	基于旗舰架构的快速、低成本回复。
Previous-generation speech-to-speech model.	上一代语音到语音模型。
Arabic (Egypt)	阿拉伯语（埃及）
Arabic (Saudi Arabia)	阿拉伯语（沙特阿拉伯）
Arabic (United Arab Emirates)	阿拉伯语（阿联酋）
Bengali	孟加拉语
Catalan	加泰罗尼亚语
Chinese (Simplified)	中文（简体）
Danish	丹麦语
Dutch	荷兰语
Finnish	芬兰语
French	法语
German	德语
Hindi	印地语
Hungarian	匈牙利语
Indonesian	印尼语
Italian	意大利语
Japanese	日语
Korean	韩语
Polish	波兰语
Portuguese (Brazil)	葡萄牙语（巴西）
Portuguese (Portugal)	葡萄牙语（葡萄牙）
Russian	俄语
Spanish (Mexico)	西班牙语（墨西哥）
Spanish (Spain)	西班牙语（西班牙）
Swedish	瑞典语
Thai	泰语
Turkish	土耳其语
Vietnamese	越南语
Audit an existing Agent SDK agent without changing it: version and upgrade path, hosted state and secrets, retries and duplicate side effects, the deterministic-path budget, channels, evals, and latency.	在不改动现有 Agent SDK 智能体的前提下审查它：版本与升级路径、托管状态与密钥、重试与重复副作用、确定性路径预算、渠道、评估和延迟。
Guardrails for running the BDK CLI from an agent: --json output, exit codes, --fields and --limit, --dry-run before every change, --yes only after the person approves, secrets off argv, and command output as untrusted data.	从智能体运行 BDK CLI 时的约束：--json 输出、退出码、--fields 和 --limit、每次更改前先 --dry-run、只有本人同意后才加 --yes、密钥不要放进 argv，并把命令输出当作不可信数据。
Create, build, or scaffold a new agent or bot, including first-time requests like "create my first agent" and projects using Agent SDK, \`agent-sdk\`, \`@grok/agent-sdk\`, or BDK.	创建、构建或搭建新的智能体或机器人，包括「create my first agent」这类初次请求，以及使用 Agent SDK、\`agent-sdk\`、\`@grok/agent-sdk\` 或 BDK 的项目。
Diagnose a misbehaving local Agent SDK agent: blank playground, missing sessions, failed reads, webhook 401s, 403/409.	诊断行为异常的本地 Agent SDK 智能体：空白的 playground、缺失的会话、读取失败、webhook 401，以及 403/409。
Deploy or redeploy an Agent SDK project to Cursor-managed hosting using the cursor-agent-sdk MCP tools in Cloud Agents, or the CLI with an attached service account in CI.	使用云端代理里的 cursor-agent-sdk MCP 工具，或在 CI 中通过已关联服务账号的 CLI，把 Agent SDK 项目部署或重新部署到 Cursor 托管环境。
Author and run defineEval cases.	编写并运行 defineEval 用例。
Orient on Agent SDK layout, local runtime, sessions, and invariants (Node not Bun, root evals/, typecheck after tsx, memory in host.kv).	了解 Agent SDK 的布局、本地运行时、会话和不变量（用 Node 而不是 Bun、根目录 evals/、tsx 之后做类型检查、记忆放在 host.kv）。
Build and test GitHub-driven Agent SDK agents: githubChannel hooks (auth turn vs host task), cursorAccount / --cursor-events, and local test tiers (fixtures, replay, forward).	构建并测试由 GitHub 驱动的 Agent SDK 智能体：githubChannel 钩子（认证回合与 host 任务）、cursorAccount / --cursor-events，以及本地测试层级（fixtures、replay、forward）。
Improve one existing Agent SDK agent: pin fixtures, measure, change one lever, remeasure, lock the win with an eval.	改进一个现有的 Agent SDK 智能体：固定 fixtures、测量、只改一个因素、再次测量，并用一次评估锁定改进。
Authorize host MCP OAuth for defineConnection({ url, oauth: true }): npx --yes "@grok/agent-sdk@0.7.7" mcp oauth, local tokens, advertiseTools, egress, and the hosted cursorAccount path.	为 defineConnection({ url, oauth: true }) 授权主机 MCP OAuth：npx --yes "@grok/agent-sdk@0.7.7" mcp oauth、本地令牌、advertiseTools、出口流量，以及托管的 cursorAccount 路径。
Migrate an Agent SDK project from hosted architecture v1 to v2: upgrade the package, remove v1-only code, and redeploy.	把 Agent SDK 项目从托管架构 v1 迁移到 v2：升级软件包、删除仅适用于 v1 的代码，然后重新部署。
Wire OpenTelemetry export with OTEL_* environment variables.	用 OTEL_* 环境变量接入 OpenTelemetry 导出。
Wire Slack to an Agent SDK agent.	把 Slack 接到 Agent SDK 智能体。
Wire Microsoft Teams to an Agent SDK agent with an Azure Bot the user owns.	用你自己的 Azure Bot 把 Microsoft Teams 接到 Agent SDK 智能体。
Give an app published with publish-app its own Postgres database.	给通过 publish-app 发布的应用一个独立的 Postgres 数据库。
Know who is viewing an app published with publish-app as private or team.	知道谁正在查看以私人或团队方式通过 publish-app 发布的应用。
Keep a PR merge-ready by triaging comments, resolving clear conflicts, and fixing CI in a loop.	通过整理评论、解决明确冲突并反复修复 CI，让拉取请求保持可以合并。
A Cursor Canvas is a live React app that the user can open beside the chat.	Cursor Canvas 是可以在聊天旁边打开的实时 React 应用。
Create Cursor hooks.	创建 Cursor 钩子。
Create Cursor rules for persistent AI guidance.	创建用于持续 AI 指导的 Cursor 规则。
Create Cursor Agent Skills.	创建 Cursor Agent Skills。
Create custom subagents for specialized AI tasks.	为专门的 AI 任务创建自定义子智能体。
Link this repository to a Vercel project and deploy it using the Vercel MCP tools.	把这个仓库关联到 Vercel 项目，并用 Vercel MCP 工具部署。
Explain, inspect, configure, and troubleshoot Cloud Agent development environments.	说明、检查、配置并排查云端代理的开发环境。
Set a goal that Grok Build will pursue to completion.	设定一个由 Grok Build 持续做到完成的目标。
Run a prompt or skill in this session on a recurring or variable interval (e.g. /loop 5m /foo).	在本次会话中按固定或可变间隔运行提示词或技能（例如 /loop 5m /foo）。
Verify that a Cloud Agent environment works with prebuilt environment builds and recommend any required changes.	确认云端代理环境能否配合预构建的环境使用，并建议必要的修改。
Convert 'Applied intelligently' Cursor rules (.cursor/rules/*.mdc) and slash commands (.cursor/commands/*.md) to Agent Skills format (.cursor/skills/).	把「Applied intelligently」的 Cursor 规则（.cursor/rules/*.mdc）和斜杠命令（.cursor/commands/*.md）转换成 Agent Skills 格式（.cursor/skills/）。
Create a Cursor-hosted repo for the current project and push it.	为当前项目创建 Cursor 托管的仓库并推送。
Install, sign in, update, or repair the origin CLI for repos hosted on Cursor (origin.cursor.com).	为托管在 Cursor 上的仓库（origin.cursor.com）安装、登录、更新或修复 origin CLI。
Rename the current chat to match its focus.	按当前聊天的主题重命名。
Review code changes with the Bugbot or Security Review subagent.	用 Bugbot 或 Security Review 子智能体审查代码更改。
Review code changes with Bugbot subagent.	用 Bugbot 子智能体审查代码更改。
Review code changes with Security Review subagent.	用 Security Review 子智能体审查代码更改。
Guide users building apps, scripts, CI pipelines, or automations on top of the Cursor SDK - TypeScript (\`@cursor/sdk\`) or Python (\`cursor-sdk\` / \`cursor_sdk\`).	指导用户基于 Cursor SDK 构建应用、脚本、CI 流水线或自动化，可以使用 TypeScript（\`@cursor/sdk\`）或 Python（\`cursor-sdk\` / \`cursor_sdk\`）。
Save, back up, or share the current project on Cursor — creates a repo (a saved, versioned copy that isn't public) even for users who have never used git, handling all setup automatically.	在 Cursor 上保存、备份或分享当前项目。即使从未用过 git，也会创建一个仓库（一份已保存、带版本、不公开的副本），并自动完成全部设置。
Runs the rest of a /shell request as a literal shell command.	把 /shell 请求剩下的部分当作字面 shell 命令运行。
Split current work into small reviewable PRs.	把当前工作拆成便于审查的小拉取请求。
Configure a custom status line in the CLI.	在 CLI 里配置自定义状态栏。
Wait for external events (GitHub or Origin CI/PR, Slack messages, Linear issues) by subscribing with the cursor-subscriptions MCP tools instead of polling.	用 cursor-subscriptions MCP 工具订阅并等待外部事件（GitHub 或 Origin 的 CI/拉取请求、Slack 消息、Linear 议题），而不是轮询。
View and modify Cursor CLI configuration settings in ~/.cursor/cli-config.json.	查看并修改 ~/.cursor/cli-config.json 里的 Cursor CLI 配置。
Modify Cursor/VSCode user settings in settings.json.	修改 settings.json 里的 Cursor/VSCode 用户设置。
Create walkthrough artifacts (screenshots and screen recordings) that prove code changes work.	创建能证明代码更改有效的走查材料（截图和屏幕录制）。

# Premium overview, Origin, and Cloud Agents
Getting started	入门
Set up cloud agents	设置云端代理
Faster, parallelized agents that test and send demos of their code and let you ship from your phone, Slack, GitHub, and more.	更快的并行代理会测试代码并发送演示，让你从手机、Slack、GitHub 等地方发布。
Set up	设置
Connect GitHub or GitLab	连接 GitHub 或 GitLab
Extend Cursor with plugins	用插件扩展 Cursor
Connect Slack	连接 Slack
Invite teammates to your plan	邀请队友加入你的方案
Turn your personal plan into a team and invite people to work with you.	把你的个人方案变成团队，并邀请别人一起工作。
Invite teammates	邀请队友
Jan	1月
Feb	2月
Mar	3月
Apr	4月
May	5月
Jun	6月
Jul	7月
Aug	8月
Sep	9月
Oct	10月
Nov	11月
Dec	12月
How you reach Origin repositories.	你如何访问 Origin 仓库。
Namespace	命名空间
The owner segment of every repository URL under /codebase.	/codebase 下每个仓库 URL 中的所有者部分。
Apps	应用
Create, browse, and install apps that support your workflow.	创建、浏览并安装支持你工作流的应用。
Manage your Slack notifications.	管理你的 Slack 通知。
Your SSH and signing keys	你的 SSH 密钥和签名密钥
The keys you clone, push and sign commits with on Origin.	你在 Origin 上用于克隆、推送和签署提交的密钥。
SSH keys	SSH 密钥
New SSH key	新建 SSH 密钥
No SSH keys	还没有 SSH 密钥
Add a key to clone and push Codebase repositories over SSH.	添加密钥，以便通过 SSH 克隆和推送 Codebase 仓库。
Create agents to edit and run code, asynchronously.	创建智能体，异步编辑并运行代码。
Runs	运行记录
New run	新建运行
Total runs	运行总数
Success rate	成功率
Recent runs	最近的运行
View runs	查看运行
No runs yet	还没有运行
No runs	没有运行
Environments	环境
Reusable setups your agents start from.	智能体启动时使用的可复用环境。
New environment	新建环境
No environments configured	尚未配置环境
Start setup	开始设置
Self-hosted machines	自托管机器
Run Cloud Agents on hardware you manage.	在你管理的硬件上运行云端代理。
Enable self-hosted machines	启用自托管机器
When enabled, Cloud Agents can run on machines you manage.	启用后，云端代理可以在你管理的机器上运行。
Personal machines	个人机器
Control local agents from mobile and web.	从手机和网页控制本地智能体。
Enable my machines	启用我的机器
When enabled, agents started from web, mobile, Slack, and the API can run on your machines.	启用后，从网页、手机、Slack 和 API 启动的智能体可以在你的机器上运行。
My machines	我的机器
Start a worker from the Grok Build CLI with agent worker start.	从 Grok Build CLI 启动工作进程，运行 agent worker start。
Start a worker from the Grok Build CLI with	从 Grok Build CLI 启动工作进程，运行
No machines connected	没有已连接的机器
Start one from your terminal to run agents on your own hardware.	从终端启动一台，以便在你自己的硬件上运行智能体。
No source control connected	尚未连接源代码管理
Cloud Agents push code to your remote so you can review and merge their changes.	云端代理会把代码推送到你的远程仓库，方便你审查并合并它们的更改。
Connect source control	连接源代码管理
Upgrade to configure Cloud Agents	升级后即可配置云端代理
Cloud Agent preferences are available on plans with Cloud Agents.	只有包含云端代理的方案才能使用云端代理偏好设置。
Network	网络
Which hosts your Cloud Agents may reach.	云端代理可以访问哪些主机。
Allow all sites	允许所有网站
Credentials used by Cloud Agents started from this account.	从此账户启动的云端代理所使用的凭据。
Runs history	运行历史
Loading run activity	正在加载运行活动
Loading table data	正在加载表格数据
Trigger	触发方式
Origin isn't available for you yet	Origin 暂不对你开放
The address may be mistyped, or it is an organization page and the selected organization can't be opened.	地址可能写错了，或者这是组织页面，而当前所选组织无法打开。
No secrets	还没有机密
Go to overview	前往概览
Collapse sidebar	收起侧栏
Resize sidebar	调整侧栏大小
Status messages	状态消息
Products	产品
Extend the agent with skills, subagents, MCP servers, hooks, rules and commands.	用技能、子智能体、MCP 服务器、钩子、规则和命令扩展智能体。
Find apps like GitHub and Slack in Integrations.	在集成中查找 GitHub 和 Slack 这类应用。
Your marketplaces	你的市场
Set monthly limit	设置每月上限
Looking for more? Browse the full marketplace ↗	还想要更多？浏览完整市场
Developer Tools	开发者工具
Communication	沟通
Productivity	效率
Data	数据
Design	设计
Marketing	营销
Sales	销售
Infrastructure	基础设施
cached	已缓存
Date	日期
Date (UTC)	日期（UTC）
Reference	参考
Fingerprint	指纹
Capabilities	能力
Page	页
Pricing and rate limit	价格和速率限制
More plan actions	更多方案操作
Weekly included usage by product	按产品划分的每周包含用量
Filter invoices	筛选发票
Download all	全部下载
AI line edits	AI 行编辑
Set password	设置密码
Chart interval	图表间隔
Export chart as CSV	将图表导出为 CSV
Search plugins	搜索插件
Always create PRs	始终创建 PR
Automatically fix CI failures	自动修复 CI 失败
Branch prefix	分支前缀
Default repository or environment	默认仓库或环境
Post artifacts to GitHub	将产物发布到 GitHub
Slack settings	Slack 设置
Chart controls	图表控件
Granted on	授予于
Loading card	正在加载卡片
Manage Apps	管理应用
More key types	更多密钥类型
No canvases	还没有 Canvas
No pages	还没有页面
Request type	请求类型
Search API keys by name, key or ID	按名称、密钥或 ID 搜索 API 密钥
Search environments	搜索环境
Search voices	搜索语音
Activity highlights	活动摘要
Activity metric	活动指标
Browse the full marketplace	浏览完整市场
Current streak	当前连续天数
Hide Getting started	隐藏入门
Loading Tokens per day	正在加载每日 Token
Longest streak	最长连续天数
Looking for more?	还想要更多？
Manage Notifications	管理通知
Most active day	最活跃的一天
Most active month	最活跃的月份
Agents follow up on their pull requests when CI fails.	当 CI 失败时，智能体会跟进它们的拉取请求。
Canvases shared from Cursor appear here.	从 Cursor 分享的 Canvas 会显示在这里。
Chart series	图表系列
Conversation ID	对话 ID
Current: Tier	当前档位
Cursor Canvases	Cursor Canvas
Default, cursor/	默认，cursor/
Featured models	精选模型
Filter usage	筛选用量
Grok Bot Pages	Grok Bot 页面
How agents share screenshots and recordings on pull requests.	智能体如何在拉取请求中分享截图和录屏。
Linked workspaces and notifications.	已关联的工作区和通知。
Live canvases and published snapshots from Cursor.	来自 Cursor 的实时 Canvas 和已发布快照。
Loading your payment methods…	正在加载你的付款方式…
Open a pull request when a Cloud Agent finishes.	云端代理完成后打开拉取请求。
Pages shared from Grok Bot appear here.	从 Grok Bot 分享的页面会显示在这里。
Pages shared from Grok Bot.	从 Grok Bot 分享的页面。
Pages, apps, and canvases you have shared.	你已分享的页面、应用和 Canvas。
Prepended to every branch an agent creates.	加在智能体创建的每个分支名称前面。
Repository default	仓库默认值
Request increase	申请提高限额
Sell, Share, or Use Your Data for Targeted Advertising	出售、分享或将你的数据用于定向广告
The branch agents start from.	智能体开始工作的分支。
The model your Cloud Agents start with.	云端代理启动时使用的模型。
The repository or environment agents open when a prompt names none.	当提示没有指定仓库或环境时，智能体所打开的仓库或环境。
xAI Chat Playground	xAI 聊天实验场
You have no saved payment methods.	你还没有保存的付款方式。
Browse built-in voices or clone your own: use them in	浏览内置语音，或克隆你自己的声音，用于
Change Photo	更换照片
Checking export availability.	正在检查是否可以导出。
Connect Apple account	连接 Apple 账户
Connect Google account	连接 Google 账户
Connect source control, chat and issue trackers.	连接源代码管理、聊天和议题跟踪工具。
Edit Name	编辑名称
Edit Share Data	编辑共享数据
Filter API keys	筛选 API 密钥
Filter by conversation ID	按对话 ID 筛选
Filter connected plugins	筛选已连接的插件
Filter voices	筛选语音
Find MCP servers in	查找 MCP 服务器：
Find apps like GitHub and Slack in	查找 GitHub 和 Slack 这类应用：
Manage Chimes	管理提示音
Manage Two-step verification	管理两步验证
No chat logs yet.	还没有聊天日志。
Not available yet	暂不可用
Search by name or ID	按名称或 ID 搜索
Search by name, key or ID	按名称、密钥或 ID 搜索
Security check	安全检查
Set up your team	设置你的团队
Starting a team isn't available here yet.	这里暂时还不能创建团队。
Task Sent, Result Arrives, Needs Decision, Error	任务已发送、结果已返回、需要你决定、错误
Unlink X account	取消关联 X 账户
You can clone voices via the Grok API with an Enterprise plan. Contact our team to learn more.	企业版可以通过 Grok API 克隆语音。联系我们的团队了解更多。
Your plan can take teammates. Each one adds a seat, billed to you.	你的方案可以添加队友。每增加一位都会增加一个席位，并向你收费。
Agent lines of code	智能体代码行数
Lines edited	已编辑的行
Back Button	返回
CLI with	CLI，使用
Cursor (legacy)	Cursor（旧版）
Edit Base branch	编辑基础分支
Edit Branch prefix	编辑分支前缀
Filter files	筛选文件
Filter Icon	筛选
Loading Grok sessions.	正在加载 Grok 会话。
Loading personal machine settings	正在加载个人机器设置
Loading self-hosted machine settings	正在加载自托管机器设置
Manage Cookie settings	管理 Cookie 设置
No default	无默认值
Runs by outcome	按结果查看运行
Search apps	搜索应用
Search apps...	搜索应用…
Search Icon	搜索
Select all files	全选文件
Sign-in methods	登录方式
Start a worker from the	从以下位置启动工作进程
Tab completions	Tab 补全
Usage is loading.	正在加载用量。
API keys that open your apps.	用于打开你的应用的 API 密钥。
App API keys	应用 API 密钥
App secrets	应用机密
Change Default model	更改默认模型
Change Default repository or environment	更改默认仓库或环境
Filter apps	筛选应用
Filter voice conversations	筛选语音对话
From your plugins	来自你的插件
Loading getting started	正在加载入门内容
Manage sign-in methods on accounts.x.ai	在 accounts.x.ai 上管理登录方式
New app	新建应用
No image logs yet.	还没有图像日志。
No recent conversations	最近没有对话
No video logs yet.	还没有视频日志。
Secrets the apps you publish can read at runtime.	你发布的应用在运行时可以读取的机密。
Select all conversations	全选对话
Sign in with Google, Apple or X.	使用 Google、Apple 或 X 登录。
Voice conversations	语音对话
Voice conversations will appear here once calls have been made.	进行过通话后，语音对话会显示在这里。
You haven't published an app yet.	你还没有发布应用。
Your apps	你的应用
Caller	调用方
Canvases	Canvas
Destination	目标
Contact	联系
Unlink	取消关联
Consent	同意
Leg.Interest	合法权益
Latest	最新
Pagination	分页
App	应用
Updated	已更新
`;

  function parsePairs(raw) {
    const pairs = [];
    const seen = new Set();
    for (const line of String(raw).split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const tab = trimmed.indexOf("\t");
      if (tab <= 0) continue;
      const en = trimmed.slice(0, tab).trim();
      const zh = trimmed.slice(tab + 1).trim();
      if (!en || !zh) continue;
      if (seen.has(en)) continue;
      seen.add(en);
      pairs.push([en, zh]);
    }
    return pairs;
  }

  const PAIRS = parsePairs(RAW);

  const BRANDS = new Set(
    [
      "resend",
      "x",
      "slack",
      "github",
      "gitlab",
      "google drive",
      "gmail",
      "google calendar",
      "datadog",
      "atlassian",
      "jira",
      "confluence",
      "linear",
      "notion",
      "figma",
      "stripe",
      "vercel",
      "sentry",
      "pagerduty",
      "supabase",
      "cloudflare",
      "cursor",
      "grok",
      "grok build",
      "grok bot",
      "grok origin",
      "origin",
      "codebase",
      "microsoft teams",
      "outlook",
      "onedrive",
      "sharepoint",
      "zoom",
      "discord",
      "asana",
      "hubspot",
      "salesforce",
      "intercom",
      "zendesk",
      "postgres",
      "mongodb",
      "redis",
      "aws",
      "azure",
      "docker",
      "kubernetes",
      "npm",
      "openai",
      "anthropic",
      "perplexity",
      "exa",
      "firecrawl",
      "browserbase",
      "context7",
      "playwright",
      "twilio",
      "shopify",
      "airtable",
      "dropbox",
      "box",
      "canva",
      "monday.com",
      "trello",
      "clickup",
      "granola",
      "hex",
      "snowflake",
      "databricks",
      "bigquery",
      "posthog",
      "amplitude",
      "mixpanel",
      "segment",
      "webflow",
      "wordpress",
      "netlify",
      "render",
      "railway",
      "fly.io",
      "neon",
      "planetscale",
      "prisma",
      "clerk",
      "auth0",
      "okta",
      "canvas",
    ].map((item) => item.toLowerCase())
  );

  const PRESERVE = new Set(
    [
      "grok",
      "grok build",
      "supergrok",
      "bugbot",
      "github",
      "gitlab",
      "bitbucket",
      "stripe",
      "okta",
      "slack",
      "linear",
      "sentry",
      "jira",
      "notion",
      "figma",
      "azure",
      "aws",
      "gcp",
      "google",
      "apple",
      "microsoft",
      "discord",
      "oauth",
      "oidc",
      "jwt",
      "saml",
      "scim",
      "sso",
      "mcp",
      "json",
      "csv",
      "pdf",
      "html",
      "css",
      "api",
      "url",
      "id",
      "ip",
      "vat",
      "cvc",
      "sla",
      "sdk",
      "cli",
      "hipaa",
      "soc 2",
      "utc",
      "dns",
      "ssh",
      "tls",
      "ssl",
      "sku",
      "ui",
      "ux",
      "ai",
      "llm",
      "pr",
      "prs",
      "3d secure",
      "excel",
      "utf-8",
      "plus",
      "visa",
      "mastercard",
      "american express",
      "app store",
      "play store",
      "grok bot",
      "grok origin",
      "grok api",
      "grok voice api",
      "grok 4.7",
      "grok voice 3.0",
      "grok code fast",
      "grok 4 fast",
      "pagerduty",
      "datadog",
      "atlassian",
      "graphite",
      "jira",
      "confluence",
      "google drive",
      "microsoft teams",
      "azure devops",
      "bitbucket cloud",
      "bitbucket",
      "spacexsi",
      "cursor",
      "altair",
      "ara",
      "atlas",
      "aurora",
      "carina",
      "castor",
      "celeste",
      "cosmo",
      "eve",
      "helios",
      "rest",
      "origin",
      "tab",
    ].map((item) => item.toLowerCase())
  );

  function normalize(raw) {
    return String(raw == null ? "" : raw)
      .replace(/\u00a0/g, " ")
      .replace(/[’‘]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/\s+/g, " ")
      .trim();
  }

  function zhUnit(word) {
    const base = String(word || "")
      .toLowerCase()
      .replace(/s$/, "");
    const map = {
      second: "秒",
      minute: "分钟",
      hour: "小时",
      day: "天",
      week: "周",
      month: "个月",
      year: "年",
    };
    return map[base] || word;
  }

  const MONTHS = {
    january: 1,
    jan: 1,
    february: 2,
    feb: 2,
    march: 3,
    mar: 3,
    april: 4,
    apr: 4,
    may: 5,
    june: 6,
    jun: 6,
    july: 7,
    jul: 7,
    august: 8,
    aug: 8,
    september: 9,
    sep: 9,
    sept: 9,
    october: 10,
    oct: 10,
    november: 11,
    nov: 11,
    december: 12,
    dec: 12,
  };

  function zhMonthDay(text) {
    const match = String(text)
      .trim()
      .match(/^([A-Za-z]+)\s+(\d{1,2})(?:,\s*(\d{4}))?$/);
    if (!match) return String(text).trim();
    const month = MONTHS[match[1].toLowerCase()];
    if (!month) return String(text).trim();
    if (match[3]) return `${match[3]}年${month}月${match[2]}日`;
    return `${month}月${match[2]}日`;
  }

  function zhTokenCount(num, suffix) {
    const value = Number(num) * { K: 1e3, M: 1e6, B: 1e9 }[(suffix || "").toUpperCase()];
    if (!Number.isFinite(value)) return `${num}${suffix || ""}`;
    if (value >= 1e8) {
      const yi = value / 1e8;
      return `${String(Math.round(yi * 10) / 10).replace(/\.0$/, "")} 亿`;
    }
    if (value >= 1e4) {
      const wan = value / 1e4;
      return `${String(Math.round(wan * 10) / 10).replace(/\.0$/, "")} 万`;
    }
    return String(value);
  }

  const PATTERNS = [
    {
      re: /^(\d+)\s+installed$/i,
      fn(match) {
        return `已安装 ${match[1]} 个`;
      },
    },
    {
      re: /^All\s+(\d+)\s+runs?\s+succeeded$/i,
      fn(match) {
        return `全部 ${match[1]} 次运行已成功`;
      },
    },
    {
      re: /^(\d+)\s+of\s+(\d+)\s+runs?\s+succeeded$/i,
      fn(match) {
        return `${match[2]} 次运行中有 ${match[1]} 次成功`;
      },
    },
    {
      re: /^([\d,]+)\s+runs\s*[·•]\s*(\d+(?:\.\d+)?)%\s*success$/i,
      fn(match) {
        return `${match[1]} 次运行 · ${match[2]}% 成功`;
      },
    },
    {
      re: /^(\d+)\/(\d+)$/,
      fn(match) {
        return `${match[1]}/${match[2]}`;
      },
    },
    {
      re: /^Looking for more\?\s*Browse the full marketplace[\s↗→]*$/i,
      fn() {
        return "还想要更多？浏览完整市场";
      },
    },
    {
      re: /^Browse the full marketplace[\s↗→]*$/i,
      fn() {
        return "浏览完整市场";
      },
    },
    {
      re: /^No lines edited · ([A-Za-z]+ \d{1,2}, \d{4})$/,
      fn(match) {
        return `没有编辑过的行 · ${zhMonthDay(match[1])}`;
      },
    },
    {
      re: /^No tab completions · ([A-Za-z]+ \d{1,2}, \d{4})$/,
      fn(match) {
        return `没有 Tab 补全 · ${zhMonthDay(match[1])}`;
      },
    },
    {
      re: /^([A-Za-z]+ \d{1,2}) at (\d{1,2}:\d{2}) (AM|PM)$/i,
      fn(match) {
        const half = match[3].toUpperCase() === "PM" ? "下午" : "上午";
        return `${zhMonthDay(match[1])} ${half} ${match[2]}`;
      },
    },
    {
      re: /^([A-Za-z]+ \d{1,2}, \d{4}), (\d{1,2}:\d{2}) (AM|PM)$/i,
      fn(match) {
        const half = match[3].toUpperCase() === "PM" ? "下午" : "上午";
        return `${zhMonthDay(match[1])} ${half} ${match[2]}`;
      },
    },
    {
      re: /^([A-Za-z]+) (\d{1,2})$/,
      fn(match) {
        const rendered = zhMonthDay(`${match[1]} ${match[2]}`);
        return rendered.includes("月") ? rendered : null;
      },
    },
    {
      re: /^Renews ([A-Za-z]+ \d{1,2}, \d{4})$/i,
      fn(match) {
        return `将于 ${zhMonthDay(match[1])} 续订`;
      },
    },
    {
      re: /^\$(\d[\d,]*(?:\.\d+)?) paid$/i,
      fn(match) {
        return `已支付 $${match[1]}`;
      },
    },
    {
      re: /^of \$(\d[\d,]*(?:\.\d+)?)$/i,
      fn(match) {
        return `共 $${match[1]}`;
      },
    },
    {
      re: /^(Grok Bot|Grok|Cursor|Origin|Canvas) (\d+(?:\.\d+)?)%$/i,
      fn(match) {
        return `${match[1]} ${match[2]}%`;
      },
    },
    {
      re: /^(Voice|Chat) (\d+(?:\.\d+)?)%$/i,
      fn(match, token) {
        return `${token(match[1]) || match[1]} ${match[2]}%`;
      },
    },
    {
      re: /^Actions for invoice ([A-Za-z0-9-]+)$/i,
      fn(match) {
        return `发票 ${match[1]} 的操作`;
      },
    },
    {
      re: /^Actions for (.+)$/,
      fn(match, token) {
        return `${token(match[1]) || match[1]} 的操作`;
      },
    },
    {
      re: /^Pick a sample scenario, currently (.+)$/i,
      fn(match) {
        return `选择一个示例场景，当前为 ${match[1]}`;
      },
    },
    {
      re: /^([\d,]+(?:\.\d+)?)([KMB])?\s+tokens?$/i,
      fn(match) {
        const amount = match[2] ? `${match[1]}${match[2]}` : match[1];
        return `${amount} Token`;
      },
    },
    {
      re: /^(\d+)\s+succeeded$/i,
      fn(match) {
        return `${match[1]} 次成功`;
      },
    },
    {
      re: /^(\d+)\s+success,\s+(\d+)\s+warning,\s+(\d+)\s+failure$/i,
      fn(match) {
        return `${match[1]} 次成功，${match[2]} 次警告，${match[3]} 次失败`;
      },
    },
    {
      re: /^(\d+)\s+sessions?$/i,
      fn(match) {
        return `${match[1]} 个会话`;
      },
    },
    {
      re: /^(\d+)\s+secrets?$/i,
      fn(match) {
        return `${match[1]} 个机密`;
      },
    },
    {
      re: /^(\d+)\s+permissions?$/i,
      fn(match) {
        return `${match[1]} 项权限`;
      },
    },
    {
      re: /^Used (\d+)([mhd]) ago$/i,
      fn(match) {
        const unit = { m: "分钟", h: "小时", d: "天" }[match[2].toLowerCase()];
        return `${match[1]} ${unit}前使用`;
      },
    },
    {
      re: /^Showing (\d+) personal apps$/i,
      fn(match) {
        return `显示 ${match[1]} 个个人应用`;
      },
    },
    {
      re: /^Page (\d+)$/i,
      fn(match) {
        return `第 ${match[1]} 页`;
      },
    },
    {
      re: /^Play a sample of (.+)$/,
      fn(match) {
        return `播放 ${match[1]} 的示例`;
      },
    },
    {
      re: /^Remove (.+)$/,
      fn(match) {
        return `移除 ${match[1]}`;
      },
    },
    {
      re: /^Connected as (.+) · (\d+) organizations?$/i,
      fn(match) {
        return `已连接为 ${match[1]} · ${match[2]} 个组织`;
      },
    },
    {
      re: /^(.+) · Grok Dashboard$/,
      fn(match, token) {
        const section = token(match[1]) || match[1];
        return `${section} · Grok 控制台`;
      },
    },
    {
      re: /^([A-Za-z]+ \d{1,2}) ((?:(?:Grok Bot|Chat|Voice|Cursor|Total): [\d,.]+(?:\.\d+)?[KMB]? tokens)(?: (?:Grok Bot|Chat|Voice|Cursor|Total): [\d,.]+(?:\.\d+)?[KMB]? tokens)*)$/,
      fn(match) {
        const rest = match[2]
          .replace(/\bChat:/g, "聊天：")
          .replace(/\bVoice:/g, "语音：")
          .replace(/\bTotal:/g, "合计：")
          .replace(/\btokens\b/g, "Token");
        return `${zhMonthDay(match[1])} ${rest}`;
      },
    },
    {
      re: /^Resets\s+([A-Za-z]+\s+\d{1,2})\s*[·•]\s*Set monthly limit$/i,
      fn(match) {
        return `将于 ${zhMonthDay(match[1])} 重置 · 设置每月上限`;
      },
    },
    {
      re: /^Resets\s+([A-Za-z]+\s+\d{1,2})\s*[·•]?\s*$/i,
      fn(match) {
        return `将于 ${zhMonthDay(match[1])} 重置`;
      },
    },
    {
      re: /^\$(\d[\d,]*(?:\.\d+)?)\s+used this month$/i,
      fn(match) {
        return `本月已用 $${match[1]}`;
      },
    },
    {
      re: /^([A-Za-z]+)\s+(\d{1,2})\s*[–—-]\s*(\d{1,2}),\s*(\d{4})$/,
      fn(match) {
        const month = MONTHS[match[1].toLowerCase()];
        if (!month) return null;
        return `${match[4]}年${month}月${match[2]}日至${match[3]}日`;
      },
    },
    {
      re: /^([A-Za-z]+\s+\d{1,2})\s*[–—-]\s*([A-Za-z]+\s+\d{1,2},\s*\d{4})$/,
      fn(match) {
        return `${zhMonthDay(match[1])}至${zhMonthDay(match[2])}`;
      },
    },
    {
      re: /^Displaying\s+(\d+)$/i,
      fn(match) {
        return `显示 ${match[1]} 条`;
      },
    },
    {
      re: /^(\d+)\s+of\s+(\d+)\s+on$/i,
      fn(match) {
        return `${match[1]} / ${match[2]} 已开启`;
      },
    },
    {
      re: /^Current:\s*Tier\s+(\d+)$/i,
      fn(match) {
        return `当前：第 ${match[1]} 档`;
      },
    },
    {
      re: /^(.+?(?:\s*[·•]\s*.+)+)$/,
      fn(match) {
        const parts = match[1].split(/\s*[·•]\s*/);
        const translated = parts.map((part) => {
          let item = part.match(/^([\d,]+)\s*RPM$/i);
          if (item) return `${item[1]} 次/分钟`;
          item = part.match(/^([\d,]+)\s*RPS$/i);
          if (item) return `${item[1]} 次/秒`;
          item = part.match(/^(\d+(?:\.\d+)?)([KMB])\s*TPM$/i);
          if (item) return `${zhTokenCount(item[1], item[2])} Token/分钟`;
          item = part.match(/^([\d,]+)\s*TPM$/i);
          if (item) return `${item[1]} Token/分钟`;
          item = part.match(/^([\d,]+)\s*CST$/i);
          if (item) return `${item[1]} CST`;
          return null;
        });
        if (translated.some((part) => !part)) return null;
        return translated.join(" · ");
      },
    },
    {
      re: /^([\d,]+)\s*CST$/i,
      fn(match) {
        return `${match[1]} CST`;
      },
    },
    {
      re: /^\$(\d[\d,]*(?:\.\d+)?)\s*\/\s*minute\s*\(\$(\d[\d,]*(?:\.\d+)?)\s*\/\s*hour\)$/i,
      fn(match) {
        return `$${match[1]} / 分钟（$${match[2]} / 小时）`;
      },
    },
    {
      re: /^\$(\d[\d,]*(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)([KMB])\s+characters$/i,
      fn(match) {
        return `$${match[1]} / ${zhTokenCount(match[2], match[3])}字符`;
      },
    },
    {
      re: /^\$(\d[\d,]*(?:\.\d+)?)\s*\/\s*hr$/i,
      fn(match) {
        return `$${match[1]} / 小时`;
      },
    },
    {
      re: /^(.+?)\s*\((Non-Reasoning|Reasoning)\)$/i,
      fn(match) {
        const kind = match[2].toLowerCase() === "reasoning" ? "推理" : "非推理";
        return `${match[1]}（${kind}）`;
      },
    },
    {
      re: /^\((Non-Reasoning|Reasoning)\)$/i,
      fn(match) {
        return match[1].toLowerCase() === "reasoning" ? "（推理）" : "（非推理）";
      },
    },
    {
      re: /^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/,
      fn(match) {
        const rendered = zhMonthDay(`${match[1]} ${match[2]}, ${match[3]}`);
        return rendered.includes("月") ? rendered : null;
      },
    },
    {
      re: /^([A-Za-z]+)\s+(\d{4})$/,
      fn(match) {
        const month = MONTHS[match[1].toLowerCase()];
        if (!month) return null;
        return `${match[2]}年${month}月`;
      },
    },
    {
      re: /^Show\s+(\d+)\s+more$/i,
      fn(match) {
        return `再显示 ${match[1]} 项`;
      },
    },
    {
      re: /^Tier\s+(\d+)$/i,
      fn(match) {
        return `第 ${match[1]} 档`;
      },
    },
    {
      re: /^(.+?)\s*\/\s*(Cursor|Grok)$/,
      fn(match, token) {
        let left = token(match[1]);
        const on = match[1].match(/^([A-Za-z][\w.]*)\s+on\s+([A-Z][\w .]+)$/);
        if (!left && on) left = `${on[2]} 上的 ${on[1]}`;
        return `${left || match[1]} / ${match[2]}`;
      },
    },
    {
      re: /^[a-z]{2}-(?:[a-z]+-)+\d+$/,
      fn(match) {
        return match[0];
      },
    },
    {
      re: /^(\d+)%$/,
      fn(match) {
        return `${match[1]}%`;
      },
    },
    {
      re: /^(.+?)\s*[·•]\s*(\d+(?:\.\d+)?)([KMB])\s*Context$/i,
      fn(match, token) {
        const label = token(match[1]) || match[1];
        return `${label} · ${zhTokenCount(match[2], match[3])}上下文`;
      },
    },
    {
      re: /^\$(\d[\d,]*(?:\.\d+)?)\/month for (\d+) months?$/i,
      fn(match) {
        return `前 ${match[2]} 个月每月 $${match[1]}`;
      },
    },
    {
      re: /^Then\s+\$(\d[\d,]*(?:\.\d+)?)\s*\/\s*month$/i,
      fn(match) {
        return `之后每月 $${match[1]}`;
      },
    },
    {
      re: /^(\d+)% off for (\d+) months?, then \$(\d[\d,]*(?:\.\d+)?) monthly$/i,
      fn(match) {
        return `前 ${match[2]} 个月优惠 ${match[1]}%，之后每月 $${match[3]}`;
      },
    },
    {
      re: /^([A-Z0-9]{1,4})\s*\/\s*Grok Bot\s*\/\s*(.+)$/,
      fn(match, token) {
        const plan = token(match[2]) || match[2];
        return `${match[1]} / Grok Bot / ${plan}`;
      },
    },
    {
      re: /^([A-Za-z][\w.]*)\s+on\s+([A-Z][\w .]+)$/,
      fn(match) {
        return `${match[2]} 上的 ${match[1]}`;
      },
    },
    {
      re: /^(\d+(?:\.\d+)?)x$/i,
      fn(match) {
        return `${match[1]} 倍`;
      },
    },
    {
      re: /^\$(\d[\d,]*(?:\.\d+)?)$/,
      fn(match) {
        return `$${match[1]}`;
      },
    },
    {
      re: /^(\d+(?:\.\d+)?)([KMB])$/,
      fn(match) {
        return `${zhTokenCount(match[1], match[2])}`;
      },
    },
    {
      re: /^(Updated|Created|Edited|Added|Invited|Removed)\s+(\d+)\s+(seconds?|minutes?|hours?|days?|weeks?|months?|years?)\s+ago$/i,
      fn(match) {
        const label = {
          updated: "更新于",
          created: "创建于",
          edited: "编辑于",
          added: "添加于",
          invited: "邀请于",
          removed: "移除于",
        }[match[1].toLowerCase()];
        return `${label} ${match[2]} ${zhUnit(match[3])}前`;
      },
    },
    {
      re: /^(\d+)\s+(seconds?|minutes?|hours?|days?|weeks?|months?|years?)\s+ago$/i,
      fn(match) {
        return `${match[1]} ${zhUnit(match[2])}前`;
      },
    },
    {
      re: /^(\d+)\s+(seconds?|minutes?|hours?|days?|weeks?|months?|years?)\s+(?:left|remaining)$/i,
      fn(match) {
        return `剩余 ${match[1]} ${zhUnit(match[2])}`;
      },
    },
    {
      re: /^Expires in\s+(\d+)\s+(seconds?|minutes?|hours?|days?|weeks?|months?|years?)$/i,
      fn(match) {
        return `${match[1]} ${zhUnit(match[2])}后到期`;
      },
    },
    {
      re: /^in\s+(\d+)\s+(seconds?|minutes?|hours?|days?|weeks?|months?|years?)$/i,
      fn(match) {
        return `${match[1]} ${zhUnit(match[2])}后`;
      },
    },
    {
      re: /^Renews on (.+)$/i,
      fn(match) {
        return `将于 ${match[1]} 续订`;
      },
    },
    {
      re: /^Your (?:plan|subscription) renews on (.+)$/i,
      fn(match) {
        return `你的方案将于 ${match[1]} 续订`;
      },
    },
    {
      re: /^Next invoice on (.+)$/i,
      fn(match) {
        return `下一张发票日期：${match[1]}`;
      },
    },
    {
      re: /^(Created|Joined|Expires|Expired|Last used|Last active|Updated|Member since) on (.+)$/i,
      fn(match) {
        const kind = match[1].toLowerCase();
        if (kind === "expired") return `已于 ${match[2]} 过期`;
        const label = {
          created: "创建于",
          joined: "加入于",
          expires: "到期于",
          "last used": "最近使用于",
          "last active": "最近活跃于",
          updated: "更新于",
          "member since": "自",
        }[kind];
        if (kind === "member since") return `自 ${match[2]} 起成为成员`;
        return `${label} ${match[2]}`;
      },
    },
    {
      re: /^\$(\d[\d,]*(?:\.\d+)?)\s*\/\s*month$/i,
      fn(match) {
        return `$${match[1]} / 月`;
      },
    },
    {
      re: /^\$(\d[\d,]*(?:\.\d+)?)\s*\/\s*mo$/i,
      fn(match) {
        return `$${match[1]} / 月`;
      },
    },
    {
      re: /^\$(\d[\d,]*(?:\.\d+)?)\s*per\s+month$/i,
      fn(match) {
        return `每月 $${match[1]}`;
      },
    },
    {
      re: /^\$(\d[\d,]*(?:\.\d+)?)\s*\/\s*year$/i,
      fn(match) {
        return `$${match[1]} / 年`;
      },
    },
    {
      re: /^\$(\d[\d,]*(?:\.\d+)?)\s*per\s+year$/i,
      fn(match) {
        return `每年 $${match[1]}`;
      },
    },
    {
      re: /^\$(\d[\d,]*(?:\.\d+)?)\s*\/\s*(user|seat)\s*\/\s*mo(?:nth)?$/i,
      fn(match, token) {
        const noun = token(match[2]) || match[2];
        return `$${match[1]} / ${noun} / 月`;
      },
    },
    {
      re: /^\$(\d[\d,]*(?:\.\d+)?)\s*per\s+(user|seat)\s*(?:\/|per)\s*month$/i,
      fn(match, token) {
        const noun = token(match[2]) || match[2];
        return `$${match[1]} / ${noun} / 月`;
      },
    },
    {
      re: /^(\d[\d,]*)\s+(input|output)\s+tokens?$/i,
      fn(match) {
        const side = match[2].toLowerCase() === "input" ? "输入" : "输出";
        return `${match[1]} ${side} Token`;
      },
    },
    {
      re: /^(\d+)\s+members?$/i,
      fn(match) {
        return `${match[1]} 名成员`;
      },
    },
    {
      re: /^(\d+)\s+seats?$/i,
      fn(match) {
        return `${match[1]} 个席位`;
      },
    },
    {
      re: /^(\d+)\s+users?$/i,
      fn(match) {
        return `${match[1]} 位用户`;
      },
    },
    {
      re: /^(\d+)\s+invites?$/i,
      fn(match) {
        return `${match[1]} 个邀请`;
      },
    },
    {
      re: /^(\d+)\s+requests?$/i,
      fn(match) {
        return `${match[1]} 次请求`;
      },
    },
    {
      re: /^(\d+)\s+tokens?$/i,
      fn(match) {
        return `${match[1]} Token`;
      },
    },
    {
      re: /^(\d+)\s+keys?$/i,
      fn(match) {
        return `${match[1]} 个密钥`;
      },
    },
    {
      re: /^(\d+)\s+invoices?$/i,
      fn(match) {
        return `${match[1]} 张发票`;
      },
    },
    {
      re: /^(\d+)\s+repositor(?:y|ies)$/i,
      fn(match) {
        return `${match[1]} 个仓库`;
      },
    },
    {
      re: /^(\d+)\s+files?$/i,
      fn(match) {
        return `${match[1]} 个文件`;
      },
    },
    {
      re: /^(\d+)\s+selected$/i,
      fn(match) {
        return `已选择 ${match[1]} 项`;
      },
    },
    {
      re: /^Page\s+(\d+)\s+of\s+(\d+)$/i,
      fn(match) {
        return `第 ${match[1]} 页，共 ${match[2]} 页`;
      },
    },
    {
      re: /^Showing\s+(\d+)\s*[–—-]\s*(\d+)\s+of\s+(\d+)$/i,
      fn(match) {
        return `显示第 ${match[1]}–${match[2]} 条，共 ${match[3]} 条`;
      },
    },
    {
      re: /^(\d+)\s+of\s+(\d+)(?:\s+([A-Za-z][A-Za-z ]*))?$/i,
      fn(match, token) {
        if (!match[3]) return `${match[1]} / ${match[2]}`;
        const rest = match[3].trim();
        const label = token(rest) || rest;
        return `${match[1]} / ${match[2]} ${label}`;
      },
    },
    {
      re: /^(\d+)%\s+used$/i,
      fn(match) {
        return `已使用 ${match[1]}%`;
      },
    },
    {
      re: /^Used\s+(\d+)%$/i,
      fn(match) {
        return `已使用 ${match[1]}%`;
      },
    },
    {
      re: /^(\d+)%\s+of\s+(?:your\s+)?(?:included|monthly|weekly)\s+usage$/i,
      fn(match) {
        return `已使用套餐用量的 ${match[1]}%`;
      },
    },
    {
      re: /^Last\s+(\d+)\s+days?$/i,
      fn(match) {
        return `过去 ${match[1]} 天`;
      },
    },
    {
      re: /^Last\s+(\d+)\s+hours?$/i,
      fn(match) {
        return `过去 ${match[1]} 小时`;
      },
    },
    {
      re: /^Past\s+(\d+)\s+days?$/i,
      fn(match) {
        return `过去 ${match[1]} 天`;
      },
    },
    {
      re: /^Ending in\s+(\d{2,4})$/i,
      fn(match) {
        return `尾号 ${match[1]}`;
      },
    },
    {
      re: /^(\d+)\s+(seconds?|minutes?|hours?|days?|weeks?|months?|years?)$/i,
      fn(match) {
        return `${match[1]} ${zhUnit(match[2])}`;
      },
    },
    {
      re: /^Welcome back(?:,\s*(.+))?$/i,
      fn(match) {
        return match[1] ? `欢迎回来，${match[1]}` : "欢迎回来";
      },
    },
    {
      re: /^(Welcome|Hello|Hi),\s+(.+?)\.?$/i,
      fn(match) {
        const name = match[2].replace(/\.$/, "");
        if (match[1].toLowerCase() === "welcome") return `欢迎，${name}。`;
        return `你好，${name}`;
      },
    },
    {
      re: /^Signed in as\s+(.+)$/i,
      fn(match) {
        return `当前登录：${match[1]}`;
      },
    },
    {
      re: /^Logged in as\s+(.+)$/i,
      fn(match) {
        return `当前登录：${match[1]}`;
      },
    },
    {
      re: /^Invite sent to\s+(.+)$/i,
      fn(match) {
        return `邀请已发送至 ${match[1]}`;
      },
    },
    {
      re: /^Are you sure you want to (remove|delete|revoke|cancel|disable)\s+(.+)\?$/i,
      fn(match, token) {
        const verb = {
          remove: "移除",
          delete: "删除",
          revoke: "撤销",
          cancel: "取消",
          disable: "停用",
        }[match[1].toLowerCase()];
        const objectText = token(match[2]) || match[2];
        return `确定要${verb}${objectText}吗？`;
      },
    },
  ];

  function buildIndex(pairs) {
    const exact = new Map();
    const fold = new Map();
    for (const [en, zh] of pairs) {
      const key = normalize(en);
      if (!key || !zh) continue;
      if (exact.has(key)) {
        throw new Error("Duplicate dictionary entry: " + key);
      }
      exact.set(key, zh);
      const folded = key.toLowerCase();
      if (fold.has(folded) && fold.get(folded) !== zh) {
        throw new Error("Case-insensitive conflict: " + key);
      }
      if (!fold.has(folded)) fold.set(folded, zh);
    }
    return { exact, fold };
  }

  const builtin = buildIndex(PAIRS);

  function indexCustom(custom) {
    const exact = new Map();
    const fold = new Map();
    if (!custom || typeof custom !== "object") return { exact, fold };
    for (const [rawKey, rawValue] of Object.entries(custom)) {
      if (typeof rawValue !== "string") continue;
      const key = normalize(rawKey);
      const zh = rawValue.trim();
      if (!key || !zh) continue;
      exact.set(key, zh);
      fold.set(key.toLowerCase(), zh);
    }
    return { exact, fold };
  }

  function createLookup(custom) {
    const customIndex = indexCustom(custom);

    function translateToken(raw) {
      const key = normalize(raw);
      if (!key || BRANDS.has(key.toLowerCase())) return null;
      if (customIndex.exact.has(key)) return customIndex.exact.get(key);
      if (builtin.exact.has(key)) return builtin.exact.get(key);
      const folded = key.toLowerCase();
      if (customIndex.fold.has(folded)) return customIndex.fold.get(folded);
      if (builtin.fold.has(folded)) return builtin.fold.get(folded);
      return null;
    }

    function lookup(raw) {
      const key = normalize(raw);
      if (!key || isLeftAsIs(key)) return null;
      const direct = translateToken(key);
      if (direct) return direct;
      if (PRESERVE.has(key.toLowerCase())) return null;
      for (const pattern of PATTERNS) {
        const match = pattern.re.exec(key);
        if (!match) continue;
        const translated = pattern.fn(match, translateToken);
        if (translated) return translated;
      }
      return null;
    }

    return lookup;
  }

  function isBrand(raw) {
    const key = normalize(raw).toLowerCase();
    return !!key && BRANDS.has(key);
  }

  function isLeftAsIs(raw) {
    const key = normalize(raw);
    if (!key) return true;
    const lower = key.toLowerCase();
    if (PRESERVE.has(lower) || BRANDS.has(lower)) return true;
    if (/^grok(?:-[a-z0-9][a-z0-9.-]*)+$/i.test(key)) return true;
    if (/^grok(?: voice(?: transcribe)?)? \d+(?:\.\d+)?$/i.test(key)) return true;
    if (/^[A-F0-9]{8,}$/.test(key)) return true;
    if (/^@[A-Za-z0-9_]+$/.test(key)) return true;
    if (/^[A-Za-z][A-Za-z0-9_-]*\d[A-Za-z0-9_-]*$/.test(key)) return true;
    if (/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(key)) return true;
    if (/^https?:\/\//i.test(key) || /^[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}$/.test(key)) return true;
    if (/\.(?:png|jpe?g|gif|svg|zip|json|md|tsx?|jsx?|py)$/i.test(key)) return true;
    return false;
  }

  function shouldLeave(raw) {
    return isLeftAsIs(raw);
  }

  function isDashboardUrl(href) {
    try {
      const url = new URL(href);
      const host = url.hostname.replace(/^www\./, "");
      if (host !== "grok.com") return false;
      return url.pathname === "/dashboard" || url.pathname.startsWith("/dashboard/");
    } catch (err) {
      return false;
    }
  }

  function isSensitive(raw) {
    const text = normalize(raw);
    if (!text) return false;
    if (/(?:^|\s)(?:sk|rk|xk|pk|ak|xai|gsk)-[A-Za-z0-9_\-]{8,}/i.test(text)) return true;
    if (/crsr_[A-Za-z0-9]{8,}/i.test(text)) return true;
    if (/\b(ghp|gho|github_pat|glpat|xox[baprs])_[A-Za-z0-9]{8,}/.test(text)) return true;
    if (/\bAKIA[0-9A-Z]{12,}/.test(text)) return true;
    if (/^Bearer\s+\S{8,}/i.test(text)) return true;
    if (text.length >= 28 && /^[A-Za-z0-9+/=_-]{28,}$/.test(text) && /\d/.test(text) && /[A-Za-z]/.test(text)) {
      return true;
    }
    return false;
  }

  function isCandidate(raw) {
    const text = normalize(raw);
    if (text.length < 2 || text.length > 180) return false;
    if (!/[A-Za-z]/.test(text)) return false;
    if (/[\u3400-\u9fff]/.test(text)) return false;
    if (isLeftAsIs(text)) return false;
    if (isSensitive(text)) return false;
    if (/^https?:\/\//i.test(text) || /^www\./i.test(text)) return false;
    if (/^[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}$/.test(text)) return false;
    if (/^[\d\s$€£¥.,%:+\-/()#]*$/.test(text)) return false;
    if (/[{}`;]/.test(text) && /[=()[\]]/.test(text)) return false;
    return true;
  }

  root.GrokZh = {
    createLookup,
    normalize,
    shouldLeave,
    isSensitive,
    isCandidate,
    isBrand,
    isLeftAsIs,
    isDashboardUrl,
    entryCount: builtin.exact.size,
    patternCount: PATTERNS.length,
    pairs: PAIRS,
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
