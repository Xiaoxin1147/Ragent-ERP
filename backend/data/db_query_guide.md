# 数据库查询指南 Skill
# 
# 此文件帮助 Agent 快速定位正确的表和字段。
# 所有表前缀含义见 db_schema_skill.md 顶部映射表。

---

## ⛔ 铁律 — 违反即错误

1. **禁止查系统表**: information_schema, pg_catalog, pg_stat_*, table_rows 一律不准碰
2. **禁止探索**: 不要先查有哪些表、有多少数据，直接对着业务表写 SQL
3. **禁止幻觉工具**: 只有 execute_sql_query / export_csv / search_knowledge_base 三个工具。不要调用 charts/graph/draw 等不存在的工具。数据以 Markdown 表格返回，前端自动渲染图表。
4. **一步到位**: 根据下方映射找到目标表，直接 SELECT，最多 1 次工具调用
5. **失败就停**: 如果 SQL 报错或返回空，直接告诉用户，不要换表重试

---

## 常见业务问题 → 表映射

### 销售相关

**问：本月销售情况 / 销售数据**
→ **首选 `s_order`**（销售订单主表），备选 `s_sale`
- ⚠️ s_deputesale 无数据，不要查它
- 关键字段: billid, billdate, traderid(客户), amount(金额), billstate
- 明细: s_orderdetail (goodsid, quantity, price, amount)

**问：销售排行 / 客户统计**
→ JOIN s_order + l_trader 获取客户名称
```sql
SELECT t.name AS customer_name, SUM(s.amount) AS total, COUNT(*) AS cnt
FROM s_order s JOIN l_trader t ON s.traderid = t.traderid
WHERE s.billdate >= '2026-03-01' AND s.billdate < '2026-04-01'
GROUP BY t.name ORDER BY total DESC LIMIT 10
```

**问：委托销售**
→ 查 `s_deputesale`（委托销售主表）+ `s_deputesaledetail`

**问：销售订单**
→ 查 `s_order`（订单主表）+ `s_orderdetail`

**问：销售退货**
→ 查 `s_salereturn`（退货主表）+ 对应明细表

**问：销售排行榜 / 客户销售统计**
→ 查 `s_sale` 按 traderid 分组汇总 amount
```sql
SELECT traderid, SUM(amount) AS total_amount, COUNT(*) AS order_count
FROM s_sale
WHERE billdate >= '2026-03-01' AND billdate < '2026-04-01'
GROUP BY traderid ORDER BY total_amount DESC LIMIT 10
```

### 采购相关

**问：采购订单 / 本月采购**
→ 查 `p_order`（采购主表）+ `p_orderdetail`（采购明细）
- 关键字段: billid, billdate, traderid(供应商), amount, billstate

**问：本月采购额**
```sql
SELECT traderid, SUM(amount) AS total_amount, COUNT(*) AS cnt
FROM p_order
WHERE billdate >= '2026-03-01' AND billdate < '2026-04-01'
GROUP BY traderid ORDER BY total_amount DESC LIMIT 10
```

### 库存相关

**问：库存查询 / 当前库存**
→ 查 `al_stock`（库存表）
- 关键字段: goodsid(货品ID), warehouseid(仓库ID), quantity(数量)

**问：入库记录**
→ 查 `i_iostore`（出入库主表）+ `i_iostoredetail`

**问：库存调拨**
→ 查 `i_allot`（调拨主表）+ `i_allotdetail`

### 货品/产品

**问：货品信息 / 产品列表**
→ 查 `l_goodssku`（货品SKU表）、`l_goodsprice`（货品价格表）
- 货品相关表为 l_goods* 系列，通过 goodsid 关联

### 财务相关

**问：收款记录**
→ 查 `a_charge`（收款主表）
- 关键字段: billid, billdate, traderid, amount, billstate

**问：付款记录**
→ 查 `a_pay`（付款主表）

**问：应收应付**
→ 查 `a_counteract`（往来核销）

### 客户/供应商

**问：客户列表 / 往来单位**
→ 查 `crm_trader` 或 `l_trader` 系列表
- 关键字段: traderid, name, phone

### 人力资源

**问：员工列表**
→ 查 `hr_accession`（员工档案）
- 关键字段: empid, name, departmentid

### 考勤

**问：考勤记录**
→ 查 `c_attence`（考勤表）
- 关键字段: empid, attencedate, checkin, checkout

---

## 重要约定

1. **主表命名规律**: 主表无后缀，明细表加 `detail` 后缀（如 p_order + p_orderdetail）
2. **日期字段**: 统一使用 `billdate`（单据日期），格式为 DATE 类型
3. **金额字段**: 统一使用 `amount`
4. **ID 引用**: 
   - 货品 → goodsid
   - 客户/供应商 → traderid
   - 员工 → empid  
   - 部门 → departmentid
   - 仓库 → warehouseid
   - 操作员 → opid
5. **状态字段**: `billstate` 表示单据状态
6. **日期转换**: 用户说"3月" → `WHERE billdate >= '2026-03-01' AND billdate < '2026-04-01'`

## 📋 最常用 SQL 模板

**本月销售额:**
```sql
SELECT t.name AS customer, SUM(s.amount) AS total, COUNT(*) AS cnt
FROM s_order s JOIN l_trader t ON s.traderid = t.traderid
WHERE billdate >= '2026-04-01' AND billdate < '2026-05-01'
GROUP BY t.name ORDER BY total DESC LIMIT 10
```

**本月采购额:**
```sql
SELECT traderid, SUM(amount) AS total_amount, COUNT(*) AS cnt
FROM p_order
WHERE billdate >= '2026-04-01' AND billdate < '2026-05-01'
GROUP BY traderid ORDER BY total_amount DESC LIMIT 10
```

**当前库存:**
```sql
SELECT goodsid, quantity FROM al_stock
WHERE quantity > 0 ORDER BY quantity DESC LIMIT 20
```
