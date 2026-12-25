# ANTIGRAVITY_API_GUIDE — Hướng dẫn Kết nối API CTCK & Quy chuẩn Tính toán (VNM Lite)

> File này dùng làm **bối cảnh kỹ thuật ngắn gọn cho Antigravity** (hoặc lập trình viên) khi nâng cấp **VNM Lite** từ dữ liệu mẫu tĩnh (`src/data/*.ts`) sang dữ liệu thời gian thực từ API Công ty Chứng khoán Việt Nam (SSI FastConnect, DNSE Entrade/Lightspeed, VNDirect, TCBS, Vietcap/FiinTrade).

---

## 1. Quy ước đơn vị & Bản đồ Data hiện tại

UI đã tách sẵn tầng hiển thị (`src/components/*`) khỏi tầng dữ liệu (`src/data/*`). Khi thay bằng API thật, **giữ nguyên các TypeScript interface và quy ước đơn vị sau** để không phải viết lại giao diện:

| Quy ước | Đơn vị chuẩn trong App | Ghi chú |
|---|---|---|
| Giá cổ phiếu (`price`, `refPrice`, `open/high/low/close`) | **Nghìn VNĐ** (vd: `25.4` = 25.400 đ) | API CTCK thường trả đồng (`25400`) → chia `1000` |
| Giá trị giao dịch (`valueBn`, `foreignNetBn`, `propNetBn`, `netFlowBn`) | **Tỷ VNĐ** | Chia `1_000_000_000` |
| Khối lượng trên Bảng giá / Sổ lệnh 3 mức (`volumeK`) | **Nghìn CP** | Chia `1000` |
| Khối lượng Khớp lệnh chi tiết & Thỏa thuận (`volume`) | **Cổ phiếu (CP)** | Giữ nguyên số CP thực |
| Khối lượng Chỉ số (`volumeM`) | **Triệu CP** | Chia `1_000_000` |
| Bước giá HOSE (tick size) | `<10: 0.01` · `10–49.95: 0.05` · `≥50: 0.10` | Biên độ: HOSE `±7%`, HNX `±10%`, UPCOM `±15%` |

### Bản đồ các file dữ liệu cần thay bằng API Adapter
1. `src/data/marketData.ts`
   - `SESSION_META`, `MARKET_INDICES` (`MarketIndexSummary[]`), `INDEX_SERIES_BY_TIMEFRAME` (`IndexSeriesPoint[]`), `SECTORS_DATA` (`SectorData[]` kèm `rrgTrail`), `VN30_STOCKS` (`VN30Stock[]`).
2. `src/data/priceBoardData.ts`
   - `ALL_BOARD_STOCKS`, `getStockDetailBundle(symbol)` → trả `StockDetailBundle` (OHLC `1Th/3Th/6Th`, `bids/asks` 3 mức, `matchedTrades`, `volumeByPrice`, `fiveDayDesk`, `events`, `putThroughTrades`).
   - `MARKET_PUT_THROUGH_TRADES` (`PutThroughTrade[]`) & `PUT_THROUGH_MARKET_SUMMARY`.
3. `src/data/flowRotationData.ts`
   - `TOP_MONEY_INFLOW_STOCKS`, `TOP_MONEY_OUTFLOW_STOCKS` (`StockFlowRankItem[]`), `DESK_FLOW_BY_HORIZON` (`1P | 5P | 15P` Khối ngoại & Tự doanh), `QUADRANT_STOCK_METRICS` (`P/B–ROE`, `P/E–Tăng trưởng LNST`).
4. `src/data/companyAnalysisData.ts`
   - `COMPANY_DEEP_PROFILES` (`CompanyDeepProfile[]` — cơ cấu doanh thu, BCTC 5 năm & 4 quý theo 3 mẫu: `bank`, `securities`, `corporate`, so sánh ngành).
5. `src/data/valueChainData.ts` & `src/data/extendedData.ts`
   - Chuỗi giá trị ngành (`INDUSTRY_VALUE_CHAINS`), Vĩ mô (`MACRO_INDICATORS`), Hàng hóa (`COMMODITIES_DATA`), Watchlist Broker mặc định (`DEFAULT_BROKER_WATCHLIST`).

---

## 2. Kiến trúc kết nối API Công ty Chứng khoán (An toàn & Không lộ Key)

**Nguyên tắc bắt buộc:** KHÔNG gọi API có `consumerSecret` / `token` trực tiếp từ trình duyệt (sẽ lộ key và lỗi CORS). Dựng 1 backend proxy nhỏ (`server.ts` bằng Express + `ws` hoặc FastAPI) chạy cạnh Vite:

```text
[React Frontend (VNM Lite)]
   ├── REST  (/api/market/*, /api/company/*)  ──▶  [Backend Proxy (server.ts)]  ──▶  SSI / DNSE / VNDirect REST
   └── WS    (/ws/market?symbols=FPT,TCB...)  ◀──  [Backend Stream Hub + Cache] ◀──  SSI SignalR / DNSE MQTT
```

### Biến môi trường mẫu (`.env` — chỉ dùng phía Server)
```env
DATA_PROVIDER=ssi              # ssi | dnse | vndirect | hybrid
SSI_CONSUMER_ID=your_id
SSI_CONSUMER_SECRET=your_secret
SSI_API_BASE=https://fc-data.ssi.com.vn/api/v2/Market
SSI_STREAM_URL=https://fc-datahub.ssi.com.vn

DNSE_USERNAME=your_user
DNSE_PASSWORD=your_pass
DNSE_MQTT_URL=wss://datafeed-lts-krx.dnse.com.vn/wss

CACHE_TTL_MS=3000              # Cache REST 3s trong phiên, 3600s cho BCTC
```

### Hợp đồng Endpoint Backend gợi ý (khớp 1-1 với UI)

| Route Backend | Dữ liệu trả về (Interface) | Nguồn CTCK thường dùng | Tần suất cập nhật |
|---|---|---|---|
| `GET /api/market/overview` | `{ sessionMeta, indices, indexSeries }` | SSI `DailyIndex` / DNSE Market Index | 5–15 giây (hoặc WS) |
| `GET /api/market/board?group=VN30` | `VN30Stock[]` | SSI `SecuritiesDetails` + Stream `X` | Realtime via WS |
| `GET /api/market/ohlc/:symbol?range=3Th` | `CandlePoint[]` | SSI `DailyOhlc` / DNSE OHLC API | 1 phút / cuối ngày |
| `GET /api/market/detail/:symbol` | `StockDetailBundle` (3 bước giá, khớp lệnh, NN/TD, sự kiện) | SSI Stream `X`/`X-QUOTE`/`R` + REST | Realtime via WS |
| `GET /api/market/putthrough` | `PutThroughTrade[]` | Luồng thỏa thuận HOSE/HNX (`PutThrough` / `PT`) | 10–30 giây / WS |
| `GET /api/market/flow-rotation?horizon=1P` | `SectorData[]`, `DeskHorizonData`, `StockFlowRankItem[]` | Tổng hợp intraday ticks + thống kê NN/Tự doanh cuối phiên | 1 phút / cuối ngày |
| `GET /api/company/:symbol/financials` | `CompanyDeepProfile` | VNDirect / TCBS / FiinTrade / Vietcap Financials API | Cache theo quý |
| `GET /api/macro-commodities` | `{ macro, commodities, valuationHistory }` | NHNN / TradingEconomics / Yahoo Finance / VNDirect | 15–60 phút |
| `WS  /ws/market` | Push delta giá khớp, 3 mức Bid/Ask, khớp lệnh mới, lệnh thỏa thuận | SSI SignalR / DNSE MQTT | Realtime (<500ms) |

### Lưu ý ánh xạ trường phổ biến từ CTCK (SSI FastConnect / DNSE)
- **Giá khớp / Tham chiếu / Trần / Sàn**: `LastPrice / 1000`, `RefPrice / 1000`, `Ceiling / 1000`, `Floor / 1000`.
- **3 mức Dư mua / Dư bán**: `BidPrice1..3 / 1000`, `BidVol1..3 / 1000` (tương tự `AskPrice1..3`, `AskVol1..3`).
- **Giao dịch thỏa thuận (`PutThroughTrade`)**:
  - `priceType`: nếu `price >= ceiling` → `'Trần'`; `price <= floor` → `'Sàn'`; `price === refPrice` → `'Tham chiếu'`; `price > refPrice` → `'Trên TC'`; ngược lại `'Dưới TC'`.
  - `valueBn = (price * 1000 * volume) / 1e9`.
- **Khối ngoại**: `ForeignBuyVal - ForeignSellVal` (đổi sang tỷ VNĐ). **Tự doanh CTCK**: lấy từ báo cáo cuối ngày HOSE/HNX (cập nhật sau 15:30–17:00) và lưu lịch sử 15 phiên vào DB/Redis để tính `1P | 5P | 15P`.

---

## 3. Toàn bộ Công thức Tính toán Cốt lõi trong App

Khi đổ dữ liệu thật từ CTCK vào, Antigravity dùng chính xác các công thức dưới đây (một số đã tính sẵn phía client):

### A. Giá, Biến động & Biên độ
```ts
change = price - refPrice
changePercent = (change / refPrice) * 100
// Làm tròn theo bước giá tick HOSE:
roundToTick(p, tick) = Math.round(p / tick) * tick
ceiling = roundToTick(refPrice * 1.07, tick)   // HNX: 1.10
floor   = roundToTick(refPrice * 0.93, tick)   // HNX: 0.90
```

### B. Chỉ báo kỹ thuật trên Biểu đồ (`src/components/InteractiveDrawingChart.tsx`)
Đã cài sẵn hoàn toàn ở client từ mảng `CandlePoint[]` — chỉ cần nạp mảng OHLC đủ dài (`1Th` ≥ 26 nến, `3Th` ≥ 60 nến, `6Th` ≥ 96 nến):
- **MA20 / MA50**: Trung bình cộng trượt `close` của 20 / 50 phiên gần nhất.
- **Bollinger Bands (20, 2σ)**: `upper = mean20 + 2 * std20`, `lower = mean20 - 2 * std20`.
- **RSI(14)** (Wilder's Smoothing):
  - `avgGain_t = (avgGain_{t-1} * 13 + gain_t) / 14`
  - `avgLoss_t = (avgLoss_{t-1} * 13 + loss_t) / 14`
  - `RSI = 100 - 100 / (1 + avgGain / avgLoss)`
- **Fibonacci Retracement**: 6 mốc `[0, 0.236, 0.382, 0.5, 0.618, 1]`, giá tại mức `L`: `price = y2 + (y1 - y2) * L`.

### C. Dòng tiền Chủ động & Độ đột biến Thanh khoản
Từ luồng tick khớp lệnh intraday (`side`: khớp tại giá chào bán = `Mua CĐ`, khớp tại giá chào mua = `Bán CĐ`):
```ts
activeBuyPct = (activeBuyVol / Math.max(activeBuyVol + activeSellVol, 1)) * 100
netFlowBn    = (activeBuyValueVnd - activeSellValueVnd) / 1e9
volVsAvgPct  = ((volumeToday - avgVolume20D) / Math.max(avgVolume20D, 1)) * 100
```

### D. Luân chuyển Ngành RRG (`src/components/RotationView.tsx`)
Tính trên chuỗi đóng cửa theo tuần (tối thiểu 26–52 tuần) của Chỉ số Ngành so với `VN-Index`:
```ts
RS[t] = (SectorIndex[t] / VNIndex[t]) * 100
// JdK RS-Ratio (trục X, tâm = 100): chuẩn hóa Z-score của SMA/EMA(RS, 10) trong cửa sổ 10–14 tuần
rsRatio[t]    = 100 + ((rsSmooth[t] - mean(rsSmooth)) / std(rsSmooth)) * 1.5
// JdK RS-Momentum (trục Y, tâm = 100): tốc độ thay đổi (ROC) của rsRatio chuẩn hóa quanh 100
roc[t]        = (rsRatio[t] / rsRatio[t - 1]) * 100
rsMomentum[t] = 100 + ((roc[t] - mean(roc)) / std(roc)) * 1.5
```
Phân loại 4 pha:
- `leading` (Dẫn dắt): `rsRatio >= 100 && rsMomentum >= 100`
- `weakening` (Suy yếu): `rsRatio >= 100 && rsMomentum < 100`
- `lagging` (Tụt hậu): `rsRatio < 100 && rsMomentum < 100`
- `improving` (Hồi phục): `rsRatio < 100 && rsMomentum >= 100`

### E. Chỉ số Tài chính & Định giá (`src/components/CompanyAnalysisView.tsx`, `FourQuadrantMapTab.tsx`)
- **Chung**: `P/E = (price * 1000) / EPS_TTM` · `P/B = (price * 1000) / BVPS` · `ROE = (LNST_TTM / AvgEquity) * 100` · `EarningsYield = (1 / PE) * 100`
- **Ngân hàng**: `NIM = Thu nhập lãi thuần / Tài sản sinh lãi BQ` · `NPL = Nợ nhóm 3–5 / Tổng dư nợ` · `LLR = Dự phòng RRTD / Nợ xấu` · `CASA = Tiền gửi KKH / Tổng tiền gửi` · `CIR = Chi phí HĐ / Tổng thu nhập HĐ`
- **Chứng khoán**: `Margin/VCSH = Dư nợ Margin / VCSH` · `Thị phần môi giới` · `Tỷ trọng FVTPL / Tổng tài sản`
- **Doanh nghiệp SX / BĐS**: `CFO / LNST` · `Nợ vay ròng / VCSH` · `Biên gộp = LNG / Doanh thu`

### F. Máy tính Đi vốn & R:R cho Broker (`src/components/BrokerHubView.tsx`)
```ts
riskPerShare         = Math.max(entryPrice - stopPrice, 0.01)      // nghìn VNĐ
rewardPerShare       = Math.max(targetPrice - entryPrice, 0)       // nghìn VNĐ
rrRatio              = rewardPerShare / riskPerShare
maxRiskVnd           = navMillion * 1_000_000 * (riskPct / 100)
rawShares            = maxRiskVnd / (riskPerShare * 1000)
suggestedShares      = Math.max(100, Math.floor(rawShares / 100) * 100) // Làm tròn lô 100 CP
positionValueMillion = (suggestedShares * entryPrice * 1000) / 1_000_000
navAllocationPct     = (positionValueMillion / navMillion) * 100
```
*(Nếu cần tính lãi/lỗ ròng sau phí CTCK & thuế bán 0,1%: trừ thêm `(entry + target) * feeRate + target * 0.001`.)*

---

## 4. Checklist 5 bước cho Antigravity khi cắm API thật

1. **Dựng Backend Proxy (`server.ts`)**: Tạo các route `/api/market/*`, `/api/company/*` và WebSocket `/ws/market`; đọc key từ `.env`, thêm token refresh tự động (SSI `AccessToken` / DNSE JWT).
2. **Tạo lớp Service phía Client (`src/services/marketApi.ts`)**: Viết hàm fetch + reconnect WebSocket trả đúng các interface đang dùng (`MarketIndexSummary`, `VN30Stock`, `StockDetailBundle`, `PutThroughTrade`, `DeskHorizonData`, `CompanyDeepProfile`).
3. **Bọc chế độ Fallback an toàn**: Nếu API CTCK lỗi hoặc ngoài giờ giao dịch, tự fallback sang dữ liệu cache gần nhất hoặc mock trong `src/data/*.ts` để giao diện không bao giờ trắng trang.
4. **Nối vào các View chính**: Thay import hằng số tĩnh bằng hook `useMarketOverview()`, `usePriceBoard()`, `useStockDetail(symbol)`, `usePutThrough()`, `useCompanyProfile(symbol)` (throttle cập nhật bảng giá ~250–500ms để tránh giật UI).
5. **Kiểm tra lại các lưu trữ cục bộ (`localStorage`)**: Giữ nguyên các key hiện có của người dùng (`vnm_lite_theme`, `vnm_lite_team_note`, `vnm_lite_chart_prefs_v1`, `vnm_lite_drawings_${symbol}_${range}`, `vnm_lite_broker_watchlist_v1`, `vnm_lite_broker_signature_v1`).
