# CaratCraft — Jewellery Pricing Engine Specification
## Demonstration Showroom Identity: Jawed Jewellers | Owner: Jawed Web Studio

> [!IMPORTANT]
> **Fictional Demonstration Pricing Disclosure**:
> All commodity rates (gold, silver, platinum), diamond per-carat valuations, and making charges documented in this specification are **synthetic demonstration parameters** configured for Jawed Jewellers demo scenarios.
> **CaratCraft does not connect to live bullion spot market feeds or external commodities APIs during the demo phase.**

---

## 1. Configurable Demonstration Benchmark Rates

The demonstration pricing engine relies on configurable benchmark parameters that can be updated by a Showroom Manager in the Business Hub (`/admin/settings`):

| Commodity / Material Grade | Demonstration Benchmark Rate (INR) | Pricing Basis | Description |
|---|---|---|---|
| **24KT Pure Gold (999)** | **₹7,800.00** | Per Gram ($/g$) | 24 Karat Pure Investment Gold |
| **22KT Standard Jewellery Gold (916)** | **₹7,150.00** | Per Gram ($/g$) | $\text{24K Rate} \times \frac{22}{24}$ (BIS 916 Hallmark) |
| **18KT Diamond Mounting Gold (750)** | **₹5,850.00** | Per Gram ($/g$) | $\text{24K Rate} \times \frac{18}{24}$ (Optimal strength for studded jewellery) |
| **14KT Contemporary Gold (585)** | **₹4,550.00** | Per Gram ($/g$) | $\text{24K Rate} \times \frac{14}{24}$ (Accessible daily-wear gold) |
| **Platinum 950 (PT950)** | **₹4,200.00** | Per Gram ($/g$) | 95% Pure Platinum Mountings |
| **925 Sterling Silver** | **₹95.00** | Per Gram ($/g$) | 92.5% Pure Sterling Silver |
| **Diamond Grade: SI-IJ** | **₹45,000.00** | Per Carat ($/ct$) | Commercial Brilliant Cut Natural Diamonds |
| **Diamond Grade: SI-GH** | **₹55,000.00** | Per Carat ($/ct$) | Near-Colourless Eye-Clean Diamonds |
| **Diamond Grade: VS-FG** | **₹75,000.00** | Per Carat ($/ct$) | High Clarity & Exceptional Colour |
| **Diamond Grade: VVS-EF** | **₹1,05,000.00** | Per Carat ($/ct$) | Flawless Luxury Grade Natural Diamonds |
| **Certified Solitaire (1.00ct VVS2-E)** | **₹4,25,000.00** | Per Carat ($/ct$) | IGI/GIA Certified Solitaire Diamond |
| **Precious Gemstone: Burmese Ruby** | **₹28,000.00** | Per Carat ($/ct$) | Natural Untreated Red Corundum |
| **Precious Gemstone: Zambian Emerald**| **₹24,000.00** | Per Carat ($/ct$) | Vivid Green Natural Beryl |
| **Statutory Goods & Services Tax (GST)**| **3.0%** | Percentage | Mandatory Indian jewellery statutory tax |

---

## 2. Product-Type Specific Pricing Formulas

Different jewellery categories follow fundamentally distinct manufacturing and valuation rules in the Indian jewellery trade. CaratCraft defines 5 distinct mathematical formulas rather than a single universal formula.

---

### Formula Category 1: Plain Gold Jewellery (Chains, Bangles, Mangalsutras, 22KT Traditional)

Plain gold items are priced primarily on pure metal weight and artisanal making charges per gram or percentage.

$$\text{Pure Gold Value} = \text{Net Gold Weight (g)} \times \text{Applicable Karat Rate (₹/g)}$$

$$\text{Gross Making Charges} = \max\Big(\text{Pure Gold Value} \times \text{Making Charge \%},\; \text{Net Weight} \times \text{Minimum Making Rate per Gram}\Big)$$

$$\text{Net Making Charges} = \text{Gross Making Charges} \times (1 - \text{Promotional Discount \%})$$

$$\text{Subtotal (Before Tax)} = \text{Pure Gold Value} + \text{Net Making Charges} + \text{Hallmarking Fee (₹45)}$$

$$\text{Statutory GST} = \text{Subtotal} \times 0.03$$

$$\mathbf{\text{Final Displayed Price}} = \text{Round}(\text{Subtotal} + \text{Statutory GST})$$

#### Concrete Demonstration Example: 22KT Royal Temple Kada
- Net Gold Weight: $18.500\text{g}$
- 22KT Gold Rate: $₹7,150.00/\text{g}$
- Making Charge Rate: $12\%$
- Promotional Discount on Making: $50\%$
- Hallmarking Fee: $₹45.00$

$$\text{Pure Gold Value} = 18.500 \times 7,150 = ₹1,32,275.00$$
$$\text{Gross Making Charges} = 1,32,275.00 \times 0.12 = ₹15,873.00$$
$$\text{Net Making Charges} = 15,873.00 \times (1 - 0.50) = ₹7,936.50$$
$$\text{Subtotal} = 1,32,275.00 + 7,936.50 + 45.00 = ₹1,40,256.50$$
$$\text{GST (3\%)} = 1,40,256.50 \times 0.03 = ₹4,207.70$$
$$\mathbf{\text{Final Selling Price}} = \text{Round}(1,40,256.50 + 4,207.70) = \mathbf{₹1,44,464.00}$$

---

### Formula Category 2: Diamond Studded Jewellery (Rings, Earrings, Pendants)

Studded jewellery incorporates metal value, diamond carat matrix, stone setting labour, and precision finishing.

$$\text{Net Gold Weight} = \text{Gross Weight (g)} - (\text{Total Diamond Carat Weight} \times 0.20)$$

$$\text{Metal Value} = \text{Net Gold Weight (g)} \times \text{Selected Karat Rate (₹/g)}$$

$$\text{Diamond Value} = \text{Total Diamond Weight (ct)} \times \text{Selected Clarity/Colour Rate (₹/ct)}$$

$$\text{Setting Charges} = \text{Diamond Count} \times \text{Stone Setting Charge per Stone (₹120)}$$

$$\text{Artisanal Making Charges} = (\text{Metal Value} \times \text{Making \%}) \times (1 - \text{Discount \%}) + \text{Setting Charges}$$

$$\text{Subtotal} = \text{Metal Value} + \text{Diamond Value} + \text{Artisanal Making Charges} + \text{IGI Certification Fee (₹350)}$$

$$\text{Statutory GST} = \text{Subtotal} \times 0.03$$

$$\mathbf{\text{Final Displayed Price}} = \text{Round}(\text{Subtotal} + \text{Statutory GST})$$

#### Concrete Demonstration Example: Noor Diamond Band (18KT Yellow Gold, VVS-EF)
- Gross Weight: $4.42\text{g}$
- Total Diamonds: $0.85\text{ct}$ across 24 diamonds ($\text{Diamond Weight in grams} = 0.85 \times 0.20 = 0.17\text{g}$)
- Net Gold Weight: $4.42 - 0.17 = 4.25\text{g}$
- 18KT Rate: $₹5,850.00/\text{g}$
- VVS-EF Diamond Rate: $₹1,05,000.00/\text{ct}$
- Making Charge Rate: $15\%$ with $50\%$ promo discount
- Setting Charges: $24 \text{ stones} \times ₹120 = ₹2,880.00$
- IGI Certificate Fee: $₹350.00$

$$\text{Metal Value} = 4.25 \times 5,850 = ₹24,862.50$$
$$\text{Diamond Value} = 0.85 \times 1,05,000 = ₹89,250.00$$
$$\text{Net Making} = (24,862.50 \times 0.15 \times 0.50) + 2,880.00 = 1,864.69 + 2,880.00 = ₹4,744.69$$
$$\text{Subtotal} = 24,862.50 + 89,250.00 + 4,744.69 + 350.00 = ₹1,19,207.19$$
$$\text{GST (3\%)} = 1,19,207.19 \times 0.03 = ₹3,576.22$$
$$\mathbf{\text{Final Selling Price}} = \text{Round}(1,19,207.19 + 3,576.22) = \mathbf{₹1,22,783.00}$$

---

### Formula Category 3: Precious Gemstone Jewellery (Navratna, Emerald & Ruby Cocktails)

Gemstone pieces price the gold mounting and gemstones separately based on individual carat weights and origin premiums.

$$\text{Net Metal Weight} = \text{Gross Weight (g)} - (\text{Gemstone Carats} \times 0.20) - (\text{Accent Diamond Carats} \times 0.20)$$

$$\text{Metal Component} = \text{Net Metal Weight (g)} \times \text{Karat Rate (₹/g)}$$

$$\text{Gemstone Component} = \text{Gemstone Weight (ct)} \times \text{Gemstone Rate per Carat (₹/ct)}$$

$$\text{Accent Diamond Component} = \text{Accent Diamond Weight (ct)} \times \text{Diamond Grade Rate (₹/ct)}$$

$$\text{Subtotal} = \text{Metal Component} + \text{Gemstone Component} + \text{Accent Diamonds} + \text{Making Charges} + \text{Lab Fee}$$

$$\mathbf{\text{Final Price}} = \text{Round}\big(\text{Subtotal} \times 1.03\big)$$

---

### Formula Category 4: Certified Solitaires (Engagement Rings & Pendants)

Solitaires represent singular high-value diamonds where the center diamond constitutes $85\%+$ of the total piece value.

$$\text{Mounting Value} = (\text{Net Mount Weight in Platinum 950 or 18KT Gold} \times \text{Rate}) + \text{Mounting Making Charges}$$

$$\text{Solitaire Diamond Value} = \text{Carat Weight} \times \text{Certified Cut/Clarity Premium Index Rate}$$

$$\text{Side Halo Diamonds} = \text{Side Carats} \times \text{VVS Rate}$$

$$\text{Subtotal} = \text{Mounting Value} + \text{Solitaire Diamond Value} + \text{Side Diamonds} + \text{GIA/IGI Dossier Fee (₹1,200)}$$

$$\mathbf{\text{Final Price}} = \text{Round}\big(\text{Subtotal} \times 1.03\big)$$

---

### Formula Category 5: Silver Lifestyle Jewellery (925 Sterling Silver)

Silver items use fixed commercial design pricing with standard GST.

$$\text{Subtotal} = \text{Design Base Price (Reflecting Silver Weight + Casting Labour + Rhodium Anti-Tarnish Plating)}$$

$$\mathbf{\text{Final Price}} = \text{Round}\big(\text{Subtotal} \times 1.03\big)$$

---

## 3. Computational Assumptions & Rounding Rules

1. **Weight Precision**:
   - Gold weights measured to 3 decimal places ($0.001\text{g}$).
   - Diamond carats measured to 2 decimal places ($0.01\text{ct}$).
2. **Carat to Gram Conversion**:
   $$1.00\text{ ct} = 0.200\text{ grams}$$
3. **Rounding Direction**:
   - Intermediate mathematical steps preserve double-precision floats (`64-bit IEEE 754`).
   - Final customer-facing prices are rounded to the nearest integer rupee (`Math.round()`) using standard half-up rounding.
4. **Transparency Integrity**:
   - The sum of items displayed in the "Price Breakup Modal" must match the final selling price:
   $$\text{Final Price} - \Big(\text{Gold Component} + \text{Stone Component} + \text{Making Charges} + \text{Taxes}\Big) \in \{-1, 0, 1\}$$
