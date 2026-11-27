# CaratCraft — Synthetic Demonstration Datasets
## Brand Identity: Jawed Jewellers | Owner: Jawed Web Studio

> [!IMPORTANT]
> **Data Integrity & Privacy Policy**:
> All records in this document—including customer names, phone numbers, postal addresses, order references, and jewellery product designs—are **100% synthetic demonstration data** created specifically for Jawed Jewellers.
> No real customer information, live client records, or proprietary CaratLane content has been used.

---

## 1. Showroom Branches (`branches.json`)

```json
[
  {
    "id": "br_patna_flagship",
    "code": "JJ-PAT-01",
    "name": "Jawed Jewellers — Flagship Showroom",
    "city": "Patna",
    "state": "Bihar",
    "pincode": "800001",
    "address": "Fraser Road, Near Dak Bungalow Crossing",
    "phone": "+91 612 220 0000",
    "email": "patna.flagship@jawedjewellers.demo",
    "operating_hours": "10:30 AM – 08:30 PM (All 7 Days)",
    "amenities": ["Bridal VIP Lounge", "Old Gold Testing Lab", "Valet Parking", "BOPIS Pickup Counter", "Video Consultation Studio"],
    "is_flagship": true,
    "is_active": true
  },
  {
    "id": "br_delhi_southex",
    "code": "JJ-DEL-02",
    "name": "Jawed Jewellers — South Extension Showroom",
    "city": "New Delhi",
    "state": "Delhi",
    "pincode": "110049",
    "address": "F-42, South Extension Part 1, Main Ring Road",
    "phone": "+91 11 4100 0000",
    "email": "delhi.southex@jawedjewellers.demo",
    "operating_hours": "11:00 AM – 08:30 PM (Closed Tuesdays)",
    "amenities": ["Solitaire Diamond Lounge", "BOPIS Pickup Counter", "Valet Parking"],
    "is_flagship": false,
    "is_active": true
  },
  {
    "id": "br_mumbai_bandra",
    "code": "JJ-MUM-03",
    "name": "Jawed Jewellers — Bandra West Boutique",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400050",
    "address": "Turner Road, Near Waterfield Junction, Bandra West",
    "phone": "+91 22 2640 0000",
    "email": "mumbai.bandra@jawedjewellers.demo",
    "operating_hours": "11:00 AM – 09:00 PM (All 7 Days)",
    "amenities": ["Contemporary Diamond Gallery", "VIP Styling Studio", "Valet Parking"],
    "is_flagship": false,
    "is_active": true
  }
]
```

---

## 2. Staff Profiles & Sales Consultants (`staff.json`)

```json
[
  {
    "id": "staff_sunita_mehra",
    "name": "Sunita Mehra",
    "email": "sunita.mehra@jawedjewellers.demo",
    "phone": "+91 98110 00001",
    "role": "manager",
    "branch_id": "br_patna_flagship",
    "specialization": "High-Value Bridal & Kundan Jewellery",
    "is_active": true
  },
  {
    "id": "staff_rajesh_verma",
    "name": "Rajesh Verma",
    "email": "rajesh.verma@jawedjewellers.demo",
    "phone": "+91 98110 00002",
    "role": "sales_consultant",
    "branch_id": "br_patna_flagship",
    "specialization": "Solitaire Engagement Rings & Certified Diamonds",
    "is_active": true
  },
  {
    "id": "staff_priya_sen",
    "name": "Priya Sen",
    "email": "priya.sen@jawedjewellers.demo",
    "phone": "+91 98110 00003",
    "role": "sales_consultant",
    "branch_id": "br_delhi_southex",
    "specialization": "Contemporary Daily-Wear & Polki Necklaces",
    "is_active": true
  },
  {
    "id": "staff_farhan_qureshi",
    "name": "Farhan Qureshi",
    "email": "farhan.qureshi@jawedjewellers.demo",
    "phone": "+91 98110 00004",
    "role": "catalog_admin",
    "branch_id": "br_patna_flagship",
    "specialization": "Merchandise & Goldsmith Specifications",
    "is_active": true
  },
  {
    "id": "staff_imran_jawed",
    "name": "Imran Jawed",
    "email": "imran.jawed@jawedjewellers.demo",
    "phone": "+91 98110 00000",
    "role": "superadmin",
    "branch_id": "br_patna_flagship",
    "specialization": "Agency Lead & Demonstration Administrator",
    "is_active": true
  }
]
```

---

## 3. Categories (`categories.json`)

```json
[
  {
    "id": "cat_rings",
    "name": "Rings",
    "slug": "rings",
    "description": "Handcrafted diamond bands, solitaire rings, cocktail rings, and bridal couple rings in gold and platinum.",
    "display_order": 1,
    "image_url": "/demo-assets/categories/cat-rings.webp"
  },
  {
    "id": "cat_earrings",
    "name": "Earrings",
    "slug": "earrings",
    "description": "Timeless studs, royal jhumkas, modern hoops, and sui dhaga earrings set with certified diamonds and pearls.",
    "display_order": 2,
    "image_url": "/demo-assets/categories/cat-earrings.webp"
  },
  {
    "id": "cat_necklaces",
    "name": "Necklaces",
    "slug": "necklaces",
    "description": "Imperial royal polki chokers, elegant diamond lariats, and traditional 22KT yellow gold bridal haar.",
    "display_order": 3,
    "image_url": "/demo-assets/categories/cat-necklaces.webp"
  },
  {
    "id": "cat_bracelets",
    "name": "Bracelets & Bangles",
    "slug": "bracelets",
    "description": "Classic tennis bracelets, delicate chain bracelets, and traditional handcrafted 22KT gold kada.",
    "display_order": 4,
    "image_url": "/demo-assets/categories/cat-bracelets.webp"
  },
  {
    "id": "cat_mangalsutras",
    "name": "Mangalsutras",
    "slug": "mangalsutras",
    "description": "Contemporary diamond mangalsutras, traditional black bead chains, and auspicious sacred motifs.",
    "display_order": 5,
    "image_url": "/demo-assets/categories/cat-mangalsutras.webp"
  },
  {
    "id": "cat_solitaires",
    "name": "Solitaires",
    "slug": "solitaires",
    "description": "IGI and GIA certified solitaire diamonds set in platinum 950 and 18KT gold mounts.",
    "display_order": 6,
    "image_url": "/demo-assets/categories/cat-solitaires.webp"
  },
  {
    "id": "cat_gold_22k",
    "name": "22KT Pure Gold",
    "slug": "22kt-gold",
    "description": "Hallmarked BIS 916 pure yellow gold investment jewellery crafted for weddings and auspicious milestones.",
    "display_order": 7,
    "image_url": "/demo-assets/categories/cat-gold.webp"
  },
  {
    "id": "cat_mens",
    "name": "Men's Collection",
    "slug": "mens-jewellery",
    "description": "Distinguished signet rings, solid gold kada, platinum bands, and diamond cufflinks for men.",
    "display_order": 8,
    "image_url": "/demo-assets/categories/cat-mens.webp"
  }
]
```

---

## 4. Curated Collections (`collections.json`)

```json
[
  {
    "id": "col_noor",
    "name": "Noor — Everyday Diamond Elegance",
    "slug": "noor-everyday-diamonds",
    "tagline": "Lightweight brilliant diamonds designed for effortless daily grace and modern workplaces.",
    "banner_url": "/demo-assets/collections/banner-noor.webp",
    "is_featured": true
  },
  {
    "id": "col_rani_sahiba",
    "name": "Rani Sahiba — Royal Heritage Bridal",
    "slug": "rani-sahiba-heritage",
    "tagline": "Centuries of royal Indian artistry handcrafted in 22KT gold, uncut Polki, and South Sea pearls.",
    "banner_url": "/demo-assets/collections/banner-rani-sahiba.webp",
    "is_featured": true
  },
  {
    "id": "col_virasat",
    "name": "Virasat — Sacred Kundan & Temple Gold",
    "slug": "virasat-temple-gold",
    "tagline": "Traditional sacred iconography and antique matte gold finishes celebrating timeless devotion.",
    "banner_url": "/demo-assets/collections/banner-virasat.webp",
    "is_featured": false
  },
  {
    "id": "col_falak",
    "name": "Falak — Celestial Solitaire Collection",
    "slug": "falak-solitaires",
    "tagline": "Pure brilliance capturing starlight, engineered in ultra-secure platinum and white gold prongs.",
    "banner_url": "/demo-assets/collections/banner-falak.webp",
    "is_featured": true
  },
  {
    "id": "col_zoya",
    "name": "Zoya — Modern Rose Gold Romance",
    "slug": "zoya-rose-gold",
    "tagline": "Romantic warm blush tones paired with fine VS-FG diamonds in contemporary geometric silhouettes.",
    "banner_url": "/demo-assets/collections/banner-zoya.webp",
    "is_featured": false
  },
  {
    "id": "col_aarav",
    "name": "Aarav — The Men's Luxury Suite",
    "slug": "aarav-mens-luxury",
    "tagline": "Architectural strength and understated luxury crafted in solid gold and brushed platinum.",
    "banner_url": "/demo-assets/collections/banner-aarav.webp",
    "is_featured": false
  }
]
```

---

## 5. Sample Products & Multi-Axis Variants (`products.json`)

```json
[
  {
    "id": "prod_noor_diamond_band",
    "sku": "JJ-RNG-042",
    "title": "Noor Ethereal Diamond Band",
    "slug": "noor-ethereal-diamond-band",
    "category_id": "cat_rings",
    "collection_id": "col_noor",
    "gender": "women",
    "description": "A radiant continuous sweep of brilliant round diamonds nestled in an undulating 18KT gold wave. Designed for seamless daily stacking and effortless luxury.",
    "base_gross_weight_g": 4.420,
    "base_net_gold_weight_g": 4.250,
    "diamond_carat_total": 0.85,
    "diamond_count": 24,
    "setting_type": "Micro-Pave",
    "certification": "IGI Certified Natural Diamonds",
    "base_making_charge_pct": 15.0,
    "is_featured": true,
    "is_active": true,
    "images": [
      "/demo-assets/products/jj-rng-042-front.webp",
      "/demo-assets/products/jj-rng-042-angle.webp",
      "/demo-assets/products/jj-rng-042-model.webp",
      "/demo-assets/products/jj-rng-042-video.mp4"
    ],
    "variants": [
      {
        "id": "var_042_18y_vvs_12",
        "metal_type": "yellow_gold",
        "purity": "18KT",
        "diamond_grade": "VVS-EF",
        "ring_size": 12,
        "net_weight_g": 4.250,
        "calculated_price_inr": 74850,
        "is_default": true,
        "in_stock": true
      },
      {
        "id": "var_042_18r_vvs_12",
        "metal_type": "rose_gold",
        "purity": "18KT",
        "diamond_grade": "VVS-EF",
        "ring_size": 12,
        "net_weight_g": 4.250,
        "calculated_price_inr": 74850,
        "is_default": false,
        "in_stock": true
      },
      {
        "id": "var_042_18w_vvs_12",
        "metal_type": "white_gold",
        "purity": "18KT",
        "diamond_grade": "VVS-EF",
        "ring_size": 12,
        "net_weight_g": 4.250,
        "calculated_price_inr": 74850,
        "is_default": false,
        "in_stock": true
      },
      {
        "id": "var_042_14y_si_12",
        "metal_type": "yellow_gold",
        "purity": "14KT",
        "diamond_grade": "SI-GH",
        "ring_size": 12,
        "net_weight_g": 3.800,
        "calculated_price_inr": 48500,
        "is_default": false,
        "in_stock": true
      }
    ]
  },
  {
    "id": "prod_rani_polki_choker",
    "sku": "JJ-NCK-108",
    "title": "Rani Sahiba Royal Polki Choker",
    "slug": "rani-sahiba-royal-polki-choker",
    "category_id": "cat_necklaces",
    "collection_id": "col_rani_sahiba",
    "gender": "women",
    "description": "An imperial bridal statement choker handcrafted in 22KT yellow gold featuring syndicate Polki uncut diamonds, bezel-set Zambian emerald drops, and natural South Sea pearls.",
    "base_gross_weight_g": 38.600,
    "base_net_gold_weight_g": 32.400,
    "diamond_carat_total": 4.50,
    "diamond_count": 36,
    "setting_type": "Kundan Jadau Bezel",
    "certification": "Hallmark BIS 916 & Gemmological Lab Certified",
    "base_making_charge_pct": 18.0,
    "is_featured": true,
    "is_active": true,
    "images": [
      "/demo-assets/products/jj-nck-108-front.webp",
      "/demo-assets/products/jj-nck-108-detail.webp",
      "/demo-assets/products/jj-nck-108-bridal.webp"
    ],
    "variants": [
      {
        "id": "var_108_22y_polki",
        "metal_type": "yellow_gold",
        "purity": "22KT",
        "diamond_grade": "Polki Uncut",
        "ring_size": null,
        "net_weight_g": 32.400,
        "calculated_price_inr": 385000,
        "is_default": true,
        "in_stock": true
      }
    ]
  },
  {
    "id": "prod_falak_solitaire_ring",
    "sku": "JJ-SOL-007",
    "title": "Falak Six-Prong Solitaire Ring",
    "slug": "falak-six-prong-solitaire-ring",
    "category_id": "cat_solitaires",
    "collection_id": "col_falak",
    "gender": "women",
    "description": "An iconic 1.00 carat round brilliant solitaire diamond elevated in a knife-edge Platinum 950 band with signature six-prong coronet setting for maximum brilliance.",
    "base_gross_weight_g": 5.200,
    "base_net_gold_weight_g": 5.000,
    "diamond_carat_total": 1.00,
    "diamond_count": 1,
    "setting_type": "Six-Prong Knife Edge",
    "certification": "GIA Certified Triple Excellent (3EX)",
    "base_making_charge_pct": 10.0,
    "is_featured": true,
    "is_active": true,
    "images": [
      "/demo-assets/products/jj-sol-007-front.webp",
      "/demo-assets/products/jj-sol-007-hand.webp"
    ],
    "variants": [
      {
        "id": "var_007_pt950_vvs_14",
        "metal_type": "platinum",
        "purity": "PT950",
        "diamond_grade": "VVS-EF",
        "ring_size": 14,
        "net_weight_g": 5.000,
        "calculated_price_inr": 485000,
        "is_default": true,
        "in_stock": true
      },
      {
        "id": "var_007_18y_vvs_14",
        "metal_type": "yellow_gold",
        "purity": "18KT",
        "diamond_grade": "VVS-EF",
        "ring_size": 14,
        "net_weight_g": 4.100,
        "calculated_price_inr": 455000,
        "is_default": false,
        "in_stock": true
      }
    ]
  }
]
```

---

## 6. Fictional Customers (`customers.json`)

```json
[
  {
    "id": "cust_ananya_sharma",
    "name": "Ananya Sharma",
    "phone": "+91 98765 00001",
    "email": "ananya.sharma@demo.test",
    "city": "New Delhi",
    "preferred_purity": "18KT",
    "preferred_ring_size": 12,
    "total_demo_spend_inr": 124500,
    "created_at": "2026-11-20T10:00:00Z"
  },
  {
    "id": "cust_vikram_malhotra",
    "name": "Vikram Malhotra",
    "phone": "+91 98765 00002",
    "email": "vikram.malhotra@demo.test",
    "city": "Patna",
    "preferred_purity": "22KT",
    "preferred_ring_size": 20,
    "total_demo_spend_inr": 385000,
    "created_at": "2026-11-22T14:30:00Z"
  },
  {
    "id": "cust_pooja_singhania",
    "name": "Pooja Singhania",
    "phone": "+91 98765 00003",
    "email": "pooja.singhania@demo.test",
    "city": "Mumbai",
    "preferred_purity": "18KT Rose Gold",
    "preferred_ring_size": 10,
    "total_demo_spend_inr": 74850,
    "created_at": "2026-11-25T09:15:00Z"
  }
]
```

---

## 7. Enquiries & Sales Activities (`enquiries.json`)

```json
[
  {
    "id": "enq_1001",
    "customer_id": "cust_ananya_sharma",
    "customer_name": "Ananya Sharma",
    "phone": "+91 98765 00001",
    "product_id": "prod_noor_diamond_band",
    "product_title": "Noor Ethereal Diamond Band",
    "variant_id": "var_042_18y_vvs_12",
    "status": "contacted",
    "assigned_to": "staff_rajesh_verma",
    "channel": "website_pdp_modal",
    "notes": "Customer interested in 18KT Yellow Gold finish. Inquired about matching pendant.",
    "created_at": "2026-11-27T08:30:00Z",
    "activities": [
      {
        "id": "act_01",
        "staff_name": "Sunita Mehra",
        "action": "Lead assigned to Rajesh Verma",
        "timestamp": "2026-11-27T08:45:00Z"
      },
      {
        "id": "act_02",
        "staff_name": "Rajesh Verma",
        "action": "WhatsApp call completed. Sent high-res video of Noor band under natural light.",
        "timestamp": "2026-11-27T09:15:00Z"
      }
    ]
  },
  {
    "id": "enq_1002",
    "customer_id": "cust_vikram_malhotra",
    "customer_name": "Vikram Malhotra",
    "phone": "+91 98765 00002",
    "product_id": "prod_falak_solitaire_ring",
    "product_title": "Falak Six-Prong Solitaire Ring",
    "variant_id": "var_007_pt950_vvs_14",
    "status": "appointment_scheduled",
    "assigned_to": "staff_rajesh_verma",
    "channel": "website_pdp_modal",
    "notes": "Looking for 1.0ct engagement ring for December proposal. Scheduled in-store VIP lounge visit.",
    "created_at": "2026-11-26T11:00:00Z",
    "activities": [
      {
        "id": "act_03",
        "staff_name": "Rajesh Verma",
        "action": "Showroom VIP Lounge booked for Nov 28 at 03:00 PM.",
        "timestamp": "2026-11-26T11:30:00Z"
      }
    ]
  }
]
```

---

## 8. Appointments (`appointments.json`)

```json
[
  {
    "id": "apt_8920",
    "booking_code": "JJ-APT-8920",
    "customer_id": "cust_vikram_malhotra",
    "customer_name": "Vikram Malhotra",
    "phone": "+91 98765 00002",
    "type": "in_store_vip",
    "branch_id": "br_patna_flagship",
    "branch_name": "Jawed Jewellers — Flagship Showroom",
    "date": "2026-11-28",
    "time_slot": "03:00 PM - 04:00 PM",
    "pieces_of_interest": ["Falak Six-Prong Solitaire Ring (JJ-SOL-007)"],
    "assigned_host": "Rajesh Verma",
    "status": "confirmed",
    "special_requests": "Arrange 1.0ct and 1.5ct solitaire comparison in private lounge."
  },
  {
    "id": "apt_8921",
    "booking_code": "JJ-APT-8921",
    "customer_id": "cust_pooja_singhania",
    "customer_name": "Pooja Singhania",
    "phone": "+91 98765 00003",
    "type": "video_call",
    "branch_id": "br_delhi_southex",
    "branch_name": "Jawed Jewellers — South Extension Showroom",
    "date": "2026-11-29",
    "time_slot": "11:30 AM - 12:30 PM",
    "pieces_of_interest": ["Noor Ethereal Diamond Band (JJ-RNG-042)"],
    "assigned_host": "Priya Sen",
    "status": "confirmed",
    "special_requests": "Evaluate rose gold vs yellow gold on high-definition video."
  }
]
```

---

## 9. Simulated Demo Orders (`demo_orders.json`)

```json
[
  {
    "id": "ord_demo_0891",
    "order_number": "JJ-DEMO-2026-0891",
    "customer_id": "cust_ananya_sharma",
    "customer_name": "Ananya Sharma",
    "shipping_address": {
      "address_line": "42, Circular Road, South Extension Part 2",
      "city": "New Delhi",
      "pincode": "110049"
    },
    "items": [
      {
        "product_id": "prod_noor_diamond_band",
        "title": "Noor Ethereal Diamond Band",
        "sku": "JJ-RNG-042",
        "variant": "18KT Yellow Gold / VVS-EF / Size 12",
        "quantity": 1,
        "unit_price_inr": 74850
      }
    ],
    "subtotal_inr": 74850,
    "discount_inr": 1865,
    "coupon_applied": "JAWED50",
    "tax_gst_inr": 2189,
    "total_inr": 75174,
    "payment_method": "Demo UPI (Simulated)",
    "payment_status": "simulated_success",
    "order_status": "ready_for_dispatch",
    "tracking_code": "JJ-TRK-IND-90214",
    "placed_at": "2026-11-27T09:40:00Z"
  }
]
```
