# 数据库结构查询助手

## 表前缀 → 业务域对照
> Agent 根据此映射选择正确的表，请保持更新

| 前缀 | 业务域 | 核心表举例 |
|------|--------|-----------|
| `s_` | 销售管理 | s_deputesale(委托销售), s_order(销售订单) |
| `p_` | 采购管理 | p_order(采购订单), p_orderdetail(采购明细) |
| `i_` | 库存管理 | i_allot(调拨), i_check(盘点), i_in(入库) |
| `a_` | 收付款 | a_charge(收款), a_pay(付款), a_counteract(往来核销) |
| `ac_` | 财务核算 | ac_account(科目), ac_voucher(凭证) |
| `crm_` | 客户关系 | crm_activity(活动), crm_customer(客户) |
| `c_` | 考勤管理 | c_attence(出勤), c_leave(请假) |
| `hr_` | 人力资源 | hr_accession(入职), hr_dimission(离职) |
| `b_` | 费用报销 | b_expense(费用), b_expenseapp(报销申请) |
| `mnf_` | 生产制造 | mnf_workorder(工单), mnf_bom(BOM) |
| `w_` | 仓库调度 | w_dispatch(派工), w_pass(收发) |
| `qlt_` | 质量管理 | qlt_apply(质检申请), qlt_checkup(检验) |
| `f_` | 外贸管理 | f_export(出口), f_exportapply(出口申请) |
| `pos_` | POS零售 | pos_sale(POS销售), pos_award(促销) |
| `sys_` | 系统设置 | sys_cashflow(现金流量), sys_parameter(参数) |
| `am_` | 系统菜单 | am_sysmenu(系统菜单), am_board(看板) |
| `oa_` | OA办公 | oa_action(流程), oa_addressgroup(通讯录) |

---


## sd714_szjr数据库所有表结构 (共1002个表)

---### -----------------------------------------------------
约束: 无
字段: (0 行记录)

### a_charge
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), opid(操作员ID), checkorid, empid(员工ID), paymethodid, accountid, departmentid(部门ID), shopid(门店ID), traderid(往来单位ID), credid, printtmpltid, subid, refercount, checkno, amount(金额), factamt, disc, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, bank, bankaccno, discamt, forwardamt, shoptypeid, credid2, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, isauto, referbilltype, referbillid, referitemno, productiontime, (62 行记录)

### a_chargechild
约束: PK,FK
字段: billid(单据ID), itemno(行号), moneyid, exrate, amount(金额), lcamount, covtmoneyid, covtexrate, covtamount, paymethodid, accountid, checkno, bank, bankaccno, sflag, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (31 行记录)

### a_chargedetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), refercount, referbilltype, referbillid, referitemno, moneyid, amount(金额), lcamount, disc, discamt, lcdiscamt, subid, factamt, lcfactamt, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, (32 行记录)

### a_counteract
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), traderid(往来单位ID), ctraderid, moneyid, exrate, empid(员工ID), shopid(门店ID), departmentid(部门ID), opid(操作员ID), checkorid, credid, printtmpltid, amount(金额), lcamount, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, shoptypeid, credid2, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbilltype, referbillid, referitemno, productiontime, (55 行记录)

### a_counteractdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), refercount, referbilltype, referbillid, referitemno, detailkind, exrate, amount(金额), lcamount, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, (27 行记录)

### a_exchprolos
约束: PK,FK
字段: billid(单据ID), billcode(单据编号), billdate(单据日期), billstate(单据状态), billkind, moneyid, exrate, subid, credid, opid(操作员ID), checkorid, departmentid(部门ID), shopid(门店ID), printtmpltid, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, remark(备注), check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, productiontime, (44 行记录)

### a_exchprolosdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), traderid(往来单位ID), befrexrate, befrpayamt, lcbefrpayamt, befrforwardamt, lcbefrforwardamt, lcaftrpayamt, lcaftrforwardamt, prolospayamt, prolosforwardamt, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (29 行记录)

### a_invoice
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), invoicetype, invoicer, shopid(门店ID), traderid(往来单位ID), departmentid(部门ID), empid(员工ID), opid(操作员ID), checkorid, printtmpltid, refercount, amount(金额), checkno, updatetime(更新时间), remark(备注), sflag, invoiceobject, productiontime, (22 行记录)

### a_invoiced
约束: PK,FK
字段: billid(单据ID), itemno(行号), referbilltype, referbillid, amount(金额), (5 行记录)

### a_invoicedd
约束: PK,FK
字段: billid(单据ID), itemno(行号), detailid, goodsid(货品ID), referbilltype, referbillid, referbillitemno, quantity(数量), amount(金额), skuid, (10 行记录)

### a_invoicing
约束: PK,FK
字段: billid(单据ID), billdate(单据日期), billcode(单据编号), notetypeid, invoicetypeid, redinfono, blueinvoiceno, invoicecode, invoiceno, invoicetargetid, traderid(往来单位ID), billtypeid, remark(备注), opid(操作员ID), shopid(门店ID), totalamt, invoicingpdfurl, orcode, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, noupde, blueinvoicecode, headername, invoiceflag, (37 行记录)

### a_invoicingdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), referbillid, curamount, (4 行记录)

### a_invoicinggoodsdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), referbillid, referitemno, goodsid(货品ID), curqty, curamount, (7 行记录)

### a_pay
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), shopid(门店ID), empid(员工ID), paymethodid, accountid, traderid(往来单位ID), departmentid(部门ID), opid(操作员ID), checkorid, credid, printtmpltid, subid, refercount, checkno, amount(金额), factamt, disc, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, bank, bankaccno, discamt, forwardamt, shoptypeid, credid2, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbilltype, referbillid, referitemno, productiontime, (61 行记录)

### a_paychild
约束: PK,FK
字段: billid(单据ID), itemno(行号), moneyid, exrate, amount(金额), lcamount, covtmoneyid, covtexrate, covtamount, paymethodid, accountid, checkno, bank, bankaccno, sflag, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (31 行记录)

### a_paydetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), refercount, referbilltype, referbillid, referitemno, moneyid, amount(金额), lcamount, disc, discamt, lcdiscamt, subid, factamt, lcfactamt, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, (32 行记录)

### aa_aototransfer
约束: PK,FK
字段: aototransferid, credtypeid, credname, used, shopid(门店ID), startyear, startmonth, endyear, endmonth, ndays, autotrans, transflag, (12 行记录)

### aa_aototransferitem
约束: PK,FK
字段: aototransferid, itemno(行号), traderid(往来单位ID), moneyid, transfertypeid, subjectid, departmentid(部门ID), goodsid(货品ID), projectid, empid(员工ID), credbrief, deborcred, comunpostcred, quantity(数量), price(单价), transrate, moneyformula, quantityformula, hesuantype, hideformula, skuid, (21 行记录)

### aa_baddebt_age
约束: PK
字段: baddebt_age_id, brief_caption, days, rate, (4 行记录)

### aa_baddebt_amt
约束: PK,FK
字段: recordid, subjectid, extractamt, extractdate, (4 行记录)

### aa_baddebtrate
约束: PK,FK
字段: baddebtrateid, subjectid, opposite_subid, rate, pay_subid, (5 行记录)

### aa_billflow
约束: PK,FK
字段: id, billdate(单据日期), billtype, billkind, billid(单据ID), itemno(行号), billcode(单据编号), storeid(仓库ID), goodsid(货品ID), quantity(数量), price(单价), amount(金额), eqty, eprice, eamount, difamount, ioflag, batchcode, validdate, produceddate, breferid, breferqty, brefercount, status, extqty, unitid(单位ID), unitqty, unitprice, unitrate, skuid, (30 行记录)

### aa_billflow_bak
约束: PK
字段: id, billtype, billid(单据ID), itemno(行号), detailno, (5 行记录)

### aa_billflow_depute
约束: PK,UK
字段: id, billtype, billkind, billid(单据ID), billdate(单据日期), itemno(行号), storeid(仓库ID), goodsid(货品ID), quantity(数量), price(单价), amount(金额), eqty, eprice, eamt, state, deffer, shopid(门店ID), skuid, detailno, (19 行记录)

### aa_billflowbatch
约束: PK
字段: billflowid, storeid(仓库ID), goodsid(货品ID), batchcode, quantity(数量), extqty, validdate, produceddate, pid, skuid, (10 行记录)

### aa_billflowfifo
约束: 无
字段: p_id, s_id, storeid(仓库ID), goodsid(货品ID), pqty, sqty, billdate(单据日期), useqty, skuid, (9 行记录)

### aa_billflowimei
约束: PK,FK
字段: id, billtype, billid(单据ID), billdate(单据日期), billcode(单据编号), billkind, itemno(行号), traderid(往来单位ID), storeid(仓库ID), placeid, goodsid(货品ID), skuid, imei, quantity(数量), ioflag, remark(备注), referqty, ioqty, imeireferid, (19 行记录)

### aa_billflowplace
约束: PK
字段: billflowid, storeid(仓库ID), goodsid(货品ID), placeid, quantity(数量), extqty, pid, skuid, (8 行记录)

### aa_billimei
约束: PK,FK
字段: id, billtype, billid(单据ID), itemno(行号), storeid(仓库ID), placeid, goodsid(货品ID), skuid, imei, quantity(数量), ioflag, remark(备注), instoreid, inplaceid, imeireferid, imeireferidex, (16 行记录)

### aa_bookmark_cache
约束: PK
字段: storeid(仓库ID), goodsid(货品ID), idbookmark, datebookmark, skuid, (5 行记录)

### aa_budgetdetail
约束: PK,FK
字段: budgetid, subjectid, nyear, nmonth, opid(操作员ID), voudate, vouflag, b_amount, c_amount, vouderid, (10 行记录)

### aa_cdtmplt
约束: PK,FK
字段: credtempid, credtypeid, name, (3 行记录)

### aa_cdtmpltd
约束: PK,FK
字段: credtempid, itemno(行号), subjectid, brief, debit, credit, rawdebit, rawcredit, excgrate, moneyid, price(单价), quantity(数量), departmentid(部门ID), projectid, traderid(往来单位ID), goodsid(货品ID), empid(员工ID), skuid, (18 行记录)

### aa_cred
约束: PK,FK
字段: credid, writerid, signerid, credtypeid, orderno, credno, billdate(单据日期), lastedittime, originbillno, origintype, originbillid, credyearmonth, auditorid, binderid, printtmpltid, shopid(门店ID), shoporderno, bcalcutestock, bcarrypl, isbudget, byusuan, refbillid, allotted, prlcredid, productiontime, (25 行记录)

### aa_credattachment
约束: PK,FK
字段: credid, itemno(行号), attachfilename, attachfilesuffix, attachdate, attachcontent, size, opid(操作员ID), (8 行记录)

### aa_credclear
约束: FK
字段: clearid, credid, itemno(行号), clearmemo, clearamt, cleardate, departmentid(部门ID), goodsid(货品ID), empid(员工ID), traderid(往来单位ID), projectid, subjectid, opid(操作员ID), creddate, traderdate, credtypeid, credno, skuid, (18 行记录)

### aa_creditem
约束: PK,FK
字段: credid, itemno(行号), departmentid(部门ID), projectid, paymethodid, subjectid, traderid(往来单位ID), goodsid(货品ID), empid(员工ID), orderno, brief, todebit, debit, credit, rawdebit, rawcredit, excgrate, quantity(数量), price(单价), paydate, paybillcode, unclearamt, readonly, payflag, checkdate, clearflag, currclearamt, operationdate, costprice, substock, liveamt, liveqty, happendate, cprice, stockamt, moneyid, payshopid, (37 行记录)

### aa_endadjrate
约束: PK,FK
字段: moneyid, nyear, nmonth, credtypeid, subjectid, bexcgrate, eexcgrate, (7 行记录)

### aa_frozen
约束: PK,FK
字段: id, storeid(仓库ID), goodsid(货品ID), skuid, batchcode, productdate, validdate, imei, quantity(数量), frozenall, breferid, (11 行记录)

### aa_mscash
约束: PK,FK
字段: accountid, nyear, nmonth, shopid(门店ID), moneyid, bmbala, bysumdebit, bysumcredit, tmsumdebit, tmsumcredit, tmsum, fbmbala, fbysumdebit, fbysumcredit, ftmsumdebit, ftmsumcredit, ftmsum, isinit, standardbala, foreignbala, isolddata, (21 行记录)

### aa_msdep
约束: PK,FK
字段: departmentid(部门ID), subjectid, nyear, nmonth, shopid(门店ID), moneyid, bmbala, bysumdebit, bysumcredit, tmsumdebit, tmsumcredit, tmsum, fbmbala, fbysumdebit, fbysumcredit, ftmsumdebit, ftmsumcredit, ftmsum, isolddata, (19 行记录)

### aa_msemp
约束: PK,FK
字段: empid(员工ID), subjectid, nyear, nmonth, shopid(门店ID), moneyid, bmbala, bysumdebit, bysumcredit, tmsumdebit, tmsumcredit, tmsum, fbmbala, fbysumdebit, fbysumcredit, ftmsumdebit, ftmsumcredit, ftmsum, isolddata, (19 行记录)

### aa_msfasset
约束: PK,FK
字段: fixedassetid, nyear, nmonth, shopid(门店ID), bmsrcamt, tmincsrcamt, tmdecsrcamt, deprrate, sumdprmonth, tmincdpramt, tmdecdpramt, ydpramt, tmdpramt, bmdpramt, needfresh, (15 行记录)

### aa_msgoods
约束: PK,FK
字段: goodsid(货品ID), subjectid, nyear, nmonth, shopid(门店ID), moneyid, bmbala, bysumdebit, bysumcredit, tmsumdebit, tmsumcredit, bmqtybala, byqtysumdebit, byqtysumcredit, tmqtysumdebit, tmqtysumcredit, tmsum, fbmbala, fbysumdebit, fbysumcredit, ftmsumdebit, ftmsumcredit, ftmsum, isolddata, (24 行记录)

### aa_msiasset
约束: PK,FK
字段: intangibleassetid, nyear, nmonth, shopid(门店ID), bmsrcamt, tmincsrcamt, tmdecsrcamt, sumdprmonth, bmmoramt, ymoramt, tmincmoramt, tmdecmoramt, bmdpramt, ydpramt, tmincdpramt, tmdecdpramt, needfresh, (17 行记录)

### aa_msmoney
约束: PK,FK
字段: subjectid, moneyid, nyear, nmonth, shopid(门店ID), bmbala, bysumdebit, bysumcredit, tmsumdebit, tmsumcredit, tmsum, (11 行记录)

### aa_msproj
约束: PK,FK
字段: projectid, subjectid, nyear, nmonth, shopid(门店ID), moneyid, bmbala, bysumdebit, bysumcredit, tmsumdebit, tmsumcredit, fbmbala, fbysumdebit, fbysumcredit, ftmsumdebit, ftmsumcredit, ftmsum, tmsum, isolddata, (19 行记录)

### aa_msqty
约束: PK,FK
字段: subjectid, nyear, nmonth, shopid(门店ID), moneyid, bmbala, bysumdebit, bysumcredit, tmsumdebit, tmsumcredit, tmsum, fbmbala, fbysumdebit, fbysumcredit, ftmsumdebit, ftmsumcredit, ftmsum, bmqtybala, byqtysumdebit, byqtysumcredit, tmqtysumdebit, tmqtysumcredit, isolddata, (23 行记录)

### aa_mssub
约束: PK,FK
字段: subjectid, nyear, nmonth, shopid(门店ID), moneyid, bmbala, bysumdebit, bysumcredit, tmsumdebit, tmsumcredit, tmsum, fbmbala, fbysumdebit, fbysumcredit, ftmsumdebit, ftmsumcredit, ftmsum, bmqtybala, byqtysumdebit, byqtysumcredit, tmqtysumdebit, tmqtysumcredit, isolddata, (23 行记录)

### aa_mstrader
约束: PK,FK
字段: traderid(往来单位ID), subjectid, nyear, nmonth, shopid(门店ID), moneyid, bmbala, bysumdebit, bysumcredit, tmsumdebit, tmsumcredit, tmsum, fbmbala, fbysumdebit, fbysumcredit, ftmsumdebit, ftmsumcredit, ftmsum, isolddata, (19 行记录)

### aa_onhand
约束: PK,FK
字段: storeid(仓库ID), goodsid(货品ID), startprice, startqty, startamt, usedqty, downqty, topqty, quantity(数量), price(单价), amount(金额), realqty, status, extqty, startextqty, realextqty, combinprice, remark(备注), skuid, gdownqty, gtopqty, (21 行记录)

### aa_onhandbatch
约束: PK,FK
字段: batchcode, storeid(仓库ID), goodsid(货品ID), quantity(数量), startqty, extqty, startextqty, validdate, produceddate, id, skuid, (11 行记录)

### aa_onhandimeiacc
约束: PK,FK,UK
字段: id, storeid(仓库ID), goodsid(货品ID), skuid, imei, status, (6 行记录)

### aa_onhandimeireal
约束: PK,FK,UK
字段: id, storeid(仓库ID), placeid, goodsid(货品ID), skuid, imei, status, (7 行记录)

### aa_onhandplace
约束: PK,FK
字段: placeid, storeid(仓库ID), goodsid(货品ID), quantity(数量), startqty, extqty, startextqty, skuid, (8 行记录)

### aa_oweage
约束: PK
字段: orderno, title, days, (3 行记录)

### aa_receipt_cred_tmpl
约束: PK,FK
字段: rctid, tmpno, rpttypeid, credtypeid, name, (5 行记录)

### aa_receipt_cred_tmpld
约束: PK,FK
字段: rctid, itemno(行号), subjectid, debit, credit, (5 行记录)

### aa_rpcleard
约束: PK,FK
字段: billid(单据ID), credid, itemno(行号), clearamt, isforclear, (5 行记录)

### aa_rpcleardefd
约束: PK,FK
字段: rpcleardefid, subjectid, (2 行记录)

### aa_rpcleardefm
约束: PK
字段: rpcleardefid, name, isreceivable, hitype, tikind, (5 行记录)

### aa_rpclearm
约束: PK,FK
字段: billid(单据ID), rpcleardefid, opid(操作员ID), billdate(单据日期), remark(备注), (5 行记录)

### aa_storebalance
约束: PK,FK
字段: posyear, posmonth, storeid(仓库ID), goodsid(货品ID), bqty, bprice, bamount, inqty, inamount, outqty, outamount, eqty, eprice, eamount, brqty, inrqty, outrqty, erqty, bextqty, inextqty, outextqty, eextqty, brextqty, inrextqty, outrextqty, erextqty, skuid, (27 行记录)

### aa_subbudget
约束: PK,FK
字段: subjectid, nyear, nmonth, budgetid, amount(金额), (5 行记录)

### aa_tpclear
约束: PK,FK
字段: tpclearid, itemno(行号), traderid(往来单位ID), credid, aa__itemno, clearamt, (6 行记录)

### aa_traderbalance
约束: PK,FK
字段: posyear, posmonth, traderid(往来单位ID), moneyid, bsuramt, bbalance, bscamt, blcsuramt, blcbalance, blcscamt, esuramt, ebalance, escamt, elcsuramt, elcbalance, elcscamt, (16 行记录)

### aa_traderprice
约束: PK,FK,UK
字段: id, traderid(往来单位ID), goodsid(货品ID), unitid(单位ID), moneyid, billdate(单据日期), billid(单据ID), itemno(行号), billtype, price(单价), taxprice, aprice, skuid, (13 行记录)

### aa_tradertypeprice
约束: FK
字段: id, tradetypeid, goodsid(货品ID), unitid(单位ID), sprice, update, skuid, (7 行记录)

### aa_trclear
约束: PK,FK
字段: trclearid, itemno(行号), credid, aa__itemno, traderid(往来单位ID), clearamt, (6 行记录)

### aa_usedacc
约束: 无
字段: storeid(仓库ID), goodsid(货品ID), skuid, breferid, quantity(数量), (5 行记录)

### ab_billprint
约束: PK,FK
字段: billtype, billid(单据ID), printed, billcode(单据编号), billdate(单据日期), opid(操作员ID), printdate, shopid(门店ID), mailed, (9 行记录)

### ac_account
约束: PK,FK,UK
字段: accountid, moneyid, bankid, subjectid, name, closed, iscash, isstart, balance, balinit, shopid(门店ID), upflag, downamt, topamt, (14 行记录)

### ac_accountbalance
约束: PK,FK
字段: accountid, moneyid, balance, balinit, lcbalance, lcbalinit, (6 行记录)

### ac_bankadjust
约束: PK,FK
字段: id, bankid, opid(操作员ID), billdate(单据日期), shopid(门店ID), moneyid, (6 行记录)

### ac_bankadjust_detail
约束: PK,FK
字段: id, itemno(行号), cunname, cunamount, bankname, bankamount, (6 行记录)

### ac_bankbill
约束: PK,FK
字段: bankbookid, bankid, paymethodid, billdate(单据日期), billno, debit, credit, checked, cleared, initflag, brief, sourceflag, bankcheckday, shopid(门店ID), moneyid, (15 行记录)

### ac_budget
约束: PK,FK
字段: billid(单据ID), itemno(行号), subjectid, departmentid(部门ID), projectid, traderid(往来单位ID), empid(员工ID), flowid, budamt1, budamt2, budamt3, budamt4, budamt5, budamt6, budamt7, budamt8, budamt9, budamt10, budamt11, budamt12, allamt, (21 行记录)

### ac_budgetm
约束: PK,FK,UK
字段: billid(单据ID), billdate(单据日期), billcode(单据编号), opid(操作员ID), remark(备注), checked, checkerid, shopid(门店ID), budgetid, editdate, nyear, budshopid, (12 行记录)

### ac_cashacctype
约束: PK
字段: typeid, name, (2 行记录)

### ac_cashbilld
约束: PK,FK
字段: billid(单据ID), itemno(行号), cashtype, quantity(数量), amount(金额), remark(备注), (6 行记录)

### ac_cashbillm
约束: PK,FK,UK
字段: billid(单据ID), billcode(单据编号), billdate(单据日期), accountid, writerid, shopid(门店ID), printtmpltid, remark(备注), voucherid, amount(金额), moneyid, auditbalance, (12 行记录)

### ac_cashstockcheckd
约束: PK,FK
字段: checkid, moneybillid, hqty, kqty, sqty, dqty, amount(金额), (7 行记录)

### ac_cashstockcheckm
约束: PK,FK
字段: checkid, accountid, checkdate, curramt, accamt, inamt, outamt, brief, (8 行记录)

### ac_categoryallot
约束: PK,FK
字段: allotid, cashcategoryid, daybookid, departmentid(部门ID), inamount, outamount, (6 行记录)

### ac_cfallot
约束: PK,FK
字段: flowid, credid, shopid(门店ID), credit, debit, (5 行记录)

### ac_cfallotinit
约束: PK,FK
字段: flowid, nyear, nmonth, shopid(门店ID), credit, debit, (6 行记录)

### ac_cheque
约束: PK,FK
字段: chequeid, cqbuyid, chequeno, shopid(门店ID), usage, takedate, limitamt, checkman, takeman, precheckdate, checkdate, amount(金额), remark(备注), checked, status, checkstate, paymethodid, moneyid, (18 行记录)

### ac_cqbuy
约束: PK,FK
字段: cqbuyid, opid(操作员ID), bankid, beginno, endno, buydate, shopid(门店ID), remark(备注), paymethodid, moneyid, (10 行记录)

### ac_daybook
约束: PK,FK
字段: daybookid, accountid, shopid(门店ID), opid(操作员ID), paymethodid, bookdate, credtypeid, credno, tax, debitamt, creditamt, rawdebitamt, rawcreditamt, billno, brief, subjectcode, takeman, accflag, bankflag, paymethoddate, initflag, sourceflag, bankcheckday, acccheckday, todebit, moneyid, credid, subjectdata, creditemno, (29 行记录)

### ac_expense
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), shopid(门店ID), paymethodid, accountid, traderid(往来单位ID), opid(操作员ID), checkorid, empid(员工ID), departmentid(部门ID), credid, printtmpltid, refercount, checkno, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, linkmanid, chanceid, purpose, amt, rate, famt, moneyid, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbilltype, referbillid, referitemno, productiontime, (46 行记录)

### ac_expensedetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), ietypeid, refercount, referbilltype, referbillid, referitemno, amount(金额), rate, famt, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), moneyid, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, (28 行记录)

### ac_income
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), shopid(门店ID), paymethodid, accountid, opid(操作员ID), checkorid, empid(员工ID), departmentid(部门ID), credid, printtmpltid, refercount, checkno, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, purpose, amt, rate, famt, moneyid, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbilltype, referbillid, referitemno, productiontime, (43 行记录)

### ac_incomedetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), ietypeid, refercount, referbilltype, referbillid, referitemno, amount(金额), rate, famt, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), moneyid, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, (28 行记录)

### ac_move
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), shopid(门店ID), opid(操作员ID), checkorid, empid(员工ID), departmentid(部门ID), inaccountid, outaccountid, credid, printtmpltid, refercount, checkno, amount(金额), rate_p, famt_p, purpose, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, rate_r, famt_r, credid2, shoptypeid, p_moneyid, r_moneyid, referbilltype, referbillid, referitemno, productiontime, (38 行记录)

### ac_paybill
约束: PK,FK,UK
字段: billid(单据ID), notetypeid, billdate(单据日期), billcode(单据编号), shopid(门店ID), moneyid, billstatus, opid(操作员ID), departmentid(部门ID), handlename, brief, (11 行记录)

### ac_paybilldetail
约束: PK
字段: billid(单据ID), billcode(单据编号), useddate, supplybank, supplybankname, receamtname, receaccname, recebank, billamt, acturecealamt, proposer, proposeracc, usedbank, usebankname, brief, secretkey, limitdate, limittype, payname, paybank, payaccount, paybankcode, payaddress, lastdate, paycode, acceptdate, typeid, usemeth, payername, (29 行记录)

### ac_precord
约束: PK
字段: billid(单据ID), billtype, masterbillid, endorsename, endorsedate, beendorsename, brief, (7 行记录)

### ac_recebill
约束: PK,FK,UK
字段: billid(单据ID), notetypeid, billdate(单据日期), billcode(单据编号), moneyid, billstatus, shopid(门店ID), opid(操作员ID), departmentid(部门ID), handlename, brief, (11 行记录)

### ac_recebilldetail
约束: PK
字段: billid(单据ID), billcode(单据编号), useddate, supplybank, supplybankname, receamtname, receaccname, recebank, billamt, acturecealamt, proposer, proposeracc, usedbank, usebankname, brief, secretkey, limitdate, limittype, payname, paybank, payaccount, paybankcode, payaddress, lastdate, paycode, acceptdate, typeid, usemeth, payername, (29 行记录)

### ac_returnticket
约束: PK,FK,UK
字段: billid(单据ID), billcode(单据编号), billtype, shopid(门店ID), notetype, ticketid, billdate(单据日期), returndate, returnamt, payamt, payresult, opid(操作员ID), departmentid(部门ID), handler, brief, (15 行记录)

### ac_settlement
约束: PK,FK,UK
字段: billid(单据ID), billcode(单据编号), paytype, paybill, billdate(单据日期), settlementtype, paytypeid, shopid(门店ID), opid(操作员ID), departmentid(部门ID), handler, brief, endorsedate, prendorname, endorsename, endorseamt, discountrate, discountaccrual, discountamt, payamt, discountbank, settlementaccount, payinterest, stdate, billactamt, (25 行记录)

### accoptions
约束: PK,UK
字段: optionid, optionname, optionvalue, optionlimit, memo, lcode, image, (7 行记录)

### adi_gb2004_d
约束: PK,FK
字段: fileid, itemid, itemname, itemdesc, datatype, length, beginrow, endrow, row_pos, col_pos, description, visible, updatebymaster, (13 行记录)

### adi_gb2004_m
约束: PK
字段: fileid, filename, fileformat, filedesc, corpkind, corpname, beginrow, endrow, description, (9 行记录)

### af_account
约束: PK,FK
字段: fixedassetid, itemno(行号), attachsubid, accamt, rawaccamt, attachaccountid, moneyid, excgrate, (8 行记录)

### af_attach
约束: PK,FK
字段: fixedassetid, itemno(行号), name, specific, unit, quantity(数量), amount(金额), usedate, remark(备注), faadjid, changeno, used, (12 行记录)

### af_attachinit
约束: 无
字段: fixedassetid, itemno(行号), name, specific, unit, quantity(数量), amount(金额), usedate, remark(备注), faadjid, changeno, used, isynchronous, (13 行记录)

### af_deprdata
约束: 无
字段: year, month, fixedassetid, shopid(门店ID), monthdepramtdepart, subjectid, (6 行记录)

### af_fixedasset
约束: PK,FK,UK
字段: fixedassetid, shopid(门店ID), fadeltypeid, newtypeid, statusid, fatypeid, deprmethodid, addcredid, deletecredid, cardcode, assetcode, name, specific, location, useddate, planusemonth, sumusedmonth, startsumusedmonth, planworkvalue, sumworkedvalue, startsumworkedvalue, workunit, rawamt, sumdepramt, startsumdepramt, remainamt, remainrate, monthdepramt, monthdeprrate, deproption, cleardate, clearincome, clearpay, clearmemo, cleared, address, vendorname, producename, initflag, startrawamt, astsubid, dprsubid, clearsubid, price(单价), quantity(数量), foreignamt, foreigncurid, unit, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, fixpic, pictype, incomesubid, incomeaccountid, paysubid, payaccountid, taxsubid, taxamount, fsubsidyrate, fsubsidamt, fsubsidsubid, psciencerate, pscienceamt, psciencesubid, unpayfund, unpayfundsubid, fixedassetinitid, productiontime, (71 行记录)

### af_fixedassetinit
约束: PK,FK
字段: fixedassetid, ybastdebit, sumdebit, sumcredit, bastdebit, ydprcredit, sumdprdebit, sumdprcredbit, dprcredit, ydepramt, (10 行记录)

### af_fixedassetinitdata
约束: PK,FK
字段: fixedassetid, shopid(门店ID), fadeltypeid, newtypeid, statusid, fatypeid, deprmethodid, addcredid, deletecredid, cardcode, assetcode, name, specific, location, useddate, planusemonth, sumusedmonth, startsumusedmonth, planworkvalue, sumworkedvalue, startsumworkedvalue, workunit, rawamt, sumdepramt, startsumdepramt, remainamt, remainrate, monthdepramt, monthdeprrate, deproption, cleardate, clearincome, clearpay, clearmemo, cleared, address, vendorname, producename, initflag, startrawamt, astsubid, dprsubid, clearsubid, price(单价), quantity(数量), foreignamt, foreigncurid, unit, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, fixpic, pictype, incomesubid, incomeaccountid, paysubid, payaccountid, taxsubid, taxamount, fsubsidyrate, fsubsidamt, fsubsidsubid, psciencerate, pscienceamt, psciencesubid, unpayfund, unpayfundsubid, (69 行记录)

### af_fixinit
约束: 无
字段: fixedassetid, ybastdebit, sumdebit, sumcredit, bastdebit, ydprcredit, sumdprdebit, sumdprcredbit, dprcredit, ydepramt, (10 行记录)

### af_groupbill
约束: PK
字段: groupbillid, originbillid, originbilltype, (3 行记录)

### af_iaclearbill
约束: PK,FK
字段: billid(单据ID), intangibleassetid, iachangetypeid, billdate(单据日期), billcode(单据编号), opid(操作员ID), shopid(门店ID), remark(备注), credid, clearsubid, (10 行记录)

### af_iaclearbilld
约束: PK,FK
字段: billid(单据ID), itemno(行号), incomeflag, moneyid, clearrawamt, clearamt, excgrate, subjectid, accountid, (9 行记录)

### af_iadprbill
约束: PK,FK
字段: billid(单据ID), billdate(单据日期), billcode(单据编号), opid(操作员ID), shopid(门店ID), credyearmonth, remark(备注), credid, (8 行记录)

### af_iadprbilld
约束: PK,FK
字段: billid(单据ID), intangibleassetid, planusemonth, sumusedmonth, rawamt, sumdepramt, netamt, sumdramt, netvalue, remainrate, dpramt, (11 行记录)

### af_iamodify
约束: PK,FK,UK
字段: faadjid, modtypeid, intangibleassetid, opid(操作员ID), shopid(门店ID), oldiatypeid, newiatypeid, oldstatusid, newstatusid, olddeprmethodid, newdeprmethodid, credid, billcode(单据编号), changedate, changereason, oldremainrate, newremainrate, olduseddate, newuseddate, oldplanusemonth, newplanusemonth, oldsumdepramt, newsumdepramt, oldsumdramt, newsumdramt, oldrawamt, newrawamt, oldastsubid, newastsubid, olddprsubid, newdprsubid, olddrsubid, newdrsubid, olddlsubid, newdlsubid, oldprojectid, newprojectid, modifydprsubid, modifydrsubid, (39 行记录)

### af_iamortizebill
约束: PK,FK
字段: billid(单据ID), billdate(单据日期), billcode(单据编号), opid(操作员ID), shopid(门店ID), nyear, nmonth, remark(备注), credid, (9 行记录)

### af_iamortizebilld
约束: PK,FK
字段: billid(单据ID), intangibleassetid, rawamt, sumdepramt, netamt, sumdramt, netvalue, remainrate, planusemonth, sumusedmonth, dprmethodid, amortizeamt, opid(操作员ID), (13 行记录)

### af_iamortizebilldd
约束: PK,FK
字段: billid(单据ID), intangibleassetid, departmentid(部门ID), rawamt, sumdepramt, netamt, sumdramt, netvalue, planusemonth, sumusedmonth, remainrate, dprmethodid, ownerrate, subjectid, amortizeamt, bshowname, (16 行记录)

### af_iaownerdep
约束: PK,FK
字段: departmentid(部门ID), intangibleassetid, itemno(行号), faadjid, pcode, ownerrate, used, subjectid, (8 行记录)

### af_initialist
约束: PK,FK
字段: intangibleassetid, cardcode, assetcode, name, specific, shopid(门店ID), dprmethodid, iatypeid, statusid, iachangetypeid, accdate, cleared, cleardate, addcredid, deletecredid, astsubid, dprsubid, drsubid, dlsubid, projectid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, useddate, planusemonth, sumusedmonth, startrawamt, rawamt, startsumdepramt, sumdepramt, netamt, startsumdramt, sumdramt, startnetvalue, netvalue, remainrate, initflag, (39 行记录)

### af_initlist
约束: PK,FK
字段: fixedassetid, shopid(门店ID), fadeltypeid, newtypeid, statusid, fatypeid, deprmethodid, addcredid, deletecredid, cardcode, assetcode, name, specific, location, useddate, planusemonth, sumusedmonth, startsumusedmonth, planworkvalue, sumworkedvalue, startsumworkedvalue, workunit, rawamt, sumdepramt, startsumdepramt, remainamt, remainrate, monthdepramt, monthdeprrate, deproption, cleardate, clearincome, clearpay, clearmemo, cleared, address, vendorname, producename, initflag, startrawamt, astsubid, dprsubid, clearsubid, price(单价), quantity(数量), foreignamt, foreigncurid, unit, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, fixpic, pictype, incomesubid, incomeaccountid, paysubid, payaccountid, taxsubid, taxamount, fsubsidyrate, fsubsidamt, fsubsidsubid, psciencerate, pscienceamt, psciencesubid, unpayfund, unpayfundsubid, (69 行记录)

### af_intangibleaccount
约束: PK,FK
字段: intangibleassetid, itemno(行号), attachsubid, accamt, rawaccamt, attachaccountid, moneyid, excgrate, (8 行记录)

### af_intangibleasset
约束: PK,FK
字段: intangibleassetid, cardcode, assetcode, name, specific, shopid(门店ID), dprmethodid, iatypeid, statusid, iachangetypeid, accdate, cleared, cleardate, addcredid, deletecredid, astsubid, dprsubid, drsubid, dlsubid, projectid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, useddate, planusemonth, sumusedmonth, startrawamt, rawamt, startsumdepramt, sumdepramt, netamt, startsumdramt, sumdramt, startnetvalue, netvalue, remainrate, initflag, (39 行记录)

### af_intangibleassetd
约束: PK,FK
字段: intangibleassetid, moneyid, itemno(行号), faadjid, pcode, used, fybastdebit, ybastdebit, excgrate, initybastdebit, sumdebit, sumcredit, bastdebit, initfybastdebit, fsumdebit, fsumcredit, fbastdebit, subjectid, (18 行记录)

### af_intangibleassetinit
约束: PK,FK
字段: intangibleassetid, ybastdebit, sumdebit, sumcredit, bastdebit, ydprcredit, sumdprdebit, sumdprcredbit, dprcredit, ydrcredit, sumdrdebit, sumdrcredbit, drcredit, (13 行记录)

### af_intangibleassetinitd
约束: PK,FK
字段: intangibleassetid, moneyid, ybastdebit, sumdebit, sumcredit, bastdebit, fybastdebit, fsumdebit, fsumcredit, fbastdebit, excgrate, (11 行记录)

### af_modify
约束: PK,FK,UK
字段: faadjid, modtypeid, fixedassetid, opid(操作员ID), shopid(门店ID), oldstatusid, newstatusid, olddeprmethodid, newdeprmethodid, credid, code, changedate, changereason, workunit, oldrawamt, newrawamt, oldplanusemonth, newplanusemonth, oldsumdepramt, newsumdepramt, oldplanworkvalue, newplanworkvalue, oldlocation, newlocation, oldremainrate, newremainrate, oldremainamt, newremainamt, newsumusedmonth, newsumworkedvalue, oldastsubid, newastsubid, oldprice, newprice, oldquantity, newquantity, subjectid, newdepsubid, olddepsubid, (39 行记录)

### af_monthwork
约束: PK,FK
字段: fixedassetid, nyear, nmonth, quantity(数量), remark(备注), (5 行记录)

### af_oldfixedasset
约束: PK,FK
字段: asssetchangeid, statusid, fixedassetid, deprmethodid, deproption, planusemonth, sumusedmonth, planworkvalue, sumworkedvalue, rawamt, sumdepramt, remainamt, remainrate, monthdepramt, monthdeprrate, astsubid, dprsubid, price(单价), quantity(数量), workunit, location, (21 行记录)

### af_oldintangibledasset
约束: PK,FK
字段: asssetchangeid, statusid, intangibleassetid, deprmethodid, planusemonth, sumusedmonth, rawamt, sumdepramt, sumdramt, netamt, netvalue, remainrate, astsubid, dprsubid, drsubid, dlsubid, projectid, iatypeid, useddate, (19 行记录)

### af_ownerdep
约束: PK,FK
字段: departmentid(部门ID), fixedassetid, itemno(行号), faadjid, pcode, ownerrate, used, subjectid, (8 行记录)

### af_ownerdepinit
约束: FK
字段: departmentid(部门ID), fixedassetid, itemno(行号), faadjid, pcode, ownerrate, used, subjectid, isynchronous, (9 行记录)

### ah_company
约束: PK
字段: companyid, comcode, comname, address, tel, email, hassub, cmlevel, closed, (9 行记录)

### ah_cvinputd
约束: PK,FK
字段: cvinputdid, cvinputmid, companyid, cvprojectid, credit, debit, (6 行记录)

### ah_cvinputm
约束: PK
字段: cvinputmid, ischeck, editempid, checkempid, remark(备注), happenddate, (6 行记录)

### ah_cvmoded
约束: PK,FK
字段: rptmodedid, cvmodemid, companyid, cvprojectid, credit, debit, (6 行记录)

### ah_cvmodem
约束: PK
字段: cvmodemid, name, remark(备注), (3 行记录)

### ah_cvproject
约束: PK
字段: cvprojectid, procode, proname, hassub, cplevel, closed, (6 行记录)

### ah_rptinput
约束: PK,FK
字段: rptinputid, rptmodeid, dataresult, happendate, (4 行记录)

### ah_rptmode
约束: PK
字段: rptmodeid, name, mode, (3 行记录)

### ai_analysis
约束: PK
字段: id, analysisdate, opid(操作员ID), period, shopid(门店ID), reporttype, analysisreport, reportfilename, filetype, (9 行记录)

### ai_analysistatics
约束: PK
字段: id, type, opid(操作员ID), state, starttime, endtime, usetime, (7 行记录)

### ai_rateupdatelog
约束: PK
字段: id, updatedate, rate, moneyid, (4 行记录)

### ai_traderfilter
约束: PK
字段: id, dflistsysorder, operator, value1, value2, relation, name, (7 行记录)

### al_accagedef
约束: PK
字段: accageid, title, days, (3 行记录)

### al_badaccagedef
约束: PK,FK
字段: badaccid, shopid(门店ID), title, days, badrate, (5 行记录)

### al_bank
约束: PK,UK
字段: bankid, bankname, accountno, samount, camount, startflag, startdate, upflag, (8 行记录)

### al_bankdetail
约束: PK,FK
字段: bankid, samount, camount, startflag, startdate, moneyid, (6 行记录)

### al_billstatus
约束: PK
字段: id, name, (2 行记录)

### al_brief
约束: PK,FK,UK
字段: briefid, briefname, brieftypeid, helpcode, code, (5 行记录)

### al_brieftype
约束: PK
字段: brieftypeid, name, (2 行记录)

### al_budgetproject
约束: PK
字段: budgetid, budgetcode, budgetname, budgettype, tocash, tosub, toproj, totrader, todepartment, toemploy, todebit, budgetmemo, (12 行记录)

### al_budgetsubject
约束: PK,FK
字段: subjectid, budgetsubid, (2 行记录)

### al_calendar
约束: PK
字段: yearid, monthid, sdate, edate, (4 行记录)

### al_cashcategory
约束: PK
字段: cashcategoryid, code, name, isin, isdetail, (5 行记录)

### al_cashflow
约束: PK
字段: flowid, code, name, isin, isdetail, finsubcodes, foutsubcodes, (7 行记录)

### al_cashproject
约束: PK
字段: cashprojectid, lcode, name, (3 行记录)

### al_changesubject
约束: PK,FK
字段: oldsubjectid, newsubjectid, (2 行记录)

### al_checktype
约束: PK
字段: id, name, (2 行记录)

### al_cost
约束: PK,FK
字段: costid, closed, subbegin, subend, subcost, (5 行记录)

### al_credlimittype
约束: PK
字段: cdlmttypeid, name, (2 行记录)

### al_credtype
约束: PK,FK
字段: credtypeid, name, typeid, shopid(门店ID), (4 行记录)

### al_credtyped
约束: PK,FK
字段: cdlmttypeid, credtypeid, subjectid, (3 行记录)

### al_deborcred
约束: PK
字段: deborcredid, name, (2 行记录)

### al_fadeltype
约束: PK,FK
字段: fadeltypeid, name, closed, subjectid, (4 行记录)

### al_fadeprmethod
约束: PK
字段: deprmethodid, name, memo, funcexpress, closed, (5 行记录)

### al_famodtype
约束: PK
字段: modtypeid, name, closed, (3 行记录)

### al_fanewtype
约束: PK,FK
字段: newtypeid, name, closed, subjectid, (4 行记录)

### al_fastatus
约束: PK,FK
字段: statusid, name, needdepr, deprmethodid, (4 行记录)

### al_fatype
约束: PK
字段: fatypeid, lcode, name, remainrate, closed, usedyear, (6 行记录)

### al_iachangetype
约束: PK
字段: iachangetypeid, lcode, name, typeid, closed, (5 行记录)

### al_iadeprmethod
约束: PK
字段: deprmethodid, name, memo, closed, (4 行记录)

### al_iamodtype
约束: PK
字段: modtypeid, name, closed, (3 行记录)

### al_iastatus
约束: PK
字段: statusid, lcode, name, (3 行记录)

### al_iatype
约束: PK
字段: iatypeid, lcode, name, parentid, remainrate, usedperiod, closed, (7 行记录)

### al_income
约束: PK,FK
字段: incomeid, closed, subbegin, subend, substock, (5 行记录)

### al_littlesubject
约束: PK
字段: subjectid, moneyid, unitid(单位ID), subtypeid, subcode, name, helpcode, isdebit, isdetail, isadjrate, tofmoney, todepartment, toproject, totrader, toqty, toemp, tocashflow, togoods, mustsign, reserved, closed, sclevels, allsubname, specialcode, costtype, recalc, costsubid, (27 行记录)

### al_money
约束: PK,UK
字段: moneyid, code, name, rate, calctype, closed, upflag, (7 行记录)

### al_newsubject
约束: PK,UK
字段: subjectid, moneyid, unitid(单位ID), subtypeid, subcode, name, helpcode, isdebit, isdetail, isadjrate, tofmoney, todepartment, toproject, totrader, toqty, toemp, tocashflow, togoods, mustsign, reserved, closed, sclevels, allsubname, specialcode, costtype, recalc, costsubid, (27 行记录)

### al_notetype
约束: PK
字段: id, name, (2 行记录)

### al_paystatus
约束: PK
字段: id, name, (2 行记录)

### al_project
约束: PK,FK,UK
字段: projectid, shopid(门店ID), upflag, name, closed, code, fullname, traderid(往来单位ID), empid(员工ID), jobtpid, jobstatusid, contcode, contamt, conttpid, biddate, recedate, bidfindate, contdate, sttdate, cmpdate, estdate, remark(备注), actdate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, opid(操作员ID), oppositionid, oporgid, opshopid, opdate, emplist, empcount, state, readlist, (47 行记录)

### al_projecttype
约束: 无
字段: projectid, name, (2 行记录)

### al_settlementtype
约束: PK
字段: id, name, (2 行记录)

### al_shoptype
约束: PK,FK,UK
字段: id, code, stypename, fshopid, fsubjectid, corrshopid, corrsubjectid, isallot, ismovevoucher, ischarge, ispay, iscounteract, isstop, defaultbill, isposaward, iscardshoptype, (16 行记录)

### al_stock
约束: PK,FK
字段: stockid, closed, subbegin, subend, subcost, (5 行记录)

### al_subject
约束: PK,FK,UK
字段: subjectid, moneyid, unitid(单位ID), subtypeid, subcode, name, helpcode, isdebit, isdetail, isadjrate, tofmoney, todepartment, toproject, totrader, toqty, toemp, tocashflow, togoods, mustsign, reserved, closed, sclevels, allsubname, costtype, recalc, costsubid, specialcode, bnationaltax, blocaltax, hospitalsubid, inflowid, outflowid, (32 行记录)

### al_subtype
约束: PK
字段: subtypeid, name, closed, (3 行记录)

### al_tickettype
约束: PK
字段: id, name, (2 行记录)

### al_transfertype
约束: PK
字段: transfertypeid, name, (2 行记录)

### al_wagedate
约束: PK
字段: countid, nyear, nmonth, firstdate, secounddate, (5 行记录)

### al_wageitem
约束: PK,UK
字段: wageitemid, name, iscalc, closed, isbase, addflag, expr, exprname, useorder, (9 行记录)

### al_wgcountitem
约束: PK,FK
字段: countwageitemid, countitemtypeid, name, unit, price(单价), closed, code, remark(备注), (8 行记录)

### al_wgcountitemtype
约束: PK
字段: countitemtypeid, name, closed, (3 行记录)

### al_wgdevidetype
约束: PK
字段: devidetypeid, name, closed, (3 行记录)

### al_wgfeetype
约束: PK,UK
字段: feetypeid, name, closed, expr, exprname, (5 行记录)

### am_billexpress
约束: PK
字段: id, billid(单据ID), billcode(单据编号), billdate(单据日期), billstate(单据状态), billtype, expressid, expresscode, amount(金额), (9 行记录)

### am_billlog
约束: PK,FK
字段: logid, billtype, billid(单据ID), billcode(单据编号), opdatetime, opid(操作员ID), oplog, (7 行记录)

### am_board
约束: PK
字段: id, title, refermenuid, sysflag, isvisible, type, (6 行记录)

### am_express
约束: PK
字段: id, code, name, issys, isquery, (5 行记录)

### am_homedata
约束: PK
字段: id, name, icnt, dnum, uptime, drate, (6 行记录)

### am_hotkey
约束: PK
字段: id, name, chname, keyvalue1, keyvalue2, keyvalue3, type, (7 行记录)

### am_kind
约束: PK
字段: id, kind, name, kindname, iskind, issys, upflag, (7 行记录)

### am_langtype
约束: PK
字段: id, code, name, remark(备注), closed, sorder, selected, logo, used, (9 行记录)

### am_language
约束: PK
字段: id, type, modeid, sysorder, kid, kind, corpid, subjectid, subtypeid, sysflag, taxitemcode, filename, lang1, lang2, lang3, lang4, lang5, lang6, lang7, lang8, lang9, lang10, lang11, lang12, lang13, lang14, lang15, lang100, (28 行记录)

### am_reporttag
约束: 无
字段: modeid, repname, repproc, layoutmodeid, menutag, (5 行记录)

### am_select
约束: 无
字段: selected, (1 行记录)

### am_syslog
约束: PK,FK
字段: syslogid, modid, opid(操作员ID), logtype, usename, opmode, operation, resultion, exetime, windowname, computername, computerip, computeruser, portno, billcode(单据编号), (15 行记录)

### am_sysmenu
说明: 导航菜单表 - 控制前端功能入口显示和权限
约束: PK
字段: id, parentid, lcode, mulev, isdetail, muindex, mutitle, page, mode, modeid, seached, smuindex, smutitle, spage, smodeid, isshow, disabled, closed, prevpage, privilegetype, isbos, basesourceid, bosuse, userorder, charttype, sysflag, prefixstr, spsiconid, isdelete, menutype, sysmenuid, fctiontype, hasmod, shownav, menukind, ispre, (36 行记录)

### am_sysparam
说明: 系统参数表 - 存储系统参数配置
约束: PK
字段: paramid, name, datavalue, datalimit, content, upflag, lcode, kind, typeid, (9 行记录)

### am_usetip
约束: PK,FK
字段: tipid, opid(操作员ID), msg, (3 行记录)

### ar_crfun
约束: PK
字段: crfunid, name, paratext, infotext, closed, (5 行记录)

### ar_guideline
约束: PK
字段: guidelineid, name, data, ispublic, (4 行记录)

### ar_mcsubrpt
约束: PK,FK
字段: mcsubrptid, subjectid, name, positionlast, shopid(门店ID), (5 行记录)

### ar_mulbaritem
约束: PK,FK
字段: mcsubrptid, itemno(行号), subjectid, title, isdebit, (5 行记录)

### ar_param
约束: PK
字段: paramid, name, kind, closed, (4 行记录)

### ar_rptdetail
约束: PK
字段: rptid, itemno(行号), rptstyleid, rptvalue, refitemno, (5 行记录)

### ar_subrange
约束: PK
字段: subrangeid, name, bsubcode, esubcode, bsublevel, esublevel, (6 行记录)

### as_tablekeys
约束: PK
字段: tablename, maxkey, (2 行记录)

### as_variables
约束: PK
字段: varname, varvalue, shopid(门店ID), (3 行记录)

### aw_countpiecewaged
约束: PK,FK
字段: billid(单据ID), itemid, empid(员工ID), countwageitemid, quantity(数量), price(单价), otprice, amount(金额), remark(备注), countitemtypeid, manuorderid, goodsid(货品ID), refbillid, citebillid, citeitemno, coefficient, workgroupid, skuid, (18 行记录)

### aw_countpiecewagem
约束: PK,FK,UK
字段: billid(单据ID), plantid, counttype, filldate, billcode(单据编号), opid(操作员ID), remark(备注), checked, checkerid, shopid(门店ID), wagebillid, refbilltype, refbillid, (13 行记录)

### aw_empchange
约束: PK,FK,UK
字段: empchangeid, empid(员工ID), changedate, billcode(单据编号), nyear, nmonth, shopid(门店ID), (7 行记录)

### aw_empchangeitem
约束: PK
字段: empchangeid, itemid, fieldid, olddata, newdata, (5 行记录)

### aw_employfield
约束: PK
字段: employfieldid, fieldname, displayname, fieldtype, (4 行记录)

### aw_moneybill
约束: PK
字段: moneybillid, name, datavalue, useflag, (4 行记录)

### aw_monthwagedata
约束: PK,FK
字段: billid(单据ID), wageitemid, empid(员工ID), datavalue, (4 行记录)

### aw_monthwagedatam
约束: PK,FK,UK
字段: billid(单据ID), billdate(单据日期), billcode(单据编号), opid(操作员ID), remark(备注), checked, checkerid, shopid(门店ID), refbillid, reffeebillid, writerid, (11 行记录)

### aw_monthwagefix
约束: PK,FK
字段: billid(单据ID), empid(员工ID), payamt, minusamt, taxableamt, feebaseamt, truepayamt, pieceamt, incometax, balamt, payed, credid, pbalamt, balrealpay, (14 行记录)

### aw_wagebalance
约束: PK,FK
字段: nyear, nmonth, dothreefee, doallot, shopid(门店ID), (5 行记录)

### aw_wgbasedata
约束: PK,FK
字段: wageitemid, empid(员工ID), datavalue, (3 行记录)

### aw_wgcalcfee
约束: PK,FK
字段: billid(单据ID), freeid, emptypeid, departmentid(部门ID), debitsubid, creditsubid, ddepartmentid, cdepartmentid, dempid, cempid, dprojectid, cprojectid, dgoodsid, cgoodsid, dtraderid, ctraderid, baseamt, tax, amount(金额), shopid(门店ID), dskuid, cskuid, (22 行记录)

### aw_wgcalcfeem
约束: PK,FK,UK
字段: billid(单据ID), billdate(单据日期), billcode(单据编号), opid(操作员ID), remark(备注), checked, checkerid, shopid(门店ID), refbillid, credid1, credid2, credid3, (12 行记录)

### aw_wgcountdata
约束: PK,FK
字段: countwageitemid, empid(员工ID), workdate, itemno(行号), datavalue, (5 行记录)

### aw_wgdivide
约束: PK,FK
字段: billid(单据ID), emptypeid, feetypeid, departmentid(部门ID), debitsubid, creditsubid, ddepartmentid, cdepartmentid, dempid, cempid, dprojectid, cprojectid, dgoodsid, cgoodsid, dtraderid, ctraderid, amount(金额), dskuid, cskuid, (19 行记录)

### aw_wgdividem
约束: PK,FK,UK
字段: billid(单据ID), billdate(单据日期), billcode(单据编号), opid(操作员ID), remark(备注), checked, checkerid, shopid(门店ID), credid, (9 行记录)

### aw_wgfeebase
约束: PK,FK
字段: baseid, freeid, emptypeid, feetypeid, departmentid(部门ID), debitsubid, creditsubid, ddepartmentid, cdepartmentid, dempid, cempid, dprojectid, cprojectid, dgoodsid, cgoodsid, dtraderid, ctraderid, shopid(门店ID), (18 行记录)

### aw_wgpay
约束: PK,FK
字段: billid(单据ID), wageitemid, empid(员工ID), datavalue, (4 行记录)

### aw_wgpaym
约束: PK,FK,UK
字段: billid(单据ID), billdate(单据日期), billcode(单据编号), opid(操作员ID), remark(备注), checked, checkerid, shopid(门店ID), refbillid, credid, productiontime, (11 行记录)

### aw_wgpaysub
约束: PK,FK
字段: payid, subjectid, isdebit, expr, shopid(门店ID), accountid, productiontime, exprname, (8 行记录)

### aw_wgtaxrate
约束: PK
字段: wagetaxrateid, lowlimit, upperlimit, takeoutrate, takeoutamt, (5 行记录)

### b_expense
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), moneyid, exrate, paymethodid, accountid, traderid(往来单位ID), opid(操作员ID), checkorid, empid(员工ID), departmentid(部门ID), shopid(门店ID), credid, printtmpltid, refercount, checkno, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, linkman, chanceid, linkmanid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, projectid, payamt, lcpayamt, referamt, amount(金额), lcamount, lcreferamt, ctraderid, productiontime, (61 行记录)

### b_expenseapp
约束: PK,FK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), moneyid, traderid(往来单位ID), opid(操作员ID), empid(员工ID), departmentid(部门ID), shopid(门店ID), printtmpltid, refercount, checkorid, projectid, expensedate, reason, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, amount(金额), referbilltype, referbillid, referitemno, productiontime, (50 行记录)

### b_expenseappdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), ietypeid, refercount, referbilltype, referbillid, referitemno, amount(金额), remark(备注), oamount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, shopid(门店ID), (27 行记录)

### b_expensechild
约束: PK,FK
字段: billid(单据ID), itemno(行号), paydate, payterm, amount(金额), lcamount, remark(备注), (7 行记录)

### b_expensedetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), ietypeid, refercount, referbilltype, referbillid, referitemno, amount(金额), lcamount, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), shopid(门店ID), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, refernamount, taxrate, taxamt, lctaxamt, excltaxamt, lcexcltaxamt, issaleexpense, lcappamount, (35 行记录)

### b_income
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), moneyid, exrate, paymethodid, accountid, opid(操作员ID), checkorid, empid(员工ID), shopid(门店ID), departmentid(部门ID), credid, printtmpltid, refercount, checkno, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, projectid, traderid(往来单位ID), payamt, lcpayamt, referamt, amount(金额), lcamount, lcreferamt, ctraderid, productiontime, (58 行记录)

### b_incomechild
约束: PK,FK
字段: billid(单据ID), itemno(行号), paydate, payterm, amount(金额), lcamount, remark(备注), (7 行记录)

### b_incomedetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), ietypeid, refercount, referbilltype, referbillid, referitemno, amount(金额), lcamount, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, taxrate, taxamt, lctaxamt, excltaxamt, lcexcltaxamt, (31 行记录)

### b_invoice
约束: PK
字段: id, billtypeid, billid(单据ID), invoicetype, invoicecode, invoiceno, invoicedate, totalamount, totaltaxamount, amount(金额), taxcontrolcode, invoicecheckcode, invoiceqrcode, openinvoicetype, (14 行记录)

### b_move
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), opid(操作员ID), checkorid, shopid(门店ID), empid(员工ID), departmentid(部门ID), inshopid, inaccountid, inmoneyid, inexrate, inamount, outshopid, outaccountid, outmoneyid, outexrate, outamount, paymethodid, credid, printtmpltid, refercount, checkno, amount(金额), lcamount, purpose, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, shoptypeid, credid2, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, productiontime, (61 行记录)

### bos_baseitemvalues
约束: PK
字段: baseitemvaluesid, items, itemvalues, name, issystem, (5 行记录)

### bos_baselookupctrl
约束: PK
字段: baselookupctrlid, sqlstr, keyfieldname, displayfieldname, columninfo, dropdownfilter, keydownlocatefields, datasetcompname, lcodefieldname, name, issystem, (11 行记录)

### bos_basesource
约束: PK
字段: basesourceid, orderno, sourcetype, datasetname, datasetcname, joinstr, conditionstr, issystem, (8 行记录)

### bos_basesourcefield
约束: PK
字段: basesourcefieldid, basesourceid, orderno, fieldtype, formattype, filtervisible, visible, fieldname, fieldcname, state, fkstate, defaultfksourceid, defaultfkfieldid, filterctrl, baseitemvaluesid, baselookupctrlid, (16 行记录)

### bos_basesourceparam
约束: PK
字段: basesourceparamid, basesourceid, paramname, paramname2, paramcname, paramtype, baseitemvaluesid, paramctrl, defaultvalue, baselookupctrlid, (10 行记录)

### bos_fielddetail
约束: PK,FK
字段: id, reportid, webbasesourceid, basesourcefieldid, itemno(行号), efieldname, cfieldname, mssqlname, mssql, msfieldtype, msformat, msshow, mszrshow, iscalculation, statisticstype, atofill, (16 行记录)

### bos_filedformat
约束: PK
字段: id, fieldtype, name, value, (4 行记录)

### bos_filter
约束: PK,FK
字段: id, parentid, reportid, webbasesourceid, basesourcefieldid, tabnamefield, filtertype, value, bvalue, evalue, linktype, (11 行记录)

### bos_filterorder
约束: PK,FK
字段: id, itemno(行号), reportid, basesourcefieldid, webbasesourceid, ordertype, (6 行记录)

### bos_formlist
约束: PK
字段: modeid, sysorder, sysflag, formid, userorder, fieldenname, fieldchname, userdefname, fieldwidth, fieldtypeid, systag, usertag, isvisible, isprint, billtype, datasource, colname, keydownfield, displayfield, dropdownfield, lookupfield, pbs, tag, mustvisible, isreadonly, issysmode, relatingfield, usercol, userrow, fieldleft, fieldtop, fieldheight, columntypeid, alignment, displayformat, editformat, isnullable, labelfont, textfont, editstyle, labelcolor, textcolor, labelstyle, labelwidth, labelalign, panel, isamount, (47 行记录)

### bos_functionfilter
约束: PK
字段: id, reportid, bosfielddetailid, defisshow, isfilter, filtertype, value, bvalue, evalue, linktype, (10 行记录)

### bos_kind
约束: PK
字段: id, kind, name, kindname, iskind, issys, upflag, (7 行记录)

### bos_modnametree
约束: PK
字段: modid, levels, modname, kind, parentid, isclose, (6 行记录)

### bos_report_design
约束: PK
字段: reportid, designstream, filterstream, (3 行记录)

### bos_reportdev
约束: PK
字段: reportid, reporttype, reportcname, designstream, state, calltype, abbname, isuser, formid, (9 行记录)

### bos_reportparam
约束: PK,FK
字段: id, reportid, itemno(行号), paramtype, name, ename, selectcontent, selectvalue, value, startdate, enddate, baselookupctrlid, (12 行记录)

### bos_reportpentr
约束: PK
字段: id, preportid, ptype, pfieldid, reportid, type, fieldid, (7 行记录)

### bos_reportpentrbill
约束: PK
字段: id, modid, fieldenname, billbasesourcefield, menukind, (5 行记录)

### bos_reportsql
约束: PK
字段: id, reportid, showsql, sql, maxsql, showmaxsql, (6 行记录)

### bos_reporttable
约束: PK
字段: reportid, reporttype, reportcname, formid, modid, isusepentr, preportid, chattype, filtershow, isusepentrbill, (10 行记录)

### bos_rptchatdetail
约束: PK
字段: id, itemno(行号), reporttableid, reportid, chattype, formlistid1, clsificationcolor1, formlistid2, clsificationcolor2, formlistid3, clsificationcolor3, formlistid4, clsificationcolor4, formlistid5, clsificationcolor5, formlistid6, clsificationcolor6, alignment, typelist, unitname1, unitname2, maxshow, (22 行记录)

### bos_rptrecord
约束: PK
字段: id, modeid, totalnum, type, monthtime, (5 行记录)

### bos_sysfun
约束: PK
字段: id, parentid, name, isvisible, sqltype, (5 行记录)

### bos_udfpassdef
约束: PK
字段: udfpassdefid, sourbilltype, sourmdtype, sourfieldno, destbilltype, destmdtype, destfieldno, (7 行记录)

### bos_userdefformula
约束: PK
字段: userdefno, billtype, mdflag, formulastr, formulastrname, id, mdflagname, (7 行记录)

### bos_userdeftype
约束: PK
字段: userdeftypeid, code, name, state, (4 行记录)

### bos_userdeftypeconfig
约束: PK
字段: userdeftypeconfigid, moduletype, moduleno, datasettype, userdeffieldno, userdeftypeid, state, menukind, (8 行记录)

### bos_webbasesource
约束: PK,FK
字段: id, reportid, parentid, mtabname, malias, cmtabname, mbasesourceid, basesourceid, tabname, alias, ctabname, fieldname1, fieldid1, mfieldname1, mfieldid1, fieldname2, fieldid2, mfieldname2, mfieldid2, linktype, additionalshow, additional, joinstr, joinfilter, ismbasesource, conditionstr, (26 行记录)

### bos_webmutilprint
约束: PK
字段: printid, modid, printname, data, (4 行记录)

### bos_webprintset
约束: 无
字段: modid, isset, printid, (3 行记录)

### bos_webprintsql
约束: PK
字段: modeid, itemno(行号), keyfield, sql, (4 行记录)

### bos_webprintsqlfileds
约束: PK
字段: modeid, itemno(行号), fieldname, fieldspecs, (4 行记录)

### bw_invoice
约束: PK,FK
字段: invoiceid, invtype, invoicetypeid, invoicetypecode, sellertaxno, sellername, selleraddressphone, sellerbankaccount, buyertaxno, buyername, buyeraddressphone, buyerbankaccount, drawer, checker, payee, invoicecode, invoiceno, invoicedate, invoicecheckcode, invoicestatus, deductibleamount, invoicetotalprice, invoicetotaltax, invoicetotalpricetax, consolidatedtaxrate, remarks, downloadurl, credno, credid, traderid(往来单位ID), h5url, devicetype, invoicespecialmark, invoicetype, taxcontrolcode, source, shopid(门店ID), opid(操作员ID), invoiceqrcode, specbid, label, pdffile, ofdfile, xmlfile, jzitemcode, jzflag, bdccode, bdcprojectcode, bdcchecktaxamt, bdctaxamt, bdcaddress, bdcflag, zladdredss, zldate, zlflag, ccsinsurancecode, ccsplatenum, ccstaxperiod, ccsvin, ccstaxamt, ccslatefee, ccsamount, revenueagency, subjectid, receivetreasury, budgetlevel, paymentunit, payaccount, paybank, customsdeclarationnum, contractno, paydeadline, dplistnum, customsseal, creator, bankseal, checkstatus, poststatus, sellerbank, buyerbank, buyeraddress, buyerphone, selleraddress, sellerphone, invoicetotalpricetaxch, zlenddate, systemname, zlstartdate, rzzt, rzsj, sbbh, appunitnumber, trannum, (93 行记录)

### bw_invoicedetail
约束: PK,FK
字段: invoiceid, itemno(行号), goodscode(货品编码), goodsextendcode, goodsname(货品名称), goodstaxitem, goodsspecification, goodsunit, goodsquantity, goodsprice, goodstotalprice, goodstotaltax, goodstaxrate, goodsdiscountlineno, pricetaxmark, preferentialmark, goodsid(货品ID), gtprojectname, gtplatenum, gtcartype, gtstartdate, gtenddate, projectname, cqzsh, mjdw, address, buildpname, sphfwssflhbbm, jzjtbl, jzjtcsfl, lslbz, xsyhzcbz, ssyhzclx_dm, taxno, projectid, (35 行记录)

### bw_passenger
约束: PK,FK
字段: invoiceid, name, idnumber, traveldate, startplace, endplace, level, vehicle, itemno(行号), (9 行记录)

### bw_transport
约束: PK,FK
字段: invoiceid, itemno(行号), transporttype, platenumber, startplace, endplace, goodsname(货品名称), (7 行记录)

### c_approval
约束: PK,FK
字段: id, itemno(行号), content, opid(操作员ID), opdate, modid, (6 行记录)

### c_attence
约束: PK,FK
字段: id, opid(操作员ID), attencedate, address, remark(备注), lng, lat, clientid, (8 行记录)

### c_attencepicture
约束: PK,FK
字段: id, itemno(行号), kind, picture, guid, filesize, (6 行记录)

### c_cashlist
约束: PK
字段: listname, date, lcendamt, shopid(门店ID), sysdate, (5 行记录)

### c_chance
约束: PK,FK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), name, traderid(往来单位ID), enddate, stage, possibility, amount(金额), closed, closereason, activityid, sourceid, rivalid, empid(员工ID), checkorid, opid(操作员ID), refercount, opdate, modifierid, updatetime(更新时间), shopid(门店ID), departmentid(部门ID), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, moneyid, printtmpltid, projectid, exrate, lcamount, disc, contactid, referbilltype, referbillid, referitemno, productiontime, (65 行记录)

### c_chancedetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), unitquantity, unitprice, quantity(数量), origprice, disc, price(单价), discamt, goodsamt, taxrate, taxamt, amount(金额), islargess, referbilltype, referbillid, referitemno, remark(备注), unitid(单位ID), barcodeid, unitqty1, unitqty2, unitqty3, origtaxprice, taxprice, lcprice, lcunitprice, lcamount, lctaxprice, lctaxamt, lcgoodsamt, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, extqty, referqty, referextqty, refercount, skuid, (52 行记录)

### c_chancestatus
约束: PK,FK
字段: id, itemno(行号), datetime, status, (4 行记录)

### c_clientpri
约束: PK
字段: id, itemno(行号), kind, member, groupopid, depmember, (6 行记录)

### c_clienttransfer
约束: PK,FK
字段: id, clientid, oldownerid, newownerid, opid(操作员ID), opdate, (6 行记录)

### c_contact
约束: PK,FK
字段: id, code, name, sex, clientid, duty, phone, fax, mobile, email, qq, weixin, department, areaid, address, picture, opid(操作员ID), opdate, editid, editdate, linkdate, remark(备注), closed, mainlink, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, userdef16, userdef17, userdef18, userdef19, userdef20, userdef21, userdef22, userdef23, userdef24, userdef25, userdef26, userdef27, userdef28, userdef29, userdef30, isref, pictureext, guid, birthdaydate, (58 行记录)

### c_contactrecord
约束: PK,FK
字段: billid(单据ID), billcode(单据编号), billkind, referbillcode, name, traderid(往来单位ID), sflag, contactid, address, contacttype, billdate(单据日期), nextdate, referbilltype, referbillid, empid(员工ID), opid(操作员ID), printtmpltid, opdate, editid, editdate, remark(备注), shopid(门店ID), billstate(单据状态), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, userdef16, userdef17, userdef18, userdef19, userdef20, userdef21, userdef22, userdef23, userdef24, userdef25, userdef26, userdef27, userdef28, userdef29, userdef30, chancetype, possibility, referitemno, productiontime, (57 行记录)

### c_event
约束: PK,FK
字段: billid(单据ID), billkind, billcode(单据编号), billdate(单据日期), name, address, isallday, startdate, enddate, referbilltype, referbillid, referbillcode, iscycle, cycletype, cyclevalue, cyclestartdate, cycleenddate, isremind, remindtime, isneedreply, opid(操作员ID), opdate, modifierid, updatetime(更新时间), remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, userdef16, userdef17, userdef18, userdef19, userdef20, userdef21, userdef22, userdef23, userdef24, userdef25, userdef26, userdef27, userdef28, userdef29, userdef30, billstate(单据状态), shopid(门店ID), code, productiontime, (59 行记录)

### c_eventdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), empid(员工ID), phone, mobile, status, (6 行记录)

### c_joblog
约束: PK,FK
字段: billid(单据ID), name, type, billdate(单据日期), empid(员工ID), description, sharelist, (7 行记录)

### c_kind
约束: PK
字段: accsetid, kind, id, name, kindname, (5 行记录)

### c_service
约束: PK,FK
字段: billid(单据ID), name, traderid(往来单位ID), billkind, linkmanid, specs, goodsid(货品ID), goodsunit, departmentid(部门ID), remark(备注), empid(员工ID), projectid, printtmpltid, opid(操作员ID), mchargeid, sertype, statustype, quantity(数量), priority, backdate, hopedate, dealdate, matter, reason, result, satisfaction, comminfoid, affixinfoid, shopid(门店ID), billcode(单据编号), billdate(单据日期), billstate(单据状态), servicetypeid, referbilltype, referbillid, refercount, batchcode, manuqty, finishedqty, consignmentqty, materialamt, seramt, otheramt, taxamt, amount(金额), forwardamt, referqty, referextqty, paymethodid, checkorid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, mshopid, extqty, referbillcode, contactphone, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, skuid, productiontime, (83 行记录)

### c_ssaleprice
约束: PK,FK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), name, traderid(往来单位ID), contactid, confirm, chanceid, startdate, enddate, amount(金额), ownerid, editid, editdate, empid(员工ID), checkorid, opid(操作员ID), refercount, updatetime(更新时间), shopid(门店ID), departmentid(部门ID), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, moneyid, printtmpltid, exrate, projectid, referbilltype, referbillid, referitemno, productiontime, (60 行记录)

### c_ssalepricedetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), unitquantity, unitprice, quantity(数量), origprice, disc, price(单价), discamt, goodsamt, taxrate, taxamt, amount(金额), islargess, referbilltype, referbillid, referitemno, remark(备注), unitid(单位ID), barcodeid, unitqty1, unitqty2, unitqty3, origtaxprice, taxprice, lcprice, lcunitprice, lcamount, lctaxprice, lctaxamt, lcgoodsamt, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, extqty, referqty, referextqty, refercount, skuid, (52 行记录)

### c_sysparam
约束: PK
字段: paramid, name, datavalue, content, (4 行记录)

### cbp_client
约束: PK,FK
字段: cbpid, traderid(往来单位ID), email, opid(操作员ID), remark(备注), mobilephone, (6 行记录)

### cm_draw
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), traderid(往来单位ID), linkman, machtypeid, storeid(仓库ID), shopid(门店ID), opid(操作员ID), checkorid, departmentid(部门ID), empid(员工ID), credid, printtmpltid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, refercount, amount(金额), updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbilltype, referbillid, referitemno, productiontime, (52 行记录)

### cm_drawbatch
约束: PK,FK
字段: billid(单据ID), itemno(行号), breferid, quantity(数量), (4 行记录)

### cm_drawdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), referorderno, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, referdetailno, (46 行记录)

### cm_expense
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), paymethodid, accountid, traderid(往来单位ID), ctraderid, amount(金额), paydate, payamount, referamt, appamt, machtypeid, opid(操作员ID), checkorid, empid(员工ID), departmentid(部门ID), shopid(门店ID), credid, printtmpltid, refercount, checkno, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, invoicetype, invoiceamt, closeinvoice, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, exrate, moneyid, lcpayamount, lcamount, lcappamt, lcreferamt, lcinvoiceamt, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, referbillid, referbilltype, referitemno, productiontime, (69 行记录)

### cm_expenseapp
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), apptype, opid(操作员ID), checkorid, shopid(门店ID), empid(员工ID), departmentid(部门ID), printtmpltid, credid, amount(金额), refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbilltype, referbillid, referitemno, productiontime, (49 行记录)

### cm_expenseappexpense
约束: PK,FK
字段: billid(单据ID), itemno(行号), refercount, referbilltype, referbillid, amount(金额), lcamount, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (23 行记录)

### cm_expenseappfinished
约束: PK,FK
字段: billid(单据ID), itemno(行号), amount(金额), refercount, referbilltype, referbillid, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referitemno, (23 行记录)

### cm_expensechild
约束: PK
字段: billid(单据ID), itemno(行号), paydate, payterm, amount(金额), remark(备注), lcamount, (7 行记录)

### cm_expensedetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), machexpid, valueaddedtaxamt, exciseamt, expenseamt, amount(金额), remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, invoiceamt, refercount, lcvalueaddedtaxamt, lcexciseamt, lcexpenseamt, lcamount, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (29 行记录)

### cm_finished
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), machtypeid, traderid(往来单位ID), opid(操作员ID), empid(员工ID), checkorid, departmentid(部门ID), shopid(门店ID), printtmpltid, credid, amount(金额), refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, productiontime, (46 行记录)

### cm_finishedbatch
约束: PK
字段: billid(单据ID), itemno(行号), breferid, quantity(数量), detailno, (5 行记录)

### cm_finisheddetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, refercount, referbilltype, referbillid, referitemno, breferid, referqty, userdef1(自定义1), userdef2(自定义2), userdef3, ioqty, remark(备注), referorderno, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, detailno, referdetailno, (47 行记录)

### cm_finisheditem
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), skuid, quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, expense, material, batchcode, productdate, validdate, refercount, ioqty, sflag, price(单价), machiningamt, referbilltype, referbillid, referitemno, referbillcode, refercheckupbillid, refercheckupitemno, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (47 行记录)

### cm_machining
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), traderid(往来单位ID), shopid(门店ID), empid(员工ID), departmentid(部门ID), opid(操作员ID), checkorid, printtmpltid, credid, refercount, closed, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, productiontime, (45 行记录)

### cm_machiningbatch
约束: PK
字段: billid(单据ID), breferid, quantity(数量), batchcode, productdate, validdate, (6 行记录)

### cm_machiningdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, tokenqty, tokenamt, wastedqty, wastedamt, refercount, referbilltype, referbillid, referitemno, breferid, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, detailno, standardqty, lossrate, lossqty, orderrow, (53 行记录)

### cm_machiningitem
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), skuid, quantity(数量), finishedqty, deliverydate, refercount, referbilltype, referbillid, referitemno, referbillcode, closed, sflag, price(单价), machiningamt, extqty, referqty, referextqty, bomversionid, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, productrow, sorderbillcode, (38 行记录)

### cm_machiningsub
约束: PK,FK
字段: billid(单据ID), itemno(行号), subgoodsid, orderno, rate, quantity(数量), tokenqty, wastedqty, memo, extqty, subskuid, detailno, (12 行记录)

### columntype
约束: PK
字段: typeid, typecode, typename, droplist, droplisttitle, pbs, remark(备注), (7 行记录)

### crm_activity
约束: PK,FK,UK
字段: id, name, traderid(往来单位ID), linkmanid, chanceid, departmentid(部门ID), empid(员工ID), acttype, statustype, priority, begintime, endtime, remindtime, remark(备注), comminfoid, affixinfoid, needremind, billcode(单据编号), billdate(单据日期), memo, shopid(门店ID), productiontime, (22 行记录)

### crm_addressbook
约束: PK
字段: addressbookid, code, name, sex, mobilephone, telephone, email, birthday, company, address, ispublic, (11 行记录)

### crm_affixinfo
约束: PK
字段: id, infotype, name, affix, picture, pictureext, guid, itemno(行号), pictureurl, (9 行记录)

### crm_chance
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), traderid(往来单位ID), competitorid, probability, validdays, flowtype, statustype, preselldate, amount(金额), expense, departmentid(部门ID), empid(员工ID), checkorid, credid, printtmpltid, opid(操作员ID), createdate, menderid, updatedate, checkdate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, privilege, referamt, refercount, updatetime(更新时间), remark(备注), shopid(门店ID), sflag, factexpense, linkmanid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, realamt, productiontime, (57 行记录)

### crm_chancedetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), disc, taxrate, taxprice, amount(金额), taxamt, goodsamt, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), unitid(单位ID), extqty, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, skuid, (43 行记录)

### crm_comminfo
约束: PK,FK
字段: id, infotype, opid(操作员ID), createdate, menderid, updatedate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, privilege, userdef11, userdef12, userdef13, userdef14, userdef15, (22 行记录)

### crm_consignment
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), traderid(往来单位ID), shopid(门店ID), empid(员工ID), opid(操作员ID), checkorid, departmentid(部门ID), paymethodid, accountid, credid, printtmpltid, contactphone, revdate, consignmentdate, billto, amount(金额), referamt, invoicetype, invoiceamt, refercount, updatetime(更新时间), remark(备注), sflag, linkman, linkmanid, contactfax, chargeamt, disc, chargeterm, chargedate, noteno, checkno, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, closeinvoice, ctraderid, moneyid, exrate, lcchargeamt, lcamount, lcreferamt, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, productiontime, (71 行记录)

### crm_consignmentchild
约束: PK,FK
字段: billid(单据ID), itemno(行号), paydate, payterm, amount(金额), remark(备注), lcamount, (7 行记录)

### crm_consignmentdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), detailno, goodsid(货品ID), aprice, price(单价), goodsamt, taxrate, taxamt, taxprice, quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, noconsignmentqty, extqty, referextqty, refercount, referbilltype, referbillid, referitemno, breferid, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), origtaxprice, origprice, disc, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, skuid, (47 行记录)

### crm_consignmentitem
约束: PK,FK
字段: billid(单据ID), itemno(行号), serviceshopid, goodsid(货品ID), quantity(数量), extqty, unitquantity, unitqty1, unitqty2, unitqty3, materialamt, manuamt, otheramt, disc, taxrate, taxamt, amount(金额), batchcode, consignmentdate, referextqty, refercount, referbilltype, referbillid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, remark(备注), matter, servicetypeid, unitid(单位ID), unitprice, taxprice, origtaxprice, origprice, invoiceqty, invoiceamt, price(单价), islargess, lctaxprice, lcunitprice, lcmaterialamt, lcamount, lctaxamt, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, barcodeid, skuid, (57 行记录)

### crm_country
约束: PK,UK
字段: id, code, name, intcode, (4 行记录)

### crm_email
约束: PK
字段: emailid, mailkind, receiver, subject, memo, opid(操作员ID), createdate, senddate, attachmentsign, mailfrom, mailaccount, (11 行记录)

### crm_emailattachments
约束: PK,FK
字段: id, emailid, filename, filedata, filesize, (5 行记录)

### crm_emaildetail
约束: PK,FK
字段: id, emailid, mailto, traderid(往来单位ID), linkmanid, empid(员工ID), (6 行记录)

### crm_emailsetserver
约束: PK
字段: id, opid(操作员ID), emailname, visitpassword, smtpserver, smtpport, smtpaccount, smtppassword, pop3server, pop3port, pop3account, pop3password, useremail, ifbackup, (14 行记录)

### crm_emailtemplate
约束: PK
字段: tmpltid, subject, memo, (3 行记录)

### crm_find
约束: PK,FK
字段: id, findkind, findtype, findname, findsql, findtext, findowner, privilege, parentid, boname, editform, (11 行记录)

### crm_findfields
约束: PK,FK
字段: id, findtype, name, fieldname, fieldtype, lookupsql, (6 行记录)

### crm_findtype
约束: PK
字段: id, name, (2 行记录)

### crm_finished
约束: PK,FK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), workshopid, opid(操作员ID), empid(员工ID), checkorid, departmentid(部门ID), shopid(门店ID), printtmpltid, credid, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, productiontime, (45 行记录)

### crm_finishedbatch
约束: PK,FK
字段: billid(单据ID), itemno(行号), detailno, breferid, quantity(数量), referbillid, referitemno, (7 行记录)

### crm_finisheddetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), detailno, goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, refercount, referbilltype, referbillid, referitemno, breferid, referqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, skuid, (43 行记录)

### crm_finisheditem
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), quantity(数量), wasterqty, usetime, empid(员工ID), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, batchcode, referextqty, refercount, referbilltype, referbillid, referitemno, referpassbillid, referpassitemno, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, remark(备注), userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, barcodeid, skuid, (43 行记录)

### crm_group
约束: PK,FK
字段: groupid, name, opid(操作员ID), ispublic, (4 行记录)

### crm_groupdetail
约束: PK,FK,UK
字段: id, groupid, refertype, referid, (4 行记录)

### crm_holiday
约束: PK
字段: holidayid, name, kind, monthnum, daynum, gyear, gmonth, gday, (8 行记录)

### crm_linkman
约束: PK,FK
字段: id, code, name, sex, respect, traderid(往来单位ID), ismaster, birthday, rootaddress, culture, department, duty, remark(备注), countryid, areaid, phone, tel1, tel2, fax, zip, address, url, email, special, commday, comminfoid, affixinfoid, closed, shopid(门店ID), upflag, ismobile, (31 行记录)

### crm_log
约束: PK,FK
字段: billid(单据ID), billkind, billcode(单据编号), billdate(单据日期), billstate(单据状态), formid, periodid, subject, creatorid, superiorid, sharelist, finishedcase, existingcase, nextcase, detail, inputtext, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, userdef16, userdef17, userdef18, userdef19, userdef20, userdef21, userdef22, userdef23, userdef24, userdef25, userdef26, userdef27, userdef28, userdef29, userdef30, checkorid, opid(操作员ID), shopid(门店ID), printtmpltid, empid(员工ID), productiontime, (52 行记录)

### crm_logdiscuss
约束: PK,FK
字段: billid(单据ID), itemno(行号), discussion, discussorid, discussdate, (5 行记录)

### crm_logrefer
约束: PK,FK
字段: billid(单据ID), itemno(行号), referbilltype, referbillcode, referbillid, (5 行记录)

### crm_logtemplate
约束: PK,FK
字段: templateid, modeid, code, name, referformid, refermodid, createdate, opid(操作员ID), closed, updatetime(更新时间), (10 行记录)

### crm_manuorder
约束: PK,FK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), workshopid, shopid(门店ID), empid(员工ID), procname, departmentid(部门ID), srcdepartmentid, opid(操作员ID), checkorid, printtmpltid, credid, startworkdate, finisheddate, usetime, refercount, goodsid(货品ID), quantity(数量), extqty, crmbatchcode, finishedqty, referitemno, referbillid, referbilltype, matter, updatetime(更新时间), closed, sflag, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, remark(备注), procreferqty, procplanqty, workingqty, crmmatter, referqty, referextqty, refercheckupbillid, refercheckupitemno, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, linkmanid, contactphone, skuid, productiontime, (72 行记录)

### crm_manuorderbatch
约束: PK,FK
字段: billid(单据ID), breferid, quantity(数量), batchcode, productdate, validdate, (6 行记录)

### crm_manuorderdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, countwageitemid, tokenqty, tokenamt, wastedqty, wastedamt, refercount, referbilltype, referbillid, referitemno, breferid, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), consignmentqty, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (48 行记录)

### crm_operateinfo
约束: PK,FK
字段: infotype, infoid, opid(操作员ID), readdate, (4 行记录)

### crm_remind
约束: PK
字段: id, remindtext, (2 行记录)

### crm_schedule
约束: PK,FK
字段: id, begintime, endtime, title, comminfoid, detail, affixinfoid, shopid(门店ID), (8 行记录)

### crm_sel
约束: 无
字段: selected, (1 行记录)

### crm_service
约束: PK,FK
字段: id, name, traderid(往来单位ID), linkmanid, goodsid(货品ID), departmentid(部门ID), empid(员工ID), sertype, statustype, quantity(数量), priority, backdate, hopedate, dealdate, matter, reason, result, satisfaction, comminfoid, affixinfoid, shopid(门店ID), billcode(单据编号), billdate(单据日期), billstate(单据状态), servicetypeid, referbilltype, referbillid, refercount, batchcode, manuqty, finishedqty, consignmentqty, materialamt, manuamt, otheramt, taxamt, amount(金额), forwardamt, referqty, referextqty, paymethodid, checkorid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, mshopid, extqty, referbillcode, contactphone, skuid, (59 行记录)

### crm_servicetrack
约束: PK,FK
字段: id, code, name, serviceid, departmentid(部门ID), empid(员工ID), serdate, matter, result, satisfaction, comminfoid, (11 行记录)

### crm_sms
约束: PK,FK
字段: msgid, createdate, msg, sendkind, sendtime, opid(操作员ID), msgkind, subject, sendtosdtime, title, msgcount, phones, status, sendername, shopid(门店ID), taskid, (16 行记录)

### crm_smsdetail
约束: PK,FK
字段: id, msgid, traderid(往来单位ID), linkmanid, receiveman, phone, sex, refertype, referid, (9 行记录)

### crm_smstask
约束: PK,FK
字段: taskid, code, title, autorun, firstrundate, cycle, cyclekind, daynum, weeknum, w1, w2, w3, w4, w5, w6, w7, p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12, monthkind, monthday, monthweek, monthweekday, remideminute, status, runtime, nextrundate, nextrundate1, nextrundate2, nextrundate3, nextrundate4, nextrundate5, nextrundate6, nextrundate7, nextrundate8, nextrundate9, nextrundate10, nextrundate11, nextrundate12, msgtitle, msg, msgcount, withsender, sendername, opid(操作员ID), shopid(门店ID), (55 行记录)

### crm_smstaskdetail
约束: PK,FK
字段: id, is_select, taskid, recieveman, phone, refertype, referid, (7 行记录)

### crm_smstemplate
约束: PK,FK
字段: templateid, name, msg, withsender, sendername, ispublic, opid(操作员ID), (7 行记录)

### crm_supply
约束: PK,FK
字段: id, traderid(往来单位ID), goodsid(货品ID), lev, quality, quantity(数量), minpurchaseqty, orderaddqty, rgname, rgspecs, rgunit, rgprice, advantage, disadvantage, affixinfoid, skuid, (16 行记录)

### crm_trader
约束: PK,FK,UK
字段: id, code, name, fullname, traderid(往来单位ID), countryid, areaid, speedsymbol, lev, tradetypeid, tradekindid, corptypeid, sourcetypeid, statustypeid, corpsizeid, taxtypeid, yeartaking, empnumber, legalrep, contactor, phone, tel1, tel2, fax, zip, address, shiptype, shipto, url, email, bank, bankaccno, bankphone, bankaddress, taxbank, taxbankaccno, taxno, taxcheckno, taxphone, taxaddress, taxrate, empid(员工ID), departmentid(部门ID), remark(备注), comminfoid, affixinfoid, closed, shopid(门店ID), upflag, (49 行记录)

### cw_cdscarry
约束: PK,FK
字段: subjectid, todebit, moneyid, hitemid, amt, famt, excgrate, price(单价), htype, (9 行记录)

### cw_customrpt
约束: PK
字段: customid, code, name, remark(备注), lastopid, lastupdatetime, data, sclengths, type, (9 行记录)

### cw_customrptbs
约束: PK
字段: id, companykind, modid, name, type, data, updatetime(更新时间), size, remark(备注), isupdate, sort, (11 行记录)

### cw_memberrela
约束: FK
字段: gid, opid(操作员ID), gname, opname, sysflag, (5 行记录)

### cw_modname
约束: PK
字段: productid, modeid, sysflag, modname, kind, lcode, parentid, menukind, ispre, (9 行记录)

### cw_privilege
约束: PK
字段: id, kind, modeid, sysflag, browsepri, editpri, appendpri, updatepri, deletepri, executepri, exportpri, import, customerpri, printpri, checkpri, uncheckpri, commitpri, revokepri, abatepri, unabatepri, layoutpri, menukind, (22 行记录)

### d_businesstax
约束: PK,FK
字段: id, intaxid, intaxname, outtaxid, outtaxname, paytaxid, paytaxname, (7 行记录)

### d_distribute
约束: PK,FK,UK
字段: billid(单据ID), shopid(门店ID), srcshopid, dstshopid, srcstoreid, opid(操作员ID), dststoreid, credid, checkorid, empid(员工ID), departmentid(部门ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, refercount, updatetime(更新时间), remark(备注), sflag, printtmpltid, amount(金额), arrivedate, senddate, billto, closed, shiptype, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbilltype, referbillid, referitemno, productiontime, (57 行记录)

### d_distributedetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, breferid, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, refercount, referbilltype, referbillid, referitemno, remark(备注), closed, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (45 行记录)

### d_distributeio
约束: PK,FK
字段: billid(单据ID), d_s_shopid, shopid(门店ID), storeid(仓库ID), opid(操作员ID), credid, checkorid, empid(员工ID), departmentid(部门ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), userdef1(自定义1), userdef2(自定义2), userdef3, printtmpltid, userdef4, userdef5, refercount, updatetime(更新时间), remark(备注), sflag, amount(金额), (24 行记录)

### d_distributeiodetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), userdef1(自定义1), userdef2(自定义2), userdef3, refercount, referbilltype, referbillid, referitemno, remark(备注), aprice, price(单价), quantity(数量), amount(金额), batchcode, productdate, validdate, breferid, referqty, ioqty, skuid, (23 行记录)

### d_distributeplan
约束: PK,FK
字段: billid(单据ID), shopid(门店ID), requestshopid, storeid(仓库ID), opid(操作员ID), credid, checkorid, empid(员工ID), departmentid(部门ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, refercount, updatetime(更新时间), remark(备注), sflag, printtmpltid, amount(金额), (24 行记录)

### d_distributeplandetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), userdef1(自定义1), userdef2(自定义2), userdef3, refercount, referbilltype, referbillid, referitemno, remark(备注), aprice, price(单价), quantity(数量), amount(金额), batchcode, productdate, validdate, breferid, referqty, ioqty, skuid, (23 行记录)

### d_export
约束: PK
字段: expid, expdate, expfile, expflag, closeoff, sflag, acctime, guid, (8 行记录)

### d_fieldsdata
约束: PK
字段: modeid, sysorder, fieldname, fieldtype, isuse, lookupsql, sysflag, name, softfield, (9 行记录)

### d_find
约束: PK
字段: id, findkind, findtypeid, findname, findsql, findowner, privilege, daterange, isweb, relationexpr, (10 行记录)

### d_finddetail
约束: PK
字段: findid, itemno(行号), fieldid, operate, displayvalue, realvalue, sqlvalue, releation, (8 行记录)

### d_findfields
约束: PK
字段: id, findtypeid, name, fieldname, fieldtype, lookupsql, (6 行记录)

### d_form
约束: PK
字段: modeid, formid, formname, colnum, firstctrlleft, rowspacing, firstctrltop, colspacing, ctrlwidth, modename, billname, frozencolcount, isreadonly, issysmode, relatingfield, headheight, footheight, formwidth, formheight, griddheight, fieldstyle, gridautofit, panelcolor, panelstyle, gridsetting, fieldfont, chgtime, menukind, (28 行记录)

### d_formcheck
约束: PK
字段: modeid, sysorder, formid, userorder, fieldenname, fieldchname, userdefname, fieldwidth, fieldtypeid, systag, usertag, isvisible, isprint, billtype, datasource, colname, keydownfield, displayfield, dropdownfield, lookupfield, pbs, tag, mustvisible, isreadonly, issysmode, relatingfield, usercol, userrow, fieldleft, fieldtop, fieldheight, columntypeid, alignment, displayformat, editformat, isnullable, labelfont, textfont, editstyle, labelcolor, textcolor, labelstyle, labelwidth, labelalign, panel, isamount, (46 行记录)

### d_formdetail
约束: PK
字段: modeid, sysorder, formid, userorder, fieldenname, fieldchname, userdefname, fieldwidth, fieldtypeid, systag, usertag, isvisible, isprint, billtype, datasource, colname, keydownfield, displayfield, dropdownfield, lookupfield, pbs, tag, mustvisible, isreadonly, issysmode, relatingfield, usercol, userrow, fieldleft, fieldtop, fieldheight, columntypeid, alignment, displayformat, editformat, isnullable, labelfont, textfont, editstyle, labelcolor, textcolor, labelstyle, labelwidth, labelalign, panel, isamount, menukind, (47 行记录)

### d_formdetailuser
约束: PK
字段: templateid, modeid, sysorder, formid, userorder, fieldenname, fieldchname, userdefname, fieldwidth, fieldtypeid, systag, usertag, isvisible, isprint, billtype, datasource, colname, keydownfield, displayfield, dropdownfield, lookupfield, pbs, tag, mustvisible, isreadonly, issysmode, relatingfield, usercol, userrow, fieldleft, fieldtop, fieldheight, columntypeid, alignment, displayformat, editformat, isnullable, labelfont, textfont, editstyle, labelcolor, textcolor, labelstyle, labelwidth, labelalign, panel, isamount, menukind, (48 行记录)

### d_formfilter
约束: PK
字段: id, name, lcode, fieldid, datafieldid, billfieldid, datatablename, datatype, dataset, datasource, datafun, tabletypeid, menutag, (13 行记录)

### d_formlist
约束: PK
字段: modeid, sysorder, sysflag, formid, userorder, fieldenname, fieldchname, userdefname, fieldwidth, fieldtypeid, systag, usertag, isvisible, isprint, billtype, datasource, colname, keydownfield, displayfield, dropdownfield, lookupfield, pbs, tag, mustvisible, isreadonly, issysmode, relatingfield, usercol, userrow, fieldleft, fieldtop, fieldheight, columntypeid, alignment, displayformat, editformat, isnullable, labelfont, textfont, editstyle, labelcolor, textcolor, labelstyle, labelwidth, labelalign, panel, isamount, menukind, (48 行记录)

### d_formlist_goodsfind
约束: PK
字段: modeid, menukind, sysorder, userorder, fieldenname, fieldchname, fieldwidth, isvisible, (8 行记录)

### d_formlist_selectbill
约束: PK
字段: modeid, menukind, selecttype, selectkind, kind, sysorder, userorder, fieldenname, fieldchname, fieldwidth, isvisible, (11 行记录)

### d_formlistfilter
约束: PK
字段: id, modeid, sysorder, userorder, sysflag, fieldenname, fieldchname, menukind, fieldtype, fieldtab, filtername, isvisible, viewname, type, lookupdmfilter, mlinkfieldname, lftlinkfieldname, lftlinkkeyfieldname, issysvisible, leftjoinsql, (20 行记录)

### d_formlistuser
约束: PK
字段: templateid, modeid, sysorder, sysflag, formid, userorder, fieldenname, fieldchname, userdefname, fieldwidth, fieldtypeid, systag, usertag, isvisible, isprint, billtype, datasource, colname, keydownfield, displayfield, dropdownfield, lookupfield, pbs, tag, mustvisible, isreadonly, issysmode, relatingfield, usercol, userrow, fieldleft, fieldtop, fieldheight, columntypeid, alignment, displayformat, editformat, isnullable, labelfont, textfont, editstyle, labelcolor, textcolor, labelstyle, labelwidth, labelalign, panel, isamount, menukind, (49 行记录)

### d_formmaster
约束: PK
字段: modeid, opid(操作员ID), templateid, (3 行记录)

### d_formsql
约束: 无
字段: formid, sqlid, sql, (3 行记录)

### d_formtemp
约束: PK
字段: templateid, modeid, ptemplateid, templatetype, templatename, (5 行记录)

### d_import
约束: PK,FK
字段: impid, shopid(门店ID), impdate, impfile, impflag, closeoff, acctime, guid, (8 行记录)

### d_reportfilter
约束: PK
字段: id, modid, filterjson, (3 行记录)

### d_request
约束: PK,FK,UK
字段: billid(单据ID), shopid(门店ID), respondshopid, storeid(仓库ID), opid(操作员ID), credid, checkorid, empid(员工ID), departmentid(部门ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, refercount, updatetime(更新时间), remark(备注), sflag, printtmpltid, amount(金额), billto, closed, arrivedate, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, finished, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbilltype, referbillid, referitemno, productiontime, (54 行记录)

### d_requestdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, breferid, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, refercount, referbilltype, referbillid, referitemno, remark(备注), closed, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (45 行记录)

### d_seachfilter
约束: PK
字段: modeid, sysorder, menukind, userorder, fieldenname, fieldchname, userdefname, isvisible, defuorder, defvisible, (10 行记录)

### d_shareinfo
约束: PK
字段: billtype, billid(单据ID), uuid, htmlstr, (4 行记录)

### d_shop
约束: PK,FK,UK
字段: shopid(门店ID), name, code, lcode, parentid, areaid, storeid(仓库ID), shoptypeid, traderid(往来单位ID), status, legalrep, bank, bankaccno, taxno, address, phone, sflag, createpw, upflag, fax, email, simplename, ofshopid, hqinvoice, ismobile, zip, (26 行记录)

### d_shoptype
约束: PK
字段: shoptypeid, name, shopkind, upflag, (4 行记录)

### d_specbusiness
约束: PK,FK
字段: id, cashdiscountid, cashdiscountname, paycashdiscountid, paycashdiscountname, prowarehousid, prowarehousname, storetranid, storetranname, (9 行记录)

### d_tradersub
约束: PK,FK
字段: id, vendorpaysubid, vendorpaysubname, vendorpresubid, vendorpresubname, clientrecsubid, clientrecsubname, clientpresubid, clientpresubname, (9 行记录)

### ds_corp
约束: PK,FK
字段: corpid, distributorsn, distributorcode, corpcode, corpname, status, vendorid, regpassword, tranparams, opid(操作员ID), regdate, distributorname, lastuploadsaledate, (13 行记录)

### ds_distributor
约束: PK,FK
字段: distributorid, distributorsn, code, name, kind, regdate, regpassword, accsetname, status, clientid, shopid(门店ID), opid(操作员ID), tranparams, nexttrandate, trydate, trycount, iptype, ip, port, distributortypeid, supplydistributorid, (21 行记录)

### ds_distributoroptions
约束: PK
字段: distributorid, optionname, optionvalue, memo, (4 行记录)

### ds_distributortype
约束: PK
字段: id, code, name, memo, lcode, parentid, (6 行记录)

### ds_goods
约束: PK,FK
字段: row, distributorid, goodsid(货品ID), downloaddate, skuid, (5 行记录)

### ds_grantquery
约束: PK,FK
字段: row, distributorid, querydistributorid, (3 行记录)

### ds_onhand
约束: PK,FK
字段: distributorid, goodsid(货品ID), onhand, lastupdatedate, skuid, (5 行记录)

### ds_saledetail
约束: PK,FK
字段: row, distributorid, billdate(单据日期), billtype, billcode(单据编号), billitemno, clientname, goodsid(货品ID), quantity(数量), price(单价), goodsamt, taxrate, taxamt, amount(金额), saletodistributorid, skuid, (16 行记录)

### ds_tranlog
约束: PK,FK
字段: row, distributorid, corpid, trandate, trantype, title, packetdata, opid(操作员ID), (8 行记录)

### ds_uploadorder
约束: FK
字段: billid(单据ID), billtype, billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), traderid(往来单位ID), ctraderid, shopid(门店ID), empid(员工ID), opid(操作员ID), modifierid, checkorid, departmentid(部门ID), paymethodid, accountid, moneyid, credid, printtmpltid, shiptype, contactphone, contactor, contractno, revdate, billto, validdate, amount(金额), exrate, lcamount, forwardamt, lcforwardamt, referamt, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), closed, closereason, remark(备注), sflag, linkman, contactfax, linkmanid, finished, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, dsorder, originbillcode, uploaded, uploaddate, billstatus, approvednotes, approveddate, approver, ackappr, ackapprdate, distributorid, supplydistributorid, moneycode, moneyname, (71 行记录)

### ds_uploadorderdetail
约束: FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), disc, taxrate, amount(金额), lcprice, lcunitprice, lctaxprice, lctaxamt, lcgoodsamt, lcamount, unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, taxamt, goodsamt, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, closed, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), taxprice, origprice, origtaxprice, islargess, chargedate, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, skuid, (60 行记录)

### ds_userrep
约束: PK
字段: corpid, repid, repname, repsql, status, allowed, kind, (7 行记录)

### ds_userrepgrantquery
约束: PK,FK
字段: row, repid, distributorid, (3 行记录)

### exceptions
约束: PK
字段: name, msg, (2 行记录)

### f_export
约束: PK,FK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), traderid(往来单位ID), shopid(门店ID), empid(员工ID), opid(操作员ID), checkorid, departmentid(部门ID), credid, printtmpltid, moneyid, checkno, amount(金额), exrate, lcamount, referamt, lcreferamt, refercount, ctraderid, closeinvoice, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, costcredid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, countryid, tradetypeid, pricetermid, bondedtypeid, paydate, invoicedate, invoiceno, invoiceamt, invoiceremark, ladingno, shiptype, shipcompany, shiptool, containerno, transharbor, exchtransharbor, targetharbor, revdate, loadrate, expenseexplain, transdate, transremark, mark, guaranteeno, guaranteecompany, telphone, insurancetype, policyholder, insurant, insuranceaddrate, insuranceamt, insurancedate, insuranceterm, feerate, ploicyfee, commisionrate, commisionamt, hiddencommrate, hiddencommamt, custdeclno, portid, recordno, customsbroker, licenceno, authorizeno, contractno, taxno, impostamt, exciseamt, valueaddedtaxamt, taxmoneyid, taxmoneyrate, paytaxesdate, taxaccountid, custremark, provedate, creditno, validdate, provebank, informbank, argypaybank, argymoneyid, argypayamt, bargainterm, argyrequest, containercount, insuranceremark, markid, modifierid, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, projectid, productiontime, (125 行记录)

### f_exportapply
约束: PK,FK
字段: billid(单据ID), itemno(行号), hsid, specs, countryid, legalunit, applyqty, applyprice, unitprice, goodsname(货品名称), goodscode(货品编码), remark(备注), (12 行记录)

### f_exportdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), disc, taxrate, amount(金额), lcprice, lcunitprice, lctaxprice, lctaxamt, lcgoodsamt, lcamount, unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, taxamt, goodsamt, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), taxprice, origprice, origtaxprice, countryid, referloadqty, exeoutqty, exertnqty, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (62 行记录)

### f_exportload
约束: PK,FK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), traderid(往来单位ID), contractno, noteno, creditno, quantity(数量), mark, shopid(门店ID), empid(员工ID), opid(操作员ID), checkorid, departmentid(部门ID), credid, printtmpltid, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, markid, modifierid, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, productiontime, (52 行记录)

### f_exportloaddetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), quantity(数量), unitid(单位ID), unitquantity, refercount, referqty, referbilltype, referbillid, referitemno, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), pickid, pieceqty, packqty, packgw, packnw, grswt, netwt, length, width, high, cubage, totalcubage, unitqty1, unitqty2, unitqty3, unitprice, extqty, pieceno, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (48 行记录)

### f_exportorder
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), traderid(往来单位ID), shopid(门店ID), empid(员工ID), opid(操作员ID), modifierid, checkorid, departmentid(部门ID), moneyid, credid, printtmpltid, contractno, revdate, validdate, amount(金额), exrate, lcamount, forwardamt, lcforwardamt, referamt, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), closed, closereason, remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, finished, countryid, tradetypeid, pricetermid, bondedtypeid, surchargerate, surchargeamt, surchargedate, creditchargerate, creditchargeamt, creditchargedate, otherchargerate, otherchargeamt, otherchargedate, commisionrate, commisionamt, hiddencommrate, hiddencommamt, shiptype, transport, transharbor, exchtransharbor, targetharbor, transdate, loadrate, insurancetype, insuranceaddrate, markid, mark, tradename, tradenaddr, post, contactphone, contactfax, email, contactor, companyename, companyenaddr, companypost, companyphone, companyfax, companyemail, companycontactor, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, projectid, productiontime, (102 行记录)

### f_exportorderclause
约束: PK,FK
字段: billid(单据ID), itemno(行号), clausename, otherclause, (4 行记录)

### f_exportorderdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), disc, taxrate, amount(金额), lcprice, lcunitprice, lctaxprice, lctaxamt, lcgoodsamt, lcamount, unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, taxamt, goodsamt, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, closed, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), taxprice, origprice, origtaxprice, chargedate, consignmentqty, receiveqty, returnqty, mpsqty, manuorderqty, finishedqty, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (66 行记录)

### f_import
约束: PK,FK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), traderid(往来单位ID), shopid(门店ID), empid(员工ID), opid(操作员ID), checkorid, departmentid(部门ID), credid, printtmpltid, moneyid, amount(金额), exrate, lcamount, referamt, lcreferamt, refercount, ctraderid, closeinvoice, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, costcredid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, countryid, tradetypeid, pricetermid, bondedtypeid, paydate, invoicedate, invoiceno, invoiceamt, creditno, provedate, validdate, invoiceremark, ladingno, shiptype, shipcompany, shiptool, containerno, transharbor, exchtransharbor, targetharbor, revdate, loadrate, expenseexplain, transdate, transremark, mark, guaranteeno, guaranteecompany, telphone, insurancetype, policyholder, insurant, insuranceaddrate, insuranceamt, insurancedate, insuranceterm, feerate, ploicyfee, commisionrate, commisionamt, hiddencommrate, hiddencommamt, insuranceremark, custdeclno, portid, recordno, customsbroker, licenceno, authorizeno, contractno, taxno, impostamt, exciseamt, valueaddedtaxamt, taxmoneyid, taxmoneyrate, paytaxesdate, taxaccountid, custremark, markid, modifierid, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, projectid, productiontime, (116 行记录)

### f_importapply
约束: PK,FK
字段: billid(单据ID), itemno(行号), hsid, code, name, specs, countryid, legalunit, applyqty, applyprice, unitprice, taxprice, taxrate, taxamt, exciserate, exciseamt, valueaddedtaxrate, valueaddedtaxamt, goodsid(货品ID), countryname, goodsname(货品名称), goodscode(货品编码), applyspec, skuid, (24 行记录)

### f_importdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), disc, taxrate, amount(金额), lcprice, lcunitprice, lctaxprice, lctaxamt, lcgoodsamt, lcamount, unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, taxamt, goodsamt, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), taxprice, origprice, origtaxprice, countryid, exeoutqty, exertnqty, exeappfee, alreadyapt, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (63 行记录)

### f_importload
约束: PK,FK
字段: billid(单据ID), itemno(行号), pickid, pieceqty, packqty, packgw, packnw, grswt, netwt, length, width, high, goodsid(货品ID), unitname, unitquantity, quantity(数量), skuid, (17 行记录)

### f_importorder
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), traderid(往来单位ID), shopid(门店ID), empid(员工ID), opid(操作员ID), modifierid, checkorid, departmentid(部门ID), moneyid, credid, printtmpltid, contractno, revdate, validdate, amount(金额), exrate, lcamount, forwardamt, lcforwardamt, referamt, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), closed, closereason, remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, finished, countryid, tradetypeid, pricetermid, bondedtypeid, surpayrate, surpayamt, surpaydate, creditpayrate, creditpayamt, creditpaydate, otherpayrate, otherpayamt, otherpaydate, commisionrate, commisionamt, hiddencommrate, hiddencommamt, shiptype, transport, transharbor, exchtransharbor, targetharbor, transdate, loadrate, insurancetype, insuranceaddrate, markid, mark, tradename, tradenaddr, post, contactphone, contactfax, email, contactor, companyename, companyenaddr, companypost, companyphone, companyfax, companyemail, companycontactor, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, projectid, productiontime, (102 行记录)

### f_importorderclause
约束: PK,FK
字段: billid(单据ID), itemno(行号), clausename, otherclause, (4 行记录)

### f_importorderdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), disc, taxrate, amount(金额), lcprice, lcunitprice, lctaxprice, lctaxamt, lcgoodsamt, lcamount, unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, taxamt, goodsamt, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, closed, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), taxprice, origprice, origtaxprice, chargedate, countryid, consignmentqty, receiveqty, returnqty, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (64 行记录)

### f_importtaxamt
约束: PK,FK
字段: billid(单据ID), itemno(行号), exciseamt, lcexciseamt, lcsynthprice, lcsynthamt, goodsname(货品名称), goodscode(货品编码), goodsspec, baseunit, qty, price(单价), amt, taxamt, lctaxamt, (15 行记录)

### hr_accession
约束: PK,FK,UK
字段: billid(单据ID), billdate(单据日期), billcode(单据编号), billstate(单据状态), applyshopid, departmentid(部门ID), duty, post, accessiondate, jobtype, empid(员工ID), name, sex, birthday, rootaddress, registeraddress, nation, polity, marriage, joinworktime, idcard, address, culture, specialty, titlepost, academy, strongpoint, foreignlanguage, grade, telephone, email, remark(备注), opid(操作员ID), shopid(门店ID), explain, checkorid, productiontime, (37 行记录)

### hr_accessiondetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), examinedate, examineresult, opinion, checkid, duty, (7 行记录)

### hr_dimission
约束: PK,FK,UK
字段: billid(单据ID), billdate(单据日期), billcode(单据编号), billstate(单据状态), empid(员工ID), applyshopid, departmentid(部门ID), duty, post, telephone, email, applydate, dimissiondate, handtakeover, reason, handleid, remark(备注), opid(操作员ID), shopid(门店ID), explain, checkorid, productiontime, (22 行记录)

### hr_dimissiondetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), examinedate, examineresult, opinion, checkid, duty, (7 行记录)

### hr_employeducate
约束: PK,FK
字段: empid(员工ID), itemno(行号), startdate, enddate, academy, specialty, duty, certificate, attestor, remark(备注), (10 行记录)

### hr_employsociety
约束: PK,FK
字段: empid(员工ID), itemno(行号), name, relation, company, department, duty, telephone, remark(备注), (9 行记录)

### hr_employsubjoin
约束: PK,FK
字段: empid(员工ID), code, jobtype, contractterm, bank, socialinsurance, firstcontractdate, lastcontractdate, contractno, marriage, joinworktime, resume, photo, photoext, address, telephone, registeraddress, nation, polity, titlepost, post, admingrade, academy, specialty, strongpoint, foreignlanguage, grade, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, (37 行记录)

### hr_employworkexperience
约束: PK,FK
字段: empid(员工ID), itemno(行号), startdate, enddate, company, department, duty, worklevel, post, attestor, remark(备注), (11 行记录)

### hr_jobplacement
约束: PK,FK,UK
字段: billid(单据ID), billdate(单据日期), billcode(单据编号), billstate(单据状态), empid(员工ID), srcshopid, srcdepartmentid, srcduty, srcpost, dstshopid, dstdepartmentid, dstduty, dstpost, handleid, placementdate, reason, selfappraise, handtakeover, shopid(门店ID), opid(操作员ID), remark(备注), explain, checkorid, productiontime, (24 行记录)

### hr_jobplacementdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), examinedate, examineresult, opinion, checkid, duty, (7 行记录)

### hr_laborcontract
约束: PK,FK,UK
字段: billid(单据ID), billdate(单据日期), billcode(单据编号), billstate(单据状态), billkind, jobtype, contractno, empid(员工ID), empshopid, empdepartmentid, empduty, emppost, startdate, enddate, contractterm, probation, probationstipendmonth, probationstipendyear, regularstipendmonth, regularstipendyear, company, address, juridicalperson, comsigndate, empsigndate, closed, remark(备注), article, useexplain, shopid(门店ID), opid(操作员ID), checkorid, explain, productiontime, (34 行记录)

### hr_stipendadjust
约束: PK,FK,UK
字段: billid(单据ID), billdate(单据日期), billcode(单据编号), billstate(单据状态), billkind, billtype, empid(员工ID), empshopid, empdepartmentid, empduty, emppost, beforestipend, afterstipend, handleid, reason, shopid(门店ID), opid(操作员ID), explain, remark(备注), checkorid, productiontime, (21 行记录)

### hr_stipendadjustdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), examinedate, examineresult, opinion, checkid, duty, (7 行记录)

### i_adjap
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), storeid(仓库ID), shopid(门店ID), empid(员工ID), departmentid(部门ID), opid(操作员ID), checkorid, credid, printtmpltid, refercount, amount(金额), adjustno, adjustrate, subid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, projectid, referbilltype, referbillid, referitemno, productiontime, (53 行记录)

### i_adjapdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, adjustrate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (45 行记录)

### i_allot
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), subid, storeid(仓库ID), instoreid, shopid(门店ID), srcshopid, dstshopid, departmentid(部门ID), empid(员工ID), opid(操作员ID), checkorid, credid, printtmpltid, shiptype, billto, refercount, amount(金额), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, shoptypeid, credid2, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, isauto, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, projectid, referbilltype, referbillid, referitemno, productiontime, (59 行记录)

### i_allotdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, oiqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), sprice, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (46 行记录)

### i_attaint
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), iotypeid, storeid(仓库ID), opid(操作员ID), checkorid, shopid(门店ID), departmentid(部门ID), empid(员工ID), credid, printtmpltid, refercount, amount(金额), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, projectid, referbilltype, referbillid, referitemno, productiontime, (51 行记录)

### i_attaintdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (44 行记录)

### i_balitem
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), storeid(仓库ID), departmentid(部门ID), opid(操作员ID), checkorid, empid(员工ID), shopid(门店ID), credid, iotypeid, printtmpltid, refercount, amount(金额), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, projectid, referbilltype, referbillid, referitemno, productiontime, (51 行记录)

### i_balitemdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), accqty, quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (45 行记录)

### i_combindetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, storeid(仓库ID), skuid, (45 行记录)

### i_discombindetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, storeid(仓库ID), skuid, (45 行记录)

### i_draw
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), iotypeid, storeid(仓库ID), shopid(门店ID), opid(操作员ID), checkorid, departmentid(部门ID), empid(员工ID), credid, printtmpltid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, refercount, amount(金额), updatetime(更新时间), remark(备注), sflag, workshopid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, projectid, referbilltype, referbillid, referitemno, productiontime, (52 行记录)

### i_drawbatch
约束: FK
字段: billid(单据ID), itemno(行号), batchcode, quantity(数量), price(单价), userqty, workshopid, useryear, usermonth, goodsid(货品ID), skuid, (11 行记录)

### i_drawdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), countwageitemid, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, subtag, skuid, referdetailno, referorderno, (48 行记录)

### i_erpcombin
约束: PK,FK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), empid(员工ID), opid(操作员ID), checkorid, departmentid(部门ID), shopid(门店ID), credid, costcredid, printtmpltid, refercount, updatetime(更新时间), remark(备注), sflag, projectid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbilltype, referbillid, referitemno, productiontime, (49 行记录)

### i_frozen
约束: PK,FK
字段: billid(单据ID), billdate(单据日期), billcode(单据编号), billstate(单据状态), begindate, enddate, autofree, frozenstatus, storeid(仓库ID), empid(员工ID), departmentid(部门ID), shopid(门店ID), opid(操作员ID), checkorid, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, productiontime, updateopid, updatetime(更新时间), (33 行记录)

### i_frozen_auto
约束: PK
字段: billid(单据ID), itemno(行号), enddate, opid(操作员ID), (4 行记录)

### i_frozenbatch
约束: PK,FK
字段: billid(单据ID), itemno(行号), batchcode, quantity(数量), unitid(单位ID), unitquantity, productdate, validdate, breferid, (9 行记录)

### i_frozendetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), skuid, quantity(数量), unitid(单位ID), unitquantity, remark(备注), frozenall, unfrozendate, unfrozenopid, autofree, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, frozenstatus, (28 行记录)

### i_inproduct
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), iotypeid, storeid(仓库ID), opid(操作员ID), checkorid, shopid(门店ID), empid(员工ID), departmentid(部门ID), credid, printtmpltid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, refercount, amount(金额), updatetime(更新时间), remark(备注), sflag, (24 行记录)

### i_inproductdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), skuid, (22 行记录)

### i_iostore
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), storeid(仓库ID), shopid(门店ID), traderid(往来单位ID), empid(员工ID), opid(操作员ID), checkorid, departmentid(部门ID), credid, printtmpltid, refercount, amount(金额), billto, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, billtype, isauto, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, productiontime, contactor, phone, (52 行记录)

### i_iostorebatch
约束: PK,FK
字段: billid(单据ID), itemno(行号), batchcode, quantity(数量), unitid(单位ID), unitquantity, unitqty1, unitqty2, unitqty3, extqty, productdate, validdate, referqty, referextqty, (14 行记录)

### i_iostoredetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), quantity(数量), disc, taxrate, amount(金额), taxamt, goodsamt, unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), islargess, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (49 行记录)

### i_iostoreplace
约束: PK,FK
字段: billid(单据ID), itemno(行号), placeid, quantity(数量), unitquantity, unitqty1, unitqty2, unitqty3, extqty, (9 行记录)

### i_otherin
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), iotypeid, storeid(仓库ID), empid(员工ID), departmentid(部门ID), shopid(门店ID), opid(操作员ID), checkorid, credid, printtmpltid, refercount, amount(金额), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, projectid, referbilltype, referbillid, referitemno, productiontime, (51 行记录)

### i_otherindetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (44 行记录)

### i_otherout
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), iotypeid, storeid(仓库ID), shopid(门店ID), opid(操作员ID), checkorid, empid(员工ID), departmentid(部门ID), credid, printtmpltid, refercount, amount(金额), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, projectid, referbilltype, referbillid, referitemno, productiontime, (51 行记录)

### i_otheroutdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (44 行记录)

### i_placeadjust
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), storeid(仓库ID), departmentid(部门ID), empid(员工ID), opid(操作员ID), checkorid, shopid(门店ID), printtmpltid, credid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, refercount, updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbilltype, referbillid, referitemno, productiontime, (48 行记录)

### i_placeadjustdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), outplaceid, inplaceid, quantity(数量), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, userdef1(自定义1), userdef2(自定义2), userdef3, refercount, referbilltype, referbillid, referitemno, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (37 行记录)

### im_jmsinglechatrecord
约束: PK,FK
字段: ctime_ms, create_time, target_id, from_id, msg_type, msg_id, content, media_id, fname, from_name, target_name, from_opid, id, binarycontent, target_opid, (15 行记录)

### inf_billmsg
约束: PK,FK
字段: msgid, msgcontext, frombilltype, frombillid, msgdate, fromuserid, isdel, (7 行记录)

### inf_billmsgdetail
约束: PK,FK
字段: msgid, userid, isread, (3 行记录)

### inf_board
约束: PK,UK
字段: id, code, name, inftype, creatorid, keepdays, createdate, releasedate, content, upflag, contenttext, filecount, approveid, approvedate, privilege, opid(操作员ID), (16 行记录)

### j_job
约束: PK,FK,UK
字段: jobid, name, code, fullname, traderid(往来单位ID), empid(员工ID), jobtpid, jobstatusid, contcode, contamt, conttpid, biddate, recedate, bidfindate, contdate, sttdate, cmpdate, estdate, remark(备注), actdate, upflag, (21 行记录)

### j_jobtask
约束: PK,FK,UK
字段: jobtaskid, tasktypeid, name, code, closed, upflag, (6 行记录)

### j_sche
约束: PK,FK
字段: jobid, schecode, billdate(单据日期), strtdate, findate, caldays, wrkdays, satoff, sunoff, festoff, updatetime(更新时间), remark(备注), (12 行记录)

### j_sched
约束: FK
字段: jobid, restdate, restflag, (3 行记录)

### j_schetask
约束: PK
字段: jobid, jobtaskid, sequnum, taskdur, fxddate, notbefore, notafter, strtdate, findate, latestrt, latefin, taskfloat, percomp, (13 行记录)

### j_schpre
约束: PK
字段: jobid, jobtaskid, pretaskid, relatp, ledlag, remark(备注), (6 行记录)

### j_tasktype
约束: PK,UK
字段: tasktypeid, code, name, closed, upflag, (5 行记录)

### keysets
约束: 无
字段: keyname, keymarks, (2 行记录)

### keysetting
约束: 无
字段: functionid, functionname, keydef, defaultkey, keyorder, functionshortname, (6 行记录)

### l_area
约束: PK,UK
字段: areaid, name, lcode, code, parentid, closed, upflag, areacode, (8 行记录)

### l_attr
约束: PK
字段: id, code, name, closed, remark(备注), (5 行记录)

### l_attrdetail
约束: PK,FK
字段: id, code, name, attrid, closed, remark(备注), (6 行记录)

### l_billkind
约束: PK
字段: billtype, billkind, name, (3 行记录)

### l_billtemplate
约束: PK,UK
字段: tempid, tempcode, tempname, billtype, billid(单据ID), billkind, referbilltype, (7 行记录)

### l_billtype
约束: PK
字段: id, code, name, head, mode, sepa, demo, tablename, dtbname, printcount, (10 行记录)

### l_billtypeall
约束: PK
字段: id, menukind, name, head, code, mode, sepa, demo, tablename, isaudit, isrefer, isoa, ishr, issp, billtypeid, (15 行记录)

### l_billtypedetail
约束: PK
字段: id, menukind, code, name, head, mode, sepa, demo, tablename, dtbname, printcount, (11 行记录)

### l_brand
约束: PK
字段: brandid, code, name, remark(备注), (4 行记录)

### l_bsprinttmplt
约束: PK
字段: bsprinttmpltid, boid, name, kind, isdefault, data, (6 行记录)

### l_chkaql
约束: PK,UK
字段: chkaqlid, name, (2 行记录)

### l_chkcondition
约束: PK,UK
字段: chkconditionid, code, name, temperature, tmprtunit, humidity, hmdunit, drang, drangunit, pressure, presunit, cleanness, cleanunit, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, (19 行记录)

### l_chkdevice
约束: PK,FK,UK
字段: chkdeviceid, code, name, specs, unit, quantity(数量), chkdate, chkor, prslevel, chkresult, uncnvtreason, chkperiod, shopid(门店ID), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, upflag, closed, initdate, (22 行记录)

### l_chkgbqtyscheme
约束: PK,UK
字段: chkgbqtyschemeid, kind, itemno(行号), chkword, styleqty, chkaqlid, acdata, redata, direction, (9 行记录)

### l_chkgbqtyword
约束: PK,UK
字段: chkgbqtywordid, itemno(行号), qtyup, qtydown, chklevel1, chklevel2, chklevel3, chklevel4, chklevel5, chklevel6, chklevel7, (11 行记录)

### l_chkgoodsinfo
约束: PK,FK
字段: goodsid(货品ID), chkmodeid, chkdegree, chkrule, chklevel, chkaqlid, chkudefruleid, chkschemeid, chkqty, chkrate, acrate, acdata, redata, chkrmk, (14 行记录)

### l_chkscheme
约束: PK,FK,UK
字段: chkschemeid, code, name, billdate(单据日期), departmentid(部门ID), opid(操作员ID), checkorid, remark(备注), state, (9 行记录)

### l_chkschemedetail
约束: PK,FK
字段: chkschemeid, itemno(行号), chkitemid, chktargetid, importlevel, chkdegree, chkrule, stdpety, stdvalue, tolerance, stdvalueup, stdvaluedown, chkqty, chkrate, acrate, chkaqlid, chklevel, chkudefruleid, chkconditionid, chkdeviceid, chkaddrid, remark(备注), unit, (23 行记录)

### l_chktarget
约束: PK,FK,UK
字段: chktargetid, code, name, chkitemid, importlevel, chkrule, chkdegree, unit, stdpety, stdvalue, tolerance, stdvalueup, stdvaluedown, chkqty, chkrate, acrate, chkaqlid, chklevel, chkconditionid, chkudefruleid, chkaddrid, chkdeviceid, remark(备注), upflag, closed, (25 行记录)

### l_chkudefrule
约束: PK,UK
字段: chkudefruleid, code, name, remark(备注), (4 行记录)

### l_chkudefruledetail
约束: PK,FK
字段: chkudefruleid, itemno(行号), chkup, chkdown, chkrule, chkrate, acrate, chkqty, acdata, redata, chkdegree, chklevel, chkaqlid, remark(备注), (14 行记录)

### l_class
约束: PK,UK
字段: classid, code, name, upflag, (4 行记录)

### l_collect
约束: PK,FK
字段: id, traderid(往来单位ID), goodsid(货品ID), iscollect, skuid, (5 行记录)

### l_commission
约束: PK,FK
字段: comid, kind, traderid(往来单位ID), traderrate, goodsid(货品ID), goodsrate, downamt, upamt, amtrate, balamt, skuid, (11 行记录)

### l_contractterms
约束: PK
字段: id, code, name, closed, remark(备注), (5 行记录)

### l_contracttermsdetail
约束: PK,FK
字段: id, code, name, contermsid, closed, remark(备注), (6 行记录)

### l_counter
约束: PK,FK,UK
字段: id, code, name, rate, memo, isamount, shopid(门店ID), (7 行记录)

### l_counterrate
约束: PK,FK
字段: id, rateid, startdate, enddate, starttime, endtime, startamount, endamount, rate, (9 行记录)

### l_country
约束: PK,UK
字段: id, code, name, enname, remark(备注), closed, (6 行记录)

### l_custompage
约束: PK
字段: modeid, opid(操作员ID), pagenumber, menukind, (4 行记录)

### l_d3branch
约束: PK
字段: id, partnerid, platformtype, openlogisticsid, openlogisticscode, openlogisticsname, openlogisticstype, branchcode, branchname, settleaccount, province, city, district, town, detailaddress, posid, printquantity, cancelquantity, quantity(数量), openlogisticstypestr, (20 行记录)

### l_d3goods
约束: PK,FK
字段: id, refspuid, refskuid, status, outerid, title, barcode, standards, cid, price(单价), num, matchstatus, matchtype, skuid, goodsid(货品ID), picurl, url, syncerrmsg, sysouterid, createtime(创建时间), updatetime(更新时间), d3shopid, unitid(单位ID), (23 行记录)

### l_d3invoice
约束: PK
字段: billid(单据ID), type, taxid, code, number, linkaddress, head, refoid, (8 行记录)

### l_d3logistics
约束: PK
字段: logisticsid, name, code, status, waybillplatform, waybillplatformtype, logisticsmerchid, remark(备注), cname, mobile, phone, provinceid, cityid, districtid, address, zip, id, posids, partnertype, partnerid, auth, refusernick, createtime(创建时间), (23 行记录)

### l_d3nrecord
约束: PK
字段: billcode(单据编号), billdate(单据日期), (2 行记录)

### l_d3onlinearea
约束: PK
字段: code, name, zip, type, parentcode, (5 行记录)

### l_d3onlineshop
约束: PK,FK
字段: id, code, name, type, acclientid, reclientid, storeid(仓库ID), remark(备注), sendername, senderphone, senderaddress, provinceid, cityid, countyid, subscribe, authstatus, accountname, expirestime, refposid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, refuserid, refusernick, createtime(创建时间), refposcode, platformtype, shopid(门店ID), status, (31 行记录)

### l_d3order
约束: PK,FK
字段: billid(单据ID), refoid, reftype, flag, sellermemo, buyermemo, sstatus, refundstatus, receivercountry, receiverstate, receivercity, receiverdistrict, receivertown, totalfee, payment, receivedpayment, totalprice, totalsellprice, postfee, servicefee, discountfee, ordertime, modifytime, paytime, finishtime, opensellernick, openbuyernick, receiverid, oaid, buyer_open_uid, shippingtime, opshopid, opid(操作员ID), editopid, saleid, taxfee, onlineshopid, billdate(单据日期), oporgid, receiveraddress, receivername, receivermobile, receiverphone, receiverzip, referbilltype, referbillid, referitemno, productiontime, (48 行记录)

### l_d3orderdetail
约束: PK,FK
字段: billid(单据ID), refolid, refspuid, refskuid, outerid, title, standards, status, refundstatus, origtaxprice, taxprice, unitquantity, origtaxamt, picurl, itemno(行号), islargess, remark(备注), referqty, discamt, amount(金额), unitid(单位ID), goodsid(货品ID), skuid, quantity(数量), refercount, refundqty, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referextqty, (42 行记录)

### l_d3push
约束: PK
字段: id, d3shopid, tick, modeid, begdate, interval, enddate, (7 行记录)

### l_d3recordlog
约束: PK
字段: id, modeid, uprecord, createtime(创建时间), inrecord, unrecord, record, failrecord, (8 行记录)

### l_d3refund
约束: PK,FK
字段: billid(单据ID), billdate(单据日期), billcode(单据编号), onlineshoptype, buyaccount, refaid, kind, bstatus, reason, amount(金额), rejectreason, refoid, orderstatus, orderamount, receiver, recphone, recaddress, logorderno, logcompany, returnstatus, instorecode, receivetime, billstate(单据状态), opid(操作员ID), opshopid, updateopid, updatetime(更新时间), onlineshopid, submitdate, oporgid, refercount, orderid, checkorid, referbilltype, referbillid, referitemno, productiontime, (37 行记录)

### l_d3refundetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), refspuid, refskuid, outerid, picurl, title, standards, refboughtskuid, goodsid(货品ID), skuid, unitid(单位ID), storeid(仓库ID), quantity(数量), price(单价), taxprice, discamt, islargess, remark(备注), kind, amount(金额), disc, origtaxprice, unitquantity, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, barcodeid, extqty, referqty, refercount, referbilltype, referbillid, referitemno, referextqty, (47 行记录)

### l_d3return
约束: PK,FK
字段: billid(单据ID), billdate(单据日期), billcode(单据编号), onlineshoptype, onlineshopid, refaid, orderid, storeid(仓库ID), notetype, remark(备注), projectid, credid, shopid(门店ID), departmentid(部门ID), empid(员工ID), opid(操作员ID), billstate(单据状态), checkorid, costcredid, oporgid, opshopid, amount(金额), traderid(往来单位ID), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, refundid, refercount, referbilltype, referbillid, referitemno, productiontime, (44 行记录)

### l_d3returndetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), refgoodscode, refgoodsname, refskucode, refskuname, goodsid(货品ID), skuid, unitid(单位ID), quantity(数量), price(单价), amount(金额), discamt, taxrate, taxprice, taxamt, batchcode, goodsamt, productdate, validdate, islargess, unitquantity, unitprice, aprice, remark(备注), picurl, extqty, breferid, disc, origprice, origtaxprice, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, barcodeid, referbilltype, referbillid, referitemno, storeid(仓库ID), ioqty, refercount, (53 行记录)

### l_d3sale
约束: PK,FK
字段: billid(单据ID), onlineshoptype, onlineshopid, traderid(往来单位ID), buyaccount, receiver, recphone, recphone2, recaddress, reczip, storeid(仓库ID), sender, sendphone, sendphone2, sendaddress, sendzip, logisticsid, outsid, remark(备注), opshopid, empid(员工ID), projectid, billstate(单据状态), credid, oporgid, opid(操作员ID), billdate(单据日期), billcode(单据编号), orderid, issyn, amount(金额), sprovinceid, scityid, sdistrictid, rprovinceid, rcityid, rdistrictid, moneyid, notetype, sendtype, checkorid, costcredid, shopid(门店ID), billkind, departmentid(部门ID), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, refercount, refaid, refundid, referbilltype, referbillid, referitemno, productiontime, (67 行记录)

### l_d3saledetail
约束: PK,FK
字段: billid(单据ID), refgoodscode, refgoodsname, refskucode, refskuname, skuid, unitid(单位ID), quantity(数量), price(单价), amount(金额), discamt, taxrate, taxprice, taxamt, batchcode, goodsamt, productdate, unitquantity, unitprice, aprice, remark(备注), itemno(行号), picurl, extqty, referbilltype, referbillid, referitemno, goodsid(货品ID), breferid, validdate, islargess, disc, origprice, origtaxprice, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, barcodeid, storeid(仓库ID), refercount, (53 行记录)

### l_data
约束: PK,UK
字段: id, kind, code, name, enname, remark(备注), closed, (7 行记录)

### l_department
说明: 部门表
约束: PK,FK,UK
字段: departmentid(部门ID), code, name, closed, upflag, ismobile, positionid, shopid(门店ID), memo, positionname, (10 行记录)

### l_employ
说明: 员工表
约束: PK,FK,UK
字段: empid(员工ID), code, name, emptypeid, departmentid(部门ID), duty, culture, joindate, bankaccno, sex, birthday, idcard, rootaddress, tel1, tel2, homephone, zip, address, email, remark(备注), isrep, iscountwage, oddment, useexfee, diminishedday, creditday, pay, counterflag, counterid, closed, upflag, mobilephone, password, shopid(门店ID), msn, ismobile, position, sign, leavedate, academy, specialty, positionid, fullname, postdate, contracttype, productiontime, (46 行记录)

### l_employposition
约束: PK
字段: employpositionid, name, code, (3 行记录)

### l_emptype
约束: PK,UK
字段: emptypeid, name, code, closed, upflag, (5 行记录)

### l_fieldset
约束: PK
字段: keyid, report, sysrpt, (3 行记录)

### l_fieldset2
约束: PK
字段: boid, tableindex, fieldname, defaultcaption, caption, width, visible, ordinal, (8 行记录)

### l_gcm
约束: PK,FK,UK
字段: gcmid, name, code, kind, isubid, csubid, ssubid, rsubid, asubid, upflag, gsubid, lsubid, vsubid, (13 行记录)

### l_goods
说明: 货品表 - 货品主档
约束: PK,FK,UK
字段: goodsid(货品ID), code, name, enname, shortname, specs, enspecs, gdtypeid, unitid(单位ID), gcmid, storeid(仓库ID), placeid, barcode, weightcode, kind, aprice, quantity(数量), realqty, extqty, realextqty, costtype, validdates, highprice, lowprice, pprice, sprice, vipprice, lprice1, lprice2, lprice3, lprice4, lprice5, cancmb, guserdef1, guserdef2, guserdef3, guserdef4, guserdef5, guserdef6, guserdef7, guserdef8, guserdef9, guserdef10, posyear, posmonth, status, orderaddqty, ismrp, leadtime, traderid(往来单位ID), minpurchaseqty, counterid, speedsymbol, closed, upflag, comminfoid, affixinfoid, isbatch, workshopid, empid(员工ID), hsid, hsrate, countryid, goodswardid, pointrate, changepoint, isvipprice, ismobile, dsgoods, dscorpid, dsgoodscode, brandid, storelist, rate, taxitemcode, zerotax, zerotaxkind, preferentialmark, vatspecialmanagement, usesku, skushow, useimei, pyspell, (83 行记录)

### l_goodsbom
说明: 物料清单BOM表
约束: PK,FK,UK
字段: goodsid(货品ID), elemgid, quantity(数量), mnfqty, masterqty, usetime, wasterate, memo, orderno, state, pretime, worklineid, countwageitemid, itemno(行号), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, opid(操作员ID), checkorid, submitdate, vid, vmid, bomversion, auditdate, vdid, skuid, elemskuid, (29 行记录)

### l_goodsbomproc
约束: PK,FK
字段: goodsid(货品ID), itemno(行号), orderno, memo, countwageitemid, workshopid, workcenterid, usetime, pretime, vid, vmid, skuid, (12 行记录)

### l_goodsbomsub
约束: PK,FK
字段: goodsid(货品ID), elemgid, itemno(行号), subgoodsid, rate, memo, goodsitemno, vid, vmid, elemskuid, subskuid, (11 行记录)

### l_goodsbomtemp
约束: 无
字段: goodsid(货品ID), elemgid, quantity(数量), wasterate, orderno, memo, skuid, elemskuid, (8 行记录)

### l_goodsbomvirtual
约束: PK,FK
字段: goodsid(货品ID), elemgid, quantity(数量), wasterate, vid, vmid, skuid, elemskuid, (8 行记录)

### l_goodscase
约束: PK,FK,UK
字段: id, goodsid(货品ID), occurdate, casetitle, content, upflag, code, skuid, (8 行记录)

### l_goodscombin
约束: PK,FK
字段: goodsid(货品ID), elemgid, quantity(数量), wasterate, orderno, skuid, elemskuid, (7 行记录)

### l_goodspack
约束: PK,FK,UK
字段: packid, goodsid(货品ID), unitid(单位ID), code, name, packunit, packqty, grswt, netwt, length, width, high, ismain, skuid, (14 行记录)

### l_goodsprice
约束: PK,FK
字段: shopid(门店ID), goodsid(货品ID), unitid(单位ID), highprice, lowprice, pprice, sprice, vipprice, lprice1, lprice2, lprice3, lprice4, lprice5, skuid, priceid, (15 行记录)

### l_goodssku
约束: PK,FK,UK
字段: goodsid(货品ID), skuid, skucode, skupic, aprice, quantity(数量), status, extqty, skuname, realqty, realextqty, isauto, minpurchaseqty, leadtime, orderaddqty, skupicdate, putonunitid, putonqty, putonprice, putonstatus, putondate, putoffdate, (22 行记录)

### l_goodsskuattr
约束: PK,FK
字段: goodsid(货品ID), skuid, attrid, attrdetailid, itemno(行号), (5 行记录)

### l_goodssub
约束: PK,FK
字段: goodsid(货品ID), itemno(行号), subgoodsid, rate, memo, skuid, subskuid, (7 行记录)

### l_goodstype
说明: 货品类型表
约束: PK,UK
字段: gdtypeid, name, lcode, code, parentid, taxrate, isdefaulttaxrate, closed, upflag, ismobile, (10 行记录)

### l_goodsunit
说明: 货品单位表
约束: PK,FK,UK
字段: goodsid(货品ID), unitid(单位ID), unittype, sequence, unitname, barcode, weightcode, rate, isbase, sprice, pprice, highprice, lowprice, vipprice, lprice1, lprice2, lprice3, lprice4, lprice5, issale, ispurchase, isstore, pv, bv, ismobile, skuid, isauto, (27 行记录)

### l_hs
约束: PK,UK
字段: hsid, code, name, unit, impostrate, exciserate, addvrate, (7 行记录)

### l_ietype
约束: PK,FK,UK
字段: ietypeid, name, stype, lcode, subid, remark(备注), code, parentid, upflag, closed, isdetail, issaleexpense, (12 行记录)

### l_inattermdef
约束: PK
字段: termid, title, days, (3 行记录)

### l_iotype
约束: PK,FK,UK
字段: iotypeid, name, ioflag, subid, code, closed, upflag, (7 行记录)

### l_logo
约束: PK
字段: id, logo, logoext, background, outlook, logov5, logov7, logos5, logos7, (9 行记录)

### l_machine
约束: PK,FK,UK
字段: machineid, code, name, storeid(仓库ID), shopid(门店ID), enabled, exitdate, updatetime(更新时间), loginflag, location, remark(备注), upflag, (12 行记录)

### l_machiningexpense
约束: PK,UK
字段: machexpid, name, remark(备注), (3 行记录)

### l_machiningtype
约束: PK,FK,UK
字段: machtypeid, code, name, subid, (4 行记录)

### l_mark
约束: PK,UK
字段: markid, code, name, content, closed, (5 行记录)

### l_mobilepay
约束: PK,FK
字段: mobilepayid, shopid(门店ID), weixin_appid, weixin_mchid, weixin_apikey, weixin_certpath, alipay_appid, alipay_certpath, alipay_prikeyfile, alipay_pubkeyfile, istest, (11 行记录)

### l_orderclause
约束: PK,UK
字段: oid, kind, code, name, clause, closed, (6 行记录)

### l_overduedef
约束: PK
字段: overid, title, days, (3 行记录)

### l_papertype
约束: PK
字段: id, name, width, height, rightpos, bottompos, leftpos, toppos, tag, (9 行记录)

### l_paymethod
约束: PK,FK,UK
字段: paymethodid, code, name, accountid, closed, isposmethod, posflag, upflag, isbill, feerate, (10 行记录)

### l_place
说明: 货位表
约束: PK,FK,UK
字段: placeid, storeid(仓库ID), code, name, lcode, parentid, remark(备注), upflag, (8 行记录)

### l_pointrule
约束: 无
字段: id, shopid(门店ID), saleamt, addpoint, backamt, cutpoint, isgnore, (7 行记录)

### l_savingscard
约束: PK,FK,UK
字段: id, code, cardcode, name, idcode, applycode, address, zip, phone, builddate, validdate, lastdate, totalamt, remark(备注), upflag, buildemp, sex, birthday, contactman, remainamount, savingstype, codeverify, amtverify, cardstate, opuserid, opdate, causerid, cadate, newcardcode, oldcardcode, shopid(门店ID), initamt, inittotalamt, password, use_pass, (35 行记录)

### l_savingstype
约束: PK,FK,UK
字段: id, name, code, subid, remark(备注), upflag, dissubid, (7 行记录)

### l_servicetype
约束: PK,UK
字段: servicetypeid, code, name, closed, upflag, remark(备注), (6 行记录)

### l_solardata
约束: 无
字段: yearid, data, dataint, (3 行记录)

### l_store
说明: 仓库表
约束: PK,FK,UK
字段: storeid(仓库ID), code, name, location, remark(备注), mrpcanuse, upflag, shopid(门店ID), drpcanuse, share, closed, ismobile, (12 行记录)

### l_todo
约束: PK,FK,UK
字段: todoid, code, goodsid(货品ID), opid(操作员ID), traderid(往来单位ID), tododate, note, private, done, skuid, (10 行记录)

### l_trader
说明: 往来单位表
约束: PK,FK,UK
字段: traderid(往来单位ID), code, name, enname, fullname, shopid(门店ID), tradetypeid, lev, areaid, empid(员工ID), departmentid(部门ID), subjectid, shiptype, moneyid, speedsymbol, legalrep, contactor, phone, tel1, tel2, fax, zip, address, enaddress, shipto, email, url, isclient, isvendor, isother, bank, bankaccno, taxno, creditday, credit, suramt, balance, scamt, initbillid, tuserdef1, tuserdef2, tuserdef3, remark(备注), closed, upflag, iscashtrader, opid(操作员ID), privilege, notetype, paymethodid, acctrader, goodstootherbill, taxrate, goodstobill, msn, purmsnmodelid, pordermsn, porderemail, pordermodel, valuedrcvdmsn, valuedrcvdeamail, valuedrcvdmodel, recievedmsn, recievedemail, recievedmodel, paymsn, payemail, paymodel, preturnmsn, preturnemail, preturnmodel, salemsnmodelid, sordermsn, sorderemail, sordermodel, salemsn, saleemail, salemodel, deputemsn, deputeemail, deputemodel, chargemsn, chargeemail, chargemodel, returnmsn, returnemail, returnmodel, fixedcheck, checkperiod, sendday, lastcheck, sursubid, balsubid, countryid, ciqregist, vipid, ismobile, isexpress, nsexpress, statustypeid, sourcetypeid, corptypeid, relationid, visitaddress, longilatitude, cycle, creatdate, pyspell, tuserdef4, tuserdef5, tuserdef6, tuserdef7, tuserdef8, tuserdef9, tuserdef10, (115 行记录)

### l_trader_level
约束: 无
字段: id, name, code, closed, (4 行记录)

### l_traderaddress
约束: PK,FK
字段: traderid(往来单位ID), addressid, detailaddress, goodsreceiver, phonenumber, (5 行记录)

### l_traderbalance
约束: PK,FK
字段: traderid(往来单位ID), moneyid, balamt, lcbalamt, suramt, lcsuramt, scamt, lcscamt, bbalrate, bbalamt, blcbalamt, bsurrate, bsuramt, blcsuramt, (14 行记录)

### l_tradercase
约束: PK,FK,UK
字段: id, code, traderid(往来单位ID), occurdate, operator, content, upflag, (7 行记录)

### l_tradergoods
约束: PK,FK,UK
字段: tradergoodsid, traderid(往来单位ID), goodsid(货品ID), unitid(单位ID), tgcode, tgname, unitquantity, unitqty1, unitqty2, unitqty3, extqty, skuid, (12 行记录)

### l_tradertype
约束: PK,UK
字段: tradetypeid, code, name, lcode, parentid, upflag, ismobile, (7 行记录)

### l_tvisitaddress
约束: PK,FK
字段: traderid(往来单位ID), addressid, visitaddress, longilatitude, remark(备注), (5 行记录)

### l_unit
约束: PK,UK
字段: unitid(单位ID), name, closed, upflag, (4 行记录)

### l_unitbarcode
约束: PK,FK
字段: barcodeid, goodsid(货品ID), unitid(单位ID), barcode, upflag, (5 行记录)

### l_unitbarcodebom
约束: FK
字段: barcodeid, start, stop, fieldid, bomdecimal, (5 行记录)

### l_unitbarcodefield
约束: 无
字段: id, name, code, (3 行记录)

### l_unitgroup
约束: PK,UK
字段: groupid, name, remark(备注), (3 行记录)

### l_unitgroupdetail
约束: PK
字段: unitid(单位ID), groupid, name, rate, (4 行记录)

### l_userdef
约束: PK,FK,UK
字段: id, typeid, code, name, closed, (5 行记录)

### l_userdeftype
约束: PK
字段: id, code, name, state, (4 行记录)

### l_vip
约束: PK,FK,UK
字段: vipid, code, cardcode, name, viptype, idcode, applycode, address, zip, phone, builddate, validdate, lastdate, disc, totalamt, newcardid, oldcardid, sex, birthday, contactman, cardstate, buildemp, remark(备注), upflag, shopid(门店ID), point, backamt, initpoint, mobilephone, e_mail, birthdaydisc, (31 行记录)

### locktable2
约束: PK
字段: lockid, clientip, accsetid, locktype, lastupdatetime, timetolive, execlusive, (7 行记录)

### m_cachetable
约束: PK
字段: id, name, result, filter, (4 行记录)

### m_modname
说明: 模块名称表
约束: PK
字段: modid, modname, kind, lcode, classname, parentid, formname, opcode, privilege, ngv, isclose, pictureindex, userlcode, datalimit, formid, ismanagerrep, reptype, (17 行记录)

### m_multicheck
约束: PK
字段: modid, checktype, (2 行记录)

### m_multicheckdetail
约束: PK,FK
字段: modid, checkclass, opid(操作员ID), amount(金额), monthamount, (5 行记录)

### m_mvp
约束: PK,FK
字段: modid, privilegeid, (2 行记录)

### m_note
约束: PK,FK
字段: noteid, opid(操作员ID), exedate, exedayno, msg, days, monthly, closed, (8 行记录)

### m_noted
约束: PK,FK
字段: noteid, opid(操作员ID), (2 行记录)

### m_operator
说明: 操作员表 - 用户账号信息
约束: PK,FK,UK
字段: opid(操作员ID), opcode, opname, oppassword, privilege, opgroup, descript, mustchangepass, isuse, canchangepass, sysmanager, upflag, shopid(门店ID), msn, empid(员工ID), win8, isclient, iscuser, usoa, userp, buseoadate, euseoadate, buseerpdate, euseerpdate, chatuserid, isrealtime, homepageset1, homepageset2, homepageset3, templateid, homepageset4, (31 行记录)

### m_opgroup
约束: PK,UK
字段: id, groupname, privilege, userlist, descript, upflag, (6 行记录)

### m_opgroupdetail
约束: PK
字段: id, gid, opid(操作员ID), (3 行记录)

### m_opitem
约束: PK
字段: id, name, opid(操作员ID), (3 行记录)

### m_opmod
约束: PK,FK
字段: modid, opid(操作员ID), (2 行记录)

### m_opmodname
约束: PK
字段: itemid, modid, (2 行记录)

### m_privilegetype
约束: PK
字段: id, name, fieldname, orderno, (4 行记录)

### managerrep
约束: PK,FK
字段: repid, findtypeid, repname, orderno, (4 行记录)

### mnf_calconfig
约束: PK
字段: id, imonth, iday, (3 行记录)

### mnf_calendar
约束: PK
字段: workdate, isholiday, sequence, (3 行记录)

### mnf_drawbatch
约束: PK,FK
字段: billid(单据ID), itemno(行号), breferid, quantity(数量), (4 行记录)

### mnf_expense
约束: PK,FK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), apptype, workshopid, opid(操作员ID), checkorid, shopid(门店ID), empid(员工ID), departmentid(部门ID), printtmpltid, credid, labour, assistant, manufacture, driver, electric, other, amount(金额), refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, monexpense, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, productiontime, (54 行记录)

### mnf_expensedetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, batchcode, productdate, validdate, labour, assistant, manufacture, driver, electric, other, refercount, referbilltype, referbillid, referitemno, breferid, referqty, ioqty, usetime, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), monexpense, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, skuid, (50 行记录)

### mnf_finished
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), workshopid, storeid(仓库ID), opid(操作员ID), empid(员工ID), checkorid, departmentid(部门ID), goodsid(货品ID), shopid(门店ID), printtmpltid, credid, quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, expense, material, batchcode, productdate, validdate, expenserefered, refercount, referbillid, iotypeid, ioqty, usetime, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, wreferbillid, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, skuid, referitemno, productiontime, (71 行记录)

### mnf_finishedbatch
约束: PK,FK
字段: billid(单据ID), itemno(行号), detailno, breferid, quantity(数量), referbillid, referitemno, (7 行记录)

### mnf_finisheddetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), detailno, goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, refercount, referbilltype, referbillid, referitemno, breferid, referqty, userdef1(自定义1), userdef2(自定义2), userdef3, ioqty, remark(备注), assignqty, assignamount, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, skuid, referdetailno, referorderno, (48 行记录)

### mnf_finisheditem
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), wasterqty, usetime, empid(员工ID), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, expense, material, expenserefered, refercount, referbilltype, referbillid, referitemno, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, remark(备注), assignqty, assignamount, batchcode, productdate, validdate, ioqty, referpassbillid, referpassitemno, referbillcode, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, barcodeid, skuid, (53 行记录)

### mnf_manuorder
说明: 生产订单表
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), workshopid, shopid(门店ID), departmentid(部门ID), opid(操作员ID), checkorid, printtmpltid, credid, amount(金额), refercount, closed, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, productiontime, changeopid, changeopdate, (47 行记录)

### mnf_manuorderbatch
约束: PK
字段: billid(单据ID), breferid, quantity(数量), batchcode, productdate, validdate, (6 行记录)

### mnf_manuorderdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, tokenqty, tokenamt, wastedqty, wastedamt, refercount, referbilltype, referbillid, referitemno, breferid, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), countwageitemid, purrequestqty, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, detailno, standardqty, lossrate, lossqty, orderrow, (55 行记录)

### mnf_manuorderitem
约束: PK,FK
字段: billid(单据ID), itemno(行号), empid(员工ID), storeid(仓库ID), goodsid(货品ID), skuid, plandate, finisheddate, quantity(数量), finishedqty, refercount, usetime, referbilltype, referbillid, referitemno, referbillcode, closed, sflag, referqty, referextqty, procreferqty, procplanqty, workingqty, wasterqty, extqty, bomversionid, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, productrow, sorderbillcode, bomexpandid, (45 行记录)

### mnf_manuorderproc
约束: PK,FK
字段: billid(单据ID), itemno(行号), orderno, remark(备注), countwageitemid, workshopid, workcenterid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, (12 行记录)

### mnf_manuordersub
约束: PK,FK
字段: billid(单据ID), itemno(行号), subgoodsid, orderno, rate, quantity(数量), tokenqty, wastedqty, memo, extqty, subskuid, detailno, (12 行记录)

### mnf_manuplan
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), departmentid(部门ID), shopid(门店ID), finishdate, empid(员工ID), opid(操作员ID), m_o_opid, checkorid, printtmpltid, credid, referbillid, referitemno, closed, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, referbillcode, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbilltype, productiontime, (51 行记录)

### mnf_manuplanitem
约束: PK,FK
字段: billid(单据ID), itemno(行号), workshopid, goodsid(货品ID), skuid, quantity(数量), finishdate, releasedqty, frozen, closed, refercount, finishedqty, extqty, wasterqty, referbilltype, referbillid, referitemno, referbillcode, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (34 行记录)

### mnf_manuwork
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), workshopid, rate, shopid(门店ID), empid(员工ID), departmentid(部门ID), opid(操作员ID), checkorid, printtmpltid, credid, refercount, usetime, referitemno, referbillid, closed, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, productiontime, (51 行记录)

### mnf_manuworkbatch
约束: FK
字段: billid(单据ID), itemno(行号), detailno, assignqty, referbillid, referitemno, batchcode, userqty, price(单价), useryear, usermonth, billtype, workshopid, shopid(门店ID), goodsid(货品ID), skuid, (16 行记录)

### mnf_manuworkdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), detailno, goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, refercount, referbilltype, referbillid, referitemno, breferid, referqty, userdef1(自定义1), userdef2(自定义2), userdef3, ioqty, assignqty, assignamount, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, skuid, referdetailno, referorderno, (48 行记录)

### mnf_manuworkitem
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), finishedqty, quantity(数量), rate, amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, expense, material, expenserefered, referextqty, refercount, referbilltype, referbillid, referitemno, breferid, referqty, ioqty, usetime, userdef1(自定义1), userdef2(自定义2), userdef3, assignqty, assignamount, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, skuid, (47 行记录)

### mnf_mrp
说明: MRP运算主表
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), opid(操作员ID), checkorid, shopid(门店ID), departmentid(部门ID), empid(员工ID), printtmpltid, credid, issafe, iswaste, isweekly, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, productiontime, (25 行记录)

### mnf_mrpdetail
说明: MRP运算  细表
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), quantity(数量), qbillname, qbillcode, qworkdate, skuid, (8 行记录)

### mnf_mrpmanufacture
约束: PK,FK
字段: billid(单据ID), itemno(行号), workshopid, goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), batchcode, productdate, validdate, suggestdate, finisheddate, released, manuplanid, refercount, referbilltype, referbillid, referitemno, breferid, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), skuid, (27 行记录)

### mnf_mrppurchase
约束: PK,FK
字段: billid(单据ID), itemno(行号), traderid(往来单位ID), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), batchcode, productdate, validdate, suggestdate, finisheddate, released, refercount, referbilltype, referbillid, referitemno, breferid, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), skuid, (26 行记录)

### mnf_mrpwarning
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), msgtypeid, msg, skuid, (6 行记录)

### mnf_saleplan
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), goodsid(货品ID), departmentid(部门ID), opid(操作员ID), checkorid, empid(员工ID), shopid(门店ID), printtmpltid, credid, planyear, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, refercount, updatetime(更新时间), remark(备注), sflag, skuid, (24 行记录)

### mnf_saleplandetail
约束: PK,FK
字段: billid(单据ID), plandate, quantity(数量), remark(备注), (4 行记录)

### mnf_workcenter
约束: PK,FK,UK
字段: workcenterid, code, name, remark(备注), workshopid, mancount, fixingcount, closed, shopid(门店ID), effmantime, effmachinetime, (11 行记录)

### mnf_workgroup
约束: PK,FK,UK
字段: workgroupid, code, name, workshopid, workercount, shopid(门店ID), closed, remark(备注), empid(员工ID), (9 行记录)

### mnf_workline
约束: PK,FK,UK
字段: worklineid, code, name, remark(备注), closed, shopid(门店ID), (6 行记录)

### mnf_worklined
约束: PK,FK
字段: worklineid, orderno, remark(备注), countwageitemid, (4 行记录)

### mnf_workproccenter
约束: PK,FK
字段: countwageitemid, orderno, workcenterid, remark(备注), (4 行记录)

### mnf_workshop
说明: 生产车间表
约束: PK,FK,UK
字段: workshopid, code, name, departmentid(部门ID), upflag, machines, machehours, workers, daymanhaur, memo, (10 行记录)

### msnmessage
约束: PK,FK
字段: id, billdate(单据日期), billtype, billid(单据ID), billcode(单据编号), clientid, empid(员工ID), msn, message, opid(操作员ID), createdate, sendok, (12 行记录)

### msnmodel
约束: PK,UK
字段: msnmodelid, msnmodelname, kind, pordermodel, valuedrcvdmodel, recievedmodel, paymodel, preturnmodel, sordermodel, salemodel, deputemodel, chargemodel, returnmodel, stoped, (14 行记录)

### mulskustatus
约束: 无
字段: opid(操作员ID), isattrclass, isonhandshow, isavailshow, (4 行记录)

### ns_charge
约束: PK,FK,UK
字段: billid(单据ID), billcode(单据编号), billdate(单据日期), billstate(单据状态), billkind, nsshopid, departmentid(部门ID), accountid, amount(金额), disc, discamount, subjectid, paymethodid, opid(操作员ID), shopid(门店ID), empid(员工ID), referbilltype, referbillid, remark(备注), checkno, linkmanid, refercount, updatetime(更新时间), credid, printtmpltid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, check1, check2, check3, check4, check5, check6, check1time, check2time, check3time, check4time, check5time, check6time, checkorid, traderid(往来单位ID), moneyid, productiontime, (56 行记录)

### ns_chargedetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), refercount, referbilltype, referbillid, amount(金额), total, oldamt, discamt, expressfee, eshopfee, refundamt, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, shipto, arefundamt, (30 行记录)

### ns_deliver
约束: PK,FK
字段: billid(单据ID), billkind, billdate(单据日期), billcode(单据编号), billstate(单据状态), nsshopid, traderid(往来单位ID), shopid(门店ID), buyeraccount, consignee, mobile, phone, zipcode, province, city, county, shipto, deliverytime, needinvoice, invoicepayer, buyerexpressfee, amount(金额), delivertypeid, expressid, expressfee, paymethodid, accountid, payamt, referamt, deliverdate, deliverbillcode, uploaddeliverbillcode, sellernote, selleraddress, sellerzipcode, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, departmentid(部门ID), empid(员工ID), credid, sflag, opid(操作员ID), updatetime(更新时间), notetype, printtmpltid, checkorid, subid, refercount, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, noteno, moneyid, projectid, exrate, costcredid, referexpressfee, ctraderid, termdays, paydate, shiptype, productiontime, (85 行记录)

### ns_deliverdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), nsgoodsid, goodsid(货品ID), unitid(单位ID), aprice, price(单价), unitquantity, unitprice, taxprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, disc, goodsamt, taxrate, taxamt, amount(金额), origprice, origtaxprice, breferid, batchcode, productdate, validdate, quantity(数量), referbilltype, referbillid, referbillcode, referitemno, islargess, storeid(仓库ID), remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, refercount, referqty, barcodeid, colorid, sizeid, ioqty, invoiceqty, invoiceamt, returnqty, iscluexpressfee, expressfee, nsskuid, skuid, (62 行记录)

### ns_delivertype
约束: PK
字段: delivertypeid, code, name, traderid(往来单位ID), cashondelivery, subjectid, billtemplate, remark(备注), (8 行记录)

### ns_express
约束: PK
字段: shoptype, expressname, expresscode_ns, expresscoderule_ns, (4 行记录)

### ns_goods
约束: PK,FK
字段: nsgoodsid, nsshopid, iid, code, name, unit, nsgoodstypeid, goodsid(货品ID), unitid(单位ID), status, nsskuid, skuid, (12 行记录)

### ns_onlineshop
约束: PK,FK,UK
字段: nsshopid, code, name, shoptype, account, shopid(门店ID), storeid(仓库ID), traderid(往来单位ID), accountid, remark(备注), qq, spid, token, seckey, closed, subjectid, buysubid, salesubid, (18 行记录)

### ns_pay
约束: PK,FK,UK
字段: billid(单据ID), billcode(单据编号), billstate(单据状态), billdate(单据日期), nsshopid, departmentid(部门ID), accountid, amount(金额), disc, discamount, factamount, subid, paymethodid, opid(操作员ID), shopid(门店ID), empid(员工ID), flag, referbilltype, referbillid, remark(备注), templateid, checkno, linkmanid, refercount, updatetime(更新时间), credid, printcount, traderid(往来单位ID), printtmpltid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, billkind, check1, check2, check3, check4, check5, check6, check1time, check2time, check3time, check4time, check5time, check6time, checkorid, referbillcode, moneyid, productiontime, (61 行记录)

### ns_paydetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), referbilltype, referbillid, amount(金额), total, totalrcvd, shouldpayamt, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, billdate(单据日期), billcode(单据编号), buyeraccount, (27 行记录)

### ns_return
约束: PK,FK
字段: billid(单据ID), billcode(单据编号), billdate(单据日期), billkind, notetype, nsshopid, shopid(门店ID), buyeraccount, deliverid, traderid(往来单位ID), expressbillcode, buyerexpressfee, expressfee, paymethodid, accountid, payamt, referamt, returnreason, returnaftersale, amount(金额), totalpaid, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillid, credid, departmentid(部门ID), empid(员工ID), refercount, opid(操作员ID), iscashback, updatetime(更新时间), billstate(单据状态), printtmpltid, expressid, delivertypeid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, checkorid, costcredid, moneyid, ctraderid, projectid, exrate, noteno, termdays, paydate, shiptype, productiontime, (72 行记录)

### ns_returndetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), nsgoodsid, goodsid(货品ID), unitid(单位ID), aprice, disc, discamt, unitprice, unitquantity, goodsamt, taxrate, taxamt, amount(金额), breferid, batchcode, productdate, validdate, quantity(数量), price(单价), unitredeliverqty, refercount, referbilltype, referbillid, referitemno, islargess, scorerate, storeid(仓库ID), remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, unitqty1, unitqty2, unitqty3, barcodeid, ioqty, referqty, extqty, referextqty, taxprice, origprice, origtaxprice, buyerexpressfee, nsskuid, skuid, (59 行记录)

### ns_sorder
约束: PK,FK,UK
字段: billid(单据ID), billcode(单据编号), billdate(单据日期), tradestatus, cashondelivery, note, oldamt, discamt, orderamt, expressfee, referexpressfee, eshopfee, amount(金额), cancelamt, refundamt, totalrcvd, nsshopid, shopid(门店ID), buyeraccount, consignee, phone, mobile, zipcode, province, city, email, county, shipto, deliverytime, needinvoice, invoicepayer, delivertypeid, expressid, senddate, deliverdate, deliverbillcode, buyernote, downloadtime, refercount, opid(操作员ID), remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, productiontime, (57 行记录)

### ns_sorderdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), nsoid, nsgoodsid, goodsid(货品ID), unitid(单位ID), quantity(数量), origprice, price(单价), unitquantity, disc, discamt, unitprice, goodsamt, taxrate, taxamt, amount(金额), eshopfee, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, islargess, refercount, returnqty, refundstatus, referqty, referextqty, refundamt, status, colorid, sizeid, brandid, refundtype, nsskuid, skuid, (49 行记录)

### o_appchap
约束: PK,FK
字段: id, code, billdate(单据日期), empid(员工ID), sealid, isblank, filename, filecount, sealpage, reason, substate, refercount, opid(操作员ID), opdate, sealdate, sealmanid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, submitdate, submitopid, positionid, orgid, dutyid, opshopid, orgshopid, productiontime, (39 行记录)

### o_appdimission
约束: PK,FK,UK
字段: id, code, billdate(单据日期), workage, kind, empid(员工ID), empsign, orgid, positionid, shopid(门店ID), opid(操作员ID), opdate, oporgid, oppositionid, opshopid, substate, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, submitdate, submitopid, readlist, (35 行记录)

### o_appentry
约束: PK,FK,UK
字段: id, code, empid(员工ID), orgid, positionid, dutyid, opid(操作员ID), opdate, oporgid, oppositionid, opdutyid, billdate(单据日期), remark(备注), positivedate, substate, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, submitdate, submitopid, opshopid, orgshopid, name, offerrecid, culture, specialty, academy, birthdate, sex, readlist, (43 行记录)

### o_appleave
约束: PK,FK
字段: id, code, billdate(单据日期), opid(操作员ID), orgid, positionid, opdate, substate, refercount, leavetypeid, begindate, enddate, leavedays, leavehours, leavereason, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, submitdate, submitopid, dutyid, opshopid, orgshopid, createid, productiontime, (37 行记录)

### o_appot
约束: PK,FK
字段: id, code, billdate(单据日期), opid(操作员ID), orgid, positionid, opdate, overtimereason, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, substate, refercount, submitdate, submitopid, dutyid, opshopid, orgshopid, productiontime, (31 行记录)

### o_appotdetail
约束: PK,FK
字段: id, itemno(行号), opid(操作员ID), begindate, enddate, overtimehours, orgid, positionid, dutyid, shopid(门店ID), (10 行记录)

### o_appout
约束: PK,FK
字段: id, code, billdate(单据日期), opid(操作员ID), opdate, orgid, positionid, dutyid, begindate, enddate, goouthours, location, gooutreason, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, substate, refercount, submitdate, submitopid, opshopid, orgshopid, productiontime, (35 行记录)

### o_appoutdetail
约束: PK,FK
字段: id, itemno(行号), opid(操作员ID), shopid(门店ID), orgid, positionid, dutyid, (7 行记录)

### o_apppositive
约束: PK,FK,UK
字段: id, billdate(单据日期), code, empid(员工ID), orgid, positionid, shopid(门店ID), oldpostid, opid(操作员ID), opdate, oporgid, oppositionid, opshopid, remark(备注), substate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, submitdate, submitopid, readlist, (33 行记录)

### o_apprconf
约束: PK,FK
字段: billtype, checkkind, shopid(门店ID), opid(操作员ID), (4 行记录)

### o_approved
约束: PK,FK
字段: id, billtypeid, accsetid, billid(单据ID), billcode(单据编号), billname, billdate(单据日期), billopid, billopdate, billoporgid, orgid, positionid, dutyid, clientid, amount(金额), auditid, issendmsg, ismsmmsg, totalstep, donestep, status, opid(操作员ID), opdate, isaudit, havaudit, submitdate, submitopid, opshopid, billkind, (29 行记录)

### o_approveddetail
约束: PK,FK
字段: id, itemno(行号), kind, opidlist, determine, opid(操作员ID), opdate, remark(备注), itemsid, deadline, rulekind, passpercent, (12 行记录)

### o_approveddetailsign
约束: PK,FK
字段: id, itemno(行号), detailno, opid(操作员ID), opdate, determine, remark(备注), (7 行记录)

### o_apptranser
约束: PK,FK,UK
字段: id, code, billdate(单据日期), transertype, empid(员工ID), oldorgid, neworgid, oldpostid, newpostid, oldshopid, newshopid, opid(操作员ID), opdate, oporgid, oppositionid, opshopid, remark(备注), substate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, submitdate, submitopid, readlist, (36 行记录)

### o_apptravel
约束: PK,FK
字段: id, code, billdate(单据日期), opid(操作员ID), opdate, begindate, enddate, traveldays, travelhours, location, travelreason, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, substate, refercount, submitdate, submitopid, positionid, orgid, dutyid, opshopid, orgshopid, productiontime, (36 行记录)

### o_apptraveldetail
约束: PK,FK
字段: id, itemno(行号), opid(操作员ID), shopid(门店ID), orgid, positionid, dutyid, (7 行记录)

### o_attence
约束: PK,FK
字段: id, opid(操作员ID), attencedate, address, remark(备注), lng, lat, substate, positionid, orgid, signtype, traderid(往来单位ID), (12 行记录)

### o_attencepicture
约束: PK
字段: id, itemno(行号), kind, picture, guid, filesize, (6 行记录)

### o_attendance
约束: PK
字段: id, code, name, address, longilatitude, distance, empids, remark(备注), (8 行记录)

### o_audit
约束: PK,FK
字段: id, code, name, billtypeid, opid(操作员ID), opdate, shopid(门店ID), remark(备注), issendmsg, isinternalmsg, ismsmmsg, closed, editid, editdate, stopdate, billkind, (16 行记录)

### o_auditcondit
约束: PK,FK
字段: id, itemno(行号), step, kind, dataid, findsql, expression, name, rulekind, passpercent, (10 行记录)

### o_auditconditdetail
约束: PK,FK
字段: id, itemno(行号), step, filterno, fieldid, operate, displayvalue, realvalue, sqlvalue, releation, dateparam, startdate, enddate, (13 行记录)

### o_auditdetail
约束: PK,FK
字段: id, itemno(行号), step, itemsid, deadline, kind, dataid, rulekind, passpercent, (9 行记录)

### o_auditfields
约束: PK
字段: id, findtypeid, name, fieldname, fieldtype, lookupsql, isuse, (7 行记录)

### o_audititems
约束: PK
字段: id, code, name, remark(备注), issys, (5 行记录)

### o_bill
约束: PK,FK
字段: id, code, billdate(单据日期), setid, opid(操作员ID), opdate, substate, topic, explain, applyamt, suggestion1, signid1, opdate1, suggesflag1, suggestion2, signid2, opdate2, suggesflag2, suggestion3, signid3, opdate3, suggesflag3, suggestion4, signid4, opdate4, suggesflag4, suggestion5, signid5, opdate5, suggesflag5, closed, lastamt, customdef1, customdef2, customdef3, customdef4, customdef5, customdef6, customdef7, customdef8, customdef9, customdef10, pagecontent1, pagecontent2, pagecontent3, pagecontent4, pagecontent5, accname, accext, suggestion6, signid6, opdate6, suggesflag6, initiatorid, cwaudit, validityday, onholeflag, valdate, writerid, writerdate, quashresult, submitdate, submitopid, orgid, positionid, dutyid, refercount, opshopid, (68 行记录)

### o_billdetail
约束: PK,FK
字段: id, itemno(行号), itemcode, itemname, quantity(数量), price(单价), amount(金额), brief, (8 行记录)

### o_billset
约束: PK
字段: id, code, name, typeid, topic, content, optitle, deptitle, amttitle, ischarge, isusepage3, page3name, isusepage4, page4name, isusepage5, page5name, isusepage6, page6name, isusepage7, page7name, isaccessories, isusedefpage, isusedef1, usedefname1, isusedef2, usedefname2, isusedef3, usedefname3, isusedef4, usedefname4, isusedef5, usedefname5, isusedef6, usedefname6, isusedef7, usedefname7, isusedef8, usedefname8, isusedef9, usedefname9, isusedef10, usedefname10, sugtitle1, sugtitle2, sugtitle3, sugtitle4, sugtitle5, sugtitle6, sugtitle7, sugtitle8, isusecode, isusequantity, isuseprice, isusebrif, codehead, validityday, pagedefname, modid, (58 行记录)

### o_billtype
说明: 单据类型表
约束: PK
字段: id, name, surcode, code, mode, sepa, demo, kind, tablename, privilege, isaudit, isrefer, printcount, (13 行记录)

### o_bsettype
约束: PK
字段: id, code, name, remark(备注), (4 行记录)

### o_calendar
约束: 无
字段: id, workdate, isholiday, amonwork, amoffwork, pmonwork, pmoffwork, (7 行记录)

### o_cfollow
约束: PK,FK,UK
字段: id, billdate(单据日期), code, name, clientid, relationid, mode, remark(备注), nextdate, opid(操作员ID), oppositionid, oporgid, opshopid, opdate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, readlist, referbilltype, referbillid, status, (33 行记录)

### o_contracttype
约束: PK
字段: typeid, id, code, typename, kindname, issys, (6 行记录)

### o_duty
约束: PK,FK
字段: id, code, name, dutysortid, dutylevid, remark(备注), substate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (22 行记录)

### o_dutysort
约束: PK
字段: id, code, name, remark(备注), (4 行记录)

### o_employtran
约束: PK,FK,UK
字段: id, code, billdate(单据日期), empid(员工ID), orgid, positionid, shopid(门店ID), recempid, reorgid, repositionid, trantype, opid(操作员ID), opdate, oporgid, oppositionid, opshopid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, readlist, (32 行记录)

### o_employtrandetail
约束: PK,FK
字段: id, itemno(行号), trancontent, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (19 行记录)

### o_evaluation
约束: PK,FK
字段: id, referbillid, billdate(单据日期), type, empid(员工ID), shopid(门店ID), orgid, positionid, dutyid, opinion, content, completed, review, sendoffer, reply, opid(操作员ID), substate, submitopid, submitdate, code, oporgid, opshopid, oppositionid, opdutyid, isresume, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, orgshopid, refercount, (42 行记录)

### o_event
约束: PK,FK
字段: id, name, address, isallday, startdate, enddate, referbilltype, referbillid, referbillcode, iscycle, cycletype, cyclevalue, cyclestartdate, cycleenddate, isremind, ismobile, ismessage, remindtime, isneedreply, opid(操作员ID), opdate, opidreaddate, alarm, sharelist, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (40 行记录)

### o_eventdetail
约束: PK,FK
字段: id, itemno(行号), empid(员工ID), status, ismessage, ismobile, empreaddate, shopid(门店ID), orgid, positionid, dutyid, (11 行记录)

### o_fee
约束: PK
字段: id, code, name, remark(备注), (4 行记录)

### o_feeclaim
约束: PK,FK
字段: id, code, name, billdate(单据日期), opid(操作员ID), opdate, amount(金额), checkamount, remark(备注), substate, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, submitdate, submitopid, positionid, orgid, dutyid, difference, opshopid, orgshopid, (34 行记录)

### o_feeclaimcheck
约束: PK
字段: id, itemno(行号), referbilltype, referbillid, amount(金额), substate, uncheckamount, (7 行记录)

### o_feeclaimdetail
约束: PK,FK
字段: id, itemno(行号), feeid, amount(金额), remark(备注), referbilltype, referbillid, referitemno, (8 行记录)

### o_feeloan
约束: FK
字段: id, code, name, billdate(单据日期), opid(操作员ID), opdate, amount(金额), limitdate, checkamount, remark(备注), substate, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, submitdate, submitopid, positionid, orgid, dutyid, orgshopid, productiontime, (34 行记录)

### o_feemsg
约束: PK,FK
字段: id, loandate, billcode(单据编号), amount(金额), checkamount, noamount, latedate, latebillcode, substate, limitdate, departmentid(部门ID), opid(操作员ID), totalamount, isemail, ismobile, isimmediate, (16 行记录)

### o_feepay
约束: PK,FK
字段: id, code, name, billdate(单据日期), opid(操作员ID), opdate, amount(金额), company, account, methodid, remark(备注), substate, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, submitdate, submitopid, positionid, orgid, dutyid, opshopid, orgshopid, (35 行记录)

### o_feepaydetail
约束: PK,FK
字段: id, itemno(行号), feeid, amount(金额), remark(备注), referbilltype, referbillid, referitemno, (8 行记录)

### o_feerepay
约束: PK,FK
字段: id, code, billdate(单据日期), referbilltype, referbillid, referorgid, amount(金额), remark(备注), substate, handid, opid(操作员ID), opdate, orgid, positionid, dutyid, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, submitdate, submitopid, loancheckamount, opshopid, orgshopid, (36 行记录)

### o_filemgr
约束: PK,FK
字段: id, code, name, filetypeid, version, begindate, enddate, remark(备注), opid(操作员ID), opdate, editid, editdate, content, (13 行记录)

### o_filetype
约束: PK
字段: id, code, name, range, rangeids, remark(备注), (6 行记录)

### o_insidetrain
约束: PK,FK,UK
字段: id, billdate(单据日期), code, name, begindate, enddate, company, address, counts, remark(备注), opid(操作员ID), oppositionid, oporgid, opshopid, opdate, substate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, submitdate, submitopid, (33 行记录)

### o_insidetrain_cert
约束: PK,FK
字段: id, itemno(行号), empid(员工ID), kind, result, code, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (21 行记录)

### o_insidetrain_course
约束: PK,FK
字段: id, itemno(行号), code, name, kind, min, remark(备注), teacher, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (23 行记录)

### o_insidetrain_member
约束: PK,FK
字段: id, itemno(行号), empid(员工ID), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (18 行记录)

### o_interview
约束: PK,FK
字段: id, billdate(单据日期), resumeid, positionid, orgid, shopid(门店ID), rounds, empid(员工ID), emppositionid, emporgid, empshopid, evaluate, result, comment, opid(操作员ID), opdate, oporgid, oppositionid, opshopid, substate, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, submitdate, submitopid, (38 行记录)

### o_interviewdetail
约束: PK,FK
字段: id, itemno(行号), project, problem, mainpoint, evaluate1, evaluate2, evaluate3, evaluate4, evaluate5, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (25 行记录)

### o_jobapp
约束: PK,FK
字段: id, code, billdate(单据日期), empid(员工ID), shopid(门店ID), orgid, positionid, dutyid, apptype, totals, remark(备注), opid(操作员ID), refercount, updatetime(更新时间), substate, submitopid, submitdate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (32 行记录)

### o_jobappdetail
约束: PK,FK
字段: id, itemno(行号), positionid, quantity(数量), hiredate, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (21 行记录)

### o_kind
约束: PK
字段: kind, id, name, kindname, issys, (5 行记录)

### o_laborcontract
约束: PK,FK,UK
字段: id, code, billdate(单据日期), empid(员工ID), orgid, positionid, shopid(门店ID), contracttype, effectivedate, duedate, opid(操作员ID), opdate, oporgid, oppositionid, opshopid, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, readlist, termyear, (33 行记录)

### o_message
约束: PK,FK
字段: id, sendid, receiveid, currdate, formid, billid(单据ID), topic, content, answer, isread, messagetype, readdate, receiveids, status, remindtype, (15 行记录)

### o_modname
约束: PK
字段: modid, modname, kind, lcode, classname, parentid, formname, opcode, privilege, ngv, isclose, pictureindex, userlcode, datalimit, formid, ismanagerrep, reptype, (17 行记录)

### o_msgdetail
约束: PK
字段: id, itemno(行号), readstatus, receiveopid, (4 行记录)

### o_msm
约束: PK,FK
字段: id, itemno(行号), modeid, batch_id, mobile, content, fsdate, sendopid, recvid, sendee, status, memo, returnmessage, (13 行记录)

### o_notices
约束: PK,FK
字段: id, type, code, name, matter, keytag, appointid, billdate(单据日期), empids, orgids, inside, phoneinfo, opid(操作员ID), opdate, issuerid, issuerdate, sendstatus, substate, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, positionid, orgid, dutyid, submitdate, submitopid, opshopid, orgshopid, sealid, traderids, productiontime, (44 行记录)

### o_noticesdetail
约束: PK,FK
字段: id, itemno(行号), orgid, receiveid, isread, readdate, (6 行记录)

### o_offerrec
约束: PK,FK,UK
字段: id, billdate(单据日期), code, resumeid, interviewid, telephone, email, address, comedate, noticephone, noticemail, noticeletter, result, remark(备注), opid(操作员ID), opdate, oporgid, oppositionid, opshopid, substate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, submitdate, submitopid, (37 行记录)

### o_opgroup
约束: PK
字段: id, name, remark(备注), (3 行记录)

### o_opgroupdetail
约束: PK,FK
字段: id, itemno(行号), opid(操作员ID), (3 行记录)

### o_oporgpri
约束: PK,FK
字段: id, orgid, hasprivilege, (3 行记录)

### o_orderattach
约束: PK,FK
字段: id, itemno(行号), opid(操作员ID), billtypeid, name, typename, attach, updatetime(更新时间), attachsize, remark(备注), (10 行记录)

### o_outsidetrain
约束: PK,FK,UK
字段: id, billdate(单据日期), code, name, begindate, enddate, company, amount(金额), sign, counts, remark(备注), opid(操作员ID), oppositionid, oporgid, opshopid, opdate, substate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, submitdate, submitopid, (34 行记录)

### o_outsidetrain_cert
约束: PK,FK
字段: id, itemno(行号), empid(员工ID), kind, result, code, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (21 行记录)

### o_outsidetrain_course
约束: PK,FK
字段: id, itemno(行号), code, name, kind, min, remark(备注), teacher, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (23 行记录)

### o_outsidetrain_member
约束: PK,FK
字段: id, itemno(行号), empid(员工ID), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (18 行记录)

### o_pemploy
约束: PK,FK,UK
字段: id, code, name, emplist, empcount, opid(操作员ID), oppositionid, oporgid, opshopid, opdate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (25 行记录)

### o_position
约束: PK,FK
字段: id, code, name, orgid, number, memo, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, privilege, substate, departmentid(部门ID), duty, orgshopid, (26 行记录)

### o_position_ability
约束: PK
字段: id, itemno(行号), kindname, typename, typelevel, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (21 行记录)

### o_position_duty
约束: PK
字段: id, itemno(行号), remark(备注), weight, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (19 行记录)

### o_position_require
约束: PK
字段: id, itemno(行号), kind, kindvalue, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (19 行记录)

### o_privilege
说明: 权限表
约束: PK
字段: id, kind, modeid, browsepri, appendpri, updatepri, deletepri, executepri, exportpri, customerpri, printpri, checkpri, uncheckpri, commitpri, revokepri, abatepri, unabatepri, singleamountpri, monthamountpri, (19 行记录)

### o_ptaskplan
约束: PK,FK
字段: id, name, projectid, taskplanid, label, startdate, enddate, opid(操作员ID), oppositionid, oporgid, opshopid, opdate, editdate, empid(员工ID), emplist, remark(备注), finishedrate, finished, finisheddate, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, readlist, (36 行记录)

### o_ptaskplan_progress
约束: PK,FK
字段: id, finishedrate, progressrecord, readlist, (4 行记录)

### o_ptaskplan_remark
约束: PK,FK
字段: id, itemno(行号), opid(操作员ID), oppositionid, oporgid, opshopid, opdate, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (23 行记录)

### o_recruitinfo
约束: PK,FK,UK
字段: id, code, billdate(单据日期), referbilltype, referbillid, positionid, orgid, shopid(门店ID), counts, address, amount(金额), nosex, sex, noage, age, age1, noculture, culture, specialty, noworkage, workage, requirement, needability, workduty, welfare, contactaddress, contactphone, contactemail, companyinfo, remark(备注), sendkind, validdate, opid(操作员ID), oppositionid, oporgid, opshopid, opdate, substate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, submitdate, submitopid, (55 行记录)

### o_recruitment
约束: PK,FK
字段: id, code, billdate(单据日期), recorgid, empid(员工ID), shopid(门店ID), orgid, positionid, dutyid, planid, begindate, enddate, channel, address, totals, totalsaccept, media, amount(金额), exemembers, opid(操作员ID), opshopid, oporgid, oppositionid, opdutyid, refercount, updatetime(更新时间), remark(备注), substate, submitopid, submitdate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (45 行记录)

### o_recruitmentdetail
约束: PK,FK
字段: id, itemno(行号), positionid, salary, quantity(数量), acceptqty, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (22 行记录)

### o_recruitplan
约束: PK,FK,UK
字段: id, code, billdate(单据日期), begindate, enddate, counts, channelid, region, amount(金额), opid(操作员ID), opdate, oporgid, oppositionid, opshopid, substate, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, submitdate, submitopid, (33 行记录)

### o_recruitplandetail
约束: PK,FK
字段: id, itemno(行号), positionid, orgid, shopid(门店ID), counts, needdate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (22 行记录)

### o_requirements
约束: PK,FK
字段: id, shopid(门店ID), positionid, itemno(行号), name, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, refercount, code, (23 行记录)

### o_responsibility
约束: PK,FK
字段: id, shopid(门店ID), positionid, itemno(行号), weight, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, refercount, code, (23 行记录)

### o_resume
约束: PK,FK,UK
字段: id, billdate(单据日期), code, name, position, sex, birthdate, nation, forefather, idcard, registeraddress, marriage, culture, specialty, workage, address, telephone, email, result, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, opid(操作员ID), opdate, guid, ability, needposition, needaddress, needamount, comedate, oppositionid, oporgid, opshopid, picture, positionid, (47 行记录)

### o_resume_edu
约束: PK,FK
字段: id, itemno(行号), culture, degree, specialty, academy, studymode, begindate, enddate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (24 行记录)

### o_resume_job
约束: PK,FK
字段: id, itemno(行号), begindate, enddate, company, position, witness, remark(备注), reason, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (24 行记录)

### o_resume_skill
约束: PK,FK
字段: id, itemno(行号), skillname, grade, certcode, organize, gaindate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (22 行记录)

### o_rewardrec
约束: PK,FK,UK
字段: id, code, billdate(单据日期), kind, empid(员工ID), orgid, positionid, shopid(门店ID), opid(操作员ID), opdate, oporgid, oppositionid, opshopid, substate, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, submitdate, submitopid, (32 行记录)

### o_seal
约束: PK,FK
字段: id, code, name, shopid(门店ID), savemanid, remark(备注), guid, isclose, img, endchangedate, changeopid, substate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, orgshopid, iseseal, sharelist, productiontime, (31 行记录)

### o_sealrg
约束: PK,FK
字段: id, code, billdate(单据日期), empid(员工ID), orgid, orgshopid, positionid, dutyid, sealid, filename, filecount, sealpage, reason, opid(操作员ID), opdate, oporgid, oppositionid, opdutyid, referbilltype, referbillid, substate, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, opshopid, productiontime, (39 行记录)

### o_selected
约束: 无
字段: selected, (1 行记录)

### o_shareop
约束: PK,FK
字段: id, itemno(行号), billtype, empid(员工ID), phone, mobile, status, (7 行记录)

### o_solardata
约束: PK
字段: yearid, data, dataint, (3 行记录)

### o_spmessage
约束: PK
字段: id, formid, content, billid(单据ID), opid(操作员ID), isread, referbillid, referitemno, (8 行记录)

### o_statement
约束: PK,FK
字段: id, content, createid, (3 行记录)

### o_study
约束: PK,FK,UK
字段: id, billdate(单据日期), code, name, begindate, enddate, empid(员工ID), positionid, orgid, shopid(门店ID), newpositionid, neworgid, newshopid, headempid, target, remark(备注), opid(操作员ID), oppositionid, oporgid, opshopid, opdate, substate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, submitdate, submitopid, (39 行记录)

### o_syslog
约束: PK,FK
字段: syslogid, modid, opid(操作员ID), logtype, usename, opmode, operation, resultion, exetime, windowname, computername, computerip, computeruser, portno, billcode(单据编号), billid(单据ID), (16 行记录)

### o_task
约束: FK
字段: id, name, code, responsibilityid, limitdate, isremind, remindtime, finishstatus, ismessage, ismobile, billdate(单据日期), opdate, opid(操作员ID), realdate, remark(备注), sharelist, substate, refercount, submitdate, submitopid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, positionid, orgid, dutyid, (38 行记录)

### o_taskdetail
约束: PK,FK
字段: id, itemno(行号), empid(员工ID), (3 行记录)

### o_traincourse
约束: PK,FK
字段: id, code, name, methods, hours, content, opid(操作员ID), shopid(门店ID), orgid, positionid, dutyid, modiferid, modifdate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, refercount, (29 行记录)

### o_trainplan
约束: PK,FK
字段: id, code, billdate(单据日期), name, begindate, enddate, traintype, amount(金额), remark(备注), trainee, trainees, opid(操作员ID), shopid(门店ID), orgid, positionid, dutyid, substate, submitopid, submitdate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, orgshopid, refercount, traineeid, (37 行记录)

### o_trainplandetail
约束: PK,FK
字段: id, itemno(行号), courseid, remark(备注), tccode, tcname, methods, hours, content, (9 行记录)

### o_trarecord
约束: PK,FK
字段: id, code, name, billdate(单据日期), referbillid, begindate, enddate, traintype, institution, address, amount(金额), issign, totals, remark(备注), opid(操作员ID), shopid(门店ID), orgid, positionid, dutyid, refercount, substate, submitdate, submitopid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (38 行记录)

### o_trarecordcer
约束: PK,FK
字段: id, itemno(行号), empid(员工ID), shopid(门店ID), orgid, positionid, dutyid, method, conclusion, certificateno, (10 行记录)

### o_trarecordles
约束: PK,FK
字段: id, itemno(行号), courseid, referbillid, referitemno, referbilltype, teacher, tccode, tcname, methods, hours, content, (12 行记录)

### o_trarecordsign
约束: PK,FK
字段: id, itemno(行号), empid(员工ID), shopid(门店ID), orgid, positionid, dutyid, referbillid, referitemno, referbilltype, (10 行记录)

### o_workplan
约束: PK,FK
字段: id, code, name, cycletype, cyclestartdate, cycleenddate, fatherid, opid(操作员ID), billdate(单据日期), opdate, remark(备注), sharelist, refercount, substate, submitdate, submitopid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, positionid, orgid, dutyid, opshopid, orgshopid, (36 行记录)

### o_workreport
约束: PK,FK
字段: id, code, name, cycletype, cyclestartdate, cycleenddate, workplanid, opid(操作员ID), orgid, billdate(单据日期), shopid(门店ID), workprogress, problemandresource, sharelist, needhelp, remark(备注), substate, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, submitdate, submitopid, opdate, positionid, dutyid, opshopid, orgshopid, (40 行记录)

### oa_action
约束: PK,FK,UK
字段: id, code, name, remark(备注), issys, shopid(门店ID), (6 行记录)

### oa_addressgroup
约束: PK,UK
字段: id, code, name, ispublic, (4 行记录)

### oa_addresslist
约束: PK,FK,UK
字段: id, groupid, code, name, sex, birthday, nickname, mate, position, companyname, companyaddr, compostcode, comtelephone, comfax, familyaddr, familytelephone, familypostcode, mobiletele, email, oicq, remark(备注), opid(操作员ID), shopid(门店ID), (23 行记录)

### oa_archives
约束: PK,FK,UK
字段: id, code, name, billtype, archtype, archlevel, applydate, templateid, proposer, opid(操作员ID), finishterm, referterm, content, currflow, nextflow, fisread, status, shopid(门店ID), contenttext, filecount, (20 行记录)

### oa_archivesd
约束: PK,FK,UK
字段: id, itemno(行号), flowlevel, actionid, opid(操作员ID), idea, approvetime, deputyid, begintime, endtime, status, (11 行记录)

### oa_archivestemplate
约束: PK,FK,UK
字段: id, code, name, archivestypeid, flowtypeid, content, remark(备注), issys, shopid(门店ID), contenttext, cbpflag, (11 行记录)

### oa_archivestype
约束: PK,UK
字段: id, code, name, remark(备注), shopid(门店ID), cbpflag, (6 行记录)

### oa_attence
约束: PK,FK
字段: id, opid(操作员ID), attencedate, attencetypeid, address, remark(备注), flag, checkid, lng, lat, traderid(往来单位ID), (11 行记录)

### oa_billarchives
约束: PK,FK
字段: id, billtype, billid(单据ID), billcode(单据编号), billdate(单据日期), referarchid, createarchid, shopid(门店ID), (8 行记录)

### oa_billflow
约束: PK,FK
字段: billtype, billkind, billname, templateid, (4 行记录)

### oa_diary
约束: PK,FK,UK
字段: id, name, opid(操作员ID), createdate, content, private, privilege, shopid(门店ID), filecount, contenttext, (10 行记录)

### oa_fileinfo
约束: PK
字段: fileid, filename, departmentid(部门ID), (3 行记录)

### oa_flowtype
约束: PK,UK
字段: id, code, name, remark(备注), shopid(门店ID), (5 行记录)

### oa_flowtyped
约束: PK,FK,UK
字段: flowtypeid, itemno(行号), flowlevel, actionid, opid(操作员ID), (5 行记录)

### oa_messageboard
约束: PK,FK,UK
字段: id, code, name, opid(操作员ID), createdate, privilege, keepdates, content, status, shopid(门店ID), (10 行记录)

### oa_news
约束: PK,FK,UK
字段: id, code, name, keyword, infotype, opid(操作员ID), createdate, approveid, approvedate, critique, content, picture, pictureext, affix, status, redtitle, flobtitle, shopid(门店ID), contenttext, filecount, (20 行记录)

### oa_newsd
约束: PK,FK
字段: newsid, itemno(行号), opid(操作员ID), idea, createdate, (5 行记录)

### oa_placard
约束: PK,FK,UK
字段: id, code, name, opid(操作员ID), createdate, approveid, approvedate, content, infotype, privilege, status, redtitle, flobtitle, shopid(门店ID), contenttext, contentrichtext, filecount, (17 行记录)

### oa_track
约束: PK,FK
字段: id, opid(操作员ID), mobilecode, flag, automatedtime, starttime, endtime, trackdate, (8 行记录)

### ocr_invoice
约束: PK,FK
字段: invoiceid, invtype, invoicetypeid, traderid(往来单位ID), invoicetype, invoicetypeorg, invoicecode, invoicenum, checkcode, invoicedate, purchaserregisternum, purchasername, purchaseraddres, purchaserbank, password, sellername, sellerregisternum, selleraddress, sellerbank, totalamount, totaltax, amountinwords, amountinfiguers, payee, checker, notedrawer, remarks, credno, psregisternum, state, source, machinenum, credid, (33 行记录)

### ocr_invoicedetail
约束: PK,FK
字段: invoiceid, itemno(行号), commodityname, commodityunit, commoditynum, commoditytype, commodityprice, commodityamount, commoditytaxrate, commoditytax, gtprojectname, gtplatenum, gtcartype, gtstartdate, gtenddate, goodsid(货品ID), skuid, (17 行记录)

### p_order
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), traderid(往来单位ID), ctraderid, shopid(门店ID), empid(员工ID), opid(操作员ID), modifierid, checkorid, departmentid(部门ID), paymethodid, accountid, moneyid, credid, printtmpltid, shiptype, contactphone, contactor, contractno, revdate, billto, validdate, amount(金额), exrate, lcamount, forwardamt, lcforwardamt, referamt, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), closed, closereason, remark(备注), sflag, linkman, contactfax, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, linkmanid, finished, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, dsorder, originbillcode, uploaded, uploaddate, billstatus, approvednotes, approveddate, ackappr, ackapprdate, distributorid, projectid, bizid, referbilltype, referbillid, referitemno, productiontime, (84 行记录)

### p_orderattach
约束: PK,FK
字段: billid(单据ID), itemno(行号), billtypeid, name, typename, attach, updatetime(更新时间), attachsize, opid(操作员ID), remark(备注), isreadonly, isoaoleobj, ishb, (13 行记录)

### p_orderdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), disc, taxrate, amount(金额), lcprice, lcunitprice, lctaxprice, lctaxamt, lcgoodsamt, lcamount, unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, taxamt, goodsamt, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, closed, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), taxprice, origprice, origtaxprice, islargess, chargedate, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (61 行记录)

### p_pcontract
约束: PK,FK
字段: billid(单据ID), billcode(单据编号), billdate(单据日期), billstate(单据状态), billkind, contracttype, effectivedate, duedate, empid(员工ID), traderid(往来单位ID), amount(金额), opid(操作员ID), auditover, updatetime(更新时间), linkmanid, productiontime, referitemno, referbillid, referbilltype, bizid, projectid, distributorid, ackapprdate, ackappr, approveddate, approvednotes, billstatus, uploaddate, uploaded, originbillcode, dsorder, finished, contactfax, linkman, sflag, remark(备注), closereason, closed, refercount, referamt, forwardamt, exrate, validdate, billto, revdate, contractno, contactor, contactphone, shiptype, printtmpltid, credid, moneyid, accountid, paymethodid, notetypeid, departmentid(部门ID), checkorid, modifierid, shopid(门店ID), ctraderid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, lcamount, (76 行记录)

### p_pcontractdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), skuid, aprice, price(单价), quantity(数量), disc, taxrate, amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, taxamt, goodsamt, batchcode, breferid, barcodeid, productdate, validdate, refercount, referbilltype, referbillid, referitemno, referbillcode, referqty, closed, taxprice, origprice, origtaxprice, islargess, releasedqty, finishedqty, chargedate, mpsqty, wasterqty, purrequestqty, termtype, termsconditions, referextqty, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, guserdef1, guserdef2, guserdef3, guserdef4, guserdef5, guserdef6, guserdef7, guserdef8, guserdef9, guserdef10, lcprice, lcunitprice, lctaxprice, lctaxamt, lcgoodsamt, lcamount, (77 行记录)

### p_ppaydetail
约束: PK
字段: billid(单据ID), itemno(行号), paydate, amount(金额), rate, (5 行记录)

### p_ppurchaseapp
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), paymethodid, accountid, traderid(往来单位ID), shopid(门店ID), empid(员工ID), opid(操作员ID), checkorid, departmentid(部门ID), credid, moneyid, printtmpltid, appamt, taxrate, taxamt, totalamt, exrate, lcappamt, lctaxamt, lctotalamt, lcpayamt, paydate, checkno, payamt, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, referamt, lcreferamt, refercount, invoicetype, invoiceamt, closeinvoice, ctraderid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbilltype, referbillid, referitemno, productiontime, (69 行记录)

### p_ppurchaseappchild
约束: PK,FK
字段: billid(单据ID), itemno(行号), paydate, payterm, amount(金额), lcamount, remark(备注), (7 行记录)

### p_ppurchaseappdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), appamt, lcappamt, unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, p_traderid, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), invoiceqty, invoiceamt, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (48 行记录)

### p_ptermsdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), termsid, termsdetailid, (4 行记录)

### p_purchase
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), traderid(往来单位ID), notetype, noteno, paymethodid, accountid, shopid(门店ID), empid(员工ID), opid(操作员ID), checkorid, departmentid(部门ID), credid, printtmpltid, shiptype, moneyid, checkno, billto, termdays, disc, taxrate, amount(金额), exrate, lcamount, payamt, lcpayamt, referamt, lcreferamt, refercount, ctraderid, invoicetype, invoiceamt, closeinvoice, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, paydate, contactphone, contactfax, linkman, costcredid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, linkmanid, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, projectid, referbilltype, referbillid, referitemno, productiontime, stopinvoice, (78 行记录)

### p_purchasechild
约束: PK,FK
字段: billid(单据ID), itemno(行号), paydate, payterm, amount(金额), lcamount, remark(备注), (7 行记录)

### p_purchasedetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), disc, taxrate, amount(金额), lcprice, lcunitprice, lctaxprice, lctaxamt, lcgoodsamt, lcamount, unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, taxamt, goodsamt, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, invoiceqty, invoiceamt, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), splitbilltype, splitbillid, splititemno, alreadyapt, contractno, taxprice, origprice, origtaxprice, islargess, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, referbatchcode, skuid, (67 行记录)

### p_purchaseplan
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), plantype, opid(操作员ID), modifierid, checkorid, shopid(门店ID), empid(员工ID), departmentid(部门ID), credid, moneyid, exrate, printtmpltid, amount(金额), lcamount, refercount, startdate, enddate, lastupdatedate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), closed, closereason, remark(备注), sflag, mshopid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbilltype, referbillid, referitemno, productiontime, (59 行记录)

### p_purchaseplandetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), lcprice, lcunitprice, lcamount, unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, closed, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (49 行记录)

### p_request
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), shopid(门店ID), empid(员工ID), opid(操作员ID), checkorid, departmentid(部门ID), credid, printtmpltid, closed, amount(金额), referamt, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, finished, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, projectid, referbilltype, referbillid, referitemno, productiontime, (52 行记录)

### p_requestdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, refercount, referbilltype, referbillid, referitemno, referqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), chargedate, closed, greferqty, greferextqty, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, referdetailno, (48 行记录)

### p_value
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), traderid(往来单位ID), ctraderid, shopid(门店ID), departmentid(部门ID), empid(员工ID), opid(操作员ID), checkorid, credid, printtmpltid, moneyid, amount(金额), exrate, lcamount, referamt, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, contactphone, contactfax, linkman, costcredid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, linkmanid, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, projectid, referbilltype, referbillid, referitemno, productiontime, (60 行记录)

### p_valuedetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), lcprice, lcunitprice, lcamount, unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), islargess, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, referbatchcode, skuid, (50 行记录)

### pay_ali_conf
约束: PK
字段: appid, app_private_key, alipay_public_key, format, charset, sign_type, url, accset_name, shopid(门店ID), accountid, zyfile, zmfile, (12 行记录)

### pay_bizdata
约束: PK,FK,UK
字段: bizid, billid(单据ID), billtypeid, billcode(单据编号), opid(操作员ID), optime, outtradeno, outrefundno, tradeno, amount(金额), subject, body, state, reason, type, shopid(门店ID), (16 行记录)

### pay_wx_conf
约束: PK
字段: accset_name, appid, mchid, app_key, p12_cert, shopid(门店ID), accountid, wxfile, (8 行记录)

### pbcatcol
约束: UK
字段: pbc_tnam, pbc_tid, pbc_ownr, pbc_cnam, pbc_cid, pbc_labl, pbc_lpos, pbc_hdr, pbc_hpos, pbc_jtfy, pbc_mask, pbc_case, pbc_hght, pbc_wdth, pbc_ptrn, pbc_bmap, pbc_init, pbc_cmnt, pbc_edit, pbc_tag, (20 行记录)

### pbcatedt
约束: UK
字段: pbe_name, pbe_edit, pbe_type, pbe_cntr, pbe_seqn, pbe_flag, pbe_work, (7 行记录)

### pbcatfmt
约束: UK
字段: pbf_name, pbf_frmt, pbf_type, pbf_cntr, (4 行记录)

### pbcattbl
约束: UK
字段: pbt_tnam, pbt_tid, pbt_ownr, pbd_fhgt, pbd_fwgt, pbd_fitl, pbd_funl, pbd_fchr, pbd_fptc, pbd_ffce, pbh_fhgt, pbh_fwgt, pbh_fitl, pbh_funl, pbh_fchr, pbh_fptc, pbh_ffce, pbl_fhgt, pbl_fwgt, pbl_fitl, pbl_funl, pbl_fchr, pbl_fptc, pbl_ffce, pbt_cmnt, (25 行记录)

### pbcatvld
约束: UK
字段: pbv_name, pbv_vald, pbv_type, pbv_cntr, pbv_msg, (5 行记录)

### pickobjects
约束: PK
字段: ibobjname, (1 行记录)

### placard
约束: PK,FK
字段: id, code, name, opid(操作员ID), createdate, status, annex, savesend, opgroup, annexname, (10 行记录)

### pos_adjprice
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), shopid(门店ID), empid(员工ID), opid(操作员ID), checkorid, departmentid(部门ID), accountid, credid, adjuctrate, isround, begdate, enddate, begtime, endtime, printtmpltid, closed, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, storeid(仓库ID), pointrate, productiontime, (53 行记录)

### pos_adjpricedetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), unitid(单位ID), oldprice, newprice, closed, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, traderid(往来单位ID), barcodeid, skuid, (26 行记录)

### pos_award
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), storeid(仓库ID), vipid, delpoint, opid(操作员ID), checkorid, departmentid(部门ID), empid(员工ID), shopid(门店ID), printtmpltid, credid, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, updatetime(更新时间), remark(备注), costcredid, point, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, shoptypeid, credid2, productiontime, (50 行记录)

### pos_awarddetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), point, aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, batchcode, productdate, validdate, refercount, breferid, referqty, referbilltype, referbillid, referitemno, referbillcode, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, remark(备注), referextqty, barcodeid, skuid, (45 行记录)

### pos_close
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), shopid(门店ID), departmentid(部门ID), empid(员工ID), opid(操作员ID), checkorid, credid, printtmpltid, refercount, amount(金额), factamt, costcredid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, productiontime, (35 行记录)

### pos_closedetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), taxrate, disc, amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, taxamt, goodsamt, breferid, batchcode, productdate, validdate, remark(备注), discamt, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, islargess, userdef1(自定义1), userdef2(自定义2), userdef3, barcodeid, skuid, (43 行记录)

### pos_closemoneydetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), paytype, accountid, amount(金额), savingstypeid, remark(备注), shopid(门店ID), shoptypeid, fee, (10 行记录)

### pos_closevoucher
约束: PK,FK
字段: billid(单据ID), billdate(单据日期), billkind, billcode(单据编号), billstate(单据状态), credid, remark(备注), shopid(门店ID), departmentid(部门ID), modifierid, opid(操作员ID), checkorid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, printtmpltid, refercount, empid(员工ID), productiontime, (43 行记录)

### pos_closevoucherdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), vouchertypeid, facevalue, startno, endno, quantity(数量), amount(金额), startdate, enddate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, refercount, referbillid, referbilltype, referitemno, (29 行记录)

### pos_counterdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), price(单价), quantity(数量), disc, amount(金额), remark(备注), taxrate, discamt, unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, skuid, (19 行记录)

### pos_creds
约束: PK,FK
字段: billid(单据ID), shopid(门店ID), billtype, credid, (4 行记录)

### pos_inoutcash
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), empid(员工ID), shopid(门店ID), departmentid(部门ID), opid(操作员ID), checkorid, chargeid, printtmpltid, credid, incash, outcash, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, productiontime, (35 行记录)

### pos_inoutcashinit
约束: PK,FK
字段: opid(操作员ID), iocash, (2 行记录)

### pos_moneydetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), paytype, checkno, amount(金额), billcode(单据编号), cardid, refercount, referbilltype, referbillid, referitemno, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), netamount, shopid(门店ID), fee, (18 行记录)

### pos_newvoucher
约束: PK,FK
字段: billid(单据ID), billdate(单据日期), billkind, billcode(单据编号), billstate(单据状态), isexchangepoint, vipid, cutpoint, credid, remark(备注), shopid(门店ID), departmentid(部门ID), modifierid, opid(操作员ID), checkorid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, printtmpltid, refercount, empid(员工ID), productiontime, (46 行记录)

### pos_newvoucherdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), vouchertypeid, facevalue, startno, endno, quantity(数量), amount(金额), startdate, enddate, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, refercount, referbillid, referbilltype, referitemno, (30 行记录)

### pos_payaccount
约束: PK,FK
字段: shopid(门店ID), paymethodid, accountid, (3 行记录)

### pos_pointback
约束: PK,FK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), shopid(门店ID), empid(员工ID), opid(操作员ID), checkorid, departmentid(部门ID), credid, printtmpltid, updatetime(更新时间), remark(备注), sflag, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, productiontime, (43 行记录)

### pos_pointbackdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), vipid, point, delpoint, backamt, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, remark(备注), (22 行记录)

### pos_pointchange
约束: PK,FK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), shopid(门店ID), empid(员工ID), opid(操作员ID), checkorid, departmentid(部门ID), credid, printtmpltid, updatetime(更新时间), remark(备注), sflag, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, productiontime, (43 行记录)

### pos_pointchangedetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), vipid, point, addpoint, afterpoint, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, remark(备注), (22 行记录)

### pos_powerlog
约束: PK,FK
字段: id, billid(单据ID), opid(操作员ID), goodsid(货品ID), remark(备注), skuid, (6 行记录)

### pos_sale
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), classid, storeid(仓库ID), machineid, opid(操作员ID), checkorid, departmentid(部门ID), empid(员工ID), vipid, shopid(门店ID), printtmpltid, credid, amount(金额), discamt, factamt, counterid, billtime, posclosecode, refercount, balflag, closeid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, point, backamt, lastpoint, lastbackamt, uploadtype, netstate, invoicetype, closeinvoice, productiontime, (52 行记录)

### pos_saledetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), aprice, price(单价), quantity(数量), disc, amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, batchcode, productdate, validdate, billcode(单据编号), refercount, brefercode, breferid, referqty, referbilltype, referbillid, referitemno, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), discamt, ispickbatch, checkid, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, islargess, salekind, barcodeid, skuid, (51 行记录)

### pos_savingcard
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), opid(操作员ID), checkorid, departmentid(部门ID), empid(员工ID), shopid(门店ID), paymethodid, accountid, checkno, defaultamount, printtmpltid, credid, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, productiontime, (36 行记录)

### pos_savingcarddetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), savingcardid, amount(金额), beforemoney, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, rcvamount, disamount, shoptypeid, (24 行记录)

### pos_voucherdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), voucherid, realiseshopid, realisebilldate, realisebillcode, vouchertypeid, facevalue, voucherno, startdate, enddate, usedate, useshopid, usebillcode, closedate, closebillcode, refercount, referbillid, referbilltype, (19 行记录)

### pos_vouchertype
约束: PK
字段: vouchertypeid, code, name, facevalue, subid, othersubid, remark(备注), (7 行记录)

### qlt_apply
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), workshopid, workempid, countwageitemid, workcenterid, applyshopid, applydepartmentid, empid(员工ID), closed, shopid(门店ID), departmentid(部门ID), opid(操作员ID), checkorid, printtmpltid, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, productiontime, (50 行记录)

### qlt_applydetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referqty, referextqty, breferid, batchcode, productdate, validdate, refercount, referbilltype, referbillid, referitemno, chkbilltype, chkbillid, chkitemno, arrivedate, closed, traderid(往来单位ID), empid(员工ID), userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), islargess, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, dworkempid, (53 行记录)

### qlt_checkup
约束: PK,FK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), traderid(往来单位ID), empid(员工ID), workshopid, countwageitemid, workempid, applyshopid, applydepartmentid, chkmap, storeid(仓库ID), goodsid(货品ID), unitid(单位ID), applyqty, unitquantity, wasterqty, pickqty, pickokqty, pickwasterqty, chkschemeid, degreeid, ruleid, chkudefruleid, aqlid, chklevelid, ac, re, chkrate, acrate, problevid, quallevid, resultid, dealresultid, dealwasterid, chkshopid, chkworkerid, explain, referbilltype, referbillid, referitemno, referqty, extqty, referextqty, breferid, batchcode, productdate, validdate, departmentid(部门ID), opid(操作员ID), checkorid, printtmpltid, refercount, shopid(门店ID), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), islargess, remark(备注), finished, sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, ioqty, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, skuid, productiontime, tomrb, referwasterqty, (94 行记录)

### qlt_checkupdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), chkitemid, chktargetid, importlevelid, chkdegreeid, chkruleid, stdpety, chkunit, stdvalue, diffvalue, uplimit, lolimit, chkrate, recvrate, chkquantity, aqlid, chklevelid, chkudefruleid, ac, re, unitquantity, wasterqty, rate, chkresultid, chkworkerid, chkdate, chkconditionid, chkdeviceid, chkaddrid, refercount, referbilltype, referbillid, referitemno, breferid, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, (52 行记录)

### qlt_device
约束: PK,FK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), departmentid(部门ID), opid(操作员ID), checkorid, empid(员工ID), printtmpltid, refercount, shopid(门店ID), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, productiontime, (43 行记录)

### qlt_devicedetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), unit, quantity(数量), precvalue, chkitemid, chktargetid, chkunit, stdpety, stdvalue, diffvalue, uplimit, lolimit, chkvalue, revise, chkresultid, explain, chkworkerid, chkdate, chkdepartmentid, refercount, referbilltype, referbillid, referitemno, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, (42 行记录)

### qlt_expense
约束: PK,FK
字段: billid(单据ID), billkind, allottype, billstate(单据状态), billcode(单据编号), billdate(单据日期), applyshopid, pickerid, chkshopid, shoptypeid, opid(操作员ID), checkorid, empid(员工ID), departmentid(部门ID), shopid(门店ID), credid, credid2, printtmpltid, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, productiontime, (50 行记录)

### qlt_expensedetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), chktype, storeid(仓库ID), chkshopid, goodsid(货品ID), aprice, price(单价), applyqty, quantity(数量), chkamount, amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, breferid, batchcode, productdate, validdate, ioqty, referextqty, refercount, referbilltype, referbillid, referitemno, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, remark(备注), char, referbillcode, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, barcodeid, skuid, (49 行记录)

### qlt_expenseitem
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, breferid, batchcode, productdate, validdate, ioqty, referqty, referextqty, refercount, referbilltype, referbillid, referitemno, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, remark(备注), islargess, referbillcode, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, barcodeid, skuid, (46 行记录)

### qlt_itemcheckup
约束: PK,FK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), chkitemid, chktargetid, unitid(单位ID), stdpety, chkdegreeid, chkruleid, chkudefruleid, chklevelid, stdvalue, diffvalue, uplimit, lolimit, chkrate, recvrate, chkquantity, aqlid, chkshopid, chkworkerid, explain, referbilltype, referbillid, referitemno, departmentid(部门ID), empid(员工ID), opid(操作员ID), checkorid, printtmpltid, refercount, shopid(门店ID), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), finished, sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, productiontime, (67 行记录)

### qlt_itemcheckupdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), unitid(单位ID), applyqty, chkdegreeid, chkruleid, stdvalue, diffvalue, uplimit, lolimit, chkrate, recvrate, chkquantity, aqlid, chklevelid, udfruleid, ac, re, breferid, batchcode, pickokqty, pickwasterqty, unitquantity, wasterqty, chkmap, productdate, validdate, chkresultid, dealresultid, explain, chkworkerid, chkdate, traderid(往来单位ID), empid(员工ID), chkconditionid, chkdeviceid, chkaddrid, chkdepartmentid, applyshopid, workshopid, countwageitemid, workempid, refercount, referbilltype, referbillid, referqty, referextqty, referitemno, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), ioqty, islargess, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, referwasterqty, (72 行记录)

### qlt_mrbreview
约束: PK,FK
字段: billid(单据ID), billstate(单据状态), billcode(单据编号), billdate(单据日期), billkind, bjdepid, ckbillcode, ckdepid, ckempid, goodsid(货品ID), specs, skuid, unitid(单位ID), bjqty, passqty, notpassqty, ckresult, traderid(往来单位ID), describe, dealresultid, dealwasterid, mrbdirectorid, othersopinion, remark(备注), shopid(门店ID), opid(操作员ID), checkorid, referbilltype, referbillid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, issubmitcsign, updatetime(更新时间), (46 行记录)

### qlt_mrbreviewdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), cosignopid, opinion, signdate, (5 行记录)

### report
约束: PK
字段: rptid, rpttype, rptname, data, reportname, (5 行记录)

### result
约束: 无
字段: modeid, sysorder, formid, userorder, fieldenname, fieldchname, userdefname, fieldwidth, fieldtypeid, systag, usertag, isvisible, isprint, billtype, datasource, colname, keydownfield, displayfield, dropdownfield, lookupfield, pbs, tag, mustvisible, isreadonly, issysmode, relatingfield, usercol, userrow, fieldleft, fieldtop, fieldheight, columntypeid, alignment, displayformat, editformat, isnullable, labelfont, textfont, editstyle, labelcolor, textcolor, labelstyle, labelwidth, labelalign, (44 行记录)

### s_deputeadjap
约束: PK,FK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), traderid(往来单位ID), credid, moneyid, exrate, amount(金额), reason, remark(备注), shopid(门店ID), departmentid(部门ID), projectid, empid(员工ID), opid(操作员ID), checkorid, updatetime(更新时间), printtmpltid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, linkmanid, referbilltype, referbillid, referitemno, productiontime, (52 行记录)

### s_deputeadjapdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), goodsid(货品ID), quantity(数量), taxrate, aprice, ataxprice, aamount, lcaprice, lcataxprice, lcaamount, price(单价), taxprice, amount(金额), difamount, lcprice, lctaxprice, lcamount, lcdifamount, batchcode, productdate, validdate, breferid, barcodeid, refercount, referbilltype, referbillid, referitemno, referqty, referbillcode, referbatchcode, unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, skuid, (53 行记录)

### s_deputesale
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), opid(操作员ID), checkorid, traderid(往来单位ID), ctraderid, departmentid(部门ID), shopid(门店ID), empid(员工ID), credid, moneyid, printtmpltid, shiptype, termdays, billto, disc, amount(金额), exrate, lcamount, referamt, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, amt, rate, famt, contactphone, contactfax, linkman, contractno, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, linkmanid, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, projectid, receiverphone, referbilltype, referbillid, referitemno, productiontime, (68 行记录)

### s_deputesaledetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), taxrate, disc, amount(金额), lcprice, lcunitprice, lctaxprice, lctaxamt, lcgoodsamt, lcamount, unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, balextqty, taxamt, goodsamt, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, balqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), taxprice, origprice, origtaxprice, islargess, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, referbatchcode, adjapprice, adjaplcprice, adjaptaxprice, adjaplctaxprice, adjapdatetime, skuid, (67 行记录)

### s_order
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), traderid(往来单位ID), ctraderid, shopid(门店ID), departmentid(部门ID), paymethodid, accountid, opid(操作员ID), modifierid, checkorid, empid(员工ID), credid, moneyid, validdate, printtmpltid, amount(金额), exrate, lcamount, forwardamt, lcforwardamt, referamt, refercount, shiptype, contactphone, contactor, contractno, revdate, billto, closed, closereason, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, linkman, contactfax, linkmanid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, finished, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, dsorder, originbillcode, downloaded, downloaddate, billstatus, approvednotes, ackappr, ackapprdate, approveddate, distributorid, projectid, state, bizid, refunddate, paydate, autochecked, refundreqdate, fromop, visitflag, referbilltype, referbillid, referitemno, productiontime, (91 行记录)

### s_orderdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), disc, taxrate, amount(金额), lcprice, lcunitprice, lctaxprice, lctaxamt, lcgoodsamt, lcamount, unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, taxamt, goodsamt, batchcode, productdate, validdate, mpsrefered, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, closed, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), taxprice, origprice, origtaxprice, islargess, releasedqty, finishedqty, frozen, chargedate, mpsqty, wasterqty, purrequestqty, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (68 行记录)

### s_orderlog
约束: PK,FK
字段: id, billid(单据ID), optime, opid(操作员ID), operation, state, (6 行记录)

### s_sale
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), traderid(往来单位ID), notetype, noteno, disc, shopid(门店ID), departmentid(部门ID), paymethodid, accountid, moneyid, empid(员工ID), opid(操作员ID), checkorid, credid, printtmpltid, taxrate, amount(金额), exrate, lcamount, payamt, lcpayamt, referamt, lcreferamt, refercount, shiptype, termdays, checkno, billto, ctraderid, costcredid, hadexported, invoicetype, invoiceamt, closeinvoice, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, paydate, linkman, contactphone, contactfax, linkmanid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, ishqstore, hqstoreid, shoptypeid, subid, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, point, lastpoint, vipid, projectid, deliverymanid, receiverphone, visitflag, referbilltype, referbillid, referitemno, productiontime, stopinvoice, (89 行记录)

### s_saleapp
约束: PK
字段: billid(单据ID), billstate(单据状态), billcode(单据编号), billdate(单据日期), apptype, opid(操作员ID), checkorid, shopid(门店ID), empid(员工ID), departmentid(部门ID), printtmpltid, credid, lcamount, refercount, updatetime(更新时间), remark(备注), sflag, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbilltype, referbillid, referitemno, productiontime, (36 行记录)

### s_saleappexpense
约束: PK,FK
字段: billid(单据ID), itemno(行号), refercount, referbilltype, referbillid, referitemno, lcamount, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, lcappamount, (24 行记录)

### s_saleappsale
约束: PK,FK
字段: billid(单据ID), itemno(行号), lcamount, refercount, referbilltype, referbillid, referitemno, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, (23 行记录)

### s_salechild
约束: PK,FK
字段: billid(单据ID), itemno(行号), paydate, payterm, amount(金额), lcamount, remark(备注), (7 行记录)

### s_saledetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), taxrate, disc, amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, taxamt, goodsamt, lcprice, lcunitprice, lctaxprice, lctaxamt, lcgoodsamt, lcamount, margin, batchcode, productdate, validdate, invoiceqty, invoiceamt, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), contractno, taxprice, origprice, origtaxprice, islargess, isallot, allotqty, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, point, barcodeid, referbatchcode, skuid, lcexpenseamt, (68 行记录)

### s_saleplan
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), plantype, empid(员工ID), departmentid(部门ID), opid(操作员ID), modifierid, checkorid, shopid(门店ID), credid, moneyid, printtmpltid, refercount, startdate, enddate, lastupdatedate, amount(金额), exrate, lcamount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), closed, closereason, remark(备注), sflag, mshopid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbilltype, referbillid, referitemno, productiontime, (59 行记录)

### s_saleplandetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), amount(金额), lcamount, lcprice, lcunitprice, unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, closed, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, skuid, (49 行记录)

### s_scontract
约束: PK
字段: billid(单据ID), billcode(单据编号), billdate(单据日期), billstate(单据状态), billkind, contracttype, effectivedate, duedate, empid(员工ID), traderid(往来单位ID), amount(金额), opid(操作员ID), auditover, updatetime(更新时间), linkmanid, productiontime, referitemno, referbillid, referbilltype, bizid, projectid, distributorid, ackapprdate, ackappr, approveddate, approvednotes, billstatus, uploaddate, uploaded, originbillcode, dsorder, finished, contactfax, linkman, sflag, remark(备注), closereason, closed, refercount, referamt, forwardamt, exrate, validdate, billto, revdate, contractno, contactor, contactphone, shiptype, printtmpltid, credid, moneyid, accountid, paymethodid, notetypeid, departmentid(部门ID), checkorid, modifierid, shopid(门店ID), ctraderid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, lcamount, (76 行记录)

### s_scontractdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), skuid, aprice, price(单价), quantity(数量), disc, taxrate, amount(金额), unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, taxamt, goodsamt, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referbillcode, barcodeid, referqty, closed, remark(备注), taxprice, origprice, origtaxprice, islargess, releasedqty, finishedqty, chargedate, mpsqty, wasterqty, purrequestqty, termtype, termsconditions, referextqty, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, guserdef1, guserdef2, guserdef3, guserdef4, guserdef5, guserdef6, guserdef7, guserdef8, guserdef9, guserdef10, lcprice, lcunitprice, lctaxprice, lctaxamt, lcgoodsamt, lcamount, (77 行记录)

### s_sendoutgoods
约束: PK,FK,UK
字段: billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), opid(操作员ID), checkorid, traderid(往来单位ID), ctraderid, departmentid(部门ID), shopid(门店ID), empid(员工ID), credid, moneyid, printtmpltid, shiptype, termdays, paydate, billto, disc, amount(金额), exrate, lcamount, referamt, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, contactphone, contactfax, linkman, contractno, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, linkmanid, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, projectid, receiverphone, referbilltype, referbillid, referitemno, productiontime, (66 行记录)

### s_sendoutgoodsdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), storeid(仓库ID), goodsid(货品ID), aprice, price(单价), quantity(数量), taxrate, disc, amount(金额), lcprice, lcunitprice, lctaxprice, lctaxamt, lcgoodsamt, lcamount, unitid(单位ID), unitquantity, unitprice, unitqty1, unitqty2, unitqty3, extqty, referextqty, balextqty, taxamt, goodsamt, batchcode, productdate, validdate, breferid, refercount, referbilltype, referbillid, referitemno, referqty, ioqty, balqty, userdef1(自定义1), userdef2(自定义2), userdef3, remark(备注), taxprice, origprice, origtaxprice, islargess, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbillcode, barcodeid, referbatchcode, skuid, (62 行记录)

### s_spaydetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), paydate, amount(金额), rate, (5 行记录)

### s_stermsdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), termsid, termsdetailid, (4 行记录)

### sp_jiagongdan
约束: PK
字段: goodsid(货品ID), goodscode(货品编码), specs, billcode(单据编号), billdate(单据日期), number, billid(单据ID), billstate(单据状态), checkorid, opid(操作员ID), shopid(门店ID), refercount, referbilltype, referbillid, referitemno, opdate, updatetime(更新时间), (17 行记录)

### sp_jiagongdandetail
约束: PK
字段: goodsid(货品ID), goodscode(货品编码), specs, unitid(单位ID), unitquantity, billid(单据ID), itemno(行号), refercount, referbilltype, referbillid, referitemno, exrate, breferid, (13 行记录)

### sps_apimode
约束: PK
字段: id, modname, parentid, level, type, isleaf, ispage, (7 行记录)

### sps_apipage
约束: PK,FK
字段: id, apitext, refid, parentid, parentname, (5 行记录)

### sps_app
约束: PK
字段: id, modeid, type, isuse, savermode, (5 行记录)

### sps_appform
约束: PK
字段: id, modeid, formdetailid, mitemno, ditemno, misvisible, disvisible, (7 行记录)

### sps_appformlist
约束: PK
字段: id, modeid, type, formdetailid, itemno(行号), isvisible, (6 行记录)

### sps_billselectconfig
约束: PK,FK
字段: id, billtypeid, defbilltypeid, remark(备注), (4 行记录)

### sps_billtype
约束: PK
字段: id, code, name, head, mode, sepa, demo, tablename, dtbname, printcount, isuse, effctmode, (12 行记录)

### sps_detailattach
约束: PK
字段: billid(单据ID), itemno(行号), modeid, opid(操作员ID), name, typename, attach, updatetime(更新时间), attachsize, remark(备注), isreadonly, id, (12 行记录)

### sps_firstpage
约束: PK
字段: id, iconid, name, remark(备注), updatetime(更新时间), homepageset1, homepageset2, homepageset3, sysflag, homepageset4, (10 行记录)

### sps_form
约束: PK
字段: modeid, formname, billname, colnum, detailtname1, detailtname2, detailname1, detailname2, isuse, panelcolor, panelstyle, abilitylist, effctmode, isselectbill, basesourceid, type, billtype, detailismust, citationtype, backfillmode, backfilloption, citationview, filtertype, sourcedoctype, isprintapproval, ismustselect, (26 行记录)

### sps_formdetail
约束: PK
字段: id, modeid, sysorder, userorder, fieldenname, fieldchname, userdefname, fieldlength, defaulvalue, isnullable, issysmode, fieldwidth, fieldtypeid, isvisible, isprint, billtype, basesourceid, datasourcelist, colname, keydownfield, displayfield, dropdownfield, lookupfield, pbs, mustwrite, isreadonly, relatingfield, usercol, userrow, fieldleft, fieldtop, fieldheight, columntypeid, alignment, displayformat, editformat, labelfont, textfont, editstyle, labelcolor, textcolor, labelstyle, labelwidth, labelalign, isamount, prefixcode, optionalcode, serialnumcode, tips, max, min, calculationsql, calculationsqlshow, selecttype, filtertype, iscarryfield, decimals, iscalculation, crbasesourceid, crdisplayfield, sdoption, sdcontrols, isprintset, crdetailname, useconnector, connector, (66 行记录)

### sps_formlist
约束: PK
字段: modeid, fieldenname, fieldchname, userdefname, isvisible, isprint, fieldwidth, userorder, sysorder, formdetailid, (10 行记录)

### sps_formrule
约束: PK
字段: modeid, itemno(行号), ruletype, rulename, remark(备注), rulesql, rulesqlshow, tips, controltype, (9 行记录)

### sps_formselectbill
约束: PK
字段: modeid, itemno(行号), basesourceid, basesourcefieldid, formdetailid, calculationsql, calculationsqlshow, (7 行记录)

### sps_formularule
约束: PK
字段: name, showname, format, remark(备注), languagetype, id, (6 行记录)

### sps_icon
约束: PK
字段: id, icon, remark(备注), typename, (4 行记录)

### sps_list
约束: PK
字段: itemno(行号), name, modeid, affiliid, pmodeid, abilitylist, (6 行记录)

### sps_listfilterfield
约束: PK
字段: id, modeid, basesourcefieldid, filtertabid, (4 行记录)

### sps_listfiltertab
约束: PK
字段: id, parentid, mbasesourceid, basesourceid, modeid, mfieldid1, mfieldid2, fieldid1, fieldid2, linktype, ismbasesource, (11 行记录)

### sps_menuset
约束: PK
字段: id, modeid, sysmenuid, chilsysmenuid, type, showcenter, (6 行记录)

### sps_orderattach
约束: PK
字段: ismain, billid(单据ID), itemno(行号), modeid, opid(操作员ID), name, typename, attach, updatetime(更新时间), attachsize, remark(备注), isreadonly, isattach, (13 行记录)

### sps_pmsg
约束: PK,FK
字段: id, pname, ptype, puser, serialno, themeid, itemno(行号), pename, showsdgpt, (9 行记录)

### sps_refbillconfig
约束: PK
字段: id, refbilltype, billkind, reftype, isfill, fillopt, isdetail, billtype, filtertype, maptype, (10 行记录)

### sps_refbillconfigdetail
约束: PK,FK
字段: id, fieldid, reffieldid, rulename, remark(备注), rulesql, rulesqlshow, isdetail, itemno(行号), isrefdetail, mappingtype, (11 行记录)

### sps_refbillconfiglayout
约束: PK,FK
字段: id, fieldid, isfilter, isdetail, fieldwidth, fieldtypeid, isvisible, itemno(行号), (8 行记录)

### sps_refbillconstraint
约束: PK,FK
字段: id, reffieldid, conditionid, fieldvalue, relationid, isrefbill, isdetail, fieldid, fieldtype, reffieldtype, itemno(行号), isdef, isrefdetail, (13 行记录)

### sps_refbillfillconfig
约束: PK,FK
字段: id, fieldid, reffieldid, filltype, fieldtype, reffieldtype, isdetail, itemno(行号), isrefdetail, (9 行记录)

### sps_selectback
约束: PK
字段: modeid, itemno(行号), basesourceid, basesourcefieldid, formdetailid, backmethod, (6 行记录)

### sps_selectbkacditions
约束: PK
字段: modeid, itemno(行号), bbasesourcefieldid, basesourcefieldid, dvalue, filter, relation, filterid, type, bbasesourcefieldismain, basesourcefieldismain, (11 行记录)

### sps_selectbklimit
约束: PK
字段: modeid, itemno(行号), bbasesourcefieldid, basesourcefieldid, dvalue, filter, relation, filterid, type, bbasesourcefieldismain, basesourcefieldismain, (11 行记录)

### sps_selectfilter
约束: PK
字段: modeid, basesourcefieldid, ismain, filterid, (4 行记录)

### sps_selectview
约束: PK
字段: modeid, basesourcefieldid, width, ismain, (4 行记录)

### sps_themecolor
约束: PK
字段: id, itemno(行号), leftcolor, rightcolor, headcolor, footcolor, wincolor, btncolor, logocolor, languagecolor, remark(备注), rfontcolor, (12 行记录)

### sps_user
约束: PK
字段: id, username, password, phone, (4 行记录)

### sys_budgetsubject
约束: PK
字段: subjectid, budgetsubid, (2 行记录)

### sys_cashflow
约束: PK
字段: corpid, flowid, code, name, isin, isdetail, finsubcodes, foutsubcodes, (8 行记录)

### sys_corptype
约束: PK
字段: corptypeid, corptypename, isforeign, waiziflag, deprflag, carrypl, taxflag, bindflag, (8 行记录)

### sys_fatype
约束: PK
字段: fatypeid, lcode, name, remainrate, closed, usedyear, (6 行记录)

### sys_filter
约束: PK,UK
字段: id, name, content, moduleid, startime, endtime, period, accsetid, opid(操作员ID), (9 行记录)

### sys_form
约束: PK
字段: modeid, formid, formname, colnum, firstctrlleft, rowspacing, firstctrltop, colspacing, ctrlwidth, modename, billname, frozencolcount, isreadonly, issysmode, relatingfield, headheight, footheight, formwidth, formheight, griddheight, fieldstyle, gridautofit, panelcolor, panelstyle, gridsetting, fieldfont, chgtime, menukind, (28 行记录)

### sys_form_a4
约束: 无
字段: modeid, formid, formname, colnum, firstctrlleft, rowspacing, firstctrltop, colspacing, ctrlwidth, modename, billname, frozencolcount, isreadonly, issysmode, relatingfield, headheight, footheight, formwidth, formheight, griddheight, fieldstyle, gridautofit, panelcolor, panelstyle, gridsetting, fieldfont, chgtime, menukind, (28 行记录)

### sys_formdetail
约束: PK
字段: modeid, sysorder, formid, userorder, fieldenname, fieldchname, userdefname, fieldwidth, fieldtypeid, systag, usertag, isvisible, isprint, billtype, datasource, colname, keydownfield, displayfield, dropdownfield, lookupfield, pbs, tag, mustvisible, isreadonly, issysmode, relatingfield, usercol, userrow, fieldleft, fieldtop, fieldheight, columntypeid, alignment, displayformat, editformat, isnullable, labelfont, textfont, editstyle, labelcolor, textcolor, labelstyle, labelwidth, labelalign, panel, isamount, menukind, (47 行记录)

### sys_formdetail_a3
约束: PK
字段: modeid, sysorder, formid, userorder, fieldenname, fieldchname, userdefname, fieldwidth, fieldtypeid, systag, usertag, isvisible, isprint, billtype, datasource, colname, keydownfield, displayfield, dropdownfield, lookupfield, pbs, tag, mustvisible, isreadonly, issysmode, relatingfield, usercol, userrow, fieldleft, fieldtop, fieldheight, columntypeid, alignment, displayformat, editformat, isnullable, labelfont, textfont, editstyle, labelcolor, textcolor, labelstyle, labelwidth, labelalign, panel, isamount, menukind, (47 行记录)

### sys_formdetail_a4
约束: PK
字段: modeid, sysorder, formid, userorder, fieldenname, fieldchname, userdefname, fieldwidth, fieldtypeid, systag, usertag, isvisible, isprint, billtype, datasource, colname, keydownfield, displayfield, dropdownfield, lookupfield, pbs, tag, mustvisible, isreadonly, issysmode, relatingfield, usercol, userrow, fieldleft, fieldtop, fieldheight, columntypeid, alignment, displayformat, editformat, isnullable, labelfont, textfont, editstyle, labelcolor, textcolor, labelstyle, labelwidth, labelalign, panel, isamount, menukind, (47 行记录)

### sys_formlist
约束: PK
字段: modeid, sysorder, sysflag, formid, userorder, fieldenname, fieldchname, userdefname, fieldwidth, fieldtypeid, systag, usertag, isvisible, isprint, billtype, datasource, colname, keydownfield, displayfield, dropdownfield, lookupfield, pbs, tag, mustvisible, isreadonly, issysmode, relatingfield, usercol, userrow, fieldleft, fieldtop, fieldheight, columntypeid, alignment, displayformat, editformat, isnullable, labelfont, textfont, editstyle, labelcolor, textcolor, labelstyle, labelwidth, labelalign, panel, isamount, menukind, (48 行记录)

### sys_formlist_a4
约束: PK
字段: modeid, sysorder, sysflag, formid, userorder, fieldenname, fieldchname, userdefname, fieldwidth, fieldtypeid, systag, usertag, isvisible, isprint, billtype, datasource, colname, keydownfield, displayfield, dropdownfield, lookupfield, pbs, tag, mustvisible, isreadonly, issysmode, relatingfield, usercol, userrow, fieldleft, fieldtop, fieldheight, columntypeid, alignment, displayformat, editformat, isnullable, labelfont, textfont, editstyle, labelcolor, textcolor, labelstyle, labelwidth, labelalign, panel, isamount, menukind, (48 行记录)

### sys_gcm
约束: PK
字段: corptypeid, gcmid, name, kind, isubid, csubid, ssubid, rsubid, asubid, code, gsubid, lsubid, vsubid, (13 行记录)

### sys_subject
约束: PK
字段: corpid, subjectid, subtypeid, unitid(单位ID), moneyid, subcode, name, helpcode, isdebit, isdetail, isadjrate, tofmoney, todepartment, toproject, totrader, toqty, toemp, tocashflow, togoods, mustsign, reserved, closed, specialcode, sclevels, (24 行记录)

### sys_subject_a4
约束: PK
字段: corpid, subjectid, subtypeid, unitid(单位ID), moneyid, subcode, name, helpcode, isdebit, isdetail, isadjrate, tofmoney, todepartment, toproject, totrader, toqty, toemp, tocashflow, togoods, mustsign, reserved, closed, specialcode, sclevels, hospitalsubid, (25 行记录)

### sys_subtype
约束: PK
字段: corpid, subtypeid, name, closed, (4 行记录)

### t_list2005_aniwmdnaanjyac5jb20
约束: 无
字段: irow, billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), shopid(门店ID), empid(员工ID), opid(操作员ID), checkorid, departmentid(部门ID), credid, printtmpltid, closed, amount(金额), referamt, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, finished, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, projectid, referbilltype, referbillid, referitemno, productiontime, shopname, printed, mailed, empname, depname, opname, checkor, checkname1, checkname2, checkname3, checkname4, checkname5, checkname6, billstatusname, closedname, projectname, (69 行记录)

### t_list2005_aniwmtnaanjyac5jb20
约束: 无
字段: irow, dt_remark, dt_itemno, dt_closed, dt_goodsname, dt_goodscode, dt_unitquantity, dt_unitname, dt_unitprice, dt_specs, dt_skuname, billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), shopid(门店ID), empid(员工ID), opid(操作员ID), checkorid, departmentid(部门ID), credid, printtmpltid, closed, amount(金额), referamt, refercount, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, finished, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, projectid, referbilltype, referbillid, referitemno, productiontime, shopname, mailed, empname, depname, opname, checkor, checkname1, checkname2, checkname3, checkname4, checkname5, checkname6, printed, projectname, billstatusname, closedname, dt_referbillcode, (80 行记录)

### t_list2012_aniwmtnaanjyac5jb20
约束: 无
字段: irow, billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), traderid(往来单位ID), ctraderid, shopid(门店ID), departmentid(部门ID), paymethodid, accountid, opid(操作员ID), modifierid, checkorid, empid(员工ID), credid, moneyid, validdate, printtmpltid, amount(金额), exrate, lcamount, forwardamt, lcforwardamt, referamt, refercount, shiptype, contactphone, contactor, contractno, revdate, billto, closed, closereason, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, linkman, contactfax, linkmanid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, finished, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, dsorder, originbillcode, downloaded, downloaddate, billstatus, approvednotes, ackappr, ackapprdate, approveddate, distributorid, projectid, state, bizid, refunddate, paydate, autochecked, refundreqdate, fromop, visitflag, referbilltype, referbillid, referitemno, productiontime, finishedname, printed, mailed, phone, opname, paymethodname, shopname, checkor, modifier, checkname1, checkname2, empname, depname, checkname3, checkname4, checkname5, checkname6, tradername, moneyname, moneycode, moneyrate, calctype, linkmanname, quantity(数量), status, statusname, isaudit, havaudit, approvedid, billstatusname, closedname, deliverstate, projectname, ctradername, shiptypename, (127 行记录)

### t_list2021_aniwmtnaanjyac5jb20
约束: 无
字段: irow, billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), storeid(仓库ID), shopid(门店ID), traderid(往来单位ID), empid(员工ID), opid(操作员ID), checkorid, departmentid(部门ID), credid, printtmpltid, refercount, amount(金额), billto, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, updatetime(更新时间), remark(备注), sflag, billtype, isauto, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, productiontime, contactor, phone, printed, opname, checkor, billkindname, checkname1, checkname2, checkname3, checkname4, checkname5, checkname6, empname, depname, billtypename, storename, shopname, tradername, billstatusname, (70 行记录)

### t_list2028_aniwmdraanjyac5jb20
约束: 无
字段: irow, billid(单据ID), billkind, billstate(单据状态), billcode(单据编号), billdate(单据日期), empid(员工ID), opid(操作员ID), checkorid, departmentid(部门ID), shopid(门店ID), credid, costcredid, printtmpltid, refercount, updatetime(更新时间), remark(备注), sflag, projectid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, userdef11, userdef12, userdef13, userdef14, userdef15, referbilltype, referbillid, referitemno, productiontime, opname, checkor, sumquantity, printed, amount(金额), shopname, checkname1, checkname2, checkname3, checkname4, checkname5, checkname6, credcode, projectname, empname, depname, billstatusname, (67 行记录)

### t_rpt_msprofitbyclientrpt_chart_aniwmdfaanjyac5jb20
约束: 无
字段: code, name, goodsamt, costamt, salesamt, profitamt, costprofitamt, profitrate, costprofitrate, id, rate, (11 行记录)

### t_rpt_msprofitbyclientrpt_chart_aniwmdnaanjyac5jb20
约束: 无
字段: code, name, goodsamt, costamt, salesamt, profitamt, costprofitamt, profitrate, costprofitrate, id, rate, (11 行记录)

### t_rpt_msprofitbyclientrpt_chart_aniwmdraanjyac5jb20
约束: 无
字段: code, name, goodsamt, costamt, salesamt, profitamt, costprofitamt, profitrate, costprofitrate, id, rate, (11 行记录)

### taxitem
约束: PK
字段: taxitemcode, taxitemname, jc, sm, inctaxrate, keyword, isparent, version, startdate, updatedate, canuse, (11 行记录)

### up_change
约束: PK
字段: id, tablename, fieldname, oldvalue, newvalue, (5 行记录)

### v_visitingdetail
约束: PK,FK
字段: billid(单据ID), billcode(单据编号), billdate(单据日期), opid(操作员ID), shopid(门店ID), empid(员工ID), departmentid(部门ID), saleordercode, salebillcode, visito, visitimestart, linkmanid, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, traderid(往来单位ID), visitimend, sorderid, ssbillid, modifierid, lastupdatedate, productiontime, (25 行记录)

### v_visitplan
约束: PK,FK
字段: billid(单据ID), billstate(单据状态), billcode(单据编号), billdate(单据日期), startdate, enddate, empid(员工ID), departmentid(部门ID), clientquantity, finishstatus, opid(操作员ID), checkorid, shopid(门店ID), printtmpltid, modifierid, updatetime(更新时间), remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, productiontime, (23 行记录)

### v_visitplandetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), traderid(往来单位ID), address, remark(备注), lng, lat, signindate, signbackdate, lengthtime, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, (15 行记录)

### w_dispatch
约束: PK,FK
字段: billid(单据ID), billstate(单据状态), billcode(单据编号), billdate(单据日期), workcenterid, startdate, enddate, opid(操作员ID), checkorid, updatetime(更新时间), counttime, printtmpltid, remark(备注), shopid(门店ID), billkind, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, amount(金额), productiontime, (29 行记录)

### w_dispatchdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), orderno, goodsid(货品ID), unitid(单位ID), workingbillcode, workingqty, workingprocid, plandate, finisheddate, startdate, usetime, arrivebillcode, arriveqty, arriveprocid, arplandate, arfinisheddate, arusetime, skuid, (19 行记录)

### w_pass
约束: PK,FK,UK
字段: billid(单据ID), billstate(单据状态), billcode(单据编号), billdate(单据日期), departmentid(部门ID), workshopid, workgroupid, empid(员工ID), opid(操作员ID), checkorid, updatetime(更新时间), closed, printtmpltid, refercount, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, shopid(门店ID), billkind, countwageitemid, workcenterid, connectempid, groupempid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, wreferbillid, productiontime, (45 行记录)

### w_passdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), orderno, referbilltype, referbillid, referitemno, endflag, goodsid(货品ID), unitid(单位ID), unitquantity, quantity(数量), wasterqty, departmentid(部门ID), workshopid, workgroupid, empid(员工ID), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, countwageitemid, workcenterid, groupempid, skuid, (30 行记录)

### w_passitem
约束: PK,FK
字段: billid(单据ID), itemno(行号), orderno, goodsid(货品ID), unitid(单位ID), unitquantity, quantity(数量), wasterqty, referbilltype, referbillid, referitemno, endflag, actdate, refercount, referqty, usetime, referchkbillid, referchkitemno, referchkbilltype, referbillcode, skuid, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, (26 行记录)

### w_passorder
约束: PK
字段: billid(单据ID), itemno(行号), orderno, referbillid, procbillid, procitemno, quantity(数量), wasterqty, referbilltype, referitemno, (10 行记录)

### w_plan
约束: PK,FK,UK
字段: billid(单据ID), billstate(单据状态), billcode(单据编号), billdate(单据日期), departmentid(部门ID), workshopid, plandate, finisheddate, opid(操作员ID), checkorid, updatetime(更新时间), printtmpltid, refercount, closed, frozen, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, shopid(门店ID), billkind, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, productiontime, (41 行记录)

### w_plandetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), orderno, referbilltype, referbillid, referitemno, refercount, referqty, workingqty, goodsid(货品ID), unitid(单位ID), unitquantity, quantity(数量), plandate, finisheddate, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, countwageitemid, referbillcode, userdef11, userdef12, userdef13, userdef14, userdef15, skuid, (33 行记录)

### w_plandetail_div
约束: PK,FK
字段: billid(单据ID), itemno(行号), orderno, goodsid(货品ID), unitid(单位ID), unitquantity, quantity(数量), refercount, workingqty, plandate, finisheddate, workcenterid, departmentid(部门ID), workshopid, workgroupid, lev, sequence, countwageitemid, empid(员工ID), skuid, (20 行记录)

### w_proc
约束: PK,FK,UK
字段: billid(单据ID), billstate(单据状态), billcode(单据编号), billdate(单据日期), departmentid(部门ID), workshopid, plandate, finisheddate, closed, frozen, opid(操作员ID), checkorid, updatetime(更新时间), printtmpltid, refercount, remark(备注), userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, shopid(门店ID), billkind, referbillid, check1, check1time, check2, check2time, check3, check3time, check4, check4time, check5, check5time, check6, check6time, referbillcode, isshow, referbilltype, referitemno, productiontime, (46 行记录)

### w_procdetail
约束: PK,FK
字段: billid(单据ID), itemno(行号), orderno, goodsid(货品ID), unitid(单位ID), unitquantity, quantity(数量), workingqty, finishedqty, wasterqty, referbilltype, referbillid, referitemno, refercount, referqty, userdef1(自定义1), userdef2(自定义2), userdef3, userdef4, userdef5, userdef6, userdef7, userdef8, userdef9, userdef10, countwageitemid, referbillcode, skuid, (28 行记录)

### w_procdetail_div
约束: PK,FK
字段: billid(单据ID), itemno(行号), orderno, referbilltype, referbillid, referitemno, refercount, workingqty, goodsid(货品ID), unitid(单位ID), quantity(数量), unitquantity, finishedqty, wasterqty, departmentid(部门ID), workshopid, workgroupid, plandate, finisheddate, startdate, enddate, workcenterid, sequence, lev, countwageitemid, empid(员工ID), referqty, referextqty, skuid, (29 行记录)

### w_procdetail_div2
约束: PK,FK
字段: billid(单据ID), itemno(行号), orderno, goodsid(货品ID), unitid(单位ID), unitquantity, quantity(数量), departmentid(部门ID), workshopid, workgroupid, plandate, finisheddate, startdate, enddate, workcenterid, sequence, lev, countwageitemid, skuid, (19 行记录)

### web_lookupdataset
约束: PK
字段: viewname, commandtext, shopidfilter, orderfield, (4 行记录)

### web_mutilprint
约束: PK
字段: printid, modid, printname, data, menukind, type, (6 行记录)

### web_navigator
约束: PK
字段: id, htmlid, code, name, url, parentid, isleaf, (7 行记录)

### web_oamaninlayout
约束: PK,FK
字段: id, title, name, url, gridnamelist, columnmodellist, modeid, visible, item, csc, (10 行记录)

### web_printparams
约束: PK
字段: id, opid(操作员ID), printid, params, (4 行记录)

### web_printrecord
约束: PK
字段: id, modeid, opid(操作员ID), printid, menukind, (5 行记录)

### web_printset
约束: 无
字段: modid, isset, printid, menukind, (4 行记录)

### web_printsql
约束: PK
字段: modeid, itemno(行号), keyfield, sql, menukind, (5 行记录)

### web_printsqlfileds
约束: PK
字段: modeid, itemno(行号), fieldname, fieldspecs, menukind, (5 行记录)

### web_shopcar
约束: PK,FK
字段: id, clientid, goodsid(货品ID), orderqty, operatorid, unitid(单位ID), price(单价), taxrate, amount(金额), skuid, (10 行记录)

### web_userlayout
约束: 无
字段: id, userid, layoutid, accid, datatype, (5 行记录)

### web_useroamaninlayout
约束: PK,FK
字段: id, userid, oamainlayoutid, (3 行记录)

### (1000 行记录)
约束: 无
字段: 

