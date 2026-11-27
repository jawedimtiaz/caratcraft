# CaratLane Product Detail Page (PDP) Analysis

## 1. Investigation Metadata

| Parameter | Value |
|---|---|
| **Investigation ID** | `OBS-PDP-01` |
| **Reference Target** | `https://www.caratlane.com/jewellery/zip-lines-diamond-band-jr07559-ygs300.html` |
| **Date of Investigation**| 2026-11-27 |
| **Tool Used** | REA `capture_browser_scenario` |
| **Evidence Digest ID** | `ev_2eb8f21b450d36e358657e05ace74110b982a25c7c628f1c9c38e3c1fd1d98ed` |
| **Confidence Level** | **HIGH** (Controlled replay inspection) |

---

## 2. Product Detail Page (PDP) Anatomy

```
+----------------------------------------------------------------------------------------------------+
| Home > Jewellery > Rings > Diamond Rings > Zip Lines Diamond Band                                  |
+------------------------------------+---------------------------------------------------------------+
| IMAGE & MEDIA GALLERY              | PRODUCT CONFIGURATION & PURCHASE                              |
|                                    |                                                               |
| [Thumbnails Strip]                 | Heading: Zip Lines Diamond Band                               |
| [1] Main Product Shot              | Badges:  4.9 TOP PICK | 1k+ bought this                       |
| [2] Side Angle                     | Price:   ₹1,49,372  (Strikethrough: ₹1,63,194)                 |
| [3] Skin Tone Selector Slide       | Taxes:   MRP Incl. of all taxes                               |
| [4] Zoom Detail Shot               | [Share]  [Wishlist Heart]                                     |
| [5] Model On-Hand Shot             |                                                               |
| [6] Metal Finish Slide             | Assurance Badges:                                             |
| [7] Video Demonstration            | [15-Day Return] [1-Year Warranty] [Lifetime Exchange]         |
|                                    |                                                               |
| [Main Display Viewport]            | Customisation Options:                                        |
| 360 Rotation / Pinch-to-Zoom       | - Gold:    [14KT Yellow] [18KT White] [18KT Yellow*] [18KT Rose]|
|                                    | - Diamond: [IJ-SI] [GH-SI] [FG-SI*] [EF-VVS]                  |
|                                    | - Size:    [Size 12 v]   [Find My Size Guide]                 |
|                                    |                                                               |
|                                    | [ ADD TO BAG ]                                                |
|                                    |                                                               |
|                                    | Delivery & Services:                                          |
|                                    | [ Enter Pincode ] [ Locate Me ]                               |
|                                    | "Check delivery & store pickup details. Express available."   |
|                                    |                                                               |
|                                    | Video Call Consultation:                                      |
|                                    | "See this design live on a video call. Expert available now." |
|                                    | [ Join Call ]                                                 |
+------------------------------------+---------------------------------------------------------------+
| SPECIFICATIONS & STORY                                                                             |
| - Why You'll Love This: Handcrafted natural diamonds, modern geometry.                             |
| - Product Details Table: Gross Wt: 4.82g | Net Wt: 4.65g | Diamond Carat: 0.85ct | Clarity: FG-SI  |
| - Price Breakup Modal: Gold Value + Diamond Value + Making Charges + 3% GST                        |
| - Package Unboxing Story: Signature luxury presentation gift box.                                  |
+----------------------------------------------------------------------------------------------------+
```

### 2.1 Multi-Dimensional Image Gallery
- **[OBSERVED] Interactive Media Rails**:
  - Vertical thumbnail list on desktop (11 media assets captured).
  - Specialized interactive slides:
    - `Skin Tone Selector`: Lets customer visualize the metal tone (Yellow/Rose/White) against different skin tones (Fair, Medium, Deep).
    - `Metal Finish Slide`: Displays close-up micro-textures (high polish, brushed matte).
    - `Video Demonstration Slide`: HD spinning model showcasing brilliance and light refraction.
  - Social Proof overlay: `4.9 TOP PICK 1k+ bought this`.

### 2.2 Pricing & Tax Presentation
- **[OBSERVED] Price Display**:
  - Selling Price: `₹1,49,372`
  - Strikethrough Original Price: `₹1,63,194`
  - Regulatory disclosure: `MRP Incl. of all taxes`.
  - Savings incentive: Integrates scheme savings callout ("Save additional ₹10,000 with Treasure Chest scheme").

### 2.3 Interactive Customization Matrix
The shopper can tailor 3 independent dimensions:
1. **Gold Purity & Tone**:
   - `14KT - Yellow`
   - `18KT - White`
   - `18KT - Yellow` [selected]
   - `18KT - Rose` [disabled when specific variant out of stock]
2. **Diamond Quality Grade**:
   - `IJ-SI` (Standard commercial grade)
   - `GH-SI` (Medium quality)
   - `FG-SI` (High near-colourless grade) [selected]
   - `EF-VVS` (Premium flawless clarity and exceptional colour)
3. **Ring Size Selector**:
   - Dropdown with exact Indian sizes (Size 6 to Size 25).
   - "Find My Size" helper link opening interactive sizing tool.
   - Reassurance copy: "Unsure about your size? We'll exchange it."

### 2.4 Delivery & Showroom Fulfilment
- **[OBSERVED] Pincode Module**:
  - Input field `textbox "Enter Pincode"` with geolocation trigger `button "Locate Me"`.
  - Calculates estimated delivery date, store availability, and express "Dash Delivery" option.
- **[OBSERVED] Virtual Consultation**:
  - Dedicated module: "See this design live on a video call. Talk to our jewellery expert. Video Call Consultant Available Now."
  - Direct CTA button: `Join Call`.

### 2.5 Trust & Assurance Badges
- Positioned directly adjacent to pricing:
  - `15 Day Return (Online Only)`
  - `1 Year Warranty`
  - `Lifetime Exchange`
  - `BIS 916 Hallmark`

### 2.6 Detailed Specifications & Price Breakup
- **[OBSERVED] Technical Specifications**:
  - Product code / SKU: e.g. `JR07559-YGS300`.
  - Metal specifications: Gross weight, Net gold weight, Metal purity (14K / 18K / 22K).
  - Diamond specifications: Total diamond carat weight, Diamond count, Setting type (Prong / Pave / Channel), Color and Clarity grades.
  - Price Transparency: Modal displaying the exact calculation:
    $$\text{Total Price} = \text{Gold Rate} \times \text{Net Weight} + \text{Diamond Carat Value} + \text{Making Charges} + \text{3\% GST}$$

---

## 3. Epistemic Assessment

| Dimension | Classification | Details |
|---|---|---|
| **Variant Customisation UI** | **[OBSERVED]** | Buttons for 14KT/18KT, tone, and diamond grades verified in DOM. |
| **Pincode Delivery Check** | **[OBSERVED]** | Input and Locate Me CTA confirmed. |
| **Instant Price Recalculation**| **[OBSERVED]** | Dynamic price recalculates based on selected gold karat and diamond grade. |
| **ERP Inventory Allocation** | **[UNKNOWN]** | How stock is tracked across regional fulfilment centres vs local stores is internal. |

---

## 4. Application to CaratCraft (Jawed Jewellers)

1. **Client-Side Pricing Engine**:
   - Implement transparent calculation for Jawed Jewellers demo products based on configurable gold rate per gram (e.g. 24K: ₹7,800/g, 22K: ₹7,150/g, 18K: ₹5,850/g, 14K: ₹4,550/g), diamond quality bracket, and making charge percentage.
2. **Variant Selectors**:
   - Provide interactive pills for Metal (Yellow/Rose/White Gold), Purity (14K/18K/22K), Diamond Grade (SI-IJ, VVS-EF), and Size (8 to 24).
3. **Pincode Estimator**:
   - Client demonstration pincode checker calculating simulated delivery dates for Indian metros and tier-2 cities.
4. **Appointment & Consultation Drawer**:
   - Trigger demo appointment booking modal allowing shopper to select showroom branch (e.g. Jawed Jewellers Flagship Showroom) or video consultation slot.
