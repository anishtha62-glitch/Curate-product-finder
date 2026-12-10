
const products = [
    // SKIN CARE
    {
        id: 1,
        brand: "Dot & Key",
        name: "Vitamin C + E Gel Face Wash",
        category: "Skin Care",
        price: 249,
        description: "A refreshing daily cleansing option.",
        image: "https://placehold.co/600x600/F0E9DF/183D35?text=Face+Wash",
        link: "https://www.dotandkey.com/",
        concerns: ["Daily Care", "Oiliness"],
        skinType: ["Oily", "Normal", "All"]
    },
    {
        id: 2,
        brand: "Dot & Key",
        name: "Vitamin C + E Gel Moisturizer",
        category: "Skin Care",
        price: 495,
        description: "Lightweight daily hydration.",
        image: "https://placehold.co/600x600/E8EFE8/183D35?text=Moisturizer",
        link: "https://www.dotandkey.com/",
        concerns: ["Hydration", "Dryness"],
        skinType: ["Dry", "Normal", "All"]
    },
    {
        id: 3,
        brand: "Simple",
        name: "Refreshing Facial Wash",
        category: "Skin Care",
        price: 275,
        description: "A gentle everyday cleansing choice.",
        image: "https://placehold.co/600x600/F0E9DF/183D35?text=Cleanser",
        link: "https://www.simpleskincare.in/",
        concerns: ["Daily Care", "Dryness"],
        skinType: ["Dry", "Normal", "All"]
    },
    {
        id: 4,
        brand: "Pond's",
        name: "Light Moisturiser",
        category: "Skin Care",
        price: 180,
        description: "An everyday lightweight moisturiser.",
        image: "https://placehold.co/600x600/E8EFE8/183D35?text=Light+Cream",
        link: "https://www.ponds.in/",
        concerns: ["Hydration", "Dryness"],
        skinType: ["Dry", "Normal", "All"]
    },
    {
        id: 5,
        brand: "Himalaya",
        name: "Neem Face Wash",
        category: "Skin Care",
        price: 120,
        description: "A familiar everyday face wash.",
        image: "https://placehold.co/600x600/F0E9DF/183D35?text=Neem+Wash",
        link: "https://himalayawellness.in/",
        concerns: ["Daily Care", "Oiliness"],
        skinType: ["Oily", "Normal", "All"]
    },

    // MAKEUP
    {
        id: 6,
        brand: "MARS",
        name: "Matte Muse Mousse Lipstick",
        category: "Makeup",
        price: 299,
        description: "A comfortable matte-look lip colour.",
        image: "https://placehold.co/600x600/F2E5E1/183D35?text=Lipstick",
        link: "https://marscosmetics.in/",
        concerns: ["Everyday Look"],
        skinType: ["All"]
    },
    {
        id: 7,
        brand: "Swiss Beauty",
        name: "Liquid Concealer",
        category: "Makeup",
        price: 249,
        description: "A simple base makeup essential.",
        image: "https://placehold.co/600x600/EADFD4/183D35?text=Concealer",
        link: "https://swissbeauty.in/",
        concerns: ["Everyday Look"],
        skinType: ["All"]
    },
    {
        id: 8,
        brand: "Blue Heaven",
        name: "Hyper Matte Foundation",
        category: "Makeup",
        price: 199,
        description: "An affordable makeup base option.",
        image: "https://placehold.co/600x600/F0E9DF/183D35?text=Foundation",
        link: "https://blueheavencosmetics.in/",
        concerns: ["Everyday Look"],
        skinType: ["All"]
    },
    {
        id: 9,
        brand: "Insight Cosmetics",
        name: "Lip & Cheek Tint",
        category: "Makeup",
        price: 150,
        description: "A versatile colour for everyday looks.",
        image: "https://placehold.co/600x600/F2E5E1/183D35?text=Cheek+Tint",
        link: "https://insightcosmetics.in/",
        concerns: ["Everyday Look"],
        skinType: ["All"]
    },
    {
        id: 10,
        brand: "Elle 18",
        name: "Color Pop Lipstick",
        category: "Makeup",
        price: 120,
        description: "An easy everyday lip colour.",
        image: "https://placehold.co/600x600/EADFD4/183D35?text=Color+Pop",
        link: "https://www.elle18.com/",
        concerns: ["Everyday Look"],
        skinType: ["All"]
    },

    // HAIR CARE
    {
        id: 11,
        brand: "Plum",
        name: "Olive & Macadamia Shampoo",
        category: "Hair Care",
        price: 399,
        description: "A hair cleansing option for your routine.",
        image: "https://placehold.co/600x600/E8EFE8/183D35?text=Shampoo",
        link: "https://plumgoodness.com/",
        concerns: ["Hair Care", "Dryness"],
        hairType: ["Dry", "Normal", "All"]
    },
    {
        id: 12,
        brand: "L'Oreal Paris",
        name: "Dream Lengths Conditioner",
        category: "Hair Care",
        price: 299,
        description: "A conditioner for everyday hair care.",
        image: "https://placehold.co/600x600/F0E9DF/183D35?text=Conditioner",
        link: "https://www.lorealparis.co.in/",
        concerns: ["Hair Care", "Dryness"],
        hairType: ["Dry", "Normal", "All"]
    },
    {
        id: 13,
        brand: "Dove",
        name: "Daily Shine Shampoo",
        category: "Hair Care",
        price: 180,
        description: "A simple everyday shampoo option.",
        image: "https://placehold.co/600x600/E8EFE8/183D35?text=Hair+Shampoo",
        link: "https://www.dove.com/in/",
        concerns: ["Hair Care", "Oiliness"],
        hairType: ["Oily", "Normal", "All"]
    },
    {
        id: 14,
        brand: "Tresemme",
        name: "Keratin Smooth Conditioner",
        category: "Hair Care",
        price: 250,
        description: "A smoothing conditioner option.",
        image: "https://placehold.co/600x600/F0E9DF/183D35?text=Smooth+Care",
        link: "https://www.tresemme.com/in/",
        concerns: ["Hair Care", "Dryness"],
        hairType: ["Dry", "Normal", "All"]
    },
    {
        id: 15,
        brand: "Mamaearth",
        name: "Onion Hair Oil",
        category: "Hair Care",
        price: 399,
        description: "An oil option for a hair-care routine.",
        image: "https://placehold.co/600x600/E8EFE8/183D35?text=Hair+Oil",
        link: "https://mamaearth.in/",
        concerns: ["Hair Care", "Dryness"],
        hairType: ["Dry", "Normal", "All"]
    },

    // FRAGRANCE
    {
        id: 16,
        brand: "Engage",
        name: "W2 Perfume Spray",
        category: "Fragrance",
        price: 199,
        description: "A fragrance option for everyday use.",
        image: "https://placehold.co/600x600/F2E5E1/183D35?text=Perfume",
        link: "https://www.engagefragrance.com/",
        concerns: ["Everyday Look"]
    },
    {
        id: 17,
        brand: "Fogg",
        name: "Body Spray",
        category: "Fragrance",
        price: 220,
        description: "An easy everyday fragrance choice.",
        image: "https://placehold.co/600x600/E8EFE8/183D35?text=Body+Spray",
        link: "https://www.fogg.in/",
        concerns: ["Everyday Look"]
    },
    {
        id: 18,
        brand: "Bella Vita",
        name: "Luxury Perfume",
        category: "Fragrance",
        price: 399,
        description: "An affordable fragrance collection option.",
        image: "https://placehold.co/600x600/F2E5E1/183D35?text=Luxury+Perfume",
        link: "https://bellavitaluxury.co.in/",
        concerns: ["Everyday Look"]
    },
    {
        id: 19,
        brand: "Denver",
        name: "Perfume Body Spray",
        category: "Fragrance",
        price: 250,
        description: "A fragrance for daily wear.",
        image: "https://placehold.co/600x600/E8EFE8/183D35?text=Denver",
        link: "https://www.denverformen.com/",
        concerns: ["Everyday Look"]
    },
    {
        id: 20,
        brand: "Layer'r",
        name: "Wottagirl Body Splash",
        category: "Fragrance",
        price: 210,
        description: "A light fragrance option.",
        image: "https://placehold.co/600x600/F2E5E1/183D35?text=Body+Splash",
        link: "https://www.layerwottagirl.com/",
        concerns: ["Everyday Look"]
    },

    // BODY CARE
    {
        id: 21,
        brand: "Dot & Key",
        name: "Barrier Repair Body Lotion",
        category: "Body Care",
        price: 395,
        description: "A daily body moisturising option.",
        image: "https://placehold.co/600x600/E8EFE8/183D35?text=Body+Lotion",
        link: "https://www.dotandkey.com/",
        concerns: ["Dryness", "Hydration"]
    },
    {
        id: 22,
        brand: "Nivea",
        name: "Body Milk Lotion",
        category: "Body Care",
        price: 250,
        description: "An everyday body moisturiser.",
        image: "https://placehold.co/600x600/F0E9DF/183D35?text=Body+Milk",
        link: "https://www.nivea.in/",
        concerns: ["Dryness", "Hydration"]
    },
    {
        id: 23,
        brand: "Vaseline",
        name: "Deep Moisture Lotion",
        category: "Body Care",
        price: 199,
        description: "A body lotion for daily hydration.",
        image: "https://placehold.co/600x600/E8EFE8/183D35?text=Moisture",
        link: "https://www.vaseline.com/in/",
        concerns: ["Dryness", "Hydration"]
    },
    {
        id: 24,
        brand: "Joy",
        name: "Honey & Almond Body Lotion",
        category: "Body Care",
        price: 180,
        description: "An everyday body-care option.",
        image: "https://placehold.co/600x600/F0E9DF/183D35?text=Almond+Lotion",
        link: "https://joypersonalcare.com/",
        concerns: ["Dryness", "Hydration"]
    },
    {
        id: 25,
        brand: "Dove",
        name: "Cream Beauty Bathing Bar",
        category: "Body Care",
        price: 120,
        description: "A gentle everyday bathing option.",
        image: "https://placehold.co/600x600/E8EFE8/183D35?text=Beauty+Bar",
        link: "https://www.dove.com/in/",
        concerns: ["Daily Care", "Dryness"]
    }
];
