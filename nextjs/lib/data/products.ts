export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  available: boolean;
  material: string;
  size: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  categorySlug: string;
  images: string[];
  rating: number;
  reviewCount: number;
  reviews: never[];
  sku: string;
  material: string;
  specs: Record<string, string>;
  variants: ProductVariant[];
}

export const allProducts: Product[] = [
  {
    "id": "replacement-handlebar-mount-pro-spacer-set",
    "title": "Replacement - Handlebar Mount PRO Spacer Set",
    "description": "Replacement spacers for the Quad Lock® Motorcycle Handlebar Mount PRO. To fit handlebars 22.2mm, 25.4mm and 28.6mm, and 31.8mm in diameter.",
    "price": 9.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-replacementhandlebarmountprospacerset-0.jpg",
      "/products/chainlinesupply-replacementhandlebarmountprospacerset-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0001",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Handlebar",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "replacement-handlebar-mount-pro-spacer-set-default",
        "title": "One Size",
        "price": 9.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "stem-mount-flat-bar-adaptor",
    "title": "Stem Mount - Flat Bar Adaptor",
    "description": "The Quad Lock Flat Bar Adaptor allows cyclists with flat handlebars or square stems to use the Quad Lock Stem Mount. Simply insert the Flat Bar Adaptor between the handlebars or stem and the Quad Lock Stem Mount for a secure, stable mounting option. WHAT'S INCLUDED 1 x Flat Bar Adaptor 2 x Zip Ties (where possible, we recommend using zip ties and o-rings for extra security) TECH SPECS 45mm length x 29mm wide 3M Adhesive Made from durable TPU Quad Lock Stem Mount sold separately",
    "price": 9.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-stemmountflatbaradaptor-0.jpg",
      "/products/chainlinesupply-stemmountflatbaradaptor-1.jpg",
      "/products/chainlinesupply-stemmountflatbaradaptor-2.jpg",
      "/products/chainlinesupply-stemmountflatbaradaptor-3.jpg",
      "/products/chainlinesupply-stemmountflatbaradaptor-4.jpg",
      "/products/chainlinesupply-stemmountflatbaradaptor-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0002",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Stem Cap",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "stem-mount-flat-bar-adaptor-default",
        "title": "One Size",
        "price": 9.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "replacement-mirror-mount-spacer-set",
    "title": "Replacement - Mirror Mount / Bar Clamp (Small) Spacer Set",
    "description": "Replacement spacers for the Quad Lock® Mirror Mount and Bar Clamp (Small). To fit handlebars 10mm, 12mm and 14mm in diameter.",
    "price": 9.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-replacementmirrormountspacerset-0.jpg",
      "/products/chainlinesupply-replacementmirrormountspacerset-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0003",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Mirror Mount",
      "Fixation": "Clamp-On"
    },
    "variants": [
      {
        "id": "replacement-mirror-mount-spacer-set-default",
        "title": "One Size",
        "price": 9.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "replacement-handlebar-mount-spacer-set",
    "title": "Replacement - Handlebar Mount / Bar Clamp (Medium) Spacer Set",
    "description": "Replacement spacers for the Quad Lock® Motorcycle Handlebar Mount and Bar Clamp (Medium). To fit handlebars 22mm, 25mm and 28mm in diameter.",
    "price": 9.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-replacementhandlebarmountspacerset-0.jpg",
      "/products/chainlinesupply-replacementhandlebarmountspacerset-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0004",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Handlebar",
      "Fixation": "Clamp-On"
    },
    "variants": [
      {
        "id": "replacement-handlebar-mount-spacer-set-default",
        "title": "One Size",
        "price": 9.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "colored-collar-stem-bar-mount",
    "title": "Stem/Bar Mount - Colored Collars",
    "description": "CUSTOM COLORED BIKE COLLAR Customize the look of your Quad Lock® Stem Mount with different colored collars to choose from in Black, White or Red. Easily change your existing bike mount by attaching one of the custom colored collar options available.",
    "price": 9.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-coloredcollarstembarmount-0.jpg",
      "/products/chainlinesupply-coloredcollarstembarmount-1.jpg",
      "/products/chainlinesupply-coloredcollarstembarmount-2.jpg",
      "/products/chainlinesupply-coloredcollarstembarmount-3.jpg",
      "/products/chainlinesupply-coloredcollarstembarmount-4.jpg",
      "/products/chainlinesupply-coloredcollarstembarmount-5.jpg",
      "/products/chainlinesupply-coloredcollarstembarmount-6.jpg",
      "/products/chainlinesupply-coloredcollarstembarmount-7.jpg",
      "/products/chainlinesupply-coloredcollarstembarmount-8.jpg",
      "/products/chainlinesupply-coloredcollarstembarmount-9.jpg",
      "/products/chainlinesupply-coloredcollarstembarmount-10.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0005",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Stem Cap",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "colored-collar-stem-bar-mount-663521460240",
        "title": "Black",
        "price": 9.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Black"
      },
      {
        "id": "colored-collar-stem-bar-mount-663521493008",
        "title": "White",
        "price": 9.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "White"
      },
      {
        "id": "colored-collar-stem-bar-mount-663521525776",
        "title": "Red",
        "price": 9.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Red"
      }
    ]
  },
  {
    "id": "rokform-detachable-lanyard",
    "title": "Detachable Lanyard by Rokform",
    "description": "High Strength woven nylon strap Custom injection molded plastic tip Silicone rubber security slider Adjusts to almost any wrist size Lanyard works great on cameras, phones, and other handheld devices that you don't want to hit the dirt!",
    "price": 9.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-rokformdetachablelanyard-0.jpg",
      "/products/chainlinesupply-rokformdetachablelanyard-1.jpg",
      "/products/chainlinesupply-rokformdetachablelanyard-2.jpg",
      "/products/chainlinesupply-rokformdetachablelanyard-3.jpg",
      "/products/chainlinesupply-rokformdetachablelanyard-4.jpg",
      "/products/chainlinesupply-rokformdetachablelanyard-5.jpg",
      "/products/chainlinesupply-rokformdetachablelanyard-6.jpg",
      "/products/chainlinesupply-rokformdetachablelanyard-7.jpg",
      "/products/chainlinesupply-rokformdetachablelanyard-8.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0006",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Rokform",
      "Mount Style": "Universal Bar",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "rokform-detachable-lanyard-default",
        "title": "One Size",
        "price": 9.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "cycplus-cycling-out-front-bike-mount-designed-for-cycling-computer",
    "title": "Z1 Cycling Out-front Bike Mount",
    "description": "【Universal Use】The front bike mount is compatible with all CYCPLUS wireless bike computers, Garmin Edge 25 200 500 510 520 800 810 1000 1030 GPS computers and other normal models. 【Innovative Handlebar Mount】 Optimal positioning gives better readability of the display and more safety when riding. The bracket extends forward without taking up any lateral space. 【Easy Installation】 CYCPLUS handlebar mount can be easily installed on your bike within 60 seconds (screwdriver included). All you nee...",
    "price": 12.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-cycpluscyclingoutfrontbikemountdesignedforcyclingcomputer-0.jpg",
      "/products/chainlinesupply-cycpluscyclingoutfrontbikemountdesignedforcyclingcomputer-1.jpg",
      "/products/chainlinesupply-cycpluscyclingoutfrontbikemountdesignedforcyclingcomputer-2.jpg",
      "/products/chainlinesupply-cycpluscyclingoutfrontbikemountdesignedforcyclingcomputer-3.jpg",
      "/products/chainlinesupply-cycpluscyclingoutfrontbikemountdesignedforcyclingcomputer-4.jpg",
      "/products/chainlinesupply-cycpluscyclingoutfrontbikemountdesignedforcyclingcomputer-5.jpg",
      "/products/chainlinesupply-cycpluscyclingoutfrontbikemountdesignedforcyclingcomputer-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0007",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Universal Bar",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "cycplus-cycling-out-front-bike-mount-designed-for-cycling-computer-37030940803230",
        "title": "Black",
        "price": 12.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Black"
      }
    ]
  },
  {
    "id": "motorcycle-fork-stem-mounts-spacer-set",
    "title": "Replacement - Fork Stem Mounts Spacer Set",
    "description": "Replacement bar spacer for our Motorcycle Fork Stem Mount and Motorcycle Fork Stem Mount PRO. What's Included 1x Small Expanding Clamps to fit tube sizes 12.4mm to 19mm in diameter (with 2x o-rings) 1x Medium Expanding Clamps to fit tube sizes 18.6mm to 25.4mm in diameter (with 2x o-rings) 1x Centre Moto Nut",
    "price": 14.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-motorcycleforkstemmountsspacerset-0.jpg",
      "/products/chainlinesupply-motorcycleforkstemmountsspacerset-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0008",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Stem Cap",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "motorcycle-fork-stem-mounts-spacer-set-default",
        "title": "One Size",
        "price": 14.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "z7-indoor-bike-phone-holder",
    "title": "Z7 Indoor Bike Phone Holder",
    "description": "Z7 Indoor Bike Phone Holder. Premium cycling mounts & device holders from Chainline Supply. Engineered for road, gravel, and commuter rides with precision fit and ride-ready durability.",
    "price": 29.9,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-z7indoorbikephoneholder-0.jpg",
      "/products/chainlinesupply-z7indoorbikephoneholder-1.jpg",
      "/products/chainlinesupply-z7indoorbikephoneholder-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0009",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Universal Bar",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "z7-indoor-bike-phone-holder-45032631009438",
        "title": "Z7",
        "price": 29.9,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Z7"
      }
    ]
  },
  {
    "id": "bike-mount",
    "title": "Cycling - Handlebar/Stem Mount",
    "description": "The Quad Lock® Bike Mount is the lightest, strongest and most secure smartphone bike mount on the market. SECURE MOUNTING Featuring a patented dual-stage lock, you can ride with confidence over bumps and jumps knowing that your smartphone isn’t going anywhere your bike isn’t. QUICK TO ATTACH / DETACH Simply twist and lock to view apps such as Strava®, MapmyRide or Apple® maps as you ride. Detach just as easily so you don’t miss a photo opportunity or important phone call. SLEEK DESIGN At just...",
    "price": 29.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-bikemount-0.jpg",
      "/products/chainlinesupply-bikemount-1.jpg",
      "/products/chainlinesupply-bikemount-2.jpg",
      "/products/chainlinesupply-bikemount-3.jpg",
      "/products/chainlinesupply-bikemount-4.jpg",
      "/products/chainlinesupply-bikemount-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0010",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Stem Cap",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "bike-mount-default",
        "title": "One Size",
        "price": 29.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "motorcycle-mount-dampener",
    "title": "Motorcycle Mount Vibration Dampener",
    "description": "The ROKFORM vibration dampener is designed to reduce the force and speed of the vibrations produced by your motorcycle to help protect your phone's internal components. The ROKFORM vibration dampener easily retrofits onto any ROKFORM motorcycle phone mount and works with any ROKFORM RokLock®™ case. EASY INSTALL: Install quickly with included screw and tool. DAMPENS VIBRATION: Reduces vibration force and speed to protect your phone's internal components. TWIST LOCK: Fast Secure mounting with t...",
    "price": 29.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-motorcyclemountdampener-0.jpg",
      "/products/chainlinesupply-motorcyclemountdampener-1.jpg",
      "/products/chainlinesupply-motorcyclemountdampener-2.jpg",
      "/products/chainlinesupply-motorcyclemountdampener-3.jpg",
      "/products/chainlinesupply-motorcyclemountdampener-4.jpg",
      "/products/chainlinesupply-motorcyclemountdampener-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0011",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Universal Bar",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "motorcycle-mount-dampener-default",
        "title": "One Size",
        "price": 29.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "stem-cap-mount",
    "title": "Cycling - Stem Cap Mounts",
    "description": "Save space in your bicycle's cockpit with our Quad Lock® Stem Cap Mount or Quad Lock® Stem Cap Mount Adjustable. Both securely install between your bicycle's stem and stem cap, offering compatibility with a large variety of stem angles. SECURE MOUNTING These are our lightest and strongest bike mounts. Engineered from ultra-light aircraft-grade aluminum, then rigorously tested for unmatched strength and durability. This high-performance material ensures the mounts remain tough without adding u...",
    "price": 39.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-stemcapmount-0.jpg",
      "/products/chainlinesupply-stemcapmount-1.jpg",
      "/products/chainlinesupply-stemcapmount-2.jpg",
      "/products/chainlinesupply-stemcapmount-3.jpg",
      "/products/chainlinesupply-stemcapmount-4.jpg",
      "/products/chainlinesupply-stemcapmount-5.jpg",
      "/products/chainlinesupply-stemcapmount-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0012",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Stem Cap",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "stem-cap-mount-44554571514027",
        "title": "Stem Cap Mount",
        "price": 39.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Stem Cap Mount"
      },
      {
        "id": "stem-cap-mount-44554571808939",
        "title": "Stem Cap Mount Adjustable",
        "price": 49.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Stem Cap Mount Adjustable"
      }
    ]
  },
  {
    "id": "mirror-mount-motorcycle-scooter",
    "title": "Scooter/Motorcycle - Mirror Mount",
    "description": "The Quad Lock® Mirror Mount allows you to securely mount your phone to standard motorcycle and scooter mirror stems and small bars. Our patented dual-stage lock means you can ride with confidence knowing that your phone will stay secure on your motorcycle or scooter.",
    "price": 39.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-mirrormountmotorcyclescooter-0.jpg",
      "/products/chainlinesupply-mirrormountmotorcyclescooter-1.jpg",
      "/products/chainlinesupply-mirrormountmotorcyclescooter-2.jpg",
      "/products/chainlinesupply-mirrormountmotorcyclescooter-3.jpg",
      "/products/chainlinesupply-mirrormountmotorcyclescooter-4.jpg",
      "/products/chainlinesupply-mirrormountmotorcyclescooter-5.jpg",
      "/products/chainlinesupply-mirrormountmotorcyclescooter-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0013",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Mirror Mount",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "mirror-mount-motorcycle-scooter-default",
        "title": "One Size",
        "price": 39.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "out-front-mount",
    "title": "Cycling - Out Front Mounts",
    "description": "Choose between the Quad Lock® Out Front Mount or the Quad Lock® Out Front Mount PRO. SECURE MOUNTING Both mounts come with our patented dual-stage lock, which allows you to ride with confidence knowing that your smartphone will stay secure on your bike, no matter the terrain. QUICK TO ATTACH / DETACH Simply twist and lock to view apps as you ride such as Strava®, MapMyRide or Apple® maps. Detach just as easily so you don’t miss a photo opportunity or important call. Remember, it’s all in the ...",
    "price": 39.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-outfrontmount-0.jpg",
      "/products/chainlinesupply-outfrontmount-1.jpg",
      "/products/chainlinesupply-outfrontmount-2.jpg",
      "/products/chainlinesupply-outfrontmount-3.jpg",
      "/products/chainlinesupply-outfrontmount-4.jpg",
      "/products/chainlinesupply-outfrontmount-5.jpg",
      "/products/chainlinesupply-outfrontmount-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0014",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Handlebar",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "out-front-mount-13538735030347",
        "title": "Out Front Mount",
        "price": 39.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Out Front Mount"
      },
      {
        "id": "out-front-mount-13538735095883",
        "title": "Out Front Mount PRO",
        "price": 59.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Out Front Mount PRO"
      }
    ]
  },
  {
    "id": "mirror-stem-mount",
    "title": "Scooter/Motorcycle - Mirror Stem Mount",
    "description": "The Quad Lock® Mirror Stem Mount securely mounts your phone to the mirror stem shafts of scooters and motorcycles. With our patented dual-stage lock, you can ride with confidence, knowing your phone will stay secure. The mount features an adjustable gimbal head for optimal viewing and is made from durable diecast aluminium for long-lasting performance.",
    "price": 44.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-mirrorstemmount-0.jpg",
      "/products/chainlinesupply-mirrorstemmount-1.jpg",
      "/products/chainlinesupply-mirrorstemmount-2.jpg",
      "/products/chainlinesupply-mirrorstemmount-3.jpg",
      "/products/chainlinesupply-mirrorstemmount-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0015",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Stem Cap",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "mirror-stem-mount-default",
        "title": "One Size",
        "price": 44.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "motorcycle-mount",
    "title": "Motorcycle - Handlebar Mounts",
    "description": "The Motorcycle Handlebar Mount by Quad Lock® is an extremely secure and strong smartphone motorcycle mount compatible with all smartphones. Adjust to the perfect viewing angle to view maps whilst riding your motorbike.",
    "price": 49.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-motorcyclemount-0.jpg",
      "/products/chainlinesupply-motorcyclemount-1.jpg",
      "/products/chainlinesupply-motorcyclemount-2.jpg",
      "/products/chainlinesupply-motorcyclemount-3.jpg",
      "/products/chainlinesupply-motorcyclemount-4.jpg",
      "/products/chainlinesupply-motorcyclemount-5.jpg",
      "/products/chainlinesupply-motorcyclemount-6.jpg",
      "/products/chainlinesupply-motorcyclemount-7.jpg",
      "/products/chainlinesupply-motorcyclemount-8.jpg",
      "/products/chainlinesupply-motorcyclemount-9.jpg",
      "/products/chainlinesupply-motorcyclemount-10.jpg",
      "/products/chainlinesupply-motorcyclemount-11.jpg",
      "/products/chainlinesupply-motorcyclemount-12.jpg",
      "/products/chainlinesupply-motorcyclemount-13.jpg",
      "/products/chainlinesupply-motorcyclemount-14.jpg",
      "/products/chainlinesupply-motorcyclemount-15.jpg",
      "/products/chainlinesupply-motorcyclemount-16.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0016",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Handlebar",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "motorcycle-mount-39621088592",
        "title": "Handlebar Mount",
        "price": 49.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Handlebar Mount"
      },
      {
        "id": "motorcycle-mount-41463475536043",
        "title": "Handlebar Mount PRO",
        "price": 69.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Handlebar Mount PRO"
      },
      {
        "id": "motorcycle-mount-44220734537899",
        "title": "Handlebar Mount PRO Chrome",
        "price": 89.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Handlebar Mount PRO Chrome"
      },
      {
        "id": "motorcycle-mount-43891649216683",
        "title": "Handlebar Mount PRO - Large",
        "price": 79.99,
        "available": true,
        "material": "Handlebar Mount PRO",
        "size": "Large"
      }
    ]
  },
  {
    "id": "universal-bike-bar-mount",
    "title": "Universal Bike Bar Mount",
    "description": "Take your rides to the next level with the Rokform Universal Bike Bar Mount, the most versatile and secure way to mount your phone. With powerful MagSafe® compatible magnets and Rokform’s signature RokLock® twist-lock system, your device stays locked in tight, no matter where the road, trail, or adventure takes you. This easy-to-use universal phone mount installs quickly on handlebars and bar-style frames, giving you a rock-solid hold that’s perfect for much more than just bikes. FITS BAR SIZ...",
    "price": 49.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-universalbikebarmount-0.jpg",
      "/products/chainlinesupply-universalbikebarmount-1.jpg",
      "/products/chainlinesupply-universalbikebarmount-2.jpg",
      "/products/chainlinesupply-universalbikebarmount-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0017",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Handlebar",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "universal-bike-bar-mount-default",
        "title": "One Size",
        "price": 49.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "universal-ball-adapter-phone-mount",
    "title": "Universal Ball Mount Phone Holder Adapter",
    "description": "Adapter Only. Requires a Rokform RokLock®™ compatible phone case (Rugged of Crystal series) and RAM® mount, sold separately. The Rokform Universal Ball mount phone holder adapter is designed to work with the RAM® 1” ball mount. This compact cell phone ball mount adapter assembly features a CNC Machined Aluminum body, lock, and lever arm for long-lasting durability and secure phone mounting. The all-black finish blends perfectly into your bike's controls and will quickly and easily secure your...",
    "price": 49.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-universalballadapterphonemount-0.jpg",
      "/products/chainlinesupply-universalballadapterphonemount-1.jpg",
      "/products/chainlinesupply-universalballadapterphonemount-2.jpg",
      "/products/chainlinesupply-universalballadapterphonemount-3.jpg",
      "/products/chainlinesupply-universalballadapterphonemount-4.jpg",
      "/products/chainlinesupply-universalballadapterphonemount-5.jpg",
      "/products/chainlinesupply-universalballadapterphonemount-6.jpg",
      "/products/chainlinesupply-universalballadapterphonemount-7.jpg",
      "/products/chainlinesupply-universalballadapterphonemount-8.jpg",
      "/products/chainlinesupply-universalballadapterphonemount-9.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0018",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Universal Bar",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "universal-ball-adapter-phone-mount-default",
        "title": "One Size",
        "price": 49.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "motorcycle-fork-stem-mount",
    "title": "Motorcycle - Fork Stem Mounts",
    "description": "The Quad Lock Fork Stem Mounts are designed for motorcycles that require mounting in the tube of the fork stem. Both Quad Lock Fork Stem Mounts are compatible with all Quad Lock Cases and the Quad Lock Universal Adaptor. STRONG & SECURE The patented dual-stage locking mechanism ensures that your smartphone will stay strong and secure as you ride. QUICK & EASY TO ATTACH / DETACH No fumbling with tricky grips. Use one hand to quickly attach and detach your smartphone from either of the Quad Loc...",
    "price": 59.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-motorcycleforkstemmount-0.jpg",
      "/products/chainlinesupply-motorcycleforkstemmount-1.jpg",
      "/products/chainlinesupply-motorcycleforkstemmount-2.jpg",
      "/products/chainlinesupply-motorcycleforkstemmount-3.jpg",
      "/products/chainlinesupply-motorcycleforkstemmount-4.jpg",
      "/products/chainlinesupply-motorcycleforkstemmount-5.jpg",
      "/products/chainlinesupply-motorcycleforkstemmount-6.jpg",
      "/products/chainlinesupply-motorcycleforkstemmount-7.jpg",
      "/products/chainlinesupply-motorcycleforkstemmount-8.jpg",
      "/products/chainlinesupply-motorcycleforkstemmount-9.jpg",
      "/products/chainlinesupply-motorcycleforkstemmount-10.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0019",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Stem Cap",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "motorcycle-fork-stem-mount-30079798542411",
        "title": "Fork Stem Mount",
        "price": 59.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Fork Stem Mount"
      },
      {
        "id": "motorcycle-fork-stem-mount-41463475568811",
        "title": "Fork Stem Mount PRO",
        "price": 79.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Fork Stem Mount PRO"
      }
    ]
  },
  {
    "id": "magsafe-windshield-suction-mount",
    "title": "Magnetic Suction Cup Phone Mount",
    "description": "The new ROKFORM Suction Cup Magnetic Phone Holder is designed to securely hold your phone on windshields, desktops, toolboxes, refrigerators, and more for the ultimate hands-free experience. The heavy-duty suction mount and reinforced polycarbonate construction hold securely and won’t vibrate while on the road like lesser mounts can. The fully adjustable head features an array of MagSafe® compatible magnets along with a heavy-duty center magnet that works with all MagSafe® compatible phones &...",
    "price": 59.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-magsafewindshieldsuctionmount-0.jpg",
      "/products/chainlinesupply-magsafewindshieldsuctionmount-1.jpg",
      "/products/chainlinesupply-magsafewindshieldsuctionmount-2.jpg",
      "/products/chainlinesupply-magsafewindshieldsuctionmount-3.jpg",
      "/products/chainlinesupply-magsafewindshieldsuctionmount-4.jpg",
      "/products/chainlinesupply-magsafewindshieldsuctionmount-5.jpg",
      "/products/chainlinesupply-magsafewindshieldsuctionmount-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0020",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Universal Bar",
      "Fixation": "Magnetic"
    },
    "variants": [
      {
        "id": "magsafe-windshield-suction-mount-default",
        "title": "One Size",
        "price": 59.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "v4-pro-series-iphone-bike-mount",
    "title": "V4 Pro Series Stem Bike Mount",
    "description": "Built from lightweight CNC machined 6061 T6 aircraft-grade aluminum, our stem bike mount has a sleek, minimalist design that complements your bike's aesthetics without adding unnecessary weight. It's time to elevate your ride. Your average bicycle stem mount doesn't offer adjustability, let alone the durability our V4 Pro Series Bike Stem Mount offers. For those familiar with our products, you know that a Rokform mount + Rokform case equals ultimate security and hands-free experience on any t...",
    "price": 69.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-v4proseriesiphonebikemount-0.jpg",
      "/products/chainlinesupply-v4proseriesiphonebikemount-1.jpg",
      "/products/chainlinesupply-v4proseriesiphonebikemount-2.jpg",
      "/products/chainlinesupply-v4proseriesiphonebikemount-3.jpg",
      "/products/chainlinesupply-v4proseriesiphonebikemount-4.jpg",
      "/products/chainlinesupply-v4proseriesiphonebikemount-5.jpg",
      "/products/chainlinesupply-v4proseriesiphonebikemount-6.jpg",
      "/products/chainlinesupply-v4proseriesiphonebikemount-7.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0021",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Stem Cap",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "v4-pro-series-iphone-bike-mount-default",
        "title": "One Size",
        "price": 69.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "over-the-top-bike-mount",
    "title": "Over The Top Bike Mount",
    "description": "At ROKFORM, we understand that cycling is not just a sport; it's a lifestyle. That's why we created the Over The Top Bike Handlebar Phone Mount—a revolutionary product that mirrors your adventurous spirit. Our phone handlebar mount embodies the essence of durability, the heart of innovation, and the soul of convenience. But this is more than a state-of-the-art bike mount. It's the promise of a better, more exhilarating ride. So go ahead — ride confidently knowing we've got your back (and your...",
    "price": 79.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-overthetopbikemount-0.jpg",
      "/products/chainlinesupply-overthetopbikemount-1.jpg",
      "/products/chainlinesupply-overthetopbikemount-2.jpg",
      "/products/chainlinesupply-overthetopbikemount-3.jpg",
      "/products/chainlinesupply-overthetopbikemount-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0022",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Universal Bar",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "over-the-top-bike-mount-default",
        "title": "One Size",
        "price": 79.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "chisela-computer-mount",
    "title": "Chisela Computer Mount",
    "description": "At the end of 2021, the EF Pro Cycling Team asked us to create the ultimate aerodynamic computer mount to fit the Wahoo computer to their FSA 5D and 6D handlebars. Leveraging cutting edge aerodynamic development, 3D printing, and state of the art ceramic coatings, the Chisela computer mount was born. The Chisela is aerodynamically optimized for the cleanest possible airflow under both the Wahoo and Garmin computers and features a unique 'T-Tray' mounting system inspired by the T shaped underf...",
    "price": 99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-chiselacomputermount-0.jpg",
      "/products/chainlinesupply-chiselacomputermount-1.jpg",
      "/products/chainlinesupply-chiselacomputermount-2.jpg",
      "/products/chainlinesupply-chiselacomputermount-3.jpg",
      "/products/chainlinesupply-chiselacomputermount-4.jpg",
      "/products/chainlinesupply-chiselacomputermount-5.jpg",
      "/products/chainlinesupply-chiselacomputermount-6.jpg",
      "/products/chainlinesupply-chiselacomputermount-7.jpg",
      "/products/chainlinesupply-chiselacomputermount-8.jpg",
      "/products/chainlinesupply-chiselacomputermount-9.jpg",
      "/products/chainlinesupply-chiselacomputermount-10.jpg",
      "/products/chainlinesupply-chiselacomputermount-11.jpg",
      "/products/chainlinesupply-chiselacomputermount-12.jpg",
      "/products/chainlinesupply-chiselacomputermount-13.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0023",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Universal Bar",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "chisela-computer-mount-39741121822818",
        "title": "Standard (9-30mm)",
        "price": 99,
        "available": true,
        "material": "(930mm)",
        "size": "Standard"
      },
      {
        "id": "chisela-computer-mount-39741121855586",
        "title": "Wide (23-40mm)",
        "price": 99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Wide (23-40mm)"
      },
      {
        "id": "chisela-computer-mount-39741121888354",
        "title": "Black Inc",
        "price": 99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Black Inc"
      },
      {
        "id": "chisela-computer-mount-39741121953890",
        "title": "Madone V1 Aero",
        "price": 64,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Madone V1 Aero"
      }
    ]
  },
  {
    "id": "car-screen-phone-mount",
    "title": "Car Screen Phone Mount Charger",
    "description": "Your drive deserves better than a flimsy plastic clip. We created the ultimate car screen phone mount to dominate your dashboard. This isn't a cheap gadget that rattles loose on the first pothole. It's a solid piece of gear designed to keep your device locked and charging fast. We built this for the driver who demands perfection. If you own a Tesla or a car with a massive center screen, this setup is calling your name. It puts maps, music, and calls in your line of sight without blocking the ...",
    "price": 99.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-carscreenphonemount-0.jpg",
      "/products/chainlinesupply-carscreenphonemount-1.jpg",
      "/products/chainlinesupply-carscreenphonemount-2.jpg",
      "/products/chainlinesupply-carscreenphonemount-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0024",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Universal Bar",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "car-screen-phone-mount-default",
        "title": "One Size",
        "price": 99.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "pro-series-motorcycle-stem-mount",
    "title": "Motorcycle Stem Phone Mount",
    "description": "The Rokform Pro Series Motorcycle Stem Phone Mount is the latest addition to the Pro Series lineup and has already received rave reviews from riders across the country. This easy-to-use motorcycle phone mount holder is fully adjustable for the perfect viewing angle for maps, calls, texts, and more. The simple design installs in minutes with just one screw and the included tool. It easily fits almost any sportbike with two adjustable inserts that fit 12-24mm center stems. Simply twist and lock...",
    "price": 119.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-proseriesmotorcyclestemmount-0.jpg",
      "/products/chainlinesupply-proseriesmotorcyclestemmount-1.jpg",
      "/products/chainlinesupply-proseriesmotorcyclestemmount-2.jpg",
      "/products/chainlinesupply-proseriesmotorcyclestemmount-3.jpg",
      "/products/chainlinesupply-proseriesmotorcyclestemmount-4.jpg",
      "/products/chainlinesupply-proseriesmotorcyclestemmount-5.jpg",
      "/products/chainlinesupply-proseriesmotorcyclestemmount-6.jpg",
      "/products/chainlinesupply-proseriesmotorcyclestemmount-7.jpg",
      "/products/chainlinesupply-proseriesmotorcyclestemmount-8.jpg",
      "/products/chainlinesupply-proseriesmotorcyclestemmount-9.jpg",
      "/products/chainlinesupply-proseriesmotorcyclestemmount-10.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0025",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Stem Cap",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "pro-series-motorcycle-stem-mount-default",
        "title": "One Size",
        "price": 119.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "motorcycle-handlebar-iphone-mount",
    "title": "Motorcycle Handlebar Phone Mount",
    "description": "Rokform’s Motorcycle Handlebar Mount makes it easy to stay in touch while on the road. Featuring a dual-retention lock system and universal fit, this handlebar mount keeps your device in clear view as you ride on your Harley, Indian, or Metric Cruiser. Easily adjust the mount angle so you can always view your screen perfectly. With its sleek, black anodized aluminum finish, the Handlebar Mount blends seamlessly into your bike’s original design. SECURITY FIRST: Patented dual retention locking ...",
    "price": 119.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-motorcyclehandlebariphonemount-0.jpg",
      "/products/chainlinesupply-motorcyclehandlebariphonemount-1.jpg",
      "/products/chainlinesupply-motorcyclehandlebariphonemount-2.jpg",
      "/products/chainlinesupply-motorcyclehandlebariphonemount-3.jpg",
      "/products/chainlinesupply-motorcyclehandlebariphonemount-4.jpg",
      "/products/chainlinesupply-motorcyclehandlebariphonemount-5.jpg",
      "/products/chainlinesupply-motorcyclehandlebariphonemount-6.jpg",
      "/products/chainlinesupply-motorcyclehandlebariphonemount-7.jpg",
      "/products/chainlinesupply-motorcyclehandlebariphonemount-8.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0026",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Handlebar",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "motorcycle-handlebar-iphone-mount-33852895687",
        "title": "Black",
        "price": 119.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Black"
      },
      {
        "id": "motorcycle-handlebar-iphone-mount-19555338256453",
        "title": "Polished Aluminum",
        "price": 139.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Polished Aluminum"
      }
    ]
  },
  {
    "id": "pro-ball-motorcycle-phone-mount",
    "title": "Pro Ball Motorcycle Phone Mount",
    "description": "Introducing the Rokform Pro Ball Motorcycle Handlebar Phone Mount – the ultimate solution for riders who demand the best in both functionality and style. Engineered with precision and crafted from aircraft-grade aluminum with stainless steel hardware, this mount is built to withstand the rigors of the open road while keeping your phone securely in place. MULTI BAR SIZE FIT: From 7/8\" (22mm) to 1.5\" (38mm) - one of the only large bar fits in the world of motorcycle handlebar mount collections ...",
    "price": 169.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-proballmotorcyclephonemount-0.jpg",
      "/products/chainlinesupply-proballmotorcyclephonemount-1.jpg",
      "/products/chainlinesupply-proballmotorcyclephonemount-2.jpg",
      "/products/chainlinesupply-proballmotorcyclephonemount-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0027",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Universal Bar",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "pro-ball-motorcycle-phone-mount-default",
        "title": "One Size",
        "price": 169.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "bar-mount-spacers-set-of-5-for-new-1-5-handlebar-mount",
    "title": "Bar Mount Spacers (Set of 5 for 1.5\" handlebar mount)",
    "description": "Fine-tune the fit of your Rokform motorcycle mount with this replacement set of Bar Mount Spacers, designed specifically for the 1.5\" Motorcycle Handlebar Mount. Whether you're replacing lost spacers or outfitting another bike, this kit ensures a secure, vibration-resistant fit across a wide range of handlebar diameters. Compatible Handlebar Sizes: 7/8\" (22mm) 1\" (25mm) 1-1/8\" (29mm) 1-1/4\" (32mm) 1-1/2\" (38mm) Packaged Weight: 0.04 lbs",
    "price": 4.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-barmountspacerssetof5fornew15handlebarmount-0.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0028",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Handlebar",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "bar-mount-spacers-set-of-5-for-new-1-5-handlebar-mount-default",
        "title": "One Size",
        "price": 4.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "replacement-handlebar-mount-pro-spacer-set-large",
    "title": "Replacement - Handlebar Mount PRO Spacer Set - Large",
    "description": "Replacement spacers for the Quad Lock® Motorcycle Handlebar Mount Pro Large. To fit handlebars 38mm, 44mm and 51mm in diameter.",
    "price": 9.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-replacementhandlebarmountprospacersetlarge-0.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0029",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Handlebar",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "replacement-handlebar-mount-pro-spacer-set-large-default",
        "title": "One Size",
        "price": 9.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "mirror-stem-mount-adaptor-kit",
    "title": "Scooter/Motorcycle - Mirror Stem Mount Adaptor Kit",
    "description": "The Quad Lock® Scooter/Motorcycle Mirror Stem Mount Adaptor Kit enhances compatibility with various scooters and motorcycles. Includes M8 and M10 bolts for secure and adjustable mounting.",
    "price": 14.99,
    "categorySlug": "mounts-accessories",
    "images": [
      "/products/chainlinesupply-mirrorstemmountadaptorkit-0.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-MA-0030",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Style": "Stem Cap",
      "Fixation": "Bolt-On"
    },
    "variants": [
      {
        "id": "mirror-stem-mount-adaptor-kit-default",
        "title": "One Size",
        "price": 14.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "litelok-key-tag",
    "title": "LITELOK Key Tag",
    "description": "LITELOK Key Tag. Premium cycling locks & security from Chainline Supply. Engineered for road, gravel, and commuter rides with precision fit and ride-ready durability.",
    "price": 6.99,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-litelokkeytag-0.jpg",
      "/products/chainlinesupply-litelokkeytag-1.jpg",
      "/products/chainlinesupply-litelokkeytag-2.jpg",
      "/products/chainlinesupply-litelokkeytag-3.jpg",
      "/products/chainlinesupply-litelokkeytag-4.jpg",
      "/products/chainlinesupply-litelokkeytag-5.jpg",
      "/products/chainlinesupply-litelokkeytag-6.jpg",
      "/products/chainlinesupply-litelokkeytag-7.jpg",
      "/products/chainlinesupply-litelokkeytag-8.jpg",
      "/products/chainlinesupply-litelokkeytag-9.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0031",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "U-Lock",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "litelok-key-tag-default",
        "title": "One Size",
        "price": 6.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "plastic-bands-mounting-kit",
    "title": "Plastic Bands Mounting Kit",
    "description": "Mounting kit for Folding locks * Does not come with a mounting case Will fit every folding lock we sell!! Contains Installation with Bands Installation with Screws Installation Video",
    "price": 10,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-plasticbandsmountingkit-0.jpg",
      "/products/chainlinesupply-plasticbandsmountingkit-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0032",
    "material": "Nylon",
    "specs": {
      "Security": "U-Lock",
      "Locking": "Keyed",
      "Mounting": "With Mount"
    },
    "variants": [
      {
        "id": "plastic-bands-mounting-kit-default",
        "title": "One Size",
        "price": 10,
        "available": true,
        "material": "Nylon",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "quad-lock-360-base-flexible-adhesive",
    "title": "Quad Lock 360 Base - Flexible Adhesive",
    "description": "The Flexible Adhesive Base is suitable for mounting to flat or curved surfaces* Using a super secure 3M™ Adhesive, the Flexible Adhesive Base has 4 tabs which can be bent to match the curved surface. A 10mm Spacers and x2 Screws (1 x M5x30 and 1 x M5x45) are supplied for connecting the spacer to a Quad Lock 360 HEAD or ARM. *Please Note: Not intended for severely curved surfaces (eg. 180 degrees)",
    "price": 14.99,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-quadlock360baseflexibleadhesive-0.jpg",
      "/products/chainlinesupply-quadlock360baseflexibleadhesive-1.jpg",
      "/products/chainlinesupply-quadlock360baseflexibleadhesive-2.jpg",
      "/products/chainlinesupply-quadlock360baseflexibleadhesive-3.jpg",
      "/products/chainlinesupply-quadlock360baseflexibleadhesive-4.jpg",
      "/products/chainlinesupply-quadlock360baseflexibleadhesive-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0033",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "U-Lock",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "quad-lock-360-base-flexible-adhesive-default",
        "title": "One Size",
        "price": 14.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "restrap",
    "title": "Restrap Lock Holster for LITELOK X",
    "description": "With the Restrap lock holster you can carry your LITELOK X D-lock securely and discretely. Fully elasticated, the holster loops easily onto any belt and whilst it's low profile is almost unnoticeable when empty. With double-layer elastic, your lock will stay firmly in place even during the roughest of rides. Handmade in Yorkshire by Restrap. *Not suitable for use on motorcycles",
    "price": 14.99,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-restrap-0.jpg",
      "/products/chainlinesupply-restrap-1.jpg",
      "/products/chainlinesupply-restrap-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0034",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "U-Lock",
      "Locking": "Keyed",
      "Mounting": "With Mount"
    },
    "variants": [
      {
        "id": "restrap-default",
        "title": "One Size",
        "price": 14.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "foldylock-classic-case-kit",
    "title": "Foldylock Classic Case KIT",
    "description": "If you need an extra carrying Case for the Foldylock Classic/Foldylock 100, this is one you need. Note: This case will NOT fit the \"old\" Foldylock Classic (95cm) Contains Mount with screws Mount with bands Installation video",
    "price": 15,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-foldylockclassiccasekit-0.jpg",
      "/products/chainlinesupply-foldylockclassiccasekit-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0035",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "Folding",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "foldylock-classic-case-kit-default",
        "title": "One Size",
        "price": 15,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "cable-loop-120-1",
    "title": "Cable Loop 120",
    "description": "Cable Loop is an accessory designed to provide an extra layer of protection to the bike and its components. It actually enables the use of a medium security lock, and still get a reasonably high level of security Technical Features",
    "price": 15,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-cableloop1201-0.jpg",
      "/products/chainlinesupply-cableloop1201-1.jpg",
      "/products/chainlinesupply-cableloop1201-2.jpg",
      "/products/chainlinesupply-cableloop1201-3.jpg",
      "/products/chainlinesupply-cableloop1201-4.jpg",
      "/products/chainlinesupply-cableloop1201-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0036",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "Cable Lock",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "cable-loop-120-1-default",
        "title": "One Size",
        "price": 15,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "foldylock-elite-case",
    "title": "Foldylock Elite Case KIT",
    "description": "If you need an extra carrying Case for the Foldylock Elite/Foldylock 110, this is one you need Contains Mount with screws Mount with bands Installation video",
    "price": 15,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-foldylockelitecase-0.jpg",
      "/products/chainlinesupply-foldylockelitecase-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0037",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "Folding",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "foldylock-elite-case-default",
        "title": "One Size",
        "price": 15,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "axle-nuts-3-8-copy",
    "title": "X Lock Coded Socket",
    "description": "This product is to be ordered in case you lost your X lock Socket, and you need one instead. Please note: This Socket is coded to fit your specific product. To finish your order, you will need to feed a 2-digit code as shown in the table below. In case you have more than one nut, just feed the code of either Important Contains",
    "price": 15,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-axlenuts38copy-0.jpg",
      "/products/chainlinesupply-axlenuts38copy-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0038",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "U-Lock",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "axle-nuts-3-8-copy-default",
        "title": "One Size",
        "price": 15,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "foldylock-mini-case",
    "title": "Foldylock Mini Case",
    "description": "If you need an extra carrying Case for the Foldylock Mini/Foldylock 75, this is one you need. *Good for the Foldylock Clipster as well Contains Mount with screws Mount with bands Installation video",
    "price": 15,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-foldylockminicase-0.jpg",
      "/products/chainlinesupply-foldylockminicase-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0039",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "Folding",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "foldylock-mini-case-default",
        "title": "One Size",
        "price": 15,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "foldylock-forever-case",
    "title": "Foldylock Forever Case KIT",
    "description": "If you need an extra carrying Case for the Foldylock Forever/Foldylock 90, this is one you need Contains Mount with screws Mount with bands Installation video",
    "price": 15,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-foldylockforevercase-0.jpg",
      "/products/chainlinesupply-foldylockforevercase-1.jpg",
      "/products/chainlinesupply-foldylockforevercase-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0040",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "Folding",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "foldylock-forever-case-default",
        "title": "One Size",
        "price": 15,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "foldylock-classic-case",
    "title": "Foldylock 95cm Case KIT",
    "description": "If you need an extra carrying Case for the Foldylock Classic/Foldylock 95, this is one you need Contains Mount with screws Mount with bands Installation video",
    "price": 15,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-foldylockclassiccase-0.jpg",
      "/products/chainlinesupply-foldylockclassiccase-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0041",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "Folding",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "foldylock-classic-case-2512525426725",
        "title": "Black",
        "price": 15,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Black"
      },
      {
        "id": "foldylock-classic-case-2512525459493",
        "title": "Red",
        "price": 15,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Red"
      },
      {
        "id": "foldylock-classic-case-2512525492261",
        "title": "Cream",
        "price": 15,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Cream"
      },
      {
        "id": "foldylock-classic-case-2512531980325",
        "title": "Green",
        "price": 15,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Green"
      }
    ]
  },
  {
    "id": "ulock-adaptor",
    "title": "U-Lock Mounting Bracket",
    "description": "A Mounting Bracket for attaching the lock to your bike's frame Fits any of our U-Locks Fits a wide spectrum of frame widths Enables endless mounting positions Features Contains",
    "price": 15,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-ulockadaptor-0.jpg",
      "/products/chainlinesupply-ulockadaptor-1.jpg",
      "/products/chainlinesupply-ulockadaptor-2.jpg",
      "/products/chainlinesupply-ulockadaptor-3.jpg",
      "/products/chainlinesupply-ulockadaptor-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0042",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "U-Lock",
      "Locking": "Keyed",
      "Mounting": "With Mount"
    },
    "variants": [
      {
        "id": "ulock-adaptor-default",
        "title": "One Size",
        "price": 15,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "seatylock-adaptor",
    "title": "Seatylock Adaptor",
    "description": "IMPORTANT: If you purchase a Seatylock, you will get this adaptor as a part of the set - No need to order sepertely! You should get it if yours is worn out, or if you need an extra one for some reason",
    "price": 15,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-seatylockadaptor-0.jpg",
      "/products/chainlinesupply-seatylockadaptor-1.jpg",
      "/products/chainlinesupply-seatylockadaptor-2.jpg",
      "/products/chainlinesupply-seatylockadaptor-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0043",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "Seat Lock",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "seatylock-adaptor-default",
        "title": "One Size",
        "price": 15,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "foldylock-compact-case",
    "title": "Foldylock Compact Case",
    "description": "If you need an extra carrying Case for the Foldylock Compact/Foldylock 85, this is one you need Contains Mount with screws Mount with bands Installation video",
    "price": 15,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-foldylockcompactcase-0.jpg",
      "/products/chainlinesupply-foldylockcompactcase-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0044",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "Folding",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "foldylock-compact-case-default",
        "title": "One Size",
        "price": 15,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "cable-loop-220",
    "title": "Cable Loop 220",
    "description": "Cable Loop is an accessory designed to provide an extra layer of protection to the bike and its components. It actually enables the use of a medium security lock, and still get a reasonably high level of security Technical Features",
    "price": 20,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-cableloop220-0.jpg",
      "/products/chainlinesupply-cableloop220-1.jpg",
      "/products/chainlinesupply-cableloop220-2.jpg",
      "/products/chainlinesupply-cableloop220-3.jpg",
      "/products/chainlinesupply-cableloop220-4.jpg",
      "/products/chainlinesupply-cableloop220-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0045",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "Cable Lock",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "cable-loop-220-default",
        "title": "One Size",
        "price": 20,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "tactical-mount-for-litelok-x1",
    "title": "Tactical Mount for LITELOK X1",
    "description": "Tactical Mount for LITELOK X1. Premium cycling locks & security from Chainline Supply. Engineered for road, gravel, and commuter rides with precision fit and ride-ready durability.",
    "price": 24,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-tacticalmountforlitelokx1-0.jpg",
      "/products/chainlinesupply-tacticalmountforlitelokx1-1.jpg",
      "/products/chainlinesupply-tacticalmountforlitelokx1-2.jpg",
      "/products/chainlinesupply-tacticalmountforlitelokx1-3.jpg",
      "/products/chainlinesupply-tacticalmountforlitelokx1-4.jpg",
      "/products/chainlinesupply-tacticalmountforlitelokx1-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0046",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "U-Lock",
      "Locking": "Keyed",
      "Mounting": "With Mount"
    },
    "variants": [
      {
        "id": "tactical-mount-for-litelok-x1-default",
        "title": "One Size",
        "price": 24,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "tactical-mount-for-litelok-x3",
    "title": "Tactical Mount for LITELOK X3",
    "description": "Tactical Mount for LITELOK X3. Premium cycling locks & security from Chainline Supply. Engineered for road, gravel, and commuter rides with precision fit and ride-ready durability.",
    "price": 24,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-tacticalmountforlitelokx3-0.jpg",
      "/products/chainlinesupply-tacticalmountforlitelokx3-1.jpg",
      "/products/chainlinesupply-tacticalmountforlitelokx3-2.jpg",
      "/products/chainlinesupply-tacticalmountforlitelokx3-3.jpg",
      "/products/chainlinesupply-tacticalmountforlitelokx3-4.jpg",
      "/products/chainlinesupply-tacticalmountforlitelokx3-5.jpg",
      "/products/chainlinesupply-tacticalmountforlitelokx3-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0047",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "U-Lock",
      "Locking": "Keyed",
      "Mounting": "With Mount"
    },
    "variants": [
      {
        "id": "tactical-mount-for-litelok-x3-default",
        "title": "One Size",
        "price": 24,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "litelok-x3-abloy-key",
    "title": "LITELOK X3 ABLOY Key",
    "description": "If you've lost the keys to your LITELOK X3 keys or simply want an extra key, you can order them here. Replacement keys are sold separately and we'll need to know your key number which can be entered in the text box below. If you don't have your key number please supply your surname and postcode in the key number text box instead. Please allow up to 21 days for delivery.",
    "price": 25,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-litelokx3abloykey-0.jpg",
      "/products/chainlinesupply-litelokx3abloykey-1.jpg",
      "/products/chainlinesupply-litelokx3abloykey-2.jpg",
      "/products/chainlinesupply-litelokx3abloykey-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0048",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "U-Lock",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "litelok-x3-abloy-key-default",
        "title": "One Size",
        "price": 25,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "axle-nuts",
    "title": "Axle Nuts",
    "description": "This kit is designed to secure the wheels and protect them from theft - For “Solid Axle” wheels. This kit contains 2 Nuts (and a socket) - available in all standard sizes and various combination options. Replacing one nut in each of the bike’s axles - one on the front and one on the rear, makes it impossible to release those wheels without the coded socket. Technical Features Contains",
    "price": 25,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-axlenuts-0.jpg",
      "/products/chainlinesupply-axlenuts-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0049",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "U-Lock",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "axle-nuts-46601018376422",
        "title": "3/8 + 3/8",
        "price": 25,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "3/8 + 3/8"
      },
      {
        "id": "axle-nuts-46601018409190",
        "title": "M9 + M10",
        "price": 25,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "M9 + M10"
      }
    ]
  },
  {
    "id": "muc-off-x-fidlock-twist-bottle-600ml-smoked",
    "title": "Muc-Off x Fidlock Twist Bottle 600ml",
    "description": "Get ready to ditch the faff and say hello to the future of hydration. We’ve teamed up with Fidlock to bring you a bottle that doesn’t just ride along – it sticks with you. Designed to clip on and twist off your bike with ease, this is hydration without the hassle. Why You’ll Want One (or Two): No cages. No fumbling. No compromises. This bottle is made for fast, fearless riders who don’t mess around with outdated gear. Whether you’re hammering the trails, smashing your commute, or just cruisin...",
    "price": 35,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-mucoffxfidlocktwistbottle600mlsmoked-0.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle600mlsmoked-1.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle600mlsmoked-2.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle600mlsmoked-3.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle600mlsmoked-4.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle600mlsmoked-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0050",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "U-Lock",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "muc-off-x-fidlock-twist-bottle-600ml-smoked-default",
        "title": "One Size",
        "price": 35,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "muc-off-x-fidlock-twist-bottle-600ml-bike-base-smoked",
    "title": "Muc-Off x Fidlock Twist Bottle 600ml + bike base",
    "description": "Get ready to ditch the faff and say hello to the future of hydration. We’ve teamed up with Fidlock to bring you a bottle that doesn’t just ride along – it sticks with you. Designed to clip on and twist off your bike with ease, this is hydration without the hassle. Why You’ll Want One (or Two): No cages. No fumbling. No compromises. This bottle is made for fast, fearless riders who don’t mess around with outdated gear. Whether you’re hammering the trails, smashing your commute, or just cruisin...",
    "price": 40,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-mucoffxfidlocktwistbottle600mlbikebasesmoked-0.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle600mlbikebasesmoked-1.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle600mlbikebasesmoked-2.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle600mlbikebasesmoked-3.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle600mlbikebasesmoked-4.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle600mlbikebasesmoked-5.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle600mlbikebasesmoked-6.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle600mlbikebasesmoked-7.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle600mlbikebasesmoked-8.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0051",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "U-Lock",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "muc-off-x-fidlock-twist-bottle-600ml-bike-base-smoked-default",
        "title": "One Size",
        "price": 40,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "muc-off-x-fidlock-twist-bottle-450ml-smoked-bike-base",
    "title": "Muc-Off x Fidlock Twist Bottle 450ml - Smoked + Bike Base",
    "description": "Get ready to ditch the faff and say hello to the future of hydration. We’ve teamed up with Fidlock to bring you a bottle that doesn’t just ride along – it sticks with you. Designed to clip on and twist off your bike with ease, this is hydration without the hassle. Why You’ll Want One (or Two): No cages. No fumbling. No compromises. This bottle is made for fast, fearless riders who don’t mess around with outdated gear. Whether you’re hammering the trails, smashing your commute, or just cruisin...",
    "price": 40,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-mucoffxfidlocktwistbottle450mlsmokedbikebase-0.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle450mlsmokedbikebase-1.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle450mlsmokedbikebase-2.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle450mlsmokedbikebase-3.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle450mlsmokedbikebase-4.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle450mlsmokedbikebase-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0052",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "U-Lock",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "muc-off-x-fidlock-twist-bottle-450ml-smoked-bike-base-default",
        "title": "One Size",
        "price": 40,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "muc-off-x-fidlock-twist-bottle-450ml-bike-base-pink",
    "title": "Muc-Off x Fidlock Twist Bottle 450ml - Pink + Bike Base",
    "description": "Get ready to ditch the faff and say hello to the future of hydration. We’ve teamed up with Fidlock to bring you a bottle that doesn’t just ride along – it sticks with you. Designed to clip on and twist off your bike with ease, this is hydration without the hassle. Why You’ll Want One (or Two): No cages. No fumbling. No compromises. This bottle is made for fast, fearless riders who don’t mess around with outdated gear. Whether you’re hammering the trails, smashing your commute, or just cruisin...",
    "price": 40,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-mucoffxfidlocktwistbottle450mlbikebasepink-0.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle450mlbikebasepink-1.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle450mlbikebasepink-2.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle450mlbikebasepink-3.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle450mlbikebasepink-4.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle450mlbikebasepink-5.jpg",
      "/products/chainlinesupply-mucoffxfidlocktwistbottle450mlbikebasepink-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0053",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "U-Lock",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "muc-off-x-fidlock-twist-bottle-450ml-bike-base-pink-default",
        "title": "One Size",
        "price": 40,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "carton-of-6-cable-loops-120-1",
    "title": "Carton of 6 Cable Loops 120",
    "description": "Cable Loop is an accessory designed to provide an extra layer of protection to the bike and its components. It actually enables the use of a medium security lock, and still get a reasonably high level of security Technical Features",
    "price": 45,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-cartonof6cableloops1201-0.jpg",
      "/products/chainlinesupply-cartonof6cableloops1201-1.jpg",
      "/products/chainlinesupply-cartonof6cableloops1201-2.jpg",
      "/products/chainlinesupply-cartonof6cableloops1201-3.jpg",
      "/products/chainlinesupply-cartonof6cableloops1201-4.jpg",
      "/products/chainlinesupply-cartonof6cableloops1201-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0054",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "Cable Lock",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "carton-of-6-cable-loops-120-1-default",
        "title": "One Size",
        "price": 45,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "carton-of-6-u-lock-mounting-bracket",
    "title": "Carton of 6 U-Lock Mounting Bracket",
    "description": "This item is available for U.S dealers ONLY! A Mounting Bracket for attaching the lock to your bike's frame Fits any of our U-Locks Fits a wide spectrum of frame widths Enables endless mounting positions Features Contains",
    "price": 45,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-cartonof6ulockmountingbracket-0.jpg",
      "/products/chainlinesupply-cartonof6ulockmountingbracket-1.jpg",
      "/products/chainlinesupply-cartonof6ulockmountingbracket-2.jpg",
      "/products/chainlinesupply-cartonof6ulockmountingbracket-3.jpg",
      "/products/chainlinesupply-cartonof6ulockmountingbracket-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0055",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "U-Lock",
      "Locking": "Keyed",
      "Mounting": "With Mount"
    },
    "variants": [
      {
        "id": "carton-of-6-u-lock-mounting-bracket-default",
        "title": "One Size",
        "price": 45,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "carton-of-6-cable-loops-220",
    "title": "Carton of 6 Cable Loops 220",
    "description": "Cable Loop is an accessory designed to provide an extra layer of protection to the bike and its components. It actually enables the use of a medium security lock, and still get a reasonably high level of security Technical Features",
    "price": 60,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-cartonof6cableloops220-0.jpg",
      "/products/chainlinesupply-cartonof6cableloops220-1.jpg",
      "/products/chainlinesupply-cartonof6cableloops220-2.jpg",
      "/products/chainlinesupply-cartonof6cableloops220-3.jpg",
      "/products/chainlinesupply-cartonof6cableloops220-4.jpg",
      "/products/chainlinesupply-cartonof6cableloops220-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0056",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "Cable Lock",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "carton-of-6-cable-loops-220-default",
        "title": "One Size",
        "price": 60,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "viking-light-chain-lock-90",
    "title": "Seatylock Viking Silver 90 Patented Magnetic Bike Chain Lock with Key",
    "description": "Author: Michael Shenkerman Created On: $[published] Reviewed By: Shahaf Levavi Last Updated: $[last_updated] Built for riders who demand precision and reliability from every part on their bike.",
    "price": 65,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-vikinglightchainlock90-0.jpg",
      "/products/chainlinesupply-vikinglightchainlock90-1.jpg",
      "/products/chainlinesupply-vikinglightchainlock90-2.jpg",
      "/products/chainlinesupply-vikinglightchainlock90-3.jpg",
      "/products/chainlinesupply-vikinglightchainlock90-4.jpg",
      "/products/chainlinesupply-vikinglightchainlock90-5.jpg",
      "/products/chainlinesupply-vikinglightchainlock90-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0057",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "Chain Lock",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "viking-light-chain-lock-90-default",
        "title": "One Size",
        "price": 65,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "seatylock-trekking",
    "title": "Seatylock Trekking",
    "description": "A sleek, aerodynamic seat which quickly and conveniently turns into a great bike lock. Fast and easy to take on and off. Trekking model designed for optimal agility. Features Technical Contains Hear what our customer has to say about their Seatylock How strong is the Seatylock?",
    "price": 69,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-seatylocktrekking-0.jpg",
      "/products/chainlinesupply-seatylocktrekking-1.jpg",
      "/products/chainlinesupply-seatylocktrekking-2.jpg",
      "/products/chainlinesupply-seatylocktrekking-3.jpg",
      "/products/chainlinesupply-seatylocktrekking-4.jpg",
      "/products/chainlinesupply-seatylocktrekking-5.jpg",
      "/products/chainlinesupply-seatylocktrekking-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0058",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "Seat Lock",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "seatylock-trekking-34824280572055",
        "title": "Chameleon Black",
        "price": 69,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Chameleon Black"
      },
      {
        "id": "seatylock-trekking-34824280604823",
        "title": "Chameleon Red",
        "price": 69,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Chameleon Red"
      },
      {
        "id": "seatylock-trekking-34824280834199",
        "title": "Stripes Black",
        "price": 69,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Stripes Black"
      }
    ]
  },
  {
    "id": "seatylocks-comfort-classic-black",
    "title": "Seatylock Comfort Classic Black",
    "description": "A comfortable seat which quickly and conveniently turns into a great bike lock. Fast and easy to take on and off. Comfort model has a wider saddle, optimizing it for leisure Features Technical Contains Hear what our customer has to say about their Seatylock How strong is the Seatylock?",
    "price": 69,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-seatylockscomfortclassicblack-0.jpg",
      "/products/chainlinesupply-seatylockscomfortclassicblack-1.jpg",
      "/products/chainlinesupply-seatylockscomfortclassicblack-2.jpg",
      "/products/chainlinesupply-seatylockscomfortclassicblack-3.jpg",
      "/products/chainlinesupply-seatylockscomfortclassicblack-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0059",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "Seat Lock",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "seatylocks-comfort-classic-black-default",
        "title": "One Size",
        "price": 69,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "viking-light-chain-lock-110",
    "title": "Viking Silver 110",
    "description": "Viking Silver is the lighter-Medium-Security version in our Chain lock family. It provides a decent security level without compromising comfort Features Technical Contains",
    "price": 70,
    "categorySlug": "bike-locks",
    "images": [
      "/products/chainlinesupply-vikinglightchainlock110-0.jpg",
      "/products/chainlinesupply-vikinglightchainlock110-1.jpg",
      "/products/chainlinesupply-vikinglightchainlock110-2.jpg",
      "/products/chainlinesupply-vikinglightchainlock110-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BL-0060",
    "material": "Aluminum Alloy",
    "specs": {
      "Security": "U-Lock",
      "Locking": "Keyed",
      "Mounting": "Carry"
    },
    "variants": [
      {
        "id": "viking-light-chain-lock-110-default",
        "title": "One Size",
        "price": 70,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "saddle-bag-foam-spacer",
    "title": "Saddle Bag Foam Spacer",
    "description": "Spare foam spacer for our Saddle Bag Holster. Built for riders who demand precision and reliability from every part on their bike.",
    "price": 3.99,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-saddlebagfoamspacer-0.jpg",
      "/products/chainlinesupply-saddlebagfoamspacer-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0061",
    "material": "Liquid Formula",
    "specs": {
      "Type": "Saddle Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "saddle-bag-foam-spacer-default",
        "title": "One Size",
        "price": 3.99,
        "available": true,
        "material": "Liquid Formula",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "paracord-saddle-bag",
    "title": "Paracord - Saddle bag",
    "description": "Spare Paracord for our Saddle Bags. Comes with black and orange paracord in one pack. Built for riders who demand precision and reliability from every part on their bike.",
    "price": 5.49,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-paracordsaddlebag-0.jpg",
      "/products/chainlinesupply-paracordsaddlebag-1.jpg",
      "/products/chainlinesupply-paracordsaddlebag-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0062",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Saddle Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "paracord-saddle-bag-40844425527411",
        "title": "18L",
        "price": 5.49,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "18L"
      },
      {
        "id": "paracord-saddle-bag-40844425494643",
        "title": "14L",
        "price": 5.49,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "14L"
      },
      {
        "id": "paracord-saddle-bag-40844425560179",
        "title": "8L",
        "price": 5.49,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "8L"
      }
    ]
  },
  {
    "id": "litelok-x-pouch",
    "title": "LITELOK X-POUCH",
    "description": "Keep your LITELOK X in tip top condition and also keep any dirt and debris from your bag or panniers with our custom neoprene pouch. It’s a wetsuit for your LITELOK X1 or X3. Designed to fit snuggly around your LITELOK X, there are no zips or velcro to scratch or get in the way. The X-pouch can be used with either LITELOK X1 or LITELOK X3 & is lightweight yet robust and is also machine washable, made from high-quality 3mm neoprene. *Lock not included",
    "price": 19.99,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-litelokxpouch-0.jpg",
      "/products/chainlinesupply-litelokxpouch-1.jpg",
      "/products/chainlinesupply-litelokxpouch-2.jpg",
      "/products/chainlinesupply-litelokxpouch-3.jpg",
      "/products/chainlinesupply-litelokxpouch-4.jpg",
      "/products/chainlinesupply-litelokxpouch-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0063",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Bike Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "litelok-x-pouch-default",
        "title": "One Size",
        "price": 19.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "travel-organizers",
    "title": "Carry - Travel Organizers",
    "description": "Designed in partnership with Thule®, the Quad Lock® Travel Organizers keep everything in its place every trip, every time. Whether you're prepping for a ride, a trip, or the daily commute, your chargers, cables, and gear are right where you left them. SMART ORGANIZATION Elastic pockets grip smaller items and expand for larger ones. Internal main compartment, mesh divider, and zipped pockets give every item in your kit a dedicated spot. Found in seconds, not minutes. SECURE QUICK ACCESS Keep y...",
    "price": 31.99,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-travelorganizers-0.jpg",
      "/products/chainlinesupply-travelorganizers-1.jpg",
      "/products/chainlinesupply-travelorganizers-2.jpg",
      "/products/chainlinesupply-travelorganizers-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0064",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Bike Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "travel-organizers-47212293718187",
        "title": "Medium",
        "price": 31.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Medium"
      },
      {
        "id": "travel-organizers-47212293750955",
        "title": "Large",
        "price": 37.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Large"
      }
    ]
  },
  {
    "id": "city-carry-handle",
    "title": "City Carry Handle",
    "description": "Keep your bike by your side with our City Strap. Tough Hypalon straps allow you to carry your folded bike while stowed away, and stay out of harms away when you're on the move. Includes shoulder strap to help carrying comfort.",
    "price": 33.99,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-citycarryhandle-0.jpg",
      "/products/chainlinesupply-citycarryhandle-1.jpg",
      "/products/chainlinesupply-citycarryhandle-2.jpg",
      "/products/chainlinesupply-citycarryhandle-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0065",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Bike Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "city-carry-handle-default",
        "title": "One Size",
        "price": 33.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "stem-bag",
    "title": "Stem Bag (1.1 Litres)",
    "description": "The Restrap stem bag gives you even more storage. Ideally designed for food, or even a water bottle, our stem bag will keep your supplies safe and dry. Easy draw string closure means you can access its contents on the go, whilst its adjustable Velcro and fork support fits any bike. Hand made in our Yorkshire workshop, all bags are finished with the classic Restrap label, made from vegan-friendly PU.Weight - 82gCapacity - 1.1L",
    "price": 35.99,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-stembag-0.jpg",
      "/products/chainlinesupply-stembag-1.jpg",
      "/products/chainlinesupply-stembag-2.jpg",
      "/products/chainlinesupply-stembag-3.jpg",
      "/products/chainlinesupply-stembag-4.jpg",
      "/products/chainlinesupply-stembag-5.jpg",
      "/products/chainlinesupply-stembag-6.jpg",
      "/products/chainlinesupply-stembag-7.jpg",
      "/products/chainlinesupply-stembag-8.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0066",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Bike Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "stem-bag-default",
        "title": "One Size",
        "price": 35.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "mattone-web-seat-pack",
    "title": "Mattone WEB Seat Pack",
    "description": "The most adaptable and affordable addition to our Mattone seat pack lineup, the Mattone Web is designed to mount securely and deploy quickly: whether that’s to stash a found object during a ride or to grab the right tool to handle an unexpected repair. The Mattone Web features semi-elasticized mesh gussets, with just the right amount of stretch, encased by a 360-degree ripstop nylon chassis. It dynamically adapts internal volume to its contents via a high-tension Hypalon BOA closure system, e...",
    "price": 36,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-mattonewebseatpack-0.jpg",
      "/products/chainlinesupply-mattonewebseatpack-1.jpg",
      "/products/chainlinesupply-mattonewebseatpack-2.jpg",
      "/products/chainlinesupply-mattonewebseatpack-3.jpg",
      "/products/chainlinesupply-mattonewebseatpack-4.jpg",
      "/products/chainlinesupply-mattonewebseatpack-5.jpg",
      "/products/chainlinesupply-mattonewebseatpack-6.jpg",
      "/products/chainlinesupply-mattonewebseatpack-7.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0067",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Saddle Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "mattone-web-seat-pack-default",
        "title": "One Size",
        "price": 36,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "tool-pouch",
    "title": "Tool Pouch (0.6 Litres)",
    "description": "The Tool Pouch is ideal for carrying tubes, tools and spares during all kinds of riding, from road rides to mountain biking. Made with hardwearing 1000D textured nylon outer, this pouch is tough against grit and grime. The foam cushioning helps protect your tools and an internal storage sleeve is perfect for smaller items. The adjustable velcro flap ensures that the pouch fits well, whether it's packed to the brim or lightly loaded and includes reflective detailing to aid visibility...",
    "price": 36.99,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-toolpouch-0.jpg",
      "/products/chainlinesupply-toolpouch-1.jpg",
      "/products/chainlinesupply-toolpouch-2.jpg",
      "/products/chainlinesupply-toolpouch-3.jpg",
      "/products/chainlinesupply-toolpouch-4.jpg",
      "/products/chainlinesupply-toolpouch-5.jpg",
      "/products/chainlinesupply-toolpouch-6.jpg",
      "/products/chainlinesupply-toolpouch-7.jpg",
      "/products/chainlinesupply-toolpouch-8.jpg",
      "/products/chainlinesupply-toolpouch-9.jpg",
      "/products/chainlinesupply-toolpouch-10.jpg",
      "/products/chainlinesupply-toolpouch-11.jpg",
      "/products/chainlinesupply-toolpouch-12.jpg",
      "/products/chainlinesupply-toolpouch-13.jpg",
      "/products/chainlinesupply-toolpouch-14.jpg",
      "/products/chainlinesupply-toolpouch-15.jpg",
      "/products/chainlinesupply-toolpouch-16.jpg",
      "/products/chainlinesupply-toolpouch-17.jpg",
      "/products/chainlinesupply-toolpouch-18.jpg",
      "/products/chainlinesupply-toolpouch-19.jpg",
      "/products/chainlinesupply-toolpouch-20.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0068",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Bike Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "tool-pouch-40774375768179",
        "title": "Black",
        "price": 36.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Black"
      },
      {
        "id": "tool-pouch-40774375800947",
        "title": "Olive",
        "price": 36.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Olive"
      },
      {
        "id": "tool-pouch-40774375833715",
        "title": "Orange",
        "price": 36.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Orange"
      }
    ]
  },
  {
    "id": "tool-roll",
    "title": "Tool Roll",
    "description": "Don’t let mechanicals spoil your ride. Carry your tools and spares with ease in the Restrap tool roll. Made from tough Hypalon, the roll contains four tool slots and an internal strap for any size tube. Spacious yet small, it accommodates a multitool, tyre levers, CO2 cartridges, as well as containing a spare pouch for chain links and other parts. Attach to your saddle rails with an easy-to-use strap, or slip inside your jersey pocket. Hand made in our Yorkshire workshop, all bags ar...",
    "price": 36.99,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-toolroll-0.jpg",
      "/products/chainlinesupply-toolroll-1.jpg",
      "/products/chainlinesupply-toolroll-2.jpg",
      "/products/chainlinesupply-toolroll-3.jpg",
      "/products/chainlinesupply-toolroll-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0069",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Tool Roll",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "tool-roll-default",
        "title": "One Size",
        "price": 36.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "rear-top-tube-bag",
    "title": "Rear Top Tube Bag (0.8 Litre)",
    "description": "The Rear Top Tube Bag is the perfect add-on to maximise storage on your bike when frame space is limited, all other attachment points have been used or you want to organise tools, spares, food or other accessories into a separate compartment.A simple zip closure allows for easy one-handed access. Hypalon MOLLE accents on the base and rear of the bag each provide two placements for the double sided velcro straps, allowing you to tailor the bag to be ideal for your set up.Handmade in our Yorksh...",
    "price": 39.99,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-reartoptubebag-0.jpg",
      "/products/chainlinesupply-reartoptubebag-1.jpg",
      "/products/chainlinesupply-reartoptubebag-2.jpg",
      "/products/chainlinesupply-reartoptubebag-3.jpg",
      "/products/chainlinesupply-reartoptubebag-4.jpg",
      "/products/chainlinesupply-reartoptubebag-5.jpg",
      "/products/chainlinesupply-reartoptubebag-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0070",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Top Tube Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "rear-top-tube-bag-default",
        "title": "One Size",
        "price": 39.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "city-stem-bag",
    "title": "City Stem Bag (1 Litre)",
    "description": "The 1 Litre City Stem Bag fits any folding bicycle. Made from tough waterproof fabrics, it provides a simple solution for carrying a water bottle, snacks or other accessories. The bag moves with the stem and does not impact the folding mechanism of the bike. Hand made in our Yorkshire workshop, all bags are finished with the classic Restrap label, made from vegan-friendly PU.Weight - 96gCapacity - 1L",
    "price": 39.99,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-citystembag-0.jpg",
      "/products/chainlinesupply-citystembag-1.jpg",
      "/products/chainlinesupply-citystembag-2.jpg",
      "/products/chainlinesupply-citystembag-3.jpg",
      "/products/chainlinesupply-citystembag-4.jpg",
      "/products/chainlinesupply-citystembag-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0071",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Bike Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "city-stem-bag-32129835991155",
        "title": "Black",
        "price": 39.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Black"
      }
    ]
  },
  {
    "id": "carry-cage",
    "title": "Carry Cage",
    "description": "The Carry Cage is a secure and versatile carrying solution that allows you to easily expand your horizons, whether you’re bikepacking, touring or just exploring.Working in perfect harmony with Restrap Fork Bags or Fast Straps, the Carry Cage accommodates a huge range of cargo from extra water bottles to camping equipment. Three adjustable mounting points allow the cage to be mounted in a variety of positions on the bike.The Carry Cage is made from laser cut aluminium and finished with a black...",
    "price": 39.99,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-carrycage-0.jpg",
      "/products/chainlinesupply-carrycage-1.jpg",
      "/products/chainlinesupply-carrycage-2.jpg",
      "/products/chainlinesupply-carrycage-3.jpg",
      "/products/chainlinesupply-carrycage-4.jpg",
      "/products/chainlinesupply-carrycage-5.jpg",
      "/products/chainlinesupply-carrycage-6.jpg",
      "/products/chainlinesupply-carrycage-7.jpg",
      "/products/chainlinesupply-carrycage-8.jpg",
      "/products/chainlinesupply-carrycage-9.jpg",
      "/products/chainlinesupply-carrycage-10.jpg",
      "/products/chainlinesupply-carrycage-11.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0072",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Bike Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "carry-cage-default",
        "title": "One Size",
        "price": 39.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "saddle-pack-medium",
    "title": "Saddle Pack - Medium",
    "description": "The Muc-Off Saddle Pack is your ultimate riding companion, for the trail or the road. Built from tough, weather-proof materials, this pack laughs in the face of grim conditions. Mud, rain, rough vibes? Bring it on. Your essentials stay locked down, dry, and ready for action no matter what the ride throws at you. With a Fitgo dial system, mounting the pack to your saddle rails is effortless. Simply strap it, dial it, and you’re ready to rip. Inside, there’s enough space to stash your ride-or-d...",
    "price": 40,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-saddlepackmedium-0.jpg",
      "/products/chainlinesupply-saddlepackmedium-1.jpg",
      "/products/chainlinesupply-saddlepackmedium-2.jpg",
      "/products/chainlinesupply-saddlepackmedium-3.jpg",
      "/products/chainlinesupply-saddlepackmedium-4.jpg",
      "/products/chainlinesupply-saddlepackmedium-5.jpg",
      "/products/chainlinesupply-saddlepackmedium-6.jpg",
      "/products/chainlinesupply-saddlepackmedium-7.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0073",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Saddle Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "saddle-pack-medium-default",
        "title": "One Size",
        "price": 40,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "top-tube-bag",
    "title": "Top Tube Bag (0.8 Litres)",
    "description": "Whether you're out for an hour or on a multi-day tour, the Restrap top tube bag is perfectly designed to keep your tools and snacks within reach. Made from 100% waterproof textured nylon and with a tough YKK zip, it will withstand whatever your ride throws at it. The headset fitting is designed to work with all headsets, including bikes with a low stack height. Hand made in our Yorkshire workshop, all bags are finished with the classic Restrap label, made from vegan-friendly PU. Wei...",
    "price": 41.99,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-toptubebag-0.jpg",
      "/products/chainlinesupply-toptubebag-1.jpg",
      "/products/chainlinesupply-toptubebag-2.jpg",
      "/products/chainlinesupply-toptubebag-3.jpg",
      "/products/chainlinesupply-toptubebag-4.jpg",
      "/products/chainlinesupply-toptubebag-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0074",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Top Tube Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "top-tube-bag-default",
        "title": "One Size",
        "price": 41.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "bolt-on-top-tube-bag",
    "title": "Bolt-on Top Tube Bag (0.8 Litres)",
    "description": "Whether you're out for an hour, commuting, or on a multi-day tour, the Restrap Bolt-on Top Tube Bag is perfectly designed to keep your tools and snacks within reach. Made from 100% waterproof textured nylon and with a tough YKK zip, it will withstand whatever your ride throws at it. The headset fitting is designed to work with all headsets, including bikes with a low stack height. Whilst the sturdy plastic base has reinforced holes to allow it to fix onto the top tube bolt bosses, e...",
    "price": 44.99,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-boltontoptubebag-0.jpg",
      "/products/chainlinesupply-boltontoptubebag-1.jpg",
      "/products/chainlinesupply-boltontoptubebag-2.jpg",
      "/products/chainlinesupply-boltontoptubebag-3.jpg",
      "/products/chainlinesupply-boltontoptubebag-4.jpg",
      "/products/chainlinesupply-boltontoptubebag-5.jpg",
      "/products/chainlinesupply-boltontoptubebag-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0075",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Top Tube Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "bolt-on-top-tube-bag-default",
        "title": "One Size",
        "price": 44.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "mattone-seat-pack",
    "title": "Mattone Seat Pack",
    "description": "Seat bag users fall into two categories: Seat roll aficionados and seat bag users. Traditionally, seat bags have been simple open spaces that allowed content to jangle about, making noise and rubbing against each other. Often times a spare tube was pulled out of a seat bag to reveal it was more full of holes than the tube being replaced due to friction against a house key or multi-tool. With Mattone, we designed a small pocket to keep multi-tools and tubes separated from each other. The uniqu...",
    "price": 50,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-mattoneseatpack-0.jpg",
      "/products/chainlinesupply-mattoneseatpack-1.jpg",
      "/products/chainlinesupply-mattoneseatpack-2.jpg",
      "/products/chainlinesupply-mattoneseatpack-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0076",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Saddle Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "mattone-seat-pack-default",
        "title": "One Size",
        "price": 50,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "race-stem-bag",
    "title": "Race Stem Bag (1.1 Litres)",
    "description": "The Adventure Race Stem Bag offers a highly adjustable and accessible storage solution for nutrition, tech, clothing and more. Multiple Hypalon MOLLE mounts and double sided velcro loops deliver a huge array of mounting possibilities. Our innovative, single pull drawcord closure, allows for effortless one-handed access into the bag when on the move. One upward pull on the Hypalon tab or shock cord opens or closes the bag respectively, whilst the internal stiffener aids easy access and helps t...",
    "price": 56.99,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-racestembag-0.jpg",
      "/products/chainlinesupply-racestembag-1.jpg",
      "/products/chainlinesupply-racestembag-2.jpg",
      "/products/chainlinesupply-racestembag-3.jpg",
      "/products/chainlinesupply-racestembag-4.jpg",
      "/products/chainlinesupply-racestembag-5.jpg",
      "/products/chainlinesupply-racestembag-6.jpg",
      "/products/chainlinesupply-racestembag-7.jpg",
      "/products/chainlinesupply-racestembag-8.jpg",
      "/products/chainlinesupply-racestembag-9.jpg",
      "/products/chainlinesupply-racestembag-10.jpg",
      "/products/chainlinesupply-racestembag-11.jpg",
      "/products/chainlinesupply-racestembag-12.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0077",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Bike Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "race-stem-bag-default",
        "title": "One Size",
        "price": 56.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "aero-race-top-tube-bag",
    "title": "Aero Race Top Tube Bag (0.6 Litres)",
    "description": "The Restrap Aero Race Top Tube Bag is a classic example of less is more. We originally designed our top tube bags for bikepacking; and sized them accordingly. There are times though – especially with the growth of one-day gravel racing – that riders want the accessibility and convenience of a TT mounted bag, but don’t want the bulk or aerodynamic disadvantage of a larger bag. In steps the Aero Race Top Tube Bag. Designed to have plenty of capacity for enough gels to see you between ...",
    "price": 59.99,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-aeroracetoptubebag-0.jpg",
      "/products/chainlinesupply-aeroracetoptubebag-1.jpg",
      "/products/chainlinesupply-aeroracetoptubebag-2.jpg",
      "/products/chainlinesupply-aeroracetoptubebag-3.jpg",
      "/products/chainlinesupply-aeroracetoptubebag-4.jpg",
      "/products/chainlinesupply-aeroracetoptubebag-5.jpg",
      "/products/chainlinesupply-aeroracetoptubebag-6.jpg",
      "/products/chainlinesupply-aeroracetoptubebag-7.jpg",
      "/products/chainlinesupply-aeroracetoptubebag-8.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0078",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Top Tube Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "aero-race-top-tube-bag-default",
        "title": "One Size",
        "price": 59.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "race-top-tube-bag-short",
    "title": "Race Top Tube Bag - Short (1.2 Litres)",
    "description": "Durable and lightweight, the Race Top Tube Bag is designed with ultra-distance racing and audaxing in mind. A TPX technical waterproof outer and YKK aquaguard zip keeps inclement weather at bay, whilst reflective detailing boosts visibility and safety when riding through the night. Built to be practical and functional, the bag is held firmly in place with an adjustable MOLLE hypalon fitting combined with one of our Fast Straps, which allows the bag to function seamlessly with all Rest...",
    "price": 59.99,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-racetoptubebagshort-0.jpg",
      "/products/chainlinesupply-racetoptubebagshort-1.jpg",
      "/products/chainlinesupply-racetoptubebagshort-2.jpg",
      "/products/chainlinesupply-racetoptubebagshort-3.jpg",
      "/products/chainlinesupply-racetoptubebagshort-4.jpg",
      "/products/chainlinesupply-racetoptubebagshort-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0079",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Top Tube Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "race-top-tube-bag-short-default",
        "title": "One Size",
        "price": 59.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "switch-pannier-5-litres",
    "title": "Switch Pannier (5 Litres)",
    "description": "Designed for adventure, convenient for the commute, our Restrap Switch Pannier is the perfect partner for those who like to carry more, or simply prefer a pannier system to bikepacking bags. They are also ideal for smaller bikes with less clearance for saddle and bar bags. Simply attach to your fork bosses or any compatible rack. The Restrap Switch Pannier combines durable, waterproof external fabrics to create an extremely hardwearing, easy to clean outer. Paired with a fully seam-...",
    "price": 64.99,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-switchpannier5litres-0.jpg",
      "/products/chainlinesupply-switchpannier5litres-1.jpg",
      "/products/chainlinesupply-switchpannier5litres-2.jpg",
      "/products/chainlinesupply-switchpannier5litres-3.jpg",
      "/products/chainlinesupply-switchpannier5litres-4.jpg",
      "/products/chainlinesupply-switchpannier5litres-5.jpg",
      "/products/chainlinesupply-switchpannier5litres-6.jpg",
      "/products/chainlinesupply-switchpannier5litres-7.jpg",
      "/products/chainlinesupply-switchpannier5litres-8.jpg",
      "/products/chainlinesupply-switchpannier5litres-9.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0080",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Pannier",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "switch-pannier-5-litres-default",
        "title": "One Size",
        "price": 64.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "saddle-pack-2-5l",
    "title": "Saddle Pack (2.5 Litres)",
    "description": "Ride further, carry more. Our Saddle Pack is perfect for the rider who likes to journey just that little bit longer. We all know that increased distances require more contingencies, especially during inclement weather. Extra layers and spare gloves all take up room. The Saddle Pack is designed to carry those long ride essentials more efficiently than ever. The Saddle Pack is constructed from a combination of three fabrics: The same 1000D textured nylon seen across our bikepacking ra...",
    "price": 67.99,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-saddlepack25l-0.jpg",
      "/products/chainlinesupply-saddlepack25l-1.jpg",
      "/products/chainlinesupply-saddlepack25l-2.jpg",
      "/products/chainlinesupply-saddlepack25l-3.jpg",
      "/products/chainlinesupply-saddlepack25l-4.jpg",
      "/products/chainlinesupply-saddlepack25l-5.jpg",
      "/products/chainlinesupply-saddlepack25l-6.jpg",
      "/products/chainlinesupply-saddlepack25l-7.jpg",
      "/products/chainlinesupply-saddlepack25l-8.jpg",
      "/products/chainlinesupply-saddlepack25l-9.jpg",
      "/products/chainlinesupply-saddlepack25l-10.jpg",
      "/products/chainlinesupply-saddlepack25l-11.jpg",
      "/products/chainlinesupply-saddlepack25l-12.jpg",
      "/products/chainlinesupply-saddlepack25l-13.jpg",
      "/products/chainlinesupply-saddlepack25l-14.jpg",
      "/products/chainlinesupply-saddlepack25l-15.jpg",
      "/products/chainlinesupply-saddlepack25l-16.jpg",
      "/products/chainlinesupply-saddlepack25l-17.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0081",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Saddle Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "saddle-pack-2-5l-54995825852795",
        "title": "Black",
        "price": 67.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Black"
      },
      {
        "id": "saddle-pack-2-5l-54995825885563",
        "title": "Olive",
        "price": 67.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Olive"
      },
      {
        "id": "saddle-pack-2-5l-54995825918331",
        "title": "Orange",
        "price": 67.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Orange"
      }
    ]
  },
  {
    "id": "frame-bag-small",
    "title": "Frame bag - Small (2.5 Litres)",
    "description": "Our frame bags allow you to easily increase the load you carry for comfortable bike packing and touring. With no mounts or screws, the bags come in three different sizes to suit any frame. With YKK zips, textured nylon outer and TPX fabrics, our frame bags are tough, durable and versatile. Rubberised strapping provides extra grip to the frame and reflective paracord zip pulls give additional security. Inner mesh pockets keep you organised whilst on the road and the medium and large ...",
    "price": 67.99,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-framebagsmall-0.jpg",
      "/products/chainlinesupply-framebagsmall-1.jpg",
      "/products/chainlinesupply-framebagsmall-2.jpg",
      "/products/chainlinesupply-framebagsmall-3.jpg",
      "/products/chainlinesupply-framebagsmall-4.jpg",
      "/products/chainlinesupply-framebagsmall-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0082",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Frame Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "frame-bag-small-default",
        "title": "One Size",
        "price": 67.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "city-sling-2l-stone",
    "title": "City Sling | 2L | Stone",
    "description": "City Sling | 2L | Stone. Premium cycling bags & storage from Chainline Supply. Engineered for road, gravel, and commuter rides with precision fit and ride-ready durability.",
    "price": 69.95,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-citysling2lstone-0.jpg",
      "/products/chainlinesupply-citysling2lstone-1.jpg",
      "/products/chainlinesupply-citysling2lstone-2.jpg",
      "/products/chainlinesupply-citysling2lstone-3.jpg",
      "/products/chainlinesupply-citysling2lstone-4.jpg",
      "/products/chainlinesupply-citysling2lstone-5.jpg",
      "/products/chainlinesupply-citysling2lstone-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0083",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Waist Pack",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "city-sling-2l-stone-43270866534477",
        "title": "2L / Stone",
        "price": 69.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "2L / Stone"
      }
    ]
  },
  {
    "id": "city-sling-2l-moon",
    "title": "City Sling | 2L | Moon",
    "description": "City Sling | 2L | Moon. Premium cycling bags & storage from Chainline Supply. Engineered for road, gravel, and commuter rides with precision fit and ride-ready durability.",
    "price": 69.95,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-citysling2lmoon-0.jpg",
      "/products/chainlinesupply-citysling2lmoon-1.jpg",
      "/products/chainlinesupply-citysling2lmoon-2.jpg",
      "/products/chainlinesupply-citysling2lmoon-3.jpg",
      "/products/chainlinesupply-citysling2lmoon-4.jpg",
      "/products/chainlinesupply-citysling2lmoon-5.jpg",
      "/products/chainlinesupply-citysling2lmoon-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0084",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Waist Pack",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "city-sling-2l-moon-43270864535629",
        "title": "2L / Moon",
        "price": 69.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "2L / Moon"
      }
    ]
  },
  {
    "id": "city-sling-2l-lapis",
    "title": "City Sling | 2L | Lapis",
    "description": "City Sling | 2L | Lapis. Premium cycling bags & storage from Chainline Supply. Engineered for road, gravel, and commuter rides with precision fit and ride-ready durability.",
    "price": 69.95,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-citysling2llapis-0.jpg",
      "/products/chainlinesupply-citysling2llapis-1.jpg",
      "/products/chainlinesupply-citysling2llapis-2.jpg",
      "/products/chainlinesupply-citysling2llapis-3.jpg",
      "/products/chainlinesupply-citysling2llapis-4.jpg",
      "/products/chainlinesupply-citysling2llapis-5.jpg",
      "/products/chainlinesupply-citysling2llapis-6.jpg",
      "/products/chainlinesupply-citysling2llapis-7.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0085",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Waist Pack",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "city-sling-2l-lapis-43270862143565",
        "title": "2L / Lapis",
        "price": 69.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "2L / Lapis"
      }
    ]
  },
  {
    "id": "city-sling-2l-eclipse",
    "title": "City Sling | 2L | Eclipse",
    "description": "City Sling | 2L | Eclipse. Premium cycling bags & storage from Chainline Supply. Engineered for road, gravel, and commuter rides with precision fit and ride-ready durability.",
    "price": 69.95,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-citysling2leclipse-0.jpg",
      "/products/chainlinesupply-citysling2leclipse-1.jpg",
      "/products/chainlinesupply-citysling2leclipse-2.jpg",
      "/products/chainlinesupply-citysling2leclipse-3.jpg",
      "/products/chainlinesupply-citysling2leclipse-4.jpg",
      "/products/chainlinesupply-citysling2leclipse-5.jpg",
      "/products/chainlinesupply-citysling2leclipse-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0086",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Waist Pack",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "city-sling-2l-eclipse-43258719371341",
        "title": "2L / Eclipse",
        "price": 69.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "2L / Eclipse"
      }
    ]
  },
  {
    "id": "city-sling-2l-cypress",
    "title": "City Sling | 2L | Cypress",
    "description": "City Sling | 2L | Cypress. Premium cycling bags & storage from Chainline Supply. Engineered for road, gravel, and commuter rides with precision fit and ride-ready durability.",
    "price": 69.95,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-citysling2lcypress-0.jpg",
      "/products/chainlinesupply-citysling2lcypress-1.jpg",
      "/products/chainlinesupply-citysling2lcypress-2.jpg",
      "/products/chainlinesupply-citysling2lcypress-3.jpg",
      "/products/chainlinesupply-citysling2lcypress-4.jpg",
      "/products/chainlinesupply-citysling2lcypress-5.jpg",
      "/products/chainlinesupply-citysling2lcypress-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0087",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Waist Pack",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "city-sling-2l-cypress-43258715013197",
        "title": "2L / Cypress",
        "price": 69.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "2L / Cypress"
      }
    ]
  },
  {
    "id": "city-sling-2l-black",
    "title": "City Sling | 2L | Black",
    "description": "City Sling | 2L | Black. Premium cycling bags & storage from Chainline Supply. Engineered for road, gravel, and commuter rides with precision fit and ride-ready durability.",
    "price": 69.95,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-citysling2lblack-0.jpg",
      "/products/chainlinesupply-citysling2lblack-1.jpg",
      "/products/chainlinesupply-citysling2lblack-2.jpg",
      "/products/chainlinesupply-citysling2lblack-3.jpg",
      "/products/chainlinesupply-citysling2lblack-4.jpg",
      "/products/chainlinesupply-citysling2lblack-5.jpg",
      "/products/chainlinesupply-citysling2lblack-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0088",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Waist Pack",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "city-sling-2l-black-43258707804237",
        "title": "2L / Black",
        "price": 69.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "2L / Black"
      }
    ]
  },
  {
    "id": "city-sling",
    "title": "City Sling",
    "description": "The City Sling 2L is designed for moments when you want to move freely and carry only what matters most. Its compact, low-profile shape sits close to the body, making it ideal for walking, transit, and fast transitions throughout the day.Inside, smart internal organization keeps small essentials separated and easy to find, while exterior access points make grabbing your phone or keys effortless. Custom aluminum hardware allows quick strap adjustment on the fly, and a discreet magnetic back po...",
    "price": 69.95,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-citysling-0.jpg",
      "/products/chainlinesupply-citysling-1.jpg",
      "/products/chainlinesupply-citysling-2.jpg",
      "/products/chainlinesupply-citysling-3.jpg",
      "/products/chainlinesupply-citysling-4.jpg",
      "/products/chainlinesupply-citysling-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0089",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Waist Pack",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "city-sling-default",
        "title": "One Size",
        "price": 69.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "race-top-tube-bag",
    "title": "Race Top Tube Bag (1.5 Litres)",
    "description": "Durable and lightweight, the Adventure Race Top Tube Bag is designed with ultra-distance racing and audaxing in mind. A TPX technical waterproof outer and YKK aquaguard two-way zip keeps inclement weather at bay, whilst reflective detailing boosts visibility and safety when riding through the night. Built to be practical and functional, the bag is held firmly in place with a rubberised velcro strap and an adjustable MOLLE hypalon fitting, which allows the bag to function seamlessly w...",
    "price": 69.99,
    "categorySlug": "bike-bags",
    "images": [
      "/products/chainlinesupply-racetoptubebag-0.jpg",
      "/products/chainlinesupply-racetoptubebag-1.jpg",
      "/products/chainlinesupply-racetoptubebag-2.jpg",
      "/products/chainlinesupply-racetoptubebag-3.jpg",
      "/products/chainlinesupply-racetoptubebag-4.jpg",
      "/products/chainlinesupply-racetoptubebag-5.jpg",
      "/products/chainlinesupply-racetoptubebag-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-BB-0090",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Top Tube Bag",
      "Mounting": "Strap-On",
      "Waterproof": "Weather-Resistant"
    },
    "variants": [
      {
        "id": "race-top-tube-bag-default",
        "title": "One Size",
        "price": 69.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "tyre-levers-1",
    "title": "Tyre Levers",
    "description": "Never leave home without tyre levers! The most understated tool you'll need in an emergency. Constructed from black nylon and supplied as a set of two, our Tyre Levers clip together and fit perfectly into our Tool Bottle!",
    "price": 4.99,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-tyrelevers1-0.jpg",
      "/products/chainlinesupply-tyrelevers1-1.jpg",
      "/products/chainlinesupply-tyrelevers1-2.jpg",
      "/products/chainlinesupply-tyrelevers1-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0091",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Bike Tool",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "tyre-levers-1-default",
        "title": "One Size",
        "price": 4.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "airhose-for-airmach-electric-mini-inflator",
    "title": "AirHose for AirMach Electric Mini Inflator",
    "description": "AirHose is tailored to increase the inflation capabilities of your AirMach Electric Mini Inflator, specially crafted for tighter tyre/tube valve fittings and ideal for TPU inner tubes equipped with TPU valves. Say goodbye to the worry of about overheating TPU tubes with TPU valves during inflation, as this extension hose provides protection against potential heat-induced damage. It’s compatible with Presta and Schrader valves.",
    "price": 5,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-airhoseforairmachelectricminiinflator-0.jpg",
      "/products/chainlinesupply-airhoseforairmachelectricminiinflator-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0092",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Electric Pump",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "airhose-for-airmach-electric-mini-inflator-default",
        "title": "One Size",
        "price": 5,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "rim-stix-tyre-lever",
    "title": "Rim Stix Tyre Lever",
    "description": "We all need maximum leverage, right? Muc-Off Rim Stix are the perfect tool for quick, safe and easy tyre removal with no danger of damaging rims or pinching tubes, even with the hardest to remove tyres! Constructed from high-strength materials to be sturdy and grippy making even the toughest of tyre removals painless with no danger of it snapping in two and leaving you stranded in the hills. The tip is engineered with the perfect scoop angle and an added recess underneath ensures fast and faf...",
    "price": 5.49,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-rimstixtyrelever-0.jpg",
      "/products/chainlinesupply-rimstixtyrelever-1.jpg",
      "/products/chainlinesupply-rimstixtyrelever-2.jpg",
      "/products/chainlinesupply-rimstixtyrelever-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0093",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Bike Tool",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "rim-stix-tyre-lever-31821446578274",
        "title": "Black ( 2x included )",
        "price": 5.49,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Black ( 2x included )"
      },
      {
        "id": "rim-stix-tyre-lever-31821412991074",
        "title": "Pink ( 2x included )",
        "price": 5.49,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "Pink ( 2x included )"
      },
      {
        "id": "rim-stix-tyre-lever-31821412958306",
        "title": "Green ( 2x included )",
        "price": 5.49,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "Green ( 2x included )"
      }
    ]
  },
  {
    "id": "axle-handle-multi-tool-replacement-parts",
    "title": "Axle Handle Multi-tool Replacement Parts",
    "description": "Replacement parts for the Axle Handle Multi-tool Made in the USA Patent and trademark information Built for riders who demand precision and reliability from every part on their bike.",
    "price": 5.95,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-axlehandlemultitoolreplacementparts-0.jpg",
      "/products/chainlinesupply-axlehandlemultitoolreplacementparts-1.jpg",
      "/products/chainlinesupply-axlehandlemultitoolreplacementparts-2.jpg",
      "/products/chainlinesupply-axlehandlemultitoolreplacementparts-3.jpg",
      "/products/chainlinesupply-axlehandlemultitoolreplacementparts-4.jpg",
      "/products/chainlinesupply-axlehandlemultitoolreplacementparts-5.jpg",
      "/products/chainlinesupply-axlehandlemultitoolreplacementparts-6.jpg",
      "/products/chainlinesupply-axlehandlemultitoolreplacementparts-7.jpg",
      "/products/chainlinesupply-axlehandlemultitoolreplacementparts-8.jpg",
      "/products/chainlinesupply-axlehandlemultitoolreplacementparts-9.jpg",
      "/products/chainlinesupply-axlehandlemultitoolreplacementparts-10.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0094",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Multi-Tool",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "axle-handle-multi-tool-replacement-parts-39608251482147",
        "title": "Axle Handle Multi-tool / Axle Receiver",
        "price": 5.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Axle Handle Multi-tool / Axle Receiver"
      },
      {
        "id": "axle-handle-multi-tool-replacement-parts-39608251514915",
        "title": "Axle Handle Multi-tool / Hex Bit Set",
        "price": 10.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Axle Handle Multi-tool / Hex Bit Set"
      },
      {
        "id": "axle-handle-multi-tool-replacement-parts-39608251547683",
        "title": "Axle Handle Multi-tool / 2 MM/4 MM HEX BIT",
        "price": 3.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Axle Handle Multi-tool / 2 MM/4 MM HEX BIT"
      },
      {
        "id": "axle-handle-multi-tool-replacement-parts-39608251580451",
        "title": "Axle Handle Multi-tool / 3 MM/2.5 MM HEX BIT",
        "price": 3.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Axle Handle Multi-tool / 3 MM/2.5 MM HEX BIT"
      }
    ]
  },
  {
    "id": "ultimate-tubeless-sealant",
    "title": "Ultimate Tubeless Sealant",
    "description": "The original sealant formulation, released 2.5 years ago, was designed primarily for effective puncture sealing by maximizing the surface area of the liquid latex for enhanced performance. Pro racers valued its convenience, as they frequently changed tires based on race conditions and could easily pour in fresh sealant without needing to inject it through the valve. However, we heard two main concerns from more casual cyclists—it dried out quickly when not in use, and its composition of the l...",
    "price": 6,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-ultimatetubelesssealant-0.jpg",
      "/products/chainlinesupply-ultimatetubelesssealant-1.jpg",
      "/products/chainlinesupply-ultimatetubelesssealant-2.jpg",
      "/products/chainlinesupply-ultimatetubelesssealant-3.jpg",
      "/products/chainlinesupply-ultimatetubelesssealant-4.jpg",
      "/products/chainlinesupply-ultimatetubelesssealant-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0095",
    "material": "Liquid Formula",
    "specs": {
      "Type": "Bike Tool",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "ultimate-tubeless-sealant-51983936848243",
        "title": "65ML",
        "price": 6,
        "available": true,
        "material": "Liquid Formula",
        "size": "65ML"
      },
      {
        "id": "ultimate-tubeless-sealant-51983936815475",
        "title": "500ML",
        "price": 24,
        "available": true,
        "material": "Liquid Formula",
        "size": "500ML"
      },
      {
        "id": "ultimate-tubeless-sealant-51983936782707",
        "title": "1L",
        "price": 42,
        "available": true,
        "material": "Liquid Formula",
        "size": "1L"
      },
      {
        "id": "ultimate-tubeless-sealant-51983936881011",
        "title": "65ML (12 Pack)",
        "price": 69,
        "available": true,
        "material": "Liquid Formula",
        "size": "65ML (12 Pack)"
      }
    ]
  },
  {
    "id": "road-gravel-tubeless-sealant",
    "title": "Road & Gravel Tubeless Sealant",
    "description": "Introducing our Tubeless Sealant for Road and Gravel - A high-performance sealant that keeps you pumped whatever the road or trail throws at you. Formulated from advanced synthetic latex and a matrix of biodegradable sealing particles, it seals holes up to 7mm. Plus, it’s completely non-toxic and allergy-free, so your only worry will be smashing that KOM. Application is as simple as squeezing it through your Presta valve or adding it straight into the tyre, and thanks to our advanced polymer ...",
    "price": 6,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-roadgraveltubelesssealant-0.jpg",
      "/products/chainlinesupply-roadgraveltubelesssealant-1.jpg",
      "/products/chainlinesupply-roadgraveltubelesssealant-2.jpg",
      "/products/chainlinesupply-roadgraveltubelesssealant-3.jpg",
      "/products/chainlinesupply-roadgraveltubelesssealant-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0096",
    "material": "Liquid Formula",
    "specs": {
      "Type": "Bike Tool",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "road-gravel-tubeless-sealant-41239643127906",
        "title": "80ml Sealant",
        "price": 6,
        "available": true,
        "material": "Liquid Formula",
        "size": "80ml Sealant"
      },
      {
        "id": "road-gravel-tubeless-sealant-41239643160674",
        "title": "140ml Sealant",
        "price": 10,
        "available": false,
        "material": "Liquid Formula",
        "size": "140ml Sealant"
      },
      {
        "id": "road-gravel-tubeless-sealant-41239643193442",
        "title": "500ml Sealant",
        "price": 20,
        "available": true,
        "material": "Liquid Formula",
        "size": "500ml Sealant"
      },
      {
        "id": "road-gravel-tubeless-sealant-41239643226210",
        "title": "1L Sealant",
        "price": 34,
        "available": true,
        "material": "Liquid Formula",
        "size": "1L Sealant"
      }
    ]
  },
  {
    "id": "mtb-tubeless-sealant",
    "title": "MTB Tubeless Sealant",
    "description": "Looking for a super lightweight but badass tubeless sealant? Boom, you've just found it my friend! No Puncture Hassle Tubeless Sealant performs under the most brutal race conditions. The cutting-edge molecules fill the bigger holes and tears, whilst the advanced latex forms a strong seal instantly. Our formula also contains a unique UV detection system that highlights any punctures you haven’t seen during your ride. Developed with the world's top downhillers and pro peloton teams, to give you...",
    "price": 6,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-mtbtubelesssealant-0.jpg",
      "/products/chainlinesupply-mtbtubelesssealant-1.jpg",
      "/products/chainlinesupply-mtbtubelesssealant-2.jpg",
      "/products/chainlinesupply-mtbtubelesssealant-3.jpg",
      "/products/chainlinesupply-mtbtubelesssealant-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0097",
    "material": "Liquid Formula",
    "specs": {
      "Type": "Bike Tool",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "mtb-tubeless-sealant-41212971778146",
        "title": "80ml Sealant",
        "price": 6,
        "available": true,
        "material": "Liquid Formula",
        "size": "80ml Sealant"
      },
      {
        "id": "mtb-tubeless-sealant-19827144622178",
        "title": "140ml Sealant",
        "price": 10,
        "available": true,
        "material": "Liquid Formula",
        "size": "140ml Sealant"
      },
      {
        "id": "mtb-tubeless-sealant-41212972073058",
        "title": "500ml Sealant",
        "price": 20,
        "available": true,
        "material": "Liquid Formula",
        "size": "500ml Sealant"
      },
      {
        "id": "mtb-tubeless-sealant-7779683860508",
        "title": "1L Sealant",
        "price": 34,
        "available": true,
        "material": "Liquid Formula",
        "size": "1L Sealant"
      }
    ]
  },
  {
    "id": "ultimate-sealant-injector",
    "title": "Ultimate Sealant Injector",
    "description": "Make injecting sealant through your valves easy and clean with the SILCA Ultimate Sealant Injector. Now compatible with SILCA Ultimate Sealant.",
    "price": 10,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-ultimatesealantinjector-0.jpg",
      "/products/chainlinesupply-ultimatesealantinjector-1.jpg",
      "/products/chainlinesupply-ultimatesealantinjector-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0098",
    "material": "Liquid Formula",
    "specs": {
      "Type": "Bike Tool",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "ultimate-sealant-injector-default",
        "title": "One Size",
        "price": 10,
        "available": true,
        "material": "Liquid Formula",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "slider-tire-lever-kit",
    "title": "Slider Tire Lever Kit",
    "description": "Introducing the new Slider Tire Lever Kit—designed to make tire installation easier than ever. Tired of breaking tire levers on those notoriously stubborn tire/rim combos? Setting up a tubeless wheelset and can't get the tire bead to stay in place? The Slider Tire Lever Kit is ready to lend you a hand. The Slider Tire Lever Kit contains two compact tire levers constructed from high-strength material that are easy to store on the bike or in a pack and include spoke hooks to hold the levers in ...",
    "price": 10.99,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-slidertireleverkit-0.jpg",
      "/products/chainlinesupply-slidertireleverkit-1.jpg",
      "/products/chainlinesupply-slidertireleverkit-2.jpg",
      "/products/chainlinesupply-slidertireleverkit-3.jpg",
      "/products/chainlinesupply-slidertireleverkit-4.jpg",
      "/products/chainlinesupply-slidertireleverkit-5.jpg",
      "/products/chainlinesupply-slidertireleverkit-6.jpg",
      "/products/chainlinesupply-slidertireleverkit-7.jpg",
      "/products/chainlinesupply-slidertireleverkit-8.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0099",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Bike Tool",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "slider-tire-lever-kit-default",
        "title": "One Size",
        "price": 10.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "inner-tube-sealant",
    "title": "Inner Tube Sealant",
    "description": "Laugh in the face of punctures with our super lightweight but badass inner tube sealant! The Muc-Off No Puncture Hassle Inner Tube Sealant is easy-to-install and the cutting edge molecules seal holes in tubes of up to 4mm ensuring that your ride is uninterrupted! Our proprietary water-based non-hazardous formula was developed specifically for use with inner tubes and is compatible with a wide range of bikes. Whether you’re commuting, out on a backpacking adventure, hitting the trails and ever...",
    "price": 12,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-innertubesealant-0.jpg",
      "/products/chainlinesupply-innertubesealant-1.jpg",
      "/products/chainlinesupply-innertubesealant-2.jpg",
      "/products/chainlinesupply-innertubesealant-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0100",
    "material": "Liquid Formula",
    "specs": {
      "Type": "Bike Tool",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "inner-tube-sealant-39246164787298",
        "title": "300ml",
        "price": 12,
        "available": true,
        "material": "Liquid Formula",
        "size": "300ml"
      },
      {
        "id": "inner-tube-sealant-39447460610146",
        "title": "1L",
        "price": 27,
        "available": true,
        "material": "Liquid Formula",
        "size": "1L"
      }
    ]
  },
  {
    "id": "puncture-plug-repair-kit",
    "title": "Puncture Plug Repair Kit",
    "description": "When a puncture is simply too big to seal, the Muc-Off Puncture Plug Repair Kit is the ultimate backup tool that’s lightweight and easy-to-use. The tough and durable handle and 2-in-1 puncture plug/reamer tool comes with 5x thick plugs, 5x medium plugs and 5x thin plugs packed all packed together in a handy storage pouch. Compatible with all tubeless road, MTB and gravel tyres. Refill packs with 15 repair plugs (5x thin, 5x medium and 5x thick) available separately.",
    "price": 15,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-punctureplugrepairkit-0.jpg",
      "/products/chainlinesupply-punctureplugrepairkit-1.jpg",
      "/products/chainlinesupply-punctureplugrepairkit-2.jpg",
      "/products/chainlinesupply-punctureplugrepairkit-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0101",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Repair Kit",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "puncture-plug-repair-kit-default",
        "title": "One Size",
        "price": 15,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "schrader-pump-head-adapter-for-schwalbe-clik-valve",
    "title": "Schrader Pump Head Adapter For Clik Valve",
    "description": "The Clik Pump Head Adapter (Aluminum) allows you to easily convert legacy pump heads to be quick-connect compatible with the Schwalbe Clik Valve. Featuring a standard Schrader 8v1 thread on one end, the adapter can also be used with hand/mini-pumps, electric pumps, and most CO2 inflators. Compatibility Designed to retro-fit a Schrader pump head for use with Clik Valve Not compatible with Presta pumps or valves",
    "price": 15.95,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-schraderpumpheadadapterforschwalbeclikvalve-0.jpg",
      "/products/chainlinesupply-schraderpumpheadadapterforschwalbeclikvalve-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0102",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Bike Tool",
      "Head": "Presta/Schrader",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "schrader-pump-head-adapter-for-schwalbe-clik-valve-default",
        "title": "One Size",
        "price": 15.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "6-bit-multi-tool-replacement-parts",
    "title": "6-Bit Multi-tool Replacement Parts",
    "description": "Replacement parts for the 6-Bit System Patent and trademark information Built for riders who demand precision and reliability from every part on their bike.",
    "price": 19.95,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-6bitmultitoolreplacementparts-0.jpg",
      "/products/chainlinesupply-6bitmultitoolreplacementparts-1.jpg",
      "/products/chainlinesupply-6bitmultitoolreplacementparts-2.jpg",
      "/products/chainlinesupply-6bitmultitoolreplacementparts-3.jpg",
      "/products/chainlinesupply-6bitmultitoolreplacementparts-4.jpg",
      "/products/chainlinesupply-6bitmultitoolreplacementparts-5.jpg",
      "/products/chainlinesupply-6bitmultitoolreplacementparts-6.jpg",
      "/products/chainlinesupply-6bitmultitoolreplacementparts-7.jpg",
      "/products/chainlinesupply-6bitmultitoolreplacementparts-8.jpg",
      "/products/chainlinesupply-6bitmultitoolreplacementparts-9.jpg",
      "/products/chainlinesupply-6bitmultitoolreplacementparts-10.jpg",
      "/products/chainlinesupply-6bitmultitoolreplacementparts-11.jpg",
      "/products/chainlinesupply-6bitmultitoolreplacementparts-12.jpg",
      "/products/chainlinesupply-6bitmultitoolreplacementparts-13.jpg",
      "/products/chainlinesupply-6bitmultitoolreplacementparts-14.jpg",
      "/products/chainlinesupply-6bitmultitoolreplacementparts-15.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0103",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Multi-Tool",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "6-bit-multi-tool-replacement-parts-39582426464291",
        "title": "Hex Bit Set",
        "price": 19.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Hex Bit Set"
      },
      {
        "id": "6-bit-multi-tool-replacement-parts-39582426529827",
        "title": "2 mm/4 mm Hex Bit",
        "price": 3.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "2 mm/4 mm Hex Bit"
      },
      {
        "id": "6-bit-multi-tool-replacement-parts-39582426562595",
        "title": "3 mm/2.5 mm Hex BIt",
        "price": 3.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "3 mm/2.5 mm Hex BIt"
      },
      {
        "id": "6-bit-multi-tool-replacement-parts-39582426595363",
        "title": "T10/T25 Torx Bit",
        "price": 3.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "T10/T25 Torx Bit"
      }
    ]
  },
  {
    "id": "8-bit-tire-lever-disc-brake-multi-tool",
    "title": "8-Bit Tire Lever + Disc Brake Multi-Tool",
    "description": "The 8-Bit Tire Lever + Disc Brake Multi-tool has two functions. A double-sided multi-tool with a tire lever on one end and disc brake support on the other. The high-strength plastic lever easily removes tires without damaging the rim. On the machined end of the multi-tool, an 8mm flare wrench can open and close the compression nut on hydraulic brakes and there is a slot for truing rotors. • Tapered, angled tip to fit under tight tires • Rounded edges prevent damage to rim and rim tape • Extra...",
    "price": 19.95,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-8bittireleverdiscbrakemultitool-0.jpg",
      "/products/chainlinesupply-8bittireleverdiscbrakemultitool-1.jpg",
      "/products/chainlinesupply-8bittireleverdiscbrakemultitool-2.jpg",
      "/products/chainlinesupply-8bittireleverdiscbrakemultitool-3.jpg",
      "/products/chainlinesupply-8bittireleverdiscbrakemultitool-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0104",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Multi-Tool",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "8-bit-tire-lever-disc-brake-multi-tool-default",
        "title": "One Size",
        "price": 19.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "8-bit-tire-lever-rim-dent-remover-multi-tool",
    "title": "8-Bit Tire Lever + Rim Dent Remover Multi-Tool",
    "description": "The 8-Bit Tire Lever + Rim Dent Remover Multi-Tool has two functions. A slender, ergonomic plastic tire lever is on one end opposite of a machined aluminum rim dent remover. The tire lever will work with all tubed and tubeless tires, while the rim dent remover is compatible with all metal rims. This multi-tool is designed to work on its own or be grouped with other 8-Bit System multi-tools. All three multi-tools nest together via magnets and clever machining. The 8-Bit Tire Lever + Rim Dent R...",
    "price": 19.95,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-8bittireleverrimdentremovermultitool-0.jpg",
      "/products/chainlinesupply-8bittireleverrimdentremovermultitool-1.jpg",
      "/products/chainlinesupply-8bittireleverrimdentremovermultitool-2.jpg",
      "/products/chainlinesupply-8bittireleverrimdentremovermultitool-3.jpg",
      "/products/chainlinesupply-8bittireleverrimdentremovermultitool-4.jpg",
      "/products/chainlinesupply-8bittireleverrimdentremovermultitool-5.jpg",
      "/products/chainlinesupply-8bittireleverrimdentremovermultitool-6.jpg",
      "/products/chainlinesupply-8bittireleverrimdentremovermultitool-7.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0105",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Multi-Tool",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "8-bit-tire-lever-rim-dent-remover-multi-tool-default",
        "title": "One Size",
        "price": 19.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "eolo-iv-co2-regulator-only",
    "title": "EOLO IV CO2 Regulator only",
    "description": "In 1982 SILCA developed the first regulated CO2 inflator. As Claudio himself explained, 'Before EOLO, you had to turn the cartridge and pray!' Giving the user the ability to regulate the flow of gas into the tire was the key to widespread adoption of compressed gas for roadside use. EOLO IV builds on the SILCA tradition by dial design give the user perfect control of the flow into the tire. The full metal construction of the EOLO IV contains no plastic parts and is manufactured entirely from ...",
    "price": 20,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-eoloivco2regulatoronly-0.jpg",
      "/products/chainlinesupply-eoloivco2regulatoronly-1.jpg",
      "/products/chainlinesupply-eoloivco2regulatoronly-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0106",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "CO2 Inflator",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "eolo-iv-co2-regulator-only-40124773826658",
        "title": "Green and Grey",
        "price": 20,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Green and Grey"
      },
      {
        "id": "eolo-iv-co2-regulator-only-62178441462131",
        "title": "Red and Black",
        "price": 26,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "Red and Black"
      }
    ]
  },
  {
    "id": "road-inflator-kit",
    "title": "Road Inflator Kit",
    "description": "The Muc-Off Inflator kits help riders quickly inflate their tyres and get back to riding in no time! Coming in 25g cartridge size for MTB and 16g for road inflating tyres up to 30psi and 100psi from flat respectively. Each kit contains 2x cartridges, 1x compact and durable CNC-machined inflator head with soft-touch press down button which easily controls CO2 release. Dual head nozzle compatible with Presta and Schrader valves and 1x neoprene sleeve to help avoid freeze burn. Cartridges are al...",
    "price": 29,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-roadinflatorkit-0.jpg",
      "/products/chainlinesupply-roadinflatorkit-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0107",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "CO2 Inflator",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "road-inflator-kit-default",
        "title": "One Size",
        "price": 29,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "axle-handle-multi-tool",
    "title": "Axle Handle Multi-Tool",
    "description": "The Wolf Tooth Axle Handle Multi-Tool is a minimalist, lightweight option to cover 10 essential tool functions. It is stored at the end of a Wolf Tooth rear 12mm axle during rides as a multi-tool that is easy to access for quick adjustments and trailside fixes. Wolf Tooth rear axles require a threaded nut to be added to the end of the axle. This nut is shown in the product photo above and included in the package when purchasing the multi-tool. On one side of the handle is a 5mm hex end steppe...",
    "price": 29.95,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-axlehandlemultitool-0.jpg",
      "/products/chainlinesupply-axlehandlemultitool-1.jpg",
      "/products/chainlinesupply-axlehandlemultitool-2.jpg",
      "/products/chainlinesupply-axlehandlemultitool-3.jpg",
      "/products/chainlinesupply-axlehandlemultitool-4.jpg",
      "/products/chainlinesupply-axlehandlemultitool-5.jpg",
      "/products/chainlinesupply-axlehandlemultitool-6.jpg",
      "/products/chainlinesupply-axlehandlemultitool-7.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0108",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Multi-Tool",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "axle-handle-multi-tool-39578216955939",
        "title": "Black",
        "price": 29.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Black"
      },
      {
        "id": "axle-handle-multi-tool-39578217021475",
        "title": "Blue",
        "price": 20.96,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "Blue"
      },
      {
        "id": "axle-handle-multi-tool-39578217119779",
        "title": "Gold",
        "price": 20.96,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "Gold"
      }
    ]
  },
  {
    "id": "airmach-mini-pump",
    "title": "AirMach Mini Pump",
    "description": "Small in size but mighty in performance, our AirMach Mini Pump is the ultimate pocket-sized partner, to get you back on the road or trail in seconds! Equipped with a durable machined aluminium barrel and precision-crafted piston, it can quickly and efficiently inflate tyres in no time, and the CNC machined reversible screw on valve head is compatible with both Presta and Schrader valves. Whether you're out for a leisurely ride, hitting the bike park, smashing Strava segments or commuting to w...",
    "price": 30,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-airmachminipump-0.jpg",
      "/products/chainlinesupply-airmachminipump-1.jpg",
      "/products/chainlinesupply-airmachminipump-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0109",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Mini Pump",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "airmach-mini-pump-default",
        "title": "One Size",
        "price": 30,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "mtb-inflator-kit",
    "title": "MTB Inflator Kit",
    "description": "The Muc-Off Inflator kits help riders quickly inflate their tyres and get back to riding in no time! Coming in 25g cartridge size for MTB and 16g for road inflating tyres up to 30psi and 100psi from flat respectively. Each kit contains 2x cartridges, 1x compact and durable CNC-machined inflator head with soft-touch press down button which easily controls CO2 release. Dual head nozzle compatible with Presta and Schrader valves and 1x neoprene sleeve to help avoid freeze burn. Cartridges are al...",
    "price": 30,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-mtbinflatorkit-0.jpg",
      "/products/chainlinesupply-mtbinflatorkit-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0110",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "CO2 Inflator",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "mtb-inflator-kit-default",
        "title": "One Size",
        "price": 30,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "cigar-tool-plug-kit-co2-head",
    "title": "Cigar Tool Plug Kit + CO2 Head",
    "description": "Aluminum storage case with threaded top cap for CO2. CO2 cartridge screws directly into the plunger tool, doubling as storage and a handle. Comes with Klic CO2 cartridge adaptor (presta only) to allow use of CO2 (CO2 sold separately). Bottle cage bracket to mount the tool directly to the bike frame. Tire plugs (5) included",
    "price": 32.99,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-cigartoolplugkitco2head-0.jpg",
      "/products/chainlinesupply-cigartoolplugkitco2head-1.jpg",
      "/products/chainlinesupply-cigartoolplugkitco2head-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0111",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "CO2 Inflator",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "cigar-tool-plug-kit-co2-head-default",
        "title": "One Size",
        "price": 32.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "8-bit-tire-lever-kit-one",
    "title": "8-Bit Tire Lever Kit One",
    "description": "8-BIT TIRE LEVER + DISC BRAKE MULTI-TOOL A double-sided multi-tool with a tire lever on one end and disc brake support on the other. The high-strength plastic lever easily removes tires without damaging the rim. On the machined end of the multi-tool, an 8mm flare wrench can open and close the compression nut on hydraulic brakes and there is a slot for truing rotors up to 2.5mm thick. 8-BIT TIRE LEVER + RIM DENT REMOVER MULTI-TOOL The high-strength plastic lever slips under the tire and remove...",
    "price": 34.95,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-8bittireleverkitone-0.jpg",
      "/products/chainlinesupply-8bittireleverkitone-1.jpg",
      "/products/chainlinesupply-8bittireleverkitone-2.jpg",
      "/products/chainlinesupply-8bittireleverkitone-3.jpg",
      "/products/chainlinesupply-8bittireleverkitone-4.jpg",
      "/products/chainlinesupply-8bittireleverkitone-5.jpg",
      "/products/chainlinesupply-8bittireleverkitone-6.jpg",
      "/products/chainlinesupply-8bittireleverkitone-7.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0112",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Bike Tool",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "8-bit-tire-lever-kit-one-default",
        "title": "One Size",
        "price": 34.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "cycplus-a2pro-air-pump",
    "title": "A2 Pro Electric Air Pump",
    "description": "Note :1. Fully charge this cordless tire inflator before first use.2. After continuous use for 5-10 minutes, it's recommended to stop the air pump and keep using it after 10 minutes. 3. Remember to fully charge the air after use. In addition, please charge once a month.4. Do not pull out the air hose until it cools, as it will heat up when used for a long time. 5. The figures are just a guide. If you want to check the exact value, please use a commercially available instrument.6. We can’t han...",
    "price": 35.99,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-cycplusa2proairpump-0.jpg",
      "/products/chainlinesupply-cycplusa2proairpump-1.jpg",
      "/products/chainlinesupply-cycplusa2proairpump-2.jpg",
      "/products/chainlinesupply-cycplusa2proairpump-3.jpg",
      "/products/chainlinesupply-cycplusa2proairpump-4.jpg",
      "/products/chainlinesupply-cycplusa2proairpump-5.jpg",
      "/products/chainlinesupply-cycplusa2proairpump-6.jpg",
      "/products/chainlinesupply-cycplusa2proairpump-7.jpg",
      "/products/chainlinesupply-cycplusa2proairpump-8.jpg",
      "/products/chainlinesupply-cycplusa2proairpump-9.jpg",
      "/products/chainlinesupply-cycplusa2proairpump-10.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0113",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Electric Pump",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "cycplus-a2pro-air-pump-36084720599198",
        "title": "Black",
        "price": 35.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Black"
      },
      {
        "id": "cycplus-a2pro-air-pump-42757750292638",
        "title": "White",
        "price": 35.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "White"
      }
    ]
  },
  {
    "id": "eolo-2n1-tire-levers",
    "title": "EOLO 2-N-1 Tire Levers",
    "description": "Modern carbon rims and tires create a real challenge for traditional tire levers, and the new wave of tubeless setups have take the challenge to the next level. Tire fits are tighter than they've ever been, while carbon rims require non-metal levers to resist damage to the bead or brake surface during use. Getting Started: Tire Levers Premio were designed for safe use on carbon fiber rims if used properly and as intended. To ensure proper use on your specific set of wheels, you MUST refer to ...",
    "price": 37,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-eolo2n1tirelevers-0.jpg",
      "/products/chainlinesupply-eolo2n1tirelevers-1.jpg",
      "/products/chainlinesupply-eolo2n1tirelevers-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0114",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Bike Tool",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "eolo-2n1-tire-levers-40339060097122",
        "title": "Levers Only",
        "price": 37,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Levers Only"
      },
      {
        "id": "eolo-2n1-tire-levers-40339060129890",
        "title": "w/Co2",
        "price": 39,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "w/Co2"
      }
    ]
  },
  {
    "id": "cycplus-a8-electric-air-pump",
    "title": "A8 Electric Air Pump",
    "description": "A8 Electric Air Pump. Premium cycling pumps & repair tools from Chainline Supply. Engineered for road, gravel, and commuter rides with precision fit and ride-ready durability.",
    "price": 39.99,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-cycplusa8electricairpump-0.jpg",
      "/products/chainlinesupply-cycplusa8electricairpump-1.jpg",
      "/products/chainlinesupply-cycplusa8electricairpump-2.jpg",
      "/products/chainlinesupply-cycplusa8electricairpump-3.jpg",
      "/products/chainlinesupply-cycplusa8electricairpump-4.jpg",
      "/products/chainlinesupply-cycplusa8electricairpump-5.jpg",
      "/products/chainlinesupply-cycplusa8electricairpump-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0115",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Electric Pump",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "cycplus-a8-electric-air-pump-39714726215838",
        "title": "Grey",
        "price": 39.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Grey"
      }
    ]
  },
  {
    "id": "6-bit-hex-wrench-multi-tool",
    "title": "6-Bit Hex Wrench Multi-Tool",
    "description": "The new Wolf Tooth 6-Bit Hex Wrench is a slim, strong multi-tool with 11 functions for common bike repairs and everyday needs. Six hex bits are stored inside the handles that fit into the end of a ball detent swivel head for use. The 11 functions include: 2, 2.5, 3, 4, 5, 6, and 8mm hex; flat head #3.5 and Phillips #2 screwdrivers; and T10 and T25 Torx-compatible bits. All bits are ED-coated and corrosion-resistant. It is small enough to fit into a riding tool wrap or pocket, and has an optio...",
    "price": 47.95,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-6bithexwrenchmultitool-0.jpg",
      "/products/chainlinesupply-6bithexwrenchmultitool-1.jpg",
      "/products/chainlinesupply-6bithexwrenchmultitool-2.jpg",
      "/products/chainlinesupply-6bithexwrenchmultitool-3.jpg",
      "/products/chainlinesupply-6bithexwrenchmultitool-4.jpg",
      "/products/chainlinesupply-6bithexwrenchmultitool-5.jpg",
      "/products/chainlinesupply-6bithexwrenchmultitool-6.jpg",
      "/products/chainlinesupply-6bithexwrenchmultitool-7.jpg",
      "/products/chainlinesupply-6bithexwrenchmultitool-8.jpg",
      "/products/chainlinesupply-6bithexwrenchmultitool-9.jpg",
      "/products/chainlinesupply-6bithexwrenchmultitool-10.jpg",
      "/products/chainlinesupply-6bithexwrenchmultitool-11.jpg",
      "/products/chainlinesupply-6bithexwrenchmultitool-12.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0116",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Multi-Tool",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "6-bit-hex-wrench-multi-tool-39581096247331",
        "title": "Black / with keychain / Black",
        "price": 47.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Black / with keychain / Black"
      },
      {
        "id": "6-bit-hex-wrench-multi-tool-39581096280099",
        "title": "Black / without keychain / Black",
        "price": 39.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Black / without keychain / Black"
      },
      {
        "id": "6-bit-hex-wrench-multi-tool-39581096673315",
        "title": "Black / without keychain / Gold",
        "price": 39.95,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "Black / without keychain / Gold"
      }
    ]
  },
  {
    "id": "chain-tire-plug-multi-tool",
    "title": "EnCase System Chain + Tire Plug Multi-Tool",
    "description": "Fix tubeless tires and broken chains. This multi-tool has a chain tool on one end and a tire plug built into the handle, with inner storage for tubeless tire plugs. The full multi-tool was designed for use with an EnCase® System Storage Sleeve, which fits inside bar ends of your handlebars. Ride with this multi-tool in a storage sleeve or in a tool wrap for easy repairs while riding. Your browser does not support our video. Compatible with all bicycle chains, including 12-speed Inserter tool ...",
    "price": 49.95,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-chaintireplugmultitool-0.jpg",
      "/products/chainlinesupply-chaintireplugmultitool-1.jpg",
      "/products/chainlinesupply-chaintireplugmultitool-2.jpg",
      "/products/chainlinesupply-chaintireplugmultitool-3.jpg",
      "/products/chainlinesupply-chaintireplugmultitool-4.jpg",
      "/products/chainlinesupply-chaintireplugmultitool-5.jpg",
      "/products/chainlinesupply-chaintireplugmultitool-6.jpg",
      "/products/chainlinesupply-chaintireplugmultitool-7.jpg",
      "/products/chainlinesupply-chaintireplugmultitool-8.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0117",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Multi-Tool",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "chain-tire-plug-multi-tool-default",
        "title": "One Size",
        "price": 49.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "hex-bit-wrench-multi-tool",
    "title": "EnCase System Hex Bit Wrench Multi-Tool",
    "description": "Make simple repairs while riding with this multi-tool that has 14 functions. An 8mm hex head has a 4mm insert to fit each of the eight attached hex bits. With its slim design, this multi-tool can be stowed inside bicycle handlebars using an EnCase® System Storage Sleeve or used as a mainstay on any home workbench. Your browser does not support our video. 14 functions (spoke wrench; valve core wrench; flat head #3.5; Phillips #2; 2mm, 2.5mm, 3mm, 4mm, 5mm, 6mm, and 8mm hex; and T10, T25, and T...",
    "price": 49.95,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-hexbitwrenchmultitool-0.jpg",
      "/products/chainlinesupply-hexbitwrenchmultitool-1.jpg",
      "/products/chainlinesupply-hexbitwrenchmultitool-2.jpg",
      "/products/chainlinesupply-hexbitwrenchmultitool-3.jpg",
      "/products/chainlinesupply-hexbitwrenchmultitool-4.jpg",
      "/products/chainlinesupply-hexbitwrenchmultitool-5.jpg",
      "/products/chainlinesupply-hexbitwrenchmultitool-6.jpg",
      "/products/chainlinesupply-hexbitwrenchmultitool-7.jpg",
      "/products/chainlinesupply-hexbitwrenchmultitool-8.jpg",
      "/products/chainlinesupply-hexbitwrenchmultitool-9.jpg",
      "/products/chainlinesupply-hexbitwrenchmultitool-10.jpg",
      "/products/chainlinesupply-hexbitwrenchmultitool-11.jpg",
      "/products/chainlinesupply-hexbitwrenchmultitool-12.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0118",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Multi-Tool",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "hex-bit-wrench-multi-tool-default",
        "title": "One Size",
        "price": 49.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "klic-hv-hand-pump-with-plug-tool",
    "title": "Klic HV Hand Pump with Plug Tool",
    "description": "The Klic HV Hand Pump with Plug Tool is a compact, all-in-one trail repair solution. Built for high-volume tires, it features a flexible hose stored inside the body, a magnetic head with a twisting collar for a secure connection, and a folding locking handle. When punctures happen, the built-in repair system, including a fork, a Plug Mate kit (containing plugs & anchors), and a valve core tool, lets you fix flats quickly and get back to riding. The pump doubles as a stable handle for plugging...",
    "price": 49.99,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-klichvhandpumpwithplugtool-0.jpg",
      "/products/chainlinesupply-klichvhandpumpwithplugtool-1.jpg",
      "/products/chainlinesupply-klichvhandpumpwithplugtool-2.jpg",
      "/products/chainlinesupply-klichvhandpumpwithplugtool-3.jpg",
      "/products/chainlinesupply-klichvhandpumpwithplugtool-4.jpg",
      "/products/chainlinesupply-klichvhandpumpwithplugtool-5.jpg",
      "/products/chainlinesupply-klichvhandpumpwithplugtool-6.jpg",
      "/products/chainlinesupply-klichvhandpumpwithplugtool-7.jpg",
      "/products/chainlinesupply-klichvhandpumpwithplugtool-8.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0119",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Repair Kit",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "klic-hv-hand-pump-with-plug-tool-42572321652832",
        "title": "Midnight",
        "price": 49.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Midnight"
      }
    ]
  },
  {
    "id": "gem-floor",
    "title": "Gem Floor Pump",
    "description": "Foot activated high pressure / high volume switch Wide stamped steel base for easy pumping Corrosion resistant aluminum body Dual head: presta & schrader ready Hidden needle adapter & plastic valve adapter 160 psi / 11 bar Bar / psi analog gauge",
    "price": 49.99,
    "categorySlug": "pumps-tools",
    "images": [
      "/products/chainlinesupply-gemfloor-0.jpg",
      "/products/chainlinesupply-gemfloor-1.jpg",
      "/products/chainlinesupply-gemfloor-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-PT-0120",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Floor Pump",
      "Head": "Dual-Head",
      "Gauge": "None"
    },
    "variants": [
      {
        "id": "gem-floor-53958775943",
        "title": "Black",
        "price": 49.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Black"
      },
      {
        "id": "gem-floor-53958776071",
        "title": "Red",
        "price": 49.99,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "Red"
      },
      {
        "id": "gem-floor-53958776135",
        "title": "Green",
        "price": 49.99,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "Green"
      }
    ]
  },
  {
    "id": "ultimate-tubeless-sealant-w-fiberfoam",
    "title": "Ultimate Tubeless Sealant w/FIBERFOAM",
    "description": "Installation Instructions SILCA Ultimate Tubeless Sealant uses the power of a foaming latex formula combined with chopped carbon fibers to boost sealing power even at higher pressures. Ultimate Tubeless Sealant contains 5% by volume, 6, 9, and 12mm chopped carbon fibers which have been reclaimed from recycled bicycles, carbon wheels, racecars, and aircraft components. A unique foaming latex formula allows for the very lightweight carbon fibers to be evenly dispersed within the sealant while r...",
    "price": 6,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-ultimatetubelesssealantwfiberfoam-0.jpg",
      "/products/chainlinesupply-ultimatetubelesssealantwfiberfoam-1.jpg",
      "/products/chainlinesupply-ultimatetubelesssealantwfiberfoam-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0121",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Sealant",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "ultimate-tubeless-sealant-w-fiberfoam-39605470363746",
        "title": "8oz",
        "price": 5,
        "available": false,
        "material": "Liquid Formula",
        "size": "8oz"
      },
      {
        "id": "ultimate-tubeless-sealant-w-fiberfoam-40719370354786",
        "title": "16oz",
        "price": 6,
        "available": true,
        "material": "Liquid Formula",
        "size": "16oz"
      },
      {
        "id": "ultimate-tubeless-sealant-w-fiberfoam-40719370387554",
        "title": "32oz",
        "price": 11,
        "available": true,
        "material": "Liquid Formula",
        "size": "32oz"
      }
    ]
  },
  {
    "id": "helmet-visor-microfibre-cloth-1",
    "title": "Premium Microfibre Detailing Cloth",
    "description": "Our Premium Microfibre Detailing Cloth is composed of a premium-quality, super-soft microfibre material that has been specifically designed to clean delicate finishes. It’s the ideal size for cleaning on the move, and we’ve even made sure it’s machine washable!",
    "price": 6,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-helmetvisormicrofibrecloth1-0.jpg",
      "/products/chainlinesupply-helmetvisormicrofibrecloth1-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0122",
    "material": "Aluminum Alloy",
    "specs": {
      "Form": "Care Product",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "helmet-visor-microfibre-cloth-1-default",
        "title": "One Size",
        "price": 6,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "3-in-1-replacement-detailing-brush-head-set",
    "title": "3 in 1 Detailing Brush Replacement Head Set",
    "description": "Refresh your Detailing Brush Set without replacing the reusable handle. This pack includes three replacement brush heads, helping you extend the life of your set while reducing unnecessary waste. Designed for controlled, precise cleaning, the brush heads make it easy to dominate dirt and grime across every surface.",
    "price": 7.5,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-3in1replacementdetailingbrushheadset-0.jpg",
      "/products/chainlinesupply-3in1replacementdetailingbrushheadset-1.jpg",
      "/products/chainlinesupply-3in1replacementdetailingbrushheadset-2.jpg",
      "/products/chainlinesupply-3in1replacementdetailingbrushheadset-3.jpg",
      "/products/chainlinesupply-3in1replacementdetailingbrushheadset-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0123",
    "material": "Aluminum Alloy",
    "specs": {
      "Form": "Care Product",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "3-in-1-replacement-detailing-brush-head-set-57426877219189",
        "title": "Replacement Brush Head Set",
        "price": 7.5,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Replacement Brush Head Set"
      }
    ]
  },
  {
    "id": "all-weather-lube",
    "title": "All Weather Lube",
    "description": "The Muc-Off All-Weather Chain Lube is a high-performance synthetic lubricant. The unique water repellent, non-fling formula penetrates deep into the chain link, to create a durable protective coating which guards against corrosion metal-to-metal wear. A unique blend of extreme pressure additives ensures the lube can stand up to even the toughest of rides. Muc-Off's formula provides lubrication for long-distance, on & off-road riding in all conditions.",
    "price": 7.5,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-allweatherlube-0.jpg",
      "/products/chainlinesupply-allweatherlube-1.jpg",
      "/products/chainlinesupply-allweatherlube-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0124",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Lube",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "all-weather-lube-40182093381730",
        "title": "50ml",
        "price": 7.5,
        "available": true,
        "material": "Liquid Formula",
        "size": "50ml"
      },
      {
        "id": "all-weather-lube-40182093414498",
        "title": "120ml",
        "price": 14,
        "available": true,
        "material": "Liquid Formula",
        "size": "120ml"
      }
    ]
  },
  {
    "id": "bio-dry-lube",
    "title": "Bicycle Dry Weather Lube",
    "description": "Muc-Off Dry Chain Lube is a durable, deep penetrating chain lubricant and oil that’s formulated to hold up in extreme conditions that would destroy ordinary chain lubes. Muc-Off Dry Lube is a highly versatile, dry weather chain oil that has state of the art penetrative qualities to ensure that the lube is driven deep into each chain link’s core. And there’s no need to worry because Muc-Off Dry Lube is biodegradable*, so it’s safe for you, your bike and the planet. PTFE Free *Only contents are...",
    "price": 7.5,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-biodrylube-0.jpg",
      "/products/chainlinesupply-biodrylube-1.jpg",
      "/products/chainlinesupply-biodrylube-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0125",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Lube",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "bio-dry-lube-23272418951",
        "title": "50ml",
        "price": 7.5,
        "available": true,
        "material": "Liquid Formula",
        "size": "50ml"
      },
      {
        "id": "bio-dry-lube-23272419015",
        "title": "120ml",
        "price": 14,
        "available": true,
        "material": "Liquid Formula",
        "size": "120ml"
      },
      {
        "id": "bio-dry-lube-40101376229474",
        "title": "300ml Refill Bottle",
        "price": 23,
        "available": true,
        "material": "Liquid Formula",
        "size": "300ml Refill Bottle"
      }
    ]
  },
  {
    "id": "premium-microfibre-polishing-cloth",
    "title": "Luxury Microfibre Polishing Cloth",
    "description": "Our Luxury Microfibre cloths aren’t just cloths – they're a gateway to effortless cleaning, drying and polishing power at your fingertips! Muc-Off Microfibre cloths contain an amazing ‘split-fibre’ technology, that vastly increases surface area absorbency to easily eliminate smears and blemishes. As well as this, our microfibre’s trap dirt deep in the pile of the cloth – which helps to avoid the chance of swirling, which could ultimately lead to damaged paintwork. Because our cloths are made ...",
    "price": 8.5,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-premiummicrofibrepolishingcloth-0.jpg",
      "/products/chainlinesupply-premiummicrofibrepolishingcloth-1.jpg",
      "/products/chainlinesupply-premiummicrofibrepolishingcloth-2.jpg",
      "/products/chainlinesupply-premiummicrofibrepolishingcloth-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0126",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Care Product",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "premium-microfibre-polishing-cloth-39372737511522",
        "title": "Single Unboxed",
        "price": 8.5,
        "available": true,
        "material": "Liquid Formula",
        "size": "Single Unboxed"
      },
      {
        "id": "premium-microfibre-polishing-cloth-32097379057762",
        "title": "Single Boxed",
        "price": 9,
        "available": true,
        "material": "Liquid Formula",
        "size": "Single Boxed"
      },
      {
        "id": "premium-microfibre-polishing-cloth-32097379090530",
        "title": "5 for £30",
        "price": 30,
        "available": true,
        "material": "Liquid Formula",
        "size": "5 for £30"
      },
      {
        "id": "premium-microfibre-polishing-cloth-41021587488866",
        "title": "50 for £120",
        "price": 120,
        "available": true,
        "material": "Liquid Formula",
        "size": "50 for £120"
      }
    ]
  },
  {
    "id": "biodegradable-foam-filter-cleaner",
    "title": "Air Filter Cleaner",
    "description": "The Muc-Off Air Filter Cleaner is a state of the art, professional strength biodegradable cleaner which cleans and cares for your filter. It rapidly breaks down the stickiest of oils, grease and the nastiest grime on all foam air filters. It’s the hassle-free way to rapidly clean your foam filter and ensure you maximise your engine's horsepower. The unique combination of active ingredients is formulated to rip through dirt and oil without damaging the foam or glue.",
    "price": 11,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-biodegradablefoamfiltercleaner-0.jpg",
      "/products/chainlinesupply-biodegradablefoamfiltercleaner-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0127",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Cleaner",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "biodegradable-foam-filter-cleaner-31993779454050",
        "title": "1L",
        "price": 11,
        "available": true,
        "material": "Liquid Formula",
        "size": "1L"
      },
      {
        "id": "biodegradable-foam-filter-cleaner-31993779486818",
        "title": "5L",
        "price": 40,
        "available": true,
        "material": "Liquid Formula",
        "size": "5L"
      }
    ]
  },
  {
    "id": "3-in-1-detailing-brush-set",
    "title": "3 in 1 Detailing Brush Set",
    "description": "Take your cleaning and bike detailing game to the next level with the Muc-Off 3-in-1 Detailing Brush Set. Built for precision, versatility, and comfort, this innovative brush system features three interchangeable heads, so you can dominate dirt and grime on any surface with total control.",
    "price": 12,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-3in1detailingbrushset-0.jpg",
      "/products/chainlinesupply-3in1detailingbrushset-1.jpg",
      "/products/chainlinesupply-3in1detailingbrushset-2.jpg",
      "/products/chainlinesupply-3in1detailingbrushset-3.jpg",
      "/products/chainlinesupply-3in1detailingbrushset-4.jpg",
      "/products/chainlinesupply-3in1detailingbrushset-5.jpg",
      "/products/chainlinesupply-3in1detailingbrushset-6.jpg",
      "/products/chainlinesupply-3in1detailingbrushset-7.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0128",
    "material": "Aluminum Alloy",
    "specs": {
      "Form": "Care Product",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "3-in-1-detailing-brush-set-57426291392885",
        "title": "3 in 1 Detailing Brush Set",
        "price": 12,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "3 in 1 Detailing Brush Set"
      }
    ]
  },
  {
    "id": "soft-washing-brush",
    "title": "Soft Washing Brush",
    "description": "This Soft Washing Brush has been designed with a sintered bristle compound so you can clean your bike frame and components while also caring for delicate finishes. Its unique design features an impact resistant, dual density handle that won’t slip in extreme conditions, an oversized head for fast cleaning of large areas and rubberised impact zones for maximum protection. NB: To maintain performance of all brushes avoid use with boiling water and on hot parts. We recommend using warm water and...",
    "price": 12,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-softwashingbrush-0.jpg",
      "/products/chainlinesupply-softwashingbrush-1.jpg",
      "/products/chainlinesupply-softwashingbrush-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0129",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Cleaner",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "soft-washing-brush-default",
        "title": "One Size",
        "price": 12,
        "available": true,
        "material": "Liquid Formula",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "nano-tech-motorcycle-cleaner",
    "title": "Nano Tech Motorcycle Cleaner",
    "description": "Using our state-of-the-art Nano Tech formula, Muc-Off Nano Tech Motorcycle Cleaner cuts through grime quicker than you can say “OMG!” regardless of the weather or riding conditions. This classic pink bike cleaner has incredible cleaning power because it contains our revolutionary Nano Technology that breaks down dirt and grime on microscopic levels, while also caring for your motorbike’s delicate finish. Because we use the finest ingredients and surfactants, our Muc-Off formula is a closely g...",
    "price": 12,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-nanotechmotorcyclecleaner-0.jpg",
      "/products/chainlinesupply-nanotechmotorcyclecleaner-1.jpg",
      "/products/chainlinesupply-nanotechmotorcyclecleaner-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0130",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Cleaner",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "nano-tech-motorcycle-cleaner-23272439943",
        "title": "1L",
        "price": 12,
        "available": true,
        "material": "Liquid Formula",
        "size": "1L"
      },
      {
        "id": "nano-tech-motorcycle-cleaner-23272440071",
        "title": "5L",
        "price": 40,
        "available": true,
        "material": "Liquid Formula",
        "size": "5L"
      },
      {
        "id": "nano-tech-motorcycle-cleaner-23272440135",
        "title": "25L",
        "price": 120,
        "available": true,
        "material": "Liquid Formula",
        "size": "25L"
      }
    ]
  },
  {
    "id": "nano-tech-bike-cleaner",
    "title": "Nano Tech Bike Cleaner",
    "description": "Using our state-of-the-art Nano Tech formula, Muc-Off cuts through grime quicker than you can say “OMG!” regardless of the weather or riding conditions. This classic pink Bike Cleaner has incredible cleaning power because it contains revolutionary Nano Technology that breaks down dirt and grime on microscopic levels, while also caring for your bike’s delicate finish. Because we use the finest ingredients and surfactants, our Muc-Off formula is a closely guarded trade secret. It’s the most eff...",
    "price": 12,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-nanotechbikecleaner-0.jpg",
      "/products/chainlinesupply-nanotechbikecleaner-1.jpg",
      "/products/chainlinesupply-nanotechbikecleaner-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0131",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Cleaner",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "nano-tech-bike-cleaner-23272439751",
        "title": "1L",
        "price": 12,
        "available": true,
        "material": "Liquid Formula",
        "size": "1L"
      },
      {
        "id": "nano-tech-bike-cleaner-23272439879",
        "title": "5L",
        "price": 40,
        "available": true,
        "material": "Liquid Formula",
        "size": "5L"
      },
      {
        "id": "nano-tech-bike-cleaner-23272439815",
        "title": "25L",
        "price": 120,
        "available": true,
        "material": "Liquid Formula",
        "size": "25L"
      }
    ]
  },
  {
    "id": "bio-wet-lube",
    "title": "Bicycle Wet Weather Lube",
    "description": "Muc-Off Wet Chain Lube is an ultra durable, long distance bicycle chain lubricant and oil that’s been specifically formulated to excel over long distances in wet or muddy conditions. Our state of the art formula has been derived from natural ingredients and made completely from renewable sources. Muc-Off Wet Chain Lube penetrates deep into your chain link’s core to provide long lasting lubrication and total protection. Our integral ’Extreme Pressure Additives’ coat every part of the link to p...",
    "price": 14,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-biowetlube-0.jpg",
      "/products/chainlinesupply-biowetlube-1.jpg",
      "/products/chainlinesupply-biowetlube-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0132",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Lube",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "bio-wet-lube-23272419207",
        "title": "50ml",
        "price": 7.5,
        "available": false,
        "material": "Liquid Formula",
        "size": "50ml"
      },
      {
        "id": "bio-wet-lube-23272419271",
        "title": "120ml",
        "price": 14,
        "available": true,
        "material": "Liquid Formula",
        "size": "120ml"
      },
      {
        "id": "bio-wet-lube-40101397332066",
        "title": "300ml Refill Bottle",
        "price": 23,
        "available": true,
        "material": "Liquid Formula",
        "size": "300ml Refill Bottle"
      }
    ]
  },
  {
    "id": "dark-energy",
    "title": "Dark Energy Chain Wax",
    "description": "Meet the next generation of high-performance wax lube. Dark Energy Chain Wax is your hidden performance advantage. Formulated to maximise efficiency, durability and low wear in a single dropper wax, delivering a clean, fast and quiet drivetrain. Developed in-house at the unique Muc-Off R&D Lab, Dark Energy is the result of four years of testing across 90+ formulations, equating to over 8,500 hours of lab and independent machine testing with over 100,000km of real-world riding by our in-house ...",
    "price": 15,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-darkenergy-0.jpg",
      "/products/chainlinesupply-darkenergy-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0133",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Wax",
      "Application": "Drivetrain",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "dark-energy-56995741892981",
        "title": "50ml",
        "price": 15,
        "available": true,
        "material": "Liquid Formula",
        "size": "50ml"
      },
      {
        "id": "dark-energy-56995837903221",
        "title": "120ml",
        "price": 23,
        "available": true,
        "material": "Liquid Formula",
        "size": "120ml"
      }
    ]
  },
  {
    "id": "c3-all-weather-ceramic-lube",
    "title": "C3 All Weather Ceramic Lube",
    "description": "The Muc-Off C3 All Weather Chain Lube is a high-performance synthetic lubricant infused with Boron Nitride additives. The unique water repellent, non-fling formula penetrates deep into the chain link, to create a durable protective coating which guards against corrosion and metal-to-metal contact which reduces wear resulting in a longer lasting drivetrain. A blend of extreme pressure additives ensures the lube can stand up to even the toughest of rides. Muc-Off's formula provides lubrication ...",
    "price": 15,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-c3allweatherceramiclube-0.jpg",
      "/products/chainlinesupply-c3allweatherceramiclube-1.jpg",
      "/products/chainlinesupply-c3allweatherceramiclube-2.jpg",
      "/products/chainlinesupply-c3allweatherceramiclube-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0134",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Lube",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "c3-all-weather-ceramic-lube-56136733622645",
        "title": "50 ml",
        "price": 15,
        "available": true,
        "material": "Liquid Formula",
        "size": "50 ml"
      },
      {
        "id": "c3-all-weather-ceramic-lube-56136733655413",
        "title": "120 ml",
        "price": 23,
        "available": true,
        "material": "Liquid Formula",
        "size": "120 ml"
      },
      {
        "id": "c3-all-weather-ceramic-lube-56136733688181",
        "title": "300 ml",
        "price": 32,
        "available": true,
        "material": "Liquid Formula",
        "size": "300 ml"
      }
    ]
  },
  {
    "id": "snow-foam",
    "title": "Snow Foam",
    "description": "Muc-Off Snow Foam is the result of extensive in-house research and development by our team of detailing experts. Our formula will significantly reduce the possibility of damage to paintwork by breaking down stubborn dirt and road film, preparing the vehicle for shampooing and detailing. Snow foam is a new generation pH neutral, water-based pre-wash treatment. It's designed to soak and saturate soiled paintwork prior to the application of our pH balanced car shampoo. Our Snow Foam formula is g...",
    "price": 15,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-snowfoam-0.jpg",
      "/products/chainlinesupply-snowfoam-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0135",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Cleaner",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "snow-foam-48668542794",
        "title": "1L",
        "price": 15,
        "available": true,
        "material": "Liquid Formula",
        "size": "1L"
      },
      {
        "id": "snow-foam-48731711882",
        "title": "5L",
        "price": 50,
        "available": true,
        "material": "Liquid Formula",
        "size": "5L"
      }
    ]
  },
  {
    "id": "c3-wet-ceramic-lube",
    "title": "C3 Wet Weather Ceramic Lube",
    "description": "The secret to the C3 Ceramic Wet Chain Lube is its unique ceramic coating that provides incredible durability and long distance performance on all bicycle chains. The innovative formulation in our chain oil also uses Boron Nitride to ensure ultra low friction for ultimate drive chain efficiency, high performance and durability. The waterproof qualities of Muc-Off C3 Ceramic Wet Chain Lube also means that your drive chain will excel in the harshest of riding conditions. Looking for long chain ...",
    "price": 15,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-c3wetceramiclube-0.jpg",
      "/products/chainlinesupply-c3wetceramiclube-1.jpg",
      "/products/chainlinesupply-c3wetceramiclube-2.jpg",
      "/products/chainlinesupply-c3wetceramiclube-3.jpg",
      "/products/chainlinesupply-c3wetceramiclube-4.jpg",
      "/products/chainlinesupply-c3wetceramiclube-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0136",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Lube",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "c3-wet-ceramic-lube-23272423047",
        "title": "50ml",
        "price": 15,
        "available": true,
        "material": "Liquid Formula",
        "size": "50ml"
      },
      {
        "id": "c3-wet-ceramic-lube-23272423303",
        "title": "120ml",
        "price": 23,
        "available": true,
        "material": "Liquid Formula",
        "size": "120ml"
      },
      {
        "id": "c3-wet-ceramic-lube-40101520506978",
        "title": "300ml Refill Bottle",
        "price": 32,
        "available": true,
        "material": "Liquid Formula",
        "size": "300ml Refill Bottle"
      },
      {
        "id": "c3-wet-ceramic-lube-39816602484834",
        "title": "Race Bundle - 5 x 5ml Sample Lubes",
        "price": 10,
        "available": true,
        "material": "Liquid Formula",
        "size": "Race Bundle - 5 x 5ml Sample Lubes"
      }
    ]
  },
  {
    "id": "c3-dry-ceramic-lube",
    "title": "C3 Dry Weather Ceramic Lube",
    "description": "C3 Dry Ceramic Chain Lube raises the bar when it comes to providing the ultimate lubrication. It provides total corrosion protection and unparalleled performance in dry, dusty and damp conditions. With added nano ceramic particles and synthetic polymers, C3 Dry Ceramic Chain Lube maximises your power output by reducing metal to metal contact to a ground breaking, low level and provides up to 10 times the performance of conventional chain oils and lubes. The Muc-Off R&D team definitely didn’t ...",
    "price": 15,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-c3dryceramiclube-0.jpg",
      "/products/chainlinesupply-c3dryceramiclube-1.jpg",
      "/products/chainlinesupply-c3dryceramiclube-2.jpg",
      "/products/chainlinesupply-c3dryceramiclube-3.jpg",
      "/products/chainlinesupply-c3dryceramiclube-4.jpg",
      "/products/chainlinesupply-c3dryceramiclube-5.jpg",
      "/products/chainlinesupply-c3dryceramiclube-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0137",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Lube",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "c3-dry-ceramic-lube-23272422215",
        "title": "50ml",
        "price": 15,
        "available": true,
        "material": "Liquid Formula",
        "size": "50ml"
      },
      {
        "id": "c3-dry-ceramic-lube-23272422407",
        "title": "120ml",
        "price": 23,
        "available": true,
        "material": "Liquid Formula",
        "size": "120ml"
      },
      {
        "id": "c3-dry-ceramic-lube-40101311119458",
        "title": "300ml Refill Bottle",
        "price": 32,
        "available": true,
        "material": "Liquid Formula",
        "size": "300ml Refill Bottle"
      },
      {
        "id": "c3-dry-ceramic-lube-39816610119778",
        "title": "Race Bundle - 5 x 5ml Sample Lubes",
        "price": 10,
        "available": true,
        "material": "Liquid Formula",
        "size": "Race Bundle - 5 x 5ml Sample Lubes"
      }
    ]
  },
  {
    "id": "silca-super-secret-chain-lube",
    "title": "Super Secret Chain Lube",
    "description": "NEW: Super Secret 2.0 now available! Click to View SILCA Super Secret Chain Lube is perfect for topping up a hot waxed chain or dipping your toe in chain waxing. It repels dirt, is more efficient, and prolongs your drivetrain life significantly longer than the traditional oil based alternatives. If you are looking to complete the only chain waxing system on the market today, Super Secret Chain Lube is the only drip wax with an identical hot wax counterpart. SILCA Super Secret Chain lube start...",
    "price": 16,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-silcasupersecretchainlube-0.jpg",
      "/products/chainlinesupply-silcasupersecretchainlube-1.jpg",
      "/products/chainlinesupply-silcasupersecretchainlube-2.jpg",
      "/products/chainlinesupply-silcasupersecretchainlube-3.jpg",
      "/products/chainlinesupply-silcasupersecretchainlube-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0138",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Lube",
      "Application": "Drivetrain",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "silca-super-secret-chain-lube-40497436885090",
        "title": "2oz (60ml) Drip Bottle",
        "price": 16,
        "available": true,
        "material": "Liquid Formula",
        "size": "2oz (60ml) Drip Bottle"
      },
      {
        "id": "silca-super-secret-chain-lube-31536317464674",
        "title": "4oz (120ml) Drip Bottle",
        "price": 25,
        "available": true,
        "material": "Liquid Formula",
        "size": "4oz (120ml) Drip Bottle"
      },
      {
        "id": "silca-super-secret-chain-lube-31536317497442",
        "title": "8oz (240ml) Drip Bottle",
        "price": 45,
        "available": true,
        "material": "Liquid Formula",
        "size": "8oz (240ml) Drip Bottle"
      }
    ]
  },
  {
    "id": "high-performance-waterless-wash-750-ml",
    "title": "High Performance Waterless Wash",
    "description": "Muc-Off Waterless Wash is a highly advanced, easy to use spray which cleans and polishes in seconds without the need for water. It details your whole bike, motorcycle or car in seconds leaving behind a streak free shine. Its innovative formula is designed to encapsulate any surface dirt to prevent scratching and it's safe to use on Carbon Fibre too. Use it to remove light contaminants in between major washes.",
    "price": 17,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-highperformancewaterlesswash750ml-0.jpg",
      "/products/chainlinesupply-highperformancewaterlesswash750ml-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0139",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Cleaner",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "high-performance-waterless-wash-750-ml-39422642454626",
        "title": "750ml",
        "price": 17,
        "available": true,
        "material": "Liquid Formula",
        "size": "750ml"
      },
      {
        "id": "high-performance-waterless-wash-750-ml-39422642487394",
        "title": "5L",
        "price": 60,
        "available": true,
        "material": "Liquid Formula",
        "size": "5L"
      }
    ]
  },
  {
    "id": "wt-1-chain-lube",
    "title": "WT-1 Chain Lube",
    "description": "WT-1 Chain Lube is a premium synthetic chain lubricant and a drivetrain treatment for all conditions in the same bottle. It cleans and protects chains while improving overall mechanical efficiency of a drivetrain. This allows cyclists to have just WT-1 Chain Lube on hand, instead of separate dry chain lube, wet chain lube, chain cleaner, and drivetrain treatment. As a synthetic chain lubricant, WT-1 will improve the mechanical efficiency of your drivetrain while lasting 3-5x longer than most ...",
    "price": 18.95,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-wt1chainlube-0.jpg",
      "/products/chainlinesupply-wt1chainlube-1.jpg",
      "/products/chainlinesupply-wt1chainlube-2.jpg",
      "/products/chainlinesupply-wt1chainlube-3.jpg",
      "/products/chainlinesupply-wt1chainlube-4.jpg",
      "/products/chainlinesupply-wt1chainlube-5.jpg",
      "/products/chainlinesupply-wt1chainlube-6.jpg",
      "/products/chainlinesupply-wt1chainlube-7.jpg",
      "/products/chainlinesupply-wt1chainlube-8.jpg",
      "/products/chainlinesupply-wt1chainlube-9.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0140",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Lube",
      "Application": "Drivetrain",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "wt-1-chain-lube-39247322972195",
        "title": "2 oz",
        "price": 18.95,
        "available": true,
        "material": "Liquid Formula",
        "size": "2 oz"
      },
      {
        "id": "wt-1-chain-lube-39247323496483",
        "title": "0.5 oz",
        "price": 6.95,
        "available": true,
        "material": "Liquid Formula",
        "size": "0.5 oz"
      },
      {
        "id": "wt-1-chain-lube-39331795370019",
        "title": "2 oz case of 12",
        "price": 209.95,
        "available": true,
        "material": "Liquid Formula",
        "size": "2 oz case of 12"
      },
      {
        "id": "wt-1-chain-lube-39455966724131",
        "title": "0.5 oz case of 25",
        "price": 149.95,
        "available": true,
        "material": "Liquid Formula",
        "size": "0.5 oz case of 25"
      }
    ]
  },
  {
    "id": "prime-universal-protection-kit",
    "title": "Prime Universal Protection Kit | Frame Protection Kit",
    "description": "Heard about Paint Protection Film but don't know where to start? The invisiFRAME Prime Kit has you covered. PPF will keep your bike paintwork safe from scuffs, scratches and general wear & tear. invisiFRAME uses industry-leading XPEL PPF which is an automotive-grade, non-yellowing and self-healing film commonly found on the NASCAR grid and other off-road motorsports. The all-new Prime Kit is part of the invisiFRAME Universal Protection range meaning it will fit on any bike (all universal kits...",
    "price": 19.99,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-primeuniversalprotectionkit-0.jpg",
      "/products/chainlinesupply-primeuniversalprotectionkit-1.jpg",
      "/products/chainlinesupply-primeuniversalprotectionkit-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0141",
    "material": "Aluminum Alloy",
    "specs": {
      "Form": "Care Product",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "prime-universal-protection-kit-44218043301945",
        "title": "Matte / Top Tube & 2 Stays",
        "price": 19.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Matte / Top Tube & 2 Stays"
      },
      {
        "id": "prime-universal-protection-kit-44218043334713",
        "title": "Matte / Down Tube & 2 Stays",
        "price": 19.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Matte / Down Tube & 2 Stays"
      },
      {
        "id": "prime-universal-protection-kit-44218043367481",
        "title": "Gloss / Top Tube & 2 Stays",
        "price": 19.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Gloss / Top Tube & 2 Stays"
      },
      {
        "id": "prime-universal-protection-kit-44218043400249",
        "title": "Gloss / Down Tube & 2 Stays",
        "price": 19.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Gloss / Down Tube & 2 Stays"
      }
    ]
  },
  {
    "id": "pro-microfiber-towels-10pk-grey",
    "title": "Pro Microfiber Towels (10pk) Grey",
    "description": "The perfect microfiber towel for the environmentally conscious cyclist who is looking for a highly absorbent towel that won't harm the finish on their frame or rip in their drivetrain. At 320GSM construction it is more durable than others on the market and the 10 pack of 16\"x16\" towels let you take on any job before giving them a wash in the washing machine. This is one of our favorite methods to wipe down chains after a ride, clean any debris off a frame, or anything in between.",
    "price": 20,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-promicrofibertowels10pkgrey-0.jpg",
      "/products/chainlinesupply-promicrofibertowels10pkgrey-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0142",
    "material": "Aluminum Alloy",
    "specs": {
      "Form": "Care Product",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "pro-microfiber-towels-10pk-grey-default",
        "title": "One Size",
        "price": 20,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "anti-sieze",
    "title": "Anti-Seize",
    "description": "Anti-Seize low-speed lubrication provides the ultimate protection against seizing, galling, and corrosion, ensuring that your expensive cycling components can be easily disassembled. With a superior Nickel-based formula, SILCA Anti-Seize is made specifically for reactive metals like: magnesium, titanium, aluminum, carbon and stainless steels and combinations of all. Anti-Seize is engineered for aerospace standards and can withstand the toughest of extreme conditions - salt, galvanic corrosion...",
    "price": 20,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-antisieze-0.jpg",
      "/products/chainlinesupply-antisieze-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0143",
    "material": "Aluminum Alloy",
    "specs": {
      "Form": "Care Product",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "anti-sieze-default",
        "title": "One Size",
        "price": 20,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "ultrasonic-tank-chain-cleaner-1-litre",
    "title": "Ultrasonic Tank Chain Cleaner",
    "description": "Our High-Performance Ultrasonic Chain Cleaner is a professional-grade, water-based, readily biodegradable formula developed specifically for use with our Ultrasonic Cleaning Tanks. When activated by ultrasonic cavitation, it penetrates deep into chain links, rollers and pins to help break down wax and oil residue, grease and built-up grime. It prepares your chain by leaving a squeaky-clean surface which is primed and ready for wax or oil-based lube application.",
    "price": 20,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-ultrasonictankchaincleaner1litre-0.jpg",
      "/products/chainlinesupply-ultrasonictankchaincleaner1litre-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0144",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Cleaner",
      "Application": "Drivetrain",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "ultrasonic-tank-chain-cleaner-1-litre-57333130101109",
        "title": "1L",
        "price": 20,
        "available": true,
        "material": "Liquid Formula",
        "size": "1L"
      },
      {
        "id": "ultrasonic-tank-chain-cleaner-1-litre-57333130133877",
        "title": "5L",
        "price": 60,
        "available": true,
        "material": "Liquid Formula",
        "size": "5L"
      }
    ]
  },
  {
    "id": "bio-drivetrain-cleaner",
    "title": "Bio Drivetrain Cleaner",
    "description": "The Muc-Off Bio Drivetrain Cleaner is the complete drivetrain cleaning solution that can either be poured into a chain cleaning device or sprayed directly to your chain rings, rear cassettes and derailleurs to clean your entire drivetrain within seconds. It’s also fully biodegradable* and safe for metal, plastic, rubber and seals. You have never seen results like this. We can guarantee it! Why not try using Bio Drivetrain Cleaner with the Muc-Off X-3 Dirty Chain Machine to provide the deepest...",
    "price": 22,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-biodrivetraincleaner-0.jpg",
      "/products/chainlinesupply-biodrivetraincleaner-1.jpg",
      "/products/chainlinesupply-biodrivetraincleaner-2.jpg",
      "/products/chainlinesupply-biodrivetraincleaner-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0145",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Cleaner",
      "Application": "Drivetrain",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "bio-drivetrain-cleaner-23272418887",
        "title": "500ml",
        "price": 22,
        "available": true,
        "material": "Liquid Formula",
        "size": "500ml"
      },
      {
        "id": "bio-drivetrain-cleaner-23827931399",
        "title": "750ml - TRIGGER NOT INCLUDED",
        "price": 28,
        "available": true,
        "material": "Liquid Formula",
        "size": "750ml - TRIGGER NOT INCLUDED"
      }
    ]
  },
  {
    "id": "bike-care-duo-kit",
    "title": "Bike Care Duo Kit",
    "description": "The Muc-Off Bike Care Duo Kit covers Stage 1 and 2 in the Muc-Off cleaning system. Our award winning Nano Tech Bike Cleaner cuts through dirt, mud and grime quickly and safely without the need for acids or dangerous chemicals. Our unique formula is also 100% biodegradable so it's safe for your bike and the planet. After you've given your bike a good clean with our Nano Tech Bike Cleaner, it's time to add some protection. Muc-Off Bike Protect is the ultimate post-wash water dispersant. Not onl...",
    "price": 22,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-bikecareduokit-0.jpg",
      "/products/chainlinesupply-bikecareduokit-1.jpg",
      "/products/chainlinesupply-bikecareduokit-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0146",
    "material": "Aluminum Alloy",
    "specs": {
      "Form": "Care Product",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "bike-care-duo-kit-default",
        "title": "One Size",
        "price": 22,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "wt-g",
    "title": "WT-G Precision Bike Grease",
    "description": "Wolf Tooth WT-G Precision Bike Grease is a waterproof, synthetic oil-based lubricant for cycling-specific applications. It reduces friction on moving components while protecting them from contaminants, water, and corrosion. WT-G also prevents non-moving components from seizing together due to corrosion or galling. This is a grease that can be used on bottom brackets, hubs, headsets, general bicycle assembly, and more. Maintains low viscosity for consistent performance from -60ºF to 360ºF (rou...",
    "price": 24.95,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-wtg-0.jpg",
      "/products/chainlinesupply-wtg-1.jpg",
      "/products/chainlinesupply-wtg-2.jpg",
      "/products/chainlinesupply-wtg-3.jpg",
      "/products/chainlinesupply-wtg-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0147",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Paste",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "wt-g-39582392352803",
        "title": "8oz",
        "price": 24.95,
        "available": true,
        "material": "Liquid Formula",
        "size": "8oz"
      },
      {
        "id": "wt-g-39582392385571",
        "title": "2oz",
        "price": 7.95,
        "available": true,
        "material": "Liquid Formula",
        "size": "2oz"
      }
    ]
  },
  {
    "id": "super-secret-2-0-chain-lube",
    "title": "Super Secret 2.0 Chain Lube, 100ml",
    "description": "SILCA Super Secret Lube defined the industry benchmark for drip-wax drivetrain efficiency. But we knew there was more to be gained. Now, after years of development and validation with Team Visma | Lease a Bike, we’ve closed the gap between drip and traditional hot-melt wax systems. Super Secret Lube 2.0 delivers a breakthrough in drip-application marginal gains and longevity. This updated formula rivals the efficiency of a hot-waxed chain and lasts longer than its predecessor, with significan...",
    "price": 25,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-supersecret20chainlube-0.jpg",
      "/products/chainlinesupply-supersecret20chainlube-1.jpg",
      "/products/chainlinesupply-supersecret20chainlube-2.jpg",
      "/products/chainlinesupply-supersecret20chainlube-3.jpg",
      "/products/chainlinesupply-supersecret20chainlube-4.jpg",
      "/products/chainlinesupply-supersecret20chainlube-5.jpg",
      "/products/chainlinesupply-supersecret20chainlube-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0148",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Lube",
      "Application": "Drivetrain",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "super-secret-2-0-chain-lube-default",
        "title": "One Size",
        "price": 25,
        "available": true,
        "material": "Liquid Formula",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "synergetic-race-grease",
    "title": "Synergetic Race Grease",
    "description": "Building on the success of their award-winning Synergetic Chain Lubricant, Synergetic Race Grease represents a new echelon of lubrication combining the low friction properties of oil-based lubricants, with the pressure capabilities and wear resistance of thicker assembly greases. This pro-level grease is engineered utilizing the same Type-V ultra-synthetic oil base used in Synergetic Chain Lube thickened into a grease using the synthetic wax technology from SpeedChip, paired with the low fric...",
    "price": 25,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-synergeticracegrease-0.jpg",
      "/products/chainlinesupply-synergeticracegrease-1.jpg",
      "/products/chainlinesupply-synergeticracegrease-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0149",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Paste",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "synergetic-race-grease-default",
        "title": "One Size",
        "price": 25,
        "available": true,
        "material": "Liquid Formula",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "ultimate-bike-wash",
    "title": "Ultimate Bike Wash",
    "description": "Ultimate Bike Wash is an eco-friendly bubble bath for your bicycle. Advanced surfactants lift dirt from all painted surfaces and encapsulate it so that it can safely be scrubbed or rinsed away without leaving micro scratches or swirl marks in the paint. Use with warm water, and scrub with sponge or soft brush, rinse with clean water.",
    "price": 25,
    "categorySlug": "care-maintenance",
    "images": [
      "/products/chainlinesupply-ultimatebikewash-0.jpg",
      "/products/chainlinesupply-ultimatebikewash-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CM-0150",
    "material": "Liquid Formula",
    "specs": {
      "Form": "Cleaner",
      "Application": "Frame & Components",
      "Volume": "Standard"
    },
    "variants": [
      {
        "id": "ultimate-bike-wash-default",
        "title": "One Size",
        "price": 25,
        "available": true,
        "material": "Liquid Formula",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "25-mm-b-screw",
    "title": "B-Screw 25",
    "description": "When using the GC 40 with a Shimano rear derailleur, a longer B-screw may be needed. A longer b-screw is almost always needed when using the GC42 with a Shimano rear derailleur. NOTE: You will not need this longer B-screw with the GoatLink. We strongly recommend the GoatLink for your Shimano rear derailleur when using the GCs, as it will improve long term shifting and drivetrain life. Be sure to check you have a compatible rear derailleur per the details on the GoatLink product page. Related ...",
    "price": 3.99,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-25mmbscrew-0.jpg",
      "/products/chainlinesupply-25mmbscrew-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0151",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Hardware",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "25-mm-b-screw-604116985",
        "title": "25 mm / Silver",
        "price": 3.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "25 mm / Silver"
      }
    ]
  },
  {
    "id": "morse-cargo-cage-replacement-parts",
    "title": "Morse Cargo Cage Replacement Parts",
    "description": "Morse Cargo Cage replacement or additional parts Built for riders who demand precision and reliability from every part on their bike.",
    "price": 4.99,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-morsecargocagereplacementparts-0.jpg",
      "/products/chainlinesupply-morsecargocagereplacementparts-1.jpg",
      "/products/chainlinesupply-morsecargocagereplacementparts-2.jpg",
      "/products/chainlinesupply-morsecargocagereplacementparts-3.jpg",
      "/products/chainlinesupply-morsecargocagereplacementparts-4.jpg",
      "/products/chainlinesupply-morsecargocagereplacementparts-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0152",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Bottle Cage",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "morse-cargo-cage-replacement-parts-40105614082083",
        "title": "Morse Cargo Cage / Stainless Steel Mount Hardware (Set of 3)",
        "price": 4.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Morse Cargo Cage / Stainless Steel Mount Hardware (Set of 3)"
      },
      {
        "id": "morse-cargo-cage-replacement-parts-40105675194403",
        "title": "Morse Cargo Cage / Ti Mount Hardware Oil Slick (Set of 4)",
        "price": 16.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Morse Cargo Cage / Ti Mount Hardware Oil Slick (Set of 4)"
      },
      {
        "id": "morse-cargo-cage-replacement-parts-40105614114851",
        "title": "Morse Cargo Cage / Ti Mount Hardware Raw (Set of 4)",
        "price": 16.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Morse Cargo Cage / Ti Mount Hardware Raw (Set of 4)"
      },
      {
        "id": "morse-cargo-cage-replacement-parts-40105614147619",
        "title": "Morse Cargo Cage / Spacers (Set of 3)",
        "price": 4.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Morse Cargo Cage / Spacers (Set of 3)"
      }
    ]
  },
  {
    "id": "replacement-valve-core-x-1",
    "title": "Replacement Valve Core x 1",
    "description": "Elevate your tubeless game with the Muc-Off Replacement Valve Core – the ultimate solution for ensuring your Muc-Off Tubeless Valves operate at peak performance! As riders ourselves, we know the value of every second on the trail, and our valve core won't let you down.",
    "price": 4.99,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-replacementvalvecorex1-0.jpg",
      "/products/chainlinesupply-replacementvalvecorex1-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0153",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Valve",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "replacement-valve-core-x-1-default",
        "title": "One Size",
        "price": 4.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "gnarwolf-chainguide-colored-bolt",
    "title": "GnarWolf Chainguide Colored Vertical Fixing Bolt",
    "description": "For those that want to add a little bling to your GnarWolf® chainguide, these beautifully machined bolts will add a dash of color. Chainguide ships with a black bolt. Select one of these as a spare or to add some color. Compatibility This is an M8x6mm chainring bolt used for fixing the vertical position of the Gnarwolf Related Products GnarWolf chainguide Drop-Stop® chainrings Tech Specs Weight: 2g for 1 boltIncluded: 1 colored boltMaterial: 7075-T6Made in the USA Patent and trademark informa...",
    "price": 4.99,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-gnarwolfchainguidecoloredbolt-0.jpg",
      "/products/chainlinesupply-gnarwolfchainguidecoloredbolt-1.jpg",
      "/products/chainlinesupply-gnarwolfchainguidecoloredbolt-2.jpg",
      "/products/chainlinesupply-gnarwolfchainguidecoloredbolt-3.jpg",
      "/products/chainlinesupply-gnarwolfchainguidecoloredbolt-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0154",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Chain",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "gnarwolf-chainguide-colored-bolt-39675757789219",
        "title": "Aluminum / Black",
        "price": 4.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Aluminum / Black"
      }
    ]
  },
  {
    "id": "gnarwolf-chainguide-molded-head-replacement-part",
    "title": "GnarWolf Chainguide Head",
    "description": "Add color to your chainguide with GnarWolf Chainguide replacement heads. These heads are compatible with all rev1 and rev2 GnarWolf Chainguides. Purchase just the head if you already have a GnarWolf Chainguide. Purchase the head AND the hardware if you will be adding this to you LoneWolf Aero Chainguide mount. The Gnarwolf Head Conversion Kit for LoneWolf includes all the hardware required to mount the Gnarwolf Head on LoneWolf Chainguides for added security in the roughest conditions. LoneWo...",
    "price": 4.95,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-gnarwolfchainguidemoldedheadreplacementpart-0.jpg",
      "/products/chainlinesupply-gnarwolfchainguidemoldedheadreplacementpart-1.jpg",
      "/products/chainlinesupply-gnarwolfchainguidemoldedheadreplacementpart-2.jpg",
      "/products/chainlinesupply-gnarwolfchainguidemoldedheadreplacementpart-3.jpg",
      "/products/chainlinesupply-gnarwolfchainguidemoldedheadreplacementpart-4.jpg",
      "/products/chainlinesupply-gnarwolfchainguidemoldedheadreplacementpart-5.jpg",
      "/products/chainlinesupply-gnarwolfchainguidemoldedheadreplacementpart-6.jpg",
      "/products/chainlinesupply-gnarwolfchainguidemoldedheadreplacementpart-7.jpg",
      "/products/chainlinesupply-gnarwolfchainguidemoldedheadreplacementpart-8.jpg",
      "/products/chainlinesupply-gnarwolfchainguidemoldedheadreplacementpart-9.jpg",
      "/products/chainlinesupply-gnarwolfchainguidemoldedheadreplacementpart-10.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0155",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Chain",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "gnarwolf-chainguide-molded-head-replacement-part-40364892225571",
        "title": "GnarWolf Head / Black",
        "price": 4.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "GnarWolf Head / Black"
      },
      {
        "id": "gnarwolf-chainguide-molded-head-replacement-part-40364892356643",
        "title": "GnarWolf Head / Yellow",
        "price": 4.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "GnarWolf Head / Yellow"
      },
      {
        "id": "gnarwolf-chainguide-molded-head-replacement-part-40364892291107",
        "title": "GnarWolf Head / Orange",
        "price": 4.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "GnarWolf Head / Orange"
      },
      {
        "id": "gnarwolf-chainguide-molded-head-replacement-part-40364892323875",
        "title": "GnarWolf Head / Ultraviolet Purple",
        "price": 4.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "GnarWolf Head / Ultraviolet Purple"
      }
    ]
  },
  {
    "id": "ripsaw-pedals-replacement-parts",
    "title": "Ripsaw Pedals Replacement Parts",
    "description": "Replacement parts for the Wolf Tooth Ripsaw Pedals. NOTE: To replace the bushings you will need to use the custom Bushing Removal & Install Tool Set.",
    "price": 4.95,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-ripsawpedalsreplacementparts-0.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-1.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-2.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-3.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-4.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-5.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-6.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-7.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-8.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-9.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-10.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-11.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-12.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-13.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-14.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-15.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-16.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-17.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-18.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-19.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-20.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-21.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-22.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-23.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-24.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-25.jpg",
      "/products/chainlinesupply-ripsawpedalsreplacementparts-26.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0156",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Pedals",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "ripsaw-pedals-replacement-parts-40325481398307",
        "title": "Standard 4.5mm Pins (Set of 10)",
        "price": 4.95,
        "available": true,
        "material": "4.5mm Pins (Set of 10)",
        "size": "Standard"
      },
      {
        "id": "ripsaw-pedals-replacement-parts-40325481431075",
        "title": "Standard 4.5mm Pins (Set of 50)",
        "price": 19.95,
        "available": true,
        "material": "4.5mm Pins (Set of 50)",
        "size": "Standard"
      },
      {
        "id": "ripsaw-pedals-replacement-parts-40325481463843",
        "title": "Small 3.0mm Pins (Set of 10)",
        "price": 4.95,
        "available": true,
        "material": "3.0mm Pins (Set of 10)",
        "size": "Small"
      },
      {
        "id": "ripsaw-pedals-replacement-parts-40325481496611",
        "title": "Small 3.0mm Pins (Set of 50)",
        "price": 19.95,
        "available": false,
        "material": "3.0mm Pins (Set of 50)",
        "size": "Small"
      }
    ]
  },
  {
    "id": "waveform-pedals-pins",
    "title": "Waveform and Ripsaw Pedal Pins",
    "description": "Replacement pins for the Wolf Tooth Waveform and Ripsaw Pedals. Both the Ripsaw and Waveform pedals are sold with 4.5mm stock pins. Mix and match 3.0mm and 4.5mm pins to dial in the feel and grip of your Waveform Pedals. Recommended Pins can be removed or swapped for desired grip by using a 3mm hex tool. See installation instructions for recommendations on installing pins. Compatibility Fits all Waveform and Ripsaw Aluminum Pedals Related Products Waveform Pedal Replacement Parts Ripsaw Pedal...",
    "price": 4.95,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-waveformpedalspins-0.jpg",
      "/products/chainlinesupply-waveformpedalspins-1.jpg",
      "/products/chainlinesupply-waveformpedalspins-2.jpg",
      "/products/chainlinesupply-waveformpedalspins-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0157",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Pedals",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "waveform-pedals-pins-40025315180579",
        "title": "Standard 4.5mm Pins (Set of 10)",
        "price": 4.95,
        "available": true,
        "material": "4.5mm Pins (Set of 10)",
        "size": "Standard"
      },
      {
        "id": "waveform-pedals-pins-40025315213347",
        "title": "Standard 4.5mm Pins (Set of 50)",
        "price": 19.95,
        "available": true,
        "material": "4.5mm Pins (Set of 50)",
        "size": "Standard"
      },
      {
        "id": "waveform-pedals-pins-40025236111395",
        "title": "Short 3.0mm Pins (Set of 10)",
        "price": 4.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Short 3.0mm Pins (Set of 10)"
      },
      {
        "id": "waveform-pedals-pins-40025236144163",
        "title": "Short 3.0mm Pins (Set of 50)",
        "price": 19.95,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "Short 3.0mm Pins (Set of 50)"
      }
    ]
  },
  {
    "id": "waveform-pedals-replacement-parts",
    "title": "Waveform Pedals Replacement Parts",
    "description": "Replacement parts for the Wolf Tooth Waveform Pedals. NOTE: To replace the bushings you will need to use the custom Bushing Removal & Install Tool Set. Related Products Wavefrom Pedals WT-G Grease Crankskins Crankarm Protectors Patent and trademark information",
    "price": 4.95,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-waveformpedalsreplacementparts-0.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-1.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-2.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-3.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-4.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-5.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-6.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-7.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-8.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-9.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-10.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-11.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-12.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-13.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-14.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-15.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-16.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-17.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-18.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-19.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-20.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-21.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-22.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-23.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-24.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-25.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-26.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-27.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-28.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-29.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-30.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-31.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-32.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-33.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-34.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-35.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-36.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-37.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-38.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-39.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-40.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-41.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-42.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-43.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-44.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-45.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-46.jpg",
      "/products/chainlinesupply-waveformpedalsreplacementparts-47.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0158",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Pedals",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "waveform-pedals-replacement-parts-39794113216547",
        "title": "Standard 4.5mm Pins (Set of 10)",
        "price": 4.95,
        "available": true,
        "material": "4.5mm Pins (Set of 10)",
        "size": "Standard"
      },
      {
        "id": "waveform-pedals-replacement-parts-39794113183779",
        "title": "Standard 4.5mm Pins (Set of 50)",
        "price": 19.95,
        "available": true,
        "material": "4.5mm Pins (Set of 50)",
        "size": "Standard"
      },
      {
        "id": "waveform-pedals-replacement-parts-40025317572643",
        "title": "Small 3.0mm Pins (Set of 10)",
        "price": 4.95,
        "available": true,
        "material": "3.0mm Pins (Set of 10)",
        "size": "Small"
      },
      {
        "id": "waveform-pedals-replacement-parts-40025317605411",
        "title": "Small 3.0mm Pins (Set of 50)",
        "price": 19.95,
        "available": false,
        "material": "3.0mm Pins (Set of 50)",
        "size": "Small"
      }
    ]
  },
  {
    "id": "seatpost-clamp-replacement-parts",
    "title": "Seatpost Clamp Replacement Parts",
    "description": "Replacement parts for the Wolf Tooth Seatpost Clamp. At the heart of this seatpost collar are our custom self-aligning bolt and anchor. The M5 bolt includes a spherical washer and mates with a cylindrical anchor barrel. This means that threads are always perfectly aligned, preventing binding and ensuring consistent clamping force. Related Products Color Accents Seat Post Clamp Seat Post Clamp Quick Release Tech Specs Torque spec: 6 Nm Max Tool interface: 4mm hex key Patent and trademark infor...",
    "price": 4.95,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-seatpostclampreplacementparts-0.jpg",
      "/products/chainlinesupply-seatpostclampreplacementparts-1.jpg",
      "/products/chainlinesupply-seatpostclampreplacementparts-2.jpg",
      "/products/chainlinesupply-seatpostclampreplacementparts-3.jpg",
      "/products/chainlinesupply-seatpostclampreplacementparts-4.jpg",
      "/products/chainlinesupply-seatpostclampreplacementparts-5.jpg",
      "/products/chainlinesupply-seatpostclampreplacementparts-6.jpg",
      "/products/chainlinesupply-seatpostclampreplacementparts-7.jpg",
      "/products/chainlinesupply-seatpostclampreplacementparts-8.jpg",
      "/products/chainlinesupply-seatpostclampreplacementparts-9.jpg",
      "/products/chainlinesupply-seatpostclampreplacementparts-10.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0159",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Component",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "seatpost-clamp-replacement-parts-39388012085283",
        "title": "Bolt Closure - Screw and barrel / Stainless Steel",
        "price": 4.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Bolt Closure - Screw and barrel / Stainless Steel"
      },
      {
        "id": "seatpost-clamp-replacement-parts-39746661154851",
        "title": "Bolt Closure - Screw and barrel / Titanium - Black",
        "price": 14.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Bolt Closure - Screw and barrel / Titanium - Black"
      },
      {
        "id": "seatpost-clamp-replacement-parts-39746661187619",
        "title": "Bolt Closure - Screw and barrel / Titanium - Oil Slick",
        "price": 14.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Bolt Closure - Screw and barrel / Titanium - Oil Slick"
      },
      {
        "id": "seatpost-clamp-replacement-parts-39746661220387",
        "title": "Bolt Closure - Screw and barrel / Titanium - Gold",
        "price": 14.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Bolt Closure - Screw and barrel / Titanium - Gold"
      }
    ]
  },
  {
    "id": "gnarwolf-replacement-parts",
    "title": "Chainguide Replacement Parts",
    "description": "Replacement parts for GnarWolf and LoneWolf chainguides. Built for riders who demand precision and reliability from every part on their bike.",
    "price": 4.95,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-gnarwolfreplacementparts-0.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-1.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-2.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-3.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-4.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-5.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-6.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-7.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-8.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-9.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-10.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-11.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-12.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-13.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-14.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-15.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-16.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-17.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-18.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-19.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-20.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-21.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-22.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-23.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-24.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-25.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-26.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-27.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-28.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-29.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-30.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-31.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-32.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-33.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-34.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-35.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-36.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-37.jpg",
      "/products/chainlinesupply-gnarwolfreplacementparts-38.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0160",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Chain",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "gnarwolf-replacement-parts-39466971070499",
        "title": "Replacement Parts / 1. Custom Conical Bolt",
        "price": 4.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Replacement Parts / 1. Custom Conical Bolt"
      },
      {
        "id": "gnarwolf-replacement-parts-24379554117",
        "title": "Replacement Parts / 2a. GnarWolf Chainguide Head Kit Black",
        "price": 12.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Replacement Parts / 2a. GnarWolf Chainguide Head Kit Black"
      },
      {
        "id": "gnarwolf-replacement-parts-40423536099363",
        "title": "Replacement Parts / 2b. GnarWolf Chainguide Head Kit Blue",
        "price": 12.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Replacement Parts / 2b. GnarWolf Chainguide Head Kit Blue"
      },
      {
        "id": "gnarwolf-replacement-parts-40423536132131",
        "title": "Replacement Parts / 2c. GnarWolf Chainguide Head Kit Orange",
        "price": 12.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Replacement Parts / 2c. GnarWolf Chainguide Head Kit Orange"
      }
    ]
  },
  {
    "id": "roadlink-goatlink-replacement-bolt",
    "title": "RoadLink / GoatLink Replacement Bolt",
    "description": "Replacement bolt for RoadLink, GoatLink, and GoatLink 11. Standard 10 mm x 1 mm thread for derailleur hangers. Related Products RoadLink RoadLink DM GoatLink GoatLink 11 Tech Specs Material: Stainless steelSize: M10x1mmWeight: 6g Patent and trademark information",
    "price": 4.95,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-roadlinkgoatlinkreplacementbolt-0.jpg",
      "/products/chainlinesupply-roadlinkgoatlinkreplacementbolt-1.jpg",
      "/products/chainlinesupply-roadlinkgoatlinkreplacementbolt-2.jpg",
      "/products/chainlinesupply-roadlinkgoatlinkreplacementbolt-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0161",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Hardware",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "roadlink-goatlink-replacement-bolt-default",
        "title": "One Size",
        "price": 4.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "camo-colored-bolts-1",
    "title": "CAMO Colored Bolts",
    "description": "NOTE: These are CAMO ED coated steel replacement bolts that include a blue Nylok patch for a secure installation. Your CAMO Spider comes with silver steel bolts that requires use of blue loctite. A CAMO Chainring is required to mount the CAMO Spider. See tech specs below for installation torque. CAMO colored bolts are replacement bolts for use with CAMO chainring and spider. The CAMO chainring system was created by the Wolf Tooth engineers for Chainline And Material Optimization on direct mou...",
    "price": 5,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-camocoloredbolts1-0.jpg",
      "/products/chainlinesupply-camocoloredbolts1-1.jpg",
      "/products/chainlinesupply-camocoloredbolts1-2.jpg",
      "/products/chainlinesupply-camocoloredbolts1-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0162",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Hardware",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "camo-colored-bolts-1-2571542036510",
        "title": "Steel / Black",
        "price": 5,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Steel / Black"
      },
      {
        "id": "camo-colored-bolts-1-2571542102046",
        "title": "Steel / Red",
        "price": 3.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Steel / Red"
      },
      {
        "id": "camo-colored-bolts-1-2571542134814",
        "title": "Steel / Gold",
        "price": 3.99,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "Steel / Gold"
      },
      {
        "id": "camo-colored-bolts-1-2571542298654",
        "title": "Steel / Silver",
        "price": 3.99,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "Steel / Silver"
      }
    ]
  },
  {
    "id": "technical-apparel-patch-set",
    "title": "MTB Patch Set - Logo, Pink Bolt & Grey Bolt",
    "description": "Complete the rad look with velcro backed patch to fit onto the Muc-Off Mountain Bike Clothing range. It includes 3 awesome patches in different designs to customise your apparel.",
    "price": 5,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-technicalapparelpatchset-0.jpg",
      "/products/chainlinesupply-technicalapparelpatchset-1.jpg",
      "/products/chainlinesupply-technicalapparelpatchset-2.jpg",
      "/products/chainlinesupply-technicalapparelpatchset-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0163",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Hardware",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "technical-apparel-patch-set-default",
        "title": "One Size",
        "price": 5,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "resolve-travel-adjustment-spacers",
    "title": "Resolve Dropper Post Travel Adjustment Spacers",
    "description": "Travel Adjustment Spacers and supplies for the Resolve Dropper Post The travel lengths of Resolve Dropper Post are fully customizable based on your bike and riding style. You can have travel-reduction spacers installed when ordering a post and they will be installed by a Wolf Tooth factory technician before shipment. Or you can purchase spacers separately and have them installed by a local bike shop mechanic. If you are comfortable with working on suspension components, you may be able to com...",
    "price": 5.95,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-resolvetraveladjustmentspacers-0.jpg",
      "/products/chainlinesupply-resolvetraveladjustmentspacers-1.jpg",
      "/products/chainlinesupply-resolvetraveladjustmentspacers-2.jpg",
      "/products/chainlinesupply-resolvetraveladjustmentspacers-3.jpg",
      "/products/chainlinesupply-resolvetraveladjustmentspacers-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0164",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Hardware",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "resolve-travel-adjustment-spacers-39821048348707",
        "title": "Resolve Dropper Post Travel Adjustment Spacers - Set of 10",
        "price": 5.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Resolve Dropper Post Travel Adjustment Spacers - Set of 10"
      },
      {
        "id": "resolve-travel-adjustment-spacers-39821048381475",
        "title": "Dropper Post Refill Fluid - 2oz",
        "price": 5.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Dropper Post Refill Fluid - 2oz"
      },
      {
        "id": "resolve-travel-adjustment-spacers-39821048414243",
        "title": "Resolve Dropper Post Travel Spacer + Fluid Kit",
        "price": 14.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Resolve Dropper Post Travel Spacer + Fluid Kit"
      },
      {
        "id": "resolve-travel-adjustment-spacers-39821048447011",
        "title": "Resolve Dropper Post Graduated Cylinder",
        "price": 4.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Resolve Dropper Post Graduated Cylinder"
      }
    ]
  },
  {
    "id": "replacement-computer-puck",
    "title": "Replacement Computer Puck with Screw",
    "description": "A replacement puck and screw compatible with Wahoo and Garmin computers respectively. Will fit in both the Chisela and Mensola computer mounts.",
    "price": 6,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-replacementcomputerpuck-0.jpg",
      "/products/chainlinesupply-replacementcomputerpuck-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0165",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Hardware",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "replacement-computer-puck-40353277280354",
        "title": "Garmin",
        "price": 6,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Garmin"
      },
      {
        "id": "replacement-computer-puck-40353277313122",
        "title": "Wahoo",
        "price": 6,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Wahoo"
      }
    ]
  },
  {
    "id": "cleat-tool",
    "title": "Cleat Tool",
    "description": "Our new cleat tool is designed to simplify the cleat installation process, and is ideal for dialing in cleat placement for both left and right shoes (or across multiple pairs of shoes). The visual guides built into the tool allow the rider to consistently achieve their preferred lateral, fore/aft, and rotational cleat position, while the shape of the tool allows for increased leverage during installation to prevent accidental twisting. And, for Crankbrothers pedal users, the built-in tread de...",
    "price": 6.99,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-cleattool-0.jpg",
      "/products/chainlinesupply-cleattool-1.jpg",
      "/products/chainlinesupply-cleattool-2.jpg",
      "/products/chainlinesupply-cleattool-3.jpg",
      "/products/chainlinesupply-cleattool-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0166",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Cleats",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "cleat-tool-default",
        "title": "One Size",
        "price": 6.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "valve-core-remover",
    "title": "Valve Core Remover",
    "description": "Introducing the ultimate Valve Core Remover Tool: Precision crafted for effortless core removal. Struggling with stubborn valve cores not your jam? Maintaining your tyres, tubes, or tubeless setup should be hassle-free, so we created the Valve Core Remover Tool. Crafted with precision from CNC machined 6061 aluminium, this tool is designed to make removing your valve cores quick and easy. Engineered to tackle both Presta and Schrader valves, say hello to your toolkit's latest addition.",
    "price": 7,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-valvecoreremover-0.jpg",
      "/products/chainlinesupply-valvecoreremover-1.jpg",
      "/products/chainlinesupply-valvecoreremover-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0167",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Valve",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "valve-core-remover-default",
        "title": "One Size",
        "price": 7,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "tubeless-valve-stem-replacement-parts",
    "title": "Tubeless Valve Stem Replacement Parts",
    "description": "Replacement parts for the tubeless valve stem kits Built for riders who demand precision and reliability from every part on their bike.",
    "price": 7.95,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-0.jpg",
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-1.jpg",
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-2.jpg",
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-3.jpg",
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-4.jpg",
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-5.jpg",
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-6.jpg",
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-7.jpg",
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-8.jpg",
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-9.jpg",
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-10.jpg",
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-11.jpg",
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-12.jpg",
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-13.jpg",
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-14.jpg",
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-15.jpg",
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-16.jpg",
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-17.jpg",
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-18.jpg",
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-19.jpg",
      "/products/chainlinesupply-tubelessvalvestemreplacementparts-20.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0168",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Valve",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "tubeless-valve-stem-replacement-parts-40331572936739",
        "title": "Tubeless Valve Nut Kit Black",
        "price": 7.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Tubeless Valve Nut Kit Black"
      },
      {
        "id": "tubeless-valve-stem-replacement-parts-40331572969507",
        "title": "Tubeless Valve Nut Kit Blue",
        "price": 7.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Tubeless Valve Nut Kit Blue"
      },
      {
        "id": "tubeless-valve-stem-replacement-parts-40331573002275",
        "title": "Tubeless Valve Nut Kit Red",
        "price": 7.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Tubeless Valve Nut Kit Red"
      },
      {
        "id": "tubeless-valve-stem-replacement-parts-40331573198883",
        "title": "Tubeless Valve Nut Kit Oil Slick",
        "price": 7.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Tubeless Valve Nut Kit Oil Slick"
      }
    ]
  },
  {
    "id": "bar-plug-replacement-parts",
    "title": "Bar End Plug Replacement Parts",
    "description": "Bar end plugs stop-up the open ends of the handle bars and are installed to prevent serious injury in the case of a fall. These are replacement parts for the bar end plugs. Related Products Alloy Bar End Plugs Grips and Bar Tape",
    "price": 7.95,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-barplugreplacementparts-0.jpg",
      "/products/chainlinesupply-barplugreplacementparts-1.jpg",
      "/products/chainlinesupply-barplugreplacementparts-2.jpg",
      "/products/chainlinesupply-barplugreplacementparts-3.jpg",
      "/products/chainlinesupply-barplugreplacementparts-4.jpg",
      "/products/chainlinesupply-barplugreplacementparts-5.jpg",
      "/products/chainlinesupply-barplugreplacementparts-6.jpg",
      "/products/chainlinesupply-barplugreplacementparts-7.jpg",
      "/products/chainlinesupply-barplugreplacementparts-8.jpg",
      "/products/chainlinesupply-barplugreplacementparts-9.jpg",
      "/products/chainlinesupply-barplugreplacementparts-10.jpg",
      "/products/chainlinesupply-barplugreplacementparts-11.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0169",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Component",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "bar-plug-replacement-parts-39943851474979",
        "title": "Alloy Cap / Black",
        "price": 7.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Alloy Cap / Black"
      },
      {
        "id": "bar-plug-replacement-parts-39943851540515",
        "title": "Alloy Cap / Red",
        "price": 7.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Alloy Cap / Red"
      },
      {
        "id": "bar-plug-replacement-parts-39943851573283",
        "title": "Alloy Cap / Orange",
        "price": 7.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Alloy Cap / Orange"
      },
      {
        "id": "bar-plug-replacement-parts-39943851606051",
        "title": "Alloy Cap / Gold",
        "price": 7.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Alloy Cap / Gold"
      }
    ]
  },
  {
    "id": "water-bottle-cage-bolts",
    "title": "Water Bottle Cage Bolts",
    "description": "Details matter when you are building up your ride. These M5x15mm water bottle cage bolts are the perfect finishing touch to a bike built with our colored headset spacers, chainrings, chainring bolts, and stem caps. Sold in packages of four. Compatibility Any bike with standard water bottle cage braze-ons Max torque: 4 N-m Apply a small amount of grease to threads before installing Note: bolts are for use on water bottle cages only. Never use these aluminum bolts in a structural application. R...",
    "price": 7.95,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-waterbottlecagebolts-0.jpg",
      "/products/chainlinesupply-waterbottlecagebolts-1.jpg",
      "/products/chainlinesupply-waterbottlecagebolts-2.jpg",
      "/products/chainlinesupply-waterbottlecagebolts-3.jpg",
      "/products/chainlinesupply-waterbottlecagebolts-4.jpg",
      "/products/chainlinesupply-waterbottlecagebolts-5.jpg",
      "/products/chainlinesupply-waterbottlecagebolts-6.jpg",
      "/products/chainlinesupply-waterbottlecagebolts-7.jpg",
      "/products/chainlinesupply-waterbottlecagebolts-8.jpg",
      "/products/chainlinesupply-waterbottlecagebolts-9.jpg",
      "/products/chainlinesupply-waterbottlecagebolts-10.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0170",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Hardware",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "water-bottle-cage-bolts-28361544261",
        "title": "Aluminum - 4 pcs. / Gold",
        "price": 7.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Aluminum - 4 pcs. / Gold"
      },
      {
        "id": "water-bottle-cage-bolts-25039044293",
        "title": "Aluminum - 4 pcs. / Orange",
        "price": 7.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Aluminum - 4 pcs. / Orange"
      },
      {
        "id": "water-bottle-cage-bolts-17644942277",
        "title": "Aluminum - 4 pcs. / Red",
        "price": 7.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Aluminum - 4 pcs. / Red"
      },
      {
        "id": "water-bottle-cage-bolts-17644942661",
        "title": "Aluminum - 4 pcs. / Ultraviolet Purple",
        "price": 7.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Aluminum - 4 pcs. / Ultraviolet Purple"
      }
    ]
  },
  {
    "id": "single-chainring-bolt-nut-for-1x",
    "title": "Single Chainring Bolt + Nut for 1X",
    "description": "We designed these bolts to be the best on the market. These are 6 mm long so they work perfectly with any bolt on single chainring that does not have threaded standoffs. Compatibility Any of our bolt-on Drop-Stop® chainrings with through holes Works with other brands single chainrings as well Related Products Wolf Tooth Drop-Stop chainrings Tech Specs Weight: 1 bolt - 2 gramsMaterial: 7075-T6 aluminumSize: M8 x.75 x 5Torque spec: 7-8 NM tightening torque with light grease on threads onlyMade ...",
    "price": 8.95,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-singlechainringboltnutfor1x-0.jpg",
      "/products/chainlinesupply-singlechainringboltnutfor1x-1.jpg",
      "/products/chainlinesupply-singlechainringboltnutfor1x-2.jpg",
      "/products/chainlinesupply-singlechainringboltnutfor1x-3.jpg",
      "/products/chainlinesupply-singlechainringboltnutfor1x-4.jpg",
      "/products/chainlinesupply-singlechainringboltnutfor1x-5.jpg",
      "/products/chainlinesupply-singlechainringboltnutfor1x-6.jpg",
      "/products/chainlinesupply-singlechainringboltnutfor1x-7.jpg",
      "/products/chainlinesupply-singlechainringboltnutfor1x-8.jpg",
      "/products/chainlinesupply-singlechainringboltnutfor1x-9.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0171",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Chainring",
      "Compatibility": "Universal",
      "Standard": "1x Narrow-Wide"
    },
    "variants": [
      {
        "id": "single-chainring-bolt-nut-for-1x-40663427612707",
        "title": "Aluminum / Black",
        "price": 8.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Aluminum / Black"
      },
      {
        "id": "single-chainring-bolt-nut-for-1x-40663427579939",
        "title": "Aluminum / Blue",
        "price": 8.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Aluminum / Blue"
      },
      {
        "id": "single-chainring-bolt-nut-for-1x-40663427743779",
        "title": "Aluminum / Espresso",
        "price": 8.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Aluminum / Espresso"
      },
      {
        "id": "single-chainring-bolt-nut-for-1x-40663427711011",
        "title": "Aluminum / Gold",
        "price": 8.95,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "Aluminum / Gold"
      }
    ]
  },
  {
    "id": "seatpost-clamp-purple",
    "title": "Seatpost Clamp - Purple - 36.4mm",
    "description": "The precision-engineered Wolf Tooth Seatpost Clamp secures your seatpost and looks good doing it. At the heart of this seatpost collar is our custom self-aligning bolt and anchor. The M5 bolt includes a spherical washer and mates with a cylindrical anchor barrel. This means that threads are always perfectly aligned, preventing binding and ensuring consistent clamping force. Machined from 6061 aluminum in our Minneapolis facility, the Wolf Tooth Seatpost Clamp is available in seven sizes. Comp...",
    "price": 8.97,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-seatpostclamppurple-0.jpg",
      "/products/chainlinesupply-seatpostclamppurple-1.jpg",
      "/products/chainlinesupply-seatpostclamppurple-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0172",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Component",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "seatpost-clamp-purple-40727404150819",
        "title": "Classic Purple / 28.6",
        "price": 12.76,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Classic Purple / 28.6"
      },
      {
        "id": "seatpost-clamp-purple-40727404445731",
        "title": "Classic Purple / 29.8",
        "price": 9.97,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "Classic Purple / 29.8"
      },
      {
        "id": "seatpost-clamp-purple-40727404773411",
        "title": "Classic Purple / 31.8",
        "price": 9.97,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "Classic Purple / 31.8"
      },
      {
        "id": "seatpost-clamp-purple-40727405101091",
        "title": "Classic Purple / 34.9",
        "price": 9.97,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "Classic Purple / 34.9"
      }
    ]
  },
  {
    "id": "seatpost-clamp-green",
    "title": "Seatpost Clamp - Green - 28.6 mm",
    "description": "The precision-engineered Wolf Tooth Seatpost Clamp secures your seatpost and looks good doing it. At the heart of this seatpost collar are our custom self-aligning bolt and anchor. The M5 bolt includes spherical washer and mates with a cylindrical anchor barrel. This means that threads are always perfectly aligned, preventing binding and ensuring consistent clamping force. Machined from 6061 aluminum in our Minneapolis facility, this Wolf Tooth Seatpost Clamp is available in two sizes. Compat...",
    "price": 8.97,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-seatpostclampgreen-0.jpg",
      "/products/chainlinesupply-seatpostclampgreen-1.jpg",
      "/products/chainlinesupply-seatpostclampgreen-2.jpg",
      "/products/chainlinesupply-seatpostclampgreen-3.jpg",
      "/products/chainlinesupply-seatpostclampgreen-4.jpg",
      "/products/chainlinesupply-seatpostclampgreen-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0173",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Component",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "seatpost-clamp-green-40175954591779",
        "title": "28.6 / Green",
        "price": 8.97,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "28.6 / Green"
      },
      {
        "id": "seatpost-clamp-green-40175954886691",
        "title": "29.8 / Green",
        "price": 14.97,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "29.8 / Green"
      }
    ]
  },
  {
    "id": "replacement-bolts-for-sram-direct-mount-chainrings",
    "title": "Replacement bolts for SRAM direct mount chainrings",
    "description": "It is easy to damage the shallow torx head when removing the 3 bolts that hold a direct mount ring to SRAM cranks. These bolts are direct replacements, or spares, for those 3 bolts. Compatibility Any SRAM crankset that has a 3-bolt direct mount spider or chainring Related Products L-wrench for installation of SRAM direct mount chainrings Direct Mount chainrings for SRAM Tech Specs Installation: Torque 6-7NmQuantity: Set of 3 boltsMaterial: high-quality M5x8 class 8.8 zinc plated alloy steelCo...",
    "price": 9.95,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-replacementboltsforsramdirectmountchainrings-0.jpg",
      "/products/chainlinesupply-replacementboltsforsramdirectmountchainrings-1.jpg",
      "/products/chainlinesupply-replacementboltsforsramdirectmountchainrings-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0174",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Chainring",
      "Compatibility": "SRAM",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "replacement-bolts-for-sram-direct-mount-chainrings-4234824645",
        "title": "Set of 3 M5x8 Bolt Kit",
        "price": 9.95,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Set of 3 M5x8 Bolt Kit"
      }
    ]
  },
  {
    "id": "replacement-dual-pivot-arm-handle-hex-screw",
    "title": "Replacement - Dual Pivot Arm Handle/Hex Screw",
    "description": "Replacement thumb handle and hex screw for the Quad Lock® 360 Dual Pivot Arms (medium and small). Built for riders who demand precision and reliability from every part on their bike.",
    "price": 9.99,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-replacementdualpivotarmhandlehexscrew-0.jpg",
      "/products/chainlinesupply-replacementdualpivotarmhandlehexscrew-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0175",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Hardware",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "replacement-dual-pivot-arm-handle-hex-screw-default",
        "title": "One Size",
        "price": 9.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "spacer-handlebar-mirror-mount",
    "title": "Motorcycle/Scooter - 2 x Spacers (10mm)",
    "description": "The Quad Lock® Index Mount Spacers provide extra clearance for the Quad Lock® Motorcycle Handlebar and Mirror Mounts. Use 1 or 2 spacers to get your preferred height and secure into place. Compatible with all Quad Lock 360™ products. PLEASE NOTE: These are only the Spacers. The mount base is not included. Screw Set required to stack Spacers. Included screws suit 1 Spacer height.",
    "price": 9.99,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-spacerhandlebarmirrormount-0.jpg",
      "/products/chainlinesupply-spacerhandlebarmirrormount-1.jpg",
      "/products/chainlinesupply-spacerhandlebarmirrormount-2.jpg",
      "/products/chainlinesupply-spacerhandlebarmirrormount-3.jpg",
      "/products/chainlinesupply-spacerhandlebarmirrormount-4.jpg",
      "/products/chainlinesupply-spacerhandlebarmirrormount-5.jpg",
      "/products/chainlinesupply-spacerhandlebarmirrormount-6.jpg",
      "/products/chainlinesupply-spacerhandlebarmirrormount-7.jpg",
      "/products/chainlinesupply-spacerhandlebarmirrormount-8.jpg",
      "/products/chainlinesupply-spacerhandlebarmirrormount-9.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0176",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Hardware",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "spacer-handlebar-mirror-mount-default",
        "title": "One Size",
        "price": 9.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "colored-lever-out-front-mount",
    "title": "Lever Mounts - Colored Levers",
    "description": "Customize the look of your Quad Lock® Mount with different colored levers to choose from in Black, Red, White, or Blue. Easily change your existing mount by attaching one of the custom colored lever options available. PLEASE NOTE: This is only the Mount Lever. The Mount base is not included. Lever is compatible with lever head mounts, excluding the Running Sports Armband.",
    "price": 9.99,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-coloredleveroutfrontmount-0.jpg",
      "/products/chainlinesupply-coloredleveroutfrontmount-1.jpg",
      "/products/chainlinesupply-coloredleveroutfrontmount-2.jpg",
      "/products/chainlinesupply-coloredleveroutfrontmount-3.jpg",
      "/products/chainlinesupply-coloredleveroutfrontmount-4.jpg",
      "/products/chainlinesupply-coloredleveroutfrontmount-5.jpg",
      "/products/chainlinesupply-coloredleveroutfrontmount-6.jpg",
      "/products/chainlinesupply-coloredleveroutfrontmount-7.jpg",
      "/products/chainlinesupply-coloredleveroutfrontmount-8.jpg",
      "/products/chainlinesupply-coloredleveroutfrontmount-9.jpg",
      "/products/chainlinesupply-coloredleveroutfrontmount-10.jpg",
      "/products/chainlinesupply-coloredleveroutfrontmount-11.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0177",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Component",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "colored-lever-out-front-mount-663521558544",
        "title": "Black",
        "price": 9.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Black"
      },
      {
        "id": "colored-lever-out-front-mount-663521591312",
        "title": "Red",
        "price": 9.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Red"
      },
      {
        "id": "colored-lever-out-front-mount-663521624080",
        "title": "White",
        "price": 9.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "White"
      },
      {
        "id": "colored-lever-out-front-mount-41463475503275",
        "title": "Blue",
        "price": 9.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Blue"
      }
    ]
  },
  {
    "id": "chain-coupler",
    "title": "Chain Coupler",
    "description": "The perfect way to add additional chains to your chain waxing rotation without having to re-string chains each time. Have multiple chains drying at the same time with additional chain couplers.",
    "price": 10,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-chaincoupler-0.jpg",
      "/products/chainlinesupply-chaincoupler-1.jpg",
      "/products/chainlinesupply-chaincoupler-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0178",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Chain",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "chain-coupler-default",
        "title": "One Size",
        "price": 10,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "razer-grips-closeout",
    "title": "Razer Grips - Closeout",
    "description": "These 5.0mm grips are low profile and lightweight, perfect if you prefer thinner grips. 30mm installed diameter creates a low profile for more sensitive bike handling 100% proprietary dual-density silicone compound provides excellent vibration damping and conforms to your hand for improved comfort while maintaining durability Tacky texture provides excellent grip with or without gloves in all weather conditions Includes bar end plugs Compatibility All mountain bike handlebars. Recommendations...",
    "price": 10.48,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-razergripscloseout-0.jpg",
      "/products/chainlinesupply-razergripscloseout-1.jpg",
      "/products/chainlinesupply-razergripscloseout-2.jpg",
      "/products/chainlinesupply-razergripscloseout-3.jpg",
      "/products/chainlinesupply-razergripscloseout-4.jpg",
      "/products/chainlinesupply-razergripscloseout-5.jpg",
      "/products/chainlinesupply-razergripscloseout-6.jpg",
      "/products/chainlinesupply-razergripscloseout-7.jpg",
      "/products/chainlinesupply-razergripscloseout-8.jpg",
      "/products/chainlinesupply-razergripscloseout-9.jpg",
      "/products/chainlinesupply-razergripscloseout-10.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0179",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Grips",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "razer-grips-closeout-40913286987811",
        "title": "Blue",
        "price": 10.48,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Blue"
      },
      {
        "id": "razer-grips-closeout-40913287020579",
        "title": "Green",
        "price": 10.48,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Green"
      },
      {
        "id": "razer-grips-closeout-40913287053347",
        "title": "Orange",
        "price": 10.48,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Orange"
      },
      {
        "id": "razer-grips-closeout-40913287118883",
        "title": "Ultraviolet Purple",
        "price": 10.48,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "Ultraviolet Purple"
      }
    ]
  },
  {
    "id": "karv-cam-grips-red",
    "title": "Karv Cam Grips - Closeout",
    "description": "Ergonomic grips with this unique cam profile lets you choose the position that best supports your hand position and style of riding. These 6.5mm grips are great for longer rides, as they reduce hand fatigue and finger numbness. 32mm installed diameter – handlebar diameter included – is perfect for most riders 100% proprietary dual-density silicone compound provides excellent vibration damping and conforms to your hand for improved comfort while maintaining durability Tacky texture provides ex...",
    "price": 10.78,
    "categorySlug": "components-bits",
    "images": [
      "/products/chainlinesupply-karvcamgripsred-0.jpg",
      "/products/chainlinesupply-karvcamgripsred-1.jpg",
      "/products/chainlinesupply-karvcamgripsred-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "CLS-CB-0180",
    "material": "Aluminum Alloy",
    "specs": {
      "Component": "Grips",
      "Compatibility": "Universal",
      "Standard": "Standard"
    },
    "variants": [
      {
        "id": "karv-cam-grips-red-40913292918819",
        "title": "Red",
        "price": 10.78,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Red"
      }
    ]
  }
];

export const categories = [
  {
    "slug": "mounts-accessories",
    "name": "Mounts & Device Holders"
  },
  {
    "slug": "bike-locks",
    "name": "Locks & Security"
  },
  {
    "slug": "bike-bags",
    "name": "Bags & Storage"
  },
  {
    "slug": "pumps-tools",
    "name": "Pumps & Repair Tools"
  },
  {
    "slug": "care-maintenance",
    "name": "Care & Protection"
  },
  {
    "slug": "components-bits",
    "name": "Components & Spares"
  }
];
