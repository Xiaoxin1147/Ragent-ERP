# 数据库查询指南 Skill
# 
# 此文件帮助 Agent 快速定位正确的表和字段。
# 所有表前缀含义见 db_schema_skill.md 顶部映射表。

---

## ⛔ 铁律 — 违反即错误

1. **禁止查系统表**: information_schema, pg_catalog, pg_stat_*, table_rows 一律不准碰
2. **禁止探索**: 不要先查有哪些表、有多少数据，直接对着业务表写 SQL
3. **一步到位**: 根据下方映射找到目标表，直接 SELECT，最多 1 次工具调用
4. **失败就停**: 如果 SQL 报错或返回空，直接告诉用户，不要换表重试

---

## 常见业务问题 → 表映射

##查询货品相关的记得关联'l_goods'获取货品信息

##客户/供应商详细信息在l_trader表中。

##所有查询销售或采购的需求都需要带出客户的名字和货品信息比如货品名和规格还有编码，这是默认查询项

---

## 📋 最常用 SQL 模板（直接复制使用）

**本月销售额:**
```sql
SELECT traderid, SUM(amount) AS total_amount, COUNT(*) AS cnt
FROM s_deputesale
WHERE billdate >= '2026-04-01' AND billdate < '2026-05-01'
GROUP BY traderid ORDER BY total_amount DESC LIMIT 10
```

**本月采购额:**
```sql
SELECT traderid, SUM(amount) AS total_amount, COUNT(*) AS cnt
FROM p_order
WHERE billdate >= '2026-04-01' AND billdate < '2026-05-01'
GROUP BY traderid ORDER BY total_amount DESC LIMIT 10
```

**库存查询:**
```sql
SELECT goodsid, quantity FROM i_goodsstock
WHERE quantity > 0 ORDER BY quantity DESC LIMIT 20
```

---

### 销售相关

**问：本月销售情况 / 销售订单**
→ 查 `s_deputesale`（委托销售主表）+ `s_deputesaledetail`（销售明细）
- 关键字段: billid(单据ID), billdate(单据日期), traderid(客户ID), amount(金额), billstate(单据状态)
- 明细表: goodsid(货品ID), quantity(数量), price(单价), amount(金额)

**问：销售退货**
→ 查 `s_deputesalereturn`（销售退货主表）+ `s_deputesalereturndetail`（退货明细）

**问：销售排行榜 / 客户销售统计**
→ 查 `s_deputesale` 按 traderid 分组汇总 amount

### 采购相关

**问：采购订单 / 本月采购**
→ 查 `p_order`（采购主表）+ `p_orderdetail`（采购明细）
- 关键字段: billid, billdate, traderid(供应商), amount, billstate

**问：采购退货**
→ 查 `p_return`（采购退货主表）+ `p_returndetail`

### 库存相关

**问：库存查询 / 当前库存**
→ 查 `i_goodsstock` 或 `i_stock`（库存表）
- 关键字段: goodsid(货品ID), warehouseid(仓库ID), quantity(数量)

**问：入库记录**
→ 查 `i_in`（入库主表）+ `i_indetail`（入库明细）

**问：出库记录**
→ 查 `i_out`（出库主表）+ `i_outdetail`（出库明细）

**问：库存盘点**
→ 查 `i_check`（盘点主表）+ `i_checkdetail`

### 财务相关

**问：收款记录**
→ 查 `a_charge`（收款主表）
- 关键字段: billid, billdate, traderid, amount, billstate

**问：付款记录**
→ 查 `a_pay`（付款主表）

**问：科目余额**
→ 查 `ac_accountbalance`（科目余额表）

**问：应收应付**
→ 查 `a_counteract`（往来核销）

### 客户/供应商

**问：客户列表 / 客户信息**
→ 查 `crm_customer` 或 `l_trader`（往来单位/客户供应商表）
- 关键字段: traderid, tradertype(客户/供应商), name, phone

### 人力资源

**问：员工列表 / 员工信息**
→ 查 `hr_accession`（员工档案）或 `l_emp`（员工基础表）
- 关键字段: empid, name, departmentid

**问：考勤记录**
→ 查 `c_attence`（考勤表）
- 关键字段: empid, attencedate, checkin, checkout

---

## 重要约定

1. **主表命名规律**: 主表无后缀，明细表加 `detail` 后缀（如 `p_order` + `p_orderdetail`）
2. **日期字段**: 统一使用 `billdate`（单据日期），格式为 DATE 类型
3. **金额字段**: 统一使用 `amount`，关联明细时注意主表和明细表都有 amount
4. **ID 引用**: 
   - 货品 → goodsid
   - 客户/供应商 → traderid
   - 员工 → empid  
   - 部门 → departmentid
   - 仓库 → warehouseid 或 shopid
   - 操作员 → opid
5. **状态字段**: `billstate` 表示单据状态（不同表的值含义不同）
6. **直接查业务表**: Schema 已包含所有字段，不需要先查询 information_schema
7. **日期转换规则（非常重要！）**:
   - 用户说"3月" → `WHERE billdate >= '2026-03-01' AND billdate < '2026-04-01'`
   - 用户说"本月" → 当前月份的第一天到下月第一天
   - 用户说"今年" → `WHERE billdate >= '2026-01-01'`
   - 日期字段统一为 `billdate`，格式 `yyyy-mm-dd`，用单引号包裹
   - 不要用 EXTRACT、YEAR()、MONTH() 等函数，直接用范围比较
8. **聚合查询示例**:
   ```sql
   -- 本月销售额
   SELECT SUM(amount) AS total FROM s_deputesale
   WHERE billdate >= '2026-04-01' AND billdate < '2026-05-01'
   
   -- 按客户统计
   SELECT traderid, COUNT(*) AS orders, SUM(amount) AS total
   FROM s_deputesale
   WHERE billdate >= '2026-04-01'
   GROUP BY traderid ORDER BY total DESC LIMIT 10
   ```
