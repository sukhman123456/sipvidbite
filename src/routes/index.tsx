import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo, useEffect } from "react";
import {
  Phone,
  MessageCircle,
  Instagram,
  MapPin,
  Clock,
  Star,
  ShoppingBag,
  Plus,
  Minus,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Flame,
  Utensils,
  Car,
  Bike,
  Heart,
  CheckCircle2,
  Search,
  X,
  Share2,
  Award,
  ShieldCheck,
  Coffee,
  ArrowUpRight,
  Eye,
  SlidersHorizontal,
  Leaf,
  Check,
  Layers,
  ArrowDown,
  ArrowRight,
  Compass,
  Menu as MenuIcon,
  Quote,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

// ==========================================
// CONFIGURATION & BRAND DATA
// ==========================================
const BRAND = {
  name: "SIP VID BITE",
  tagline: "Sip the Vibe. Savor Every Bite.",
  descriptor: "Specialty Coffee, Artisan Bakery & Culinary Bistro",
  subtext:
    "Where ethically sourced single-origin Arabica roasts, stone-baked levain pizzas, and tranquil architectural warmth converge in quiet luxury.",
  phone: "+919876543210",
  displayPhone: "+91 98765 43210",
  whatsappNumber: "919876543210",
  instagramHandle: "@sip_vid_bite",
  instagramUrl: "https://www.instagram.com/sip_vid_bite",
  address: "Near GT Road / College Road, Main Market, Gurdaspur, Punjab 143521",
  timing: "08:00 AM – 11:00 PM (Daily)",
  googleMapsUrl: "https://maps.google.com/?q=Gurdaspur+Punjab+India",
  rating: "4.9",
  reviewsCount: "580+",
};

// ==========================================
// MENU DATA & TYPE DEFINITIONS
// ==========================================
interface CustomOption {
  name: string;
  priceDiff: number;
}

interface MenuItem {
  id: string;
  name: string;
  category: "coffee" | "cold-drinks" | "breakfast" | "desserts" | "snacks";
  categoryLabel: string;
  price: number;
  displayPrice: string;
  description: string;
  image: string;
  isVeg: boolean;
  isPopular?: boolean;
  isChefSpecial?: boolean;
  rating: string;
  reviewsCount: number;
  prepTime: string;
  calories?: string;
  ingredients: string[];
  sizes?: CustomOption[];
  addons?: CustomOption[];
}

const MENU_ITEMS: MenuItem[] = [
  // 1. COFFEE
  {
    id: "c_1",
    name: "Artisan Saffron Spanish Latte",
    category: "coffee",
    categoryLabel: "Signature Brew",
    price: 189,
    displayPrice: "₹189",
    description:
      "Double pulled Arabica espresso layered with slow-simmered Kashmiri saffron milk, condensed cream & cardamom dust.",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=900&q=80",
    isVeg: true,
    isPopular: true,
    isChefSpecial: true,
    rating: "4.9",
    reviewsCount: 240,
    prepTime: "5-6 mins",
    calories: "190 kcal",
    ingredients: ["Single-Origin Arabica", "Kashmiri Saffron", "Condensed Cream", "Micro-Foam"],
    sizes: [
      { name: "Regular (250ml)", priceDiff: 0 },
      { name: "Grande (350ml)", priceDiff: 40 },
    ],
    addons: [
      { name: "Extra Espresso Shot", priceDiff: 30 },
      { name: "Oat Milk Upgrade", priceDiff: 35 },
    ],
  },
  {
    id: "c_2",
    name: "Toasted Hazelnut Cold Frappé",
    category: "coffee",
    categoryLabel: "Iced Special",
    price: 199,
    displayPrice: "₹199",
    description:
      "Chilled dark roast espresso blended with Piedmont hazelnut praline, rich cream gelato, and shaved chocolate curls.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80",
    isVeg: true,
    isPopular: true,
    rating: "4.9",
    reviewsCount: 195,
    prepTime: "6-8 mins",
    calories: "280 kcal",
    ingredients: ["Cold Brew Espresso", "Roasted Hazelnut Paste", "Dairy Gelato", "Whipped Cloud"],
    sizes: [
      { name: "Standard (300ml)", priceDiff: 0 },
      { name: "Large (450ml)", priceDiff: 45 },
    ],
  },
  {
    id: "c_3",
    name: "Velvet Vanilla Flat White",
    category: "coffee",
    categoryLabel: "Hot Classic",
    price: 149,
    displayPrice: "₹149",
    description:
      "Silky double ristretto harmonized with steamed whole milk and delicate notes of pure Madagascar vanilla bean.",
    image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=900&q=80",
    isVeg: true,
    rating: "4.8",
    reviewsCount: 132,
    prepTime: "4-5 mins",
    calories: "145 kcal",
    ingredients: ["Double Ristretto", "Madagascar Vanilla", "Steamed Whole Milk"],
    sizes: [
      { name: "Regular (220ml)", priceDiff: 0 },
      { name: "Grande (320ml)", priceDiff: 35 },
    ],
  },
  {
    id: "c_4",
    name: "Slow Cold-Drip Citrus Tonic",
    category: "coffee",
    categoryLabel: "Cold Drip",
    price: 179,
    displayPrice: "₹179",
    description:
      "18-hour Kyoto slow-steeped single origin cold brew served over crystal ice with botanical citrus tonic & charred orange.",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=80",
    isVeg: true,
    isChefSpecial: true,
    rating: "5.0",
    reviewsCount: 88,
    prepTime: "3-4 mins",
    calories: "50 kcal",
    ingredients: ["Single-Origin Cold Brew", "Citrus Botanical Tonic", "Fresh Mint", "Orange Zest"],
  },

  // 2. COLD DRINKS
  {
    id: "cd_1",
    name: "Blue Curacao Wild Mint Sparkler",
    category: "cold-drinks",
    categoryLabel: "Cold Elixir",
    price: 149,
    displayPrice: "₹149",
    description:
      "Vibrant citrus infusion with muddled Persian lime, wild mountain mint leaves, and effervescent sparkling soda.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
    isVeg: true,
    isPopular: true,
    rating: "4.8",
    reviewsCount: 160,
    prepTime: "4-5 mins",
    calories: "90 kcal",
    ingredients: ["Blue Curacao", "Persian Lime", "Mountain Mint", "Sparkling Water"],
  },
  {
    id: "cd_2",
    name: "Passionfruit Hibiscus Iced Brew",
    category: "cold-drinks",
    categoryLabel: "Iced Tea",
    price: 159,
    displayPrice: "₹159",
    description:
      "Tropical passionfruit nectar steeped with organic hibiscus petals, wild berry pearls, and crushed crystal ice.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80",
    isVeg: true,
    isChefSpecial: true,
    rating: "4.9",
    reviewsCount: 145,
    prepTime: "4-5 mins",
    calories: "105 kcal",
    ingredients: ["Passionfruit Puree", "Organic Hibiscus", "Berry Pearls", "Cane Sugar"],
  },
  {
    id: "cd_3",
    name: "Belgian Dark Ganache Thickshake",
    category: "cold-drinks",
    categoryLabel: "Artisan Shake",
    price: 179,
    displayPrice: "₹179",
    description:
      "Molten dark Belgian cocoa whipped into artisanal vanilla bean gelato, topped with dark chocolate curls and fleur de sel.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=80",
    isVeg: true,
    isPopular: true,
    rating: "5.0",
    reviewsCount: 290,
    prepTime: "6-7 mins",
    calories: "390 kcal",
    ingredients: ["Belgian Cocoa Ganache", "Vanilla Bean Gelato", "Heavy Cream", "Choco Flakes"],
  },

  // 3. BREAKFAST & MAINS
  {
    id: "b_3",
    name: "Signature Stone-Baked Cheesy Pizza",
    category: "breakfast",
    categoryLabel: "Stone-Baked Pizza",
    price: 299,
    displayPrice: "₹299",
    description:
      "Handcrafted fresh dough baked in stone ovens by our master chefs with 100% pure mozzarella, black olives, bell peppers, and fresh herbs.",
    image: "/images/sip-vid-bite-kitchen.jpg",
    isVeg: true,
    isPopular: true,
    isChefSpecial: true,
    rating: "5.0",
    reviewsCount: 420,
    prepTime: "12-15 mins",
    calories: "680 kcal",
    ingredients: ["Fresh Rolled Dough", "Pure Dairy Mozzarella", "Black Olives", "Sweet Corn", "Herb Glaze"],
    sizes: [
      { name: "Regular 7-inch", priceDiff: 0 },
      { name: "Medium 9-inch", priceDiff: 150 },
      { name: "Large 12-inch", priceDiff: 280 },
    ],
    addons: [{ name: "Cheese Burst Edge", priceDiff: 60 }],
  },
  {
    id: "b_1",
    name: "Truffle Mushroom & Brie Sourdough",
    category: "breakfast",
    categoryLabel: "Breakfast & Toast",
    price: 269,
    displayPrice: "₹269",
    description:
      "Sautéed wild shiitake and button mushrooms, melted French brie cheese, thyme-infused honey on toasted country sourdough.",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80",
    isVeg: true,
    isPopular: true,
    isChefSpecial: true,
    rating: "4.9",
    reviewsCount: 175,
    prepTime: "10-12 mins",
    calories: "410 kcal",
    ingredients: ["Artisan Sourdough", "Wild Mushrooms", "French Brie", "White Truffle Oil", "Thyme"],
  },
  {
    id: "b_2",
    name: "Gourmet Triple-Decker Club Sandwich",
    category: "breakfast",
    categoryLabel: "Sandwiches",
    price: 249,
    displayPrice: "₹249",
    description:
      "Toasted artisan brioche layered with herb-roasted chicken breast, cheddar cheese, farm egg, tomatoes & Dijon aioli.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80",
    isVeg: false,
    isPopular: true,
    rating: "4.9",
    reviewsCount: 210,
    prepTime: "10-12 mins",
    calories: "540 kcal",
    ingredients: ["Brioche Toast", "Roasted Chicken", "Aged Cheddar", "Farm Egg", "Dijon Mustard"],
  },
  {
    id: "b_4",
    name: "Creamy Velvet Makhni Penne Pasta",
    category: "breakfast",
    categoryLabel: "Pasta",
    price: 219,
    displayPrice: "₹219",
    description:
      "Italian penne tossed in rich, velvety Punjabi makhni gravy, roasted bell peppers, and shaved parmesan.",
    image: "https://images.unsplash.com/photo-1621996346565-e3d5d62810d2?auto=format&fit=crop&w=900&q=80",
    isVeg: true,
    isPopular: true,
    rating: "4.9",
    reviewsCount: 160,
    prepTime: "10-12 mins",
    calories: "510 kcal",
    ingredients: ["Italian Penne", "Makhni Reduction", "Roasted Peppers", "Shaved Parmesan"],
  },

  // 4. DESSERTS
  {
    id: "d_1",
    name: "Hot Sizzling Brownie & Vanilla Gelato",
    category: "desserts",
    categoryLabel: "Skillet Dessert",
    price: 169,
    displayPrice: "₹169",
    description:
      "Fudgy warm walnut chocolate brownie on a sizzling skillet, topped with cold Madagascar vanilla gelato and hot fudge cascade.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80",
    isVeg: true,
    isPopular: true,
    isChefSpecial: true,
    rating: "5.0",
    reviewsCount: 310,
    prepTime: "6-8 mins",
    calories: "450 kcal",
    ingredients: ["Fudgy Walnut Brownie", "Madagascar Gelato", "Dark Chocolate Ganache"],
  },
  {
    id: "d_2",
    name: "Belgian Nutella Pearl Waffle",
    category: "desserts",
    categoryLabel: "Artisan Waffle",
    price: 189,
    displayPrice: "₹189",
    description:
      "Crisp Liège pearl-sugar waffle slathered with rich hazelnut Nutella, fresh strawberries, and icing sugar snow.",
    image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=900&q=80",
    isVeg: true,
    rating: "4.9",
    reviewsCount: 140,
    prepTime: "8-10 mins",
    calories: "480 kcal",
    ingredients: ["Belgian Liège Waffle", "Nutella", "Fresh Strawberries", "Vanilla Cream"],
  },

  // 5. SNACKS & BITES
  {
    id: "s_1",
    name: "Smoky Tandoori Paneer Crunch Burger",
    category: "snacks",
    categoryLabel: "Gourmet Burger",
    price: 169,
    displayPrice: "₹169",
    description:
      "Crispy spiced paneer steak bathed in signature smoky tandoori relish, fresh iceberg lettuce, and toasted brioche bun.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
    isVeg: true,
    isPopular: true,
    rating: "4.8",
    reviewsCount: 225,
    prepTime: "8-10 mins",
    calories: "490 kcal",
    ingredients: ["Paneer Steak", "Tandoori Aioli", "Iceberg Slaw", "Toasted Brioche"],
  },
  {
    id: "s_2",
    name: "Signature Cheese & Saucy Wrap",
    category: "snacks",
    categoryLabel: "Gourmet Wrap",
    price: 179,
    displayPrice: "₹179",
    description:
      "Warm toasted tortilla rolled with molten cheddar core, crispy filings, crunchy vegetable ribbons & chipotle dressing.",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=80",
    isVeg: true,
    isPopular: true,
    rating: "4.9",
    reviewsCount: 198,
    prepTime: "7-9 mins",
    calories: "420 kcal",
    ingredients: ["Tortilla Wrap", "Melted Cheddar Core", "Crunchy Fillings", "Chipotle Aioli"],
  },
  {
    id: "s_3",
    name: "Loaded Cheesy Jalapeño Fries",
    category: "snacks",
    categoryLabel: "Artisan Fries",
    price: 159,
    displayPrice: "₹159",
    description:
      "Skin-on golden potato fries smothered in hot jalapeño cheese sauce, peri-peri seasoning dust, and fresh scallions.",
    image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=900&q=80",
    isVeg: true,
    rating: "4.8",
    reviewsCount: 215,
    prepTime: "6-8 mins",
    calories: "390 kcal",
    ingredients: ["Skin-On Potatoes", "Jalapeño Cheese Sauce", "Peri Peri Dust", "Spring Onions"],
  },
];

// Category Tabs Configuration
const CATEGORIES = [
  { id: "all", label: "All Offerings" },
  { id: "coffee", label: "Coffee" },
  { id: "cold-drinks", label: "Cold Drinks" },
  { id: "breakfast", label: "Breakfast & Mains" },
  { id: "desserts", label: "Desserts" },
  { id: "snacks", label: "Snacks & Bites" },
];

// Featured / Signature Favorites items
const SIGNATURE_FAVORITES = [
  {
    id: "fav_3",
    name: "Handcrafted Artisan Pizza",
    category: "Stone-Oven Bakery",
    price: "₹299",
    description: "Stone-baked dough, fresh toppings & pure dairy cheese in our signature Sip & Bite box.",
    image: "/images/sip-vid-bite-kitchen.jpg",
    tag: "Master Craft",
  },
  {
    id: "fav_1",
    name: "Saffron Spanish Latte",
    category: "Single-Origin Brew",
    price: "₹189",
    description: "Kashmiri saffron infused condensed milk layered with double pulled espresso.",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=900&q=80",
    tag: "Signature Blend",
  },
  {
    id: "fav_2",
    name: "Truffle Mushroom Sourdough",
    category: "Artisan Kitchen",
    price: "₹269",
    description: "Wild sautéed shiitake, French brie, thyme honey on toasted levain.",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80",
    tag: "Chef's Special",
  },
  {
    id: "fav_4",
    name: "Hot Sizzling Brownie Gelato",
    category: "Skillet Bakery",
    price: "₹169",
    description: "Warm walnut fudge brownie with cold Madagascar vanilla gelato.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80",
    tag: "Indulgent",
  },
];

// Gallery Images (Editorial Grid)
const GALLERY_ITEMS = [
  {
    src: "/images/sip-vid-bite-host.jpg",
    title: "Warm Welcome at the Counter",
    tag: "Our Host",
    aspect: "col-span-2 row-span-2 aspect-[4/3] md:aspect-auto",
  },
  {
    src: "/images/sip-vid-bite-kitchen.jpg",
    title: "Stone-Baked Artisan Pizza & Signature Box",
    tag: "Kitchen Craft",
    aspect: "aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80",
    title: "Artisan Latte Pour",
    tag: "Barista Craft",
    aspect: "aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    title: "Evening Candlelight Moments",
    tag: "Ambience",
    aspect: "aspect-[4/3]",
  },
  {
    src: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
    title: "Freshly Sliced Artisan Toast",
    tag: "Kitchen",
    aspect: "aspect-[4/3]",
  },
];

// Testimonials
const TESTIMONIALS = [
  {
    id: 1,
    quote:
      "A masterclass in specialty coffee. The Spanish Saffron Latte and Truffle Sourdough are unmatched. The ambiance feels like a chic European bistro right here in town.",
    name: "Dr. Prabhjot Singh",
    role: "Architect & Regular Guest",
    rating: 5,
  },
  {
    id: 2,
    quote:
      "From the gentle background jazz to the precision of their pour-overs, SIP VID BITE is my sacred morning retreat. Seamless WhatsApp ordering too.",
    name: "Mehak Mehra",
    role: "Creative Director",
    rating: 5,
  },
  {
    id: 3,
    quote:
      "The Handcrafted Pizza and Sizzling Brownie are legendary with our family. High-end atmosphere without being pretentious. Truly exceptional hospitality.",
    name: "Amaninder Gill",
    role: "Food Enthusiast",
    rating: 5,
  },
];

function Index() {
  // 1. Page Load Intro Animation State
  const [introFinished, setIntroFinished] = useState<boolean>(false);
  const [introCurtainRemoved, setIntroCurtainRemoved] = useState<boolean>(false);

  // 2. Scroll Parallax & Navbar State
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [scrollY, setScrollY] = useState<number>(0);
  const [activeNav, setActiveNav] = useState<string>("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // 3. Menu filters
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [dietFilter, setDietFilter] = useState<"all" | "veg" | "non-veg">("all");

  // 4. Quick View Modal
  const [activeModalItem, setActiveModalItem] = useState<MenuItem | null>(null);
  const [modalSizeIndex, setModalSizeIndex] = useState<number>(0);
  const [modalSelectedAddons, setModalSelectedAddons] = useState<string[]>([]);
  const [modalQuantity, setModalQuantity] = useState<number>(1);
  const [modalNotes, setModalNotes] = useState<string>("");
  const [modalSuccess, setModalSuccess] = useState<boolean>(false);

  // 5. Testimonial Carousel Auto-Play Index
  const [activeReviewIdx, setActiveReviewIdx] = useState<number>(0);
  const [isReviewPaused, setIsReviewPaused] = useState<boolean>(false);

  // 6. Gallery lightbox
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // 7. Cart Tray state
  const [cart, setCart] = useState<{
    [id: string]: {
      item: MenuItem;
      quantity: number;
      sizeName?: string;
      addons?: string[];
      unitPrice: number;
    };
  }>({});
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [orderMode, setOrderMode] = useState<"delivery" | "dine-in" | "takeaway">("delivery");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerAddress, setCustomerAddress] = useState<string>("");
  const [orderInstructions, setOrderInstructions] = useState<string>("");

  // Initial cinematic page load sequence
  useEffect(() => {
    const timer1 = setTimeout(() => setIntroFinished(true), 900);
    const timer2 = setTimeout(() => setIntroCurtainRemoved(true), 1500);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  // Scroll listener for sticky glass nav & parallax
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;
          setScrollY(currentY);
          setIsScrolled(currentY > 30);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-play Testimonial Slider (Every 6 seconds)
  useEffect(() => {
    if (isReviewPaused) return;
    const interval = setInterval(() => {
      setActiveReviewIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isReviewPaused]);

  // Close modals on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModalItem(null);
        setLightboxImage(null);
        setIsCartOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Filter menu items
  const filteredMenuItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchCat = selectedCategory === "all" || item.category === selectedCategory;
      const matchSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.ingredients.some((ing) => ing.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchDiet =
        dietFilter === "all" ? true : dietFilter === "veg" ? item.isVeg : !item.isVeg;
      return matchCat && matchSearch && matchDiet;
    });
  }, [selectedCategory, searchQuery, dietFilter]);

  // Open item modal
  const openItemModal = (item: MenuItem) => {
    setActiveModalItem(item);
    setModalSizeIndex(0);
    setModalSelectedAddons([]);
    setModalQuantity(1);
    setModalNotes("");
    setModalSuccess(false);
  };

  // Add customized item to cart
  const handleAddModalToCart = () => {
    if (!activeModalItem) return;
    const size = activeModalItem.sizes?.[modalSizeIndex];
    const sizeDiff = size ? size.priceDiff : 0;
    const addonsDiff = modalSelectedAddons.reduce((sum, name) => {
      const addon = activeModalItem.addons?.find((a) => a.name === name);
      return sum + (addon ? addon.priceDiff : 0);
    }, 0);

    const unitPrice = activeModalItem.price + sizeDiff + addonsDiff;
    const cartKey = `${activeModalItem.id}-${size?.name || "std"}-${modalSelectedAddons.sort().join("-")}`;

    setCart((prev) => {
      const existing = prev[cartKey];
      return {
        ...prev,
        [cartKey]: {
          item: activeModalItem,
          quantity: (existing?.quantity || 0) + modalQuantity,
          sizeName: size?.name,
          addons: modalSelectedAddons,
          unitPrice,
        },
      };
    });

    setModalSuccess(true);
    setTimeout(() => {
      setModalSuccess(false);
      setActiveModalItem(null);
    }, 600);
  };

  // Quick 1-click add base item from card "+" button
  const quickAddBase = (item: MenuItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const cartKey = `${item.id}-std-`;
    setCart((prev) => {
      const existing = prev[cartKey];
      return {
        ...prev,
        [cartKey]: {
          item,
          quantity: (existing?.quantity || 0) + 1,
          unitPrice: item.price,
        },
      };
    });
  };

  const quickRemoveBase = (item: MenuItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const cartKey = `${item.id}-std-`;
    setCart((prev) => {
      const existing = prev[cartKey];
      if (!existing) return prev;
      if (existing.quantity > 1) {
        return {
          ...prev,
          [cartKey]: { ...existing, quantity: existing.quantity - 1 },
        };
      }
      const next = { ...prev };
      delete next[cartKey];
      return next;
    });
  };

  const totalCartCount = useMemo(() => {
    return Object.values(cart).reduce((sum, entry) => sum + entry.quantity, 0);
  }, [cart]);

  const totalCartPrice = useMemo(() => {
    return Object.values(cart).reduce((sum, entry) => sum + entry.unitPrice * entry.quantity, 0);
  }, [cart]);

  // WhatsApp Order Link generator
  const getWhatsAppLink = (customMsg?: string) => {
    let message = customMsg;
    if (!message) {
      if (totalCartCount > 0) {
        const itemLines = Object.values(cart)
          .map((entry) => {
            const sizeStr = entry.sizeName ? ` [${entry.sizeName}]` : "";
            const addonsStr =
              entry.addons && entry.addons.length > 0 ? ` (+ ${entry.addons.join(", ")})` : "";
            return `• ${entry.quantity}x ${entry.item.name}${sizeStr}${addonsStr} (₹${
              entry.unitPrice * entry.quantity
            })`;
          })
          .join("\n");

        message = `☕ *New Order — SIP VID BITE*\n\n${itemLines}\n\n💰 *Total Amount:* ₹${totalCartPrice}\n🛵 *Order Mode:* ${orderMode.toUpperCase()}\n👤 *Name:* ${
          customerName || "Guest"
        }${customerAddress ? `\n📍 *Address/Table:* ${customerAddress}` : ""}${
          orderInstructions ? `\n📝 *Notes:* ${orderInstructions}` : ""
        }\n\nPlease confirm preparation!`;
      } else {
        message = `👋 Hi SIP VID BITE! I would like to explore today's specialty coffee and kitchen menu.`;
      }
    }
    return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  // Card 3D Tilt handlers
  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    card.style.transform = `perspective(800px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-8px) scale(1.02)`;
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = `perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)`;
  };

  return (
    <div className="min-h-screen bg-[#fcfbf8] text-[#1c1510] font-sans-clean selection:bg-[#c59b6d] selection:text-white relative">
      {/* 0. CINEMATIC PAGE LOAD INTRO CURTAIN */}
      {!introCurtainRemoved && (
        <div
          className={`fixed inset-0 z-50 bg-[#140e0a] text-white flex flex-col items-center justify-center transition-all duration-700 pointer-events-none ${
            introFinished ? "opacity-0 scale-105" : "opacity-100 scale-100"
          }`}
        >
          <div className="text-center space-y-4 animate-intro-logo">
            <div className="w-16 h-16 mx-auto rounded-full border-2 border-[#c59b6d] bg-[#1f1712] text-[#c59b6d] flex items-center justify-center shadow-2xl shadow-[#c59b6d]/40">
              <Coffee className="w-8 h-8 stroke-[1.6]" />
            </div>
            <div>
              <h2 className="font-serif-luxury text-4xl font-bold tracking-[0.15em] text-[#fcfbf9]">
                SIP VID <span className="text-[#c59b6d] italic font-normal">BITE</span>
              </h2>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#a89e92] mt-1.5 font-semibold">
                Specialty Coffee & Culinary Bistro
              </p>
            </div>
            <div className="w-28 h-[2px] bg-[#c59b6d]/30 mx-auto rounded-full overflow-hidden">
              <div className="w-full h-full bg-gradient-to-r from-[#c59b6d] via-[#f1d0a8] to-[#c59b6d] animate-line-glow" />
            </div>
          </div>
        </div>
      )}

      {/* 0.1 TOP LUXURY PROMO BANNER */}
      <div className="bg-[#140e0a] text-[#f5ede3] text-[11px] font-medium py-2 px-4 text-center tracking-wider border-b border-[#c59b6d]/25 flex items-center justify-center gap-3">
        <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#c59b6d]/20 text-[#e4b988] font-bold text-[10px] tracking-widest uppercase border border-[#c59b6d]/30">
          <Sparkles className="w-3 h-3 text-[#c59b6d]" />
          <span>Gurdaspur Special</span>
        </span>
        <span>
          ☕ Enjoy <strong>Flat 15% OFF</strong> on your first order with code:{" "}
          <strong className="text-[#e4b988] underline decoration-[#c59b6d]">SIPVID15</strong>
        </span>
        <span className="hidden md:inline text-neutral-500">•</span>
        <span className="hidden md:inline text-[#cec3b5]">
          🛵 Fast Doorstep Delivery & Dine-In Available
        </span>
      </div>

      {/* 1. LUXURY TRANSLUCENT NAVIGATION */}
      <header
        className={`sticky top-0 z-40 glass-nav ${
          isScrolled ? "glass-nav-scrolled" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Café Brand Monogram & Logo */}
          <a href="#" className="flex items-center gap-3.5 group">
            <div className="w-11 h-11 rounded-2xl border-2 border-[#c59b6d]/70 bg-gradient-to-br from-[#241a14] to-[#120d09] text-[#e4b988] flex items-center justify-center shadow-lg shadow-[#c59b6d]/20 group-hover:scale-105 group-hover:border-[#c59b6d] transition duration-300">
              <Coffee className="w-5 h-5 stroke-[1.8]" />
            </div>
            <div>
              <span className="font-serif-luxury font-bold text-2xl tracking-[0.06em] text-[#1c1510] block leading-none">
                SIP VID <span className="text-[#c59b6d] font-normal italic">BITE</span>
              </span>
              <span className="text-[10px] font-bold text-[#8c7e72] tracking-[0.24em] uppercase block mt-1">
                Artisan Roastery & Kitchen
              </span>
            </div>
          </a>

          {/* Desktop Nav Anchors with Hover Underline Slide */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-bold tracking-[0.14em] uppercase text-[#61544a]">
            {[
              { id: "home", label: "Home", href: "#" },
              { id: "featured", label: "Favorites", href: "#featured" },
              { id: "menu", label: "Menu", href: "#menu" },
              { id: "story", label: "Our Story", href: "#story" },
              { id: "experience", label: "Atmosphere", href: "#experience" },
              { id: "reviews", label: "Reviews", href: "#reviews" },
              { id: "location", label: "Contact", href: "#location" },
            ].map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setActiveNav(link.id)}
                className={`py-1 transition-colors hover:text-[#c59b6d] nav-link-hover ${
                  activeNav === link.id ? "text-[#1c1510] font-extrabold" : ""
                }`}
              >
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          {/* Right Action CTAs */}
          <div className="flex items-center gap-3">
            {/* Direct Call Button */}
            <a
              href={`tel:${BRAND.phone}`}
              className="hidden xl:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#e8e0d5] bg-white hover:bg-[#f8f4ed] text-xs font-bold text-[#42372f] transition shadow-sm"
            >
              <Phone className="w-3.5 h-3.5 text-[#c59b6d]" />
              <span>{BRAND.displayPhone}</span>
            </a>

            {/* Cart Tray Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full border border-[#e8e0d5] bg-white hover:border-[#c59b6d] text-[#1c1510] btn-luxury-press shadow-sm"
              title="View Order Tray"
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.8]" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-[#c59b6d] to-[#9e7344] text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center shadow-md animate-bounce">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Standout Order Now Button */}
            <a
              href="#menu"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#1c1510] to-[#2d221a] hover:from-[#2d221a] hover:to-[#3e2f24] text-[#fbf9f5] text-xs font-bold tracking-[0.12em] uppercase btn-luxury-press shadow-md border border-[#c59b6d]/30"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#e4b988]" />
              <span>Order Now</span>
            </a>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2.5 rounded-full border border-[#e8e0d5] lg:hidden text-[#1c1510]"
              aria-label="Open menu"
            >
              <MenuIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-black/60 backdrop-blur-sm flex justify-end animate-in fade-in">
          <div className="w-72 bg-[#fcfbf8] h-full p-6 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-300">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#e8e0d5]">
                <span className="font-serif-luxury font-bold text-xl text-[#1c1510]">
                  SIP VID <span className="text-[#c59b6d] italic font-normal">BITE</span>
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-full hover:bg-neutral-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-4 text-xs font-bold tracking-widest uppercase text-[#5a4d43]">
                {[
                  { label: "Home", href: "#" },
                  { label: "Signature Favorites", href: "#featured" },
                  { label: "Full Menu", href: "#menu" },
                  { label: "Our Story & Team", href: "#story" },
                  { label: "Café Experience", href: "#experience" },
                  { label: "Guest Reviews", href: "#reviews" },
                  { label: "Visit & Hours", href: "#location" },
                ].map((item, idx) => (
                  <a
                    key={idx}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="py-1 hover:text-[#c59b6d] transition"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#e8e0d5] space-y-3">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider shadow"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>WhatsApp Order</span>
              </a>
              <a
                href={`tel:${BRAND.phone}`}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl border border-[#e8e0d5] text-[#1c1510] text-xs font-bold uppercase tracking-wider"
              >
                <Phone className="w-3.5 h-3.5 text-[#c59b6d]" />
                <span>Call Café</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* 2. UPGRADED HIGH-END HERO SECTION (ATTRACTIVE & BOLD) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#140e0a] via-[#1c1510] to-[#120d09] text-white px-4 sm:px-6 lg:px-8 py-16 md:py-24 border-b border-[#2d221a]">
        {/* Ambient Warm Golden Halo Blurs */}
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-[#c59b6d]/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 -right-32 w-[500px] h-[500px] bg-[#d4a373]/15 rounded-full blur-[140px] pointer-events-none" />

        {/* Parallax Background Texture */}
        <div
          className="absolute inset-0 z-0 transition-transform duration-100 ease-out opacity-20"
          style={{
            transform: `translateY(${scrollY * 0.18}px)`,
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=2000&q=85"
            alt="Café Texture"
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Column: Bold Typography & Actions */}
            <div className="lg:col-span-7 space-y-7 text-center lg:text-left animate-fade-slide-up">
              {/* Eyebrow Pill */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#c59b6d]/40 text-[11px] font-bold tracking-[0.22em] text-[#e4b988] uppercase shadow-lg">
                <Sparkles className="w-3.5 h-3.5 text-[#e4b988] animate-pulse" />
                <span>Gurdaspur's Premier Artisan Roastery & Bistro</span>
              </div>

              {/* Majestic Headline */}
              <h1 className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl font-normal text-[#fcfbf9] leading-[1.08] tracking-tight">
                Sip the Vibe. <br />
                <span className="italic font-serif luxury-gold-text">Savor Every</span> <br />
                Artisan Bite.
              </h1>

              {/* Supporting Subtext */}
              <p className="text-sm sm:text-base text-[#cec3b5] max-w-xl mx-auto lg:mx-0 leading-relaxed font-light font-sans-clean">
                {BRAND.subtext}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <a
                  href="#menu"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#c59b6d] via-[#d4a373] to-[#b3824d] hover:from-[#b88651] hover:to-[#9e7344] text-[#120e0b] font-extrabold text-xs tracking-[0.16em] uppercase btn-luxury-press shadow-xl shadow-[#c59b6d]/30"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-xs tracking-[0.16em] uppercase btn-luxury-press shadow-lg shadow-[#25D366]/25"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>WhatsApp Order</span>
                </a>

                <a
                  href="#location"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-[#fcfbf9] font-bold text-xs tracking-[0.14em] uppercase btn-luxury-press"
                >
                  <Compass className="w-3.5 h-3.5 text-[#e4b988]" />
                  <span>Find Us</span>
                </a>
              </div>

              {/* Highlights Metric Strip */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/15 max-w-lg mx-auto lg:mx-0 text-left">
                <div>
                  <div className="font-serif-luxury text-2xl font-bold text-[#e4b988]">4.9 ★</div>
                  <div className="text-[11px] text-[#a89e92]">580+ Happy Diners</div>
                </div>
                <div>
                  <div className="font-serif-luxury text-2xl font-bold text-[#e4b988]">100%</div>
                  <div className="text-[11px] text-[#a89e92]">Pure Dairy & Arabica</div>
                </div>
                <div>
                  <div className="font-serif-luxury text-2xl font-bold text-[#e4b988]">25 Min</div>
                  <div className="text-[11px] text-[#a89e92]">Doorstep Delivery</div>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Visual Showcase Card with Real Host Photo */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Hero Framed Portrait */}
                <div className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#241a14] to-[#16110d] p-3 shadow-2xl border-2 border-[#c59b6d]/40 group">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-[#1a1410]">
                    <img
                      src="/images/sip-vid-bite-host.jpg"
                      alt="Host at SIP VID BITE"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#140e0a] via-transparent to-black/20" />

                    {/* Floating Top Badge */}
                    <div className="absolute top-4 left-4 bg-[#140e0a]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-[#e4b988] flex items-center gap-1.5 shadow-lg border border-[#c59b6d]/40">
                      <Sparkles className="w-3.5 h-3.5 text-[#e4b988]" />
                      <span>Welcome to SIP VID BITE</span>
                    </div>

                    {/* Bottom Caption on Hero Card */}
                    <div className="absolute bottom-4 left-4 right-4 text-white flex items-end justify-between">
                      <div>
                        <span className="text-[10px] uppercase tracking-widest text-[#e4b988] font-bold block">
                          Heartfelt Hospitality
                        </span>
                        <h3 className="font-serif-luxury text-xl font-bold text-white leading-tight">
                          Meet Your Host at the Counter
                        </h3>
                        <p className="text-xs text-[#cec3b5] font-light">
                          "Crafted with love, served with a smile."
                        </p>
                      </div>

                      <a
                        href="#menu"
                        className="p-3 rounded-full bg-[#c59b6d] hover:bg-[#b88651] text-[#120e0b] shadow-lg transition btn-luxury-press shrink-0"
                        title="Explore Menu"
                      >
                        <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Floating Kitchen Mini Card */}
                <div className="absolute -bottom-6 -left-6 bg-[#1f1712]/95 backdrop-blur-md rounded-2xl p-3.5 shadow-2xl border border-[#c59b6d]/40 flex items-center gap-3 hidden sm:flex animate-float-subtle">
                  <img
                    src="/images/sip-vid-bite-kitchen.jpg"
                    alt="Fresh Pizza"
                    className="w-12 h-12 rounded-xl object-cover border border-[#c59b6d]/40"
                  />
                  <div>
                    <div className="text-xs font-bold text-[#fcfbf9]">Stone-Baked Pizza</div>
                    <div className="text-[11px] text-[#c59b6d] font-semibold">
                      Freshly baked daily • ₹299
                    </div>
                  </div>
                </div>

                {/* Floating Brew Mini Card */}
                <div className="absolute -top-5 -right-5 bg-[#1f1712]/95 backdrop-blur-md rounded-2xl p-3 shadow-2xl border border-[#c59b6d]/40 flex items-center gap-2.5 hidden sm:flex">
                  <div className="w-9 h-9 rounded-xl bg-[#c59b6d]/20 text-[#e4b988] flex items-center justify-center">
                    <Coffee className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Spanish Saffron Latte</div>
                    <div className="text-[10px] text-[#a89e92]">100% Single-Origin</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Clean Down Arrow Indicator */}
          <div className="pt-12 text-center">
            <a
              href="#featured"
              className="inline-flex flex-col items-center text-white/50 hover:text-[#e4b988] transition text-[10px] tracking-[0.2em] uppercase font-semibold group"
            >
              <span className="block mb-1 group-hover:text-white">Scroll to Discover</span>
              <ArrowDown className="w-4 h-4 text-[#c59b6d] animate-bounce" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE FAVORITES */}
      <section id="featured" className="py-20 md:py-28 bg-[#f6f2ea] border-b border-[#e8e0d5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-[11px] font-bold tracking-[0.25em] text-[#b3824d] uppercase block mb-1">
                HANDCRAFTED HIGHLIGHTS
              </span>
              <h2 className="font-serif-luxury text-4xl sm:text-5xl font-normal text-[#1c1510]">
                Signature <span className="italic luxury-gold-text">Favorites</span>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#786c62] max-w-md font-light leading-relaxed">
              Curated master creations that define the essence of SIP VID BITE. Prepared fresh with
              extraordinary attention to flavor harmony.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SIGNATURE_FAVORITES.map((fav, i) => (
              <div
                key={i}
                onClick={() => {
                  const matched =
                    MENU_ITEMS.find((m) => m.name.includes("Pizza") || m.name.includes(fav.name)) ||
                    MENU_ITEMS[0];
                  openItemModal(matched);
                }}
                className="luxury-card-lift bg-white rounded-3xl overflow-hidden border border-[#e8e0d5] cursor-pointer group flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#eee7dc]">
                    <img
                      src={fav.image}
                      alt={fav.name}
                      className="w-full h-full object-cover group-hover:scale-108 transition duration-700 ease-out"
                    />
                    <div className="absolute top-3 left-3 bg-[#1c1510]/80 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-[#d4a373] tracking-wider uppercase">
                      {fav.tag}
                    </div>
                  </div>

                  <div className="p-6 space-y-2">
                    <span className="text-[10px] font-bold text-[#99897c] tracking-widest uppercase block">
                      {fav.category}
                    </span>
                    <h3 className="font-serif-luxury text-xl font-bold text-[#1c1510] group-hover:text-[#b3824d] transition duration-200">
                      {fav.name}
                    </h3>
                    <p className="text-xs text-[#786c62] leading-relaxed line-clamp-2 font-light">
                      {fav.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center justify-between border-t border-[#f4eee5] mt-2">
                  <span className="font-serif-luxury font-bold text-lg text-[#1c1510]">
                    {fav.price}
                  </span>
                  <span className="text-xs font-bold text-[#b3824d] group-hover:translate-x-1 transition duration-200 flex items-center gap-1">
                    <span>Explore</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE MENU SECTION (MAIN VISUAL HIGHLIGHT + 3D TILT & STAGGERED REVEALS) */}
      <section id="menu" className="py-20 md:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-bold tracking-[0.25em] text-[#b3824d] uppercase block mb-1">
              THE ARTISAN COLLECTION
            </span>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl font-normal text-[#1c1510]">
              Our Complete <span className="italic luxury-gold-text">Menu</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#786c62] mt-2 font-light">
              Explore our single-origin coffees, refreshing cold elixirs, sourdough breakfasts, stone-baked pizzas, and desserts.
            </p>
          </div>

          {/* Interactive Category Tabs & Filter Controls */}
          <div className="space-y-6 mb-12">
            {/* Category Pills with Smooth Transitions */}
            <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-2 no-scrollbar">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`whitespace-nowrap px-5 py-2.5 rounded-full text-xs font-bold tracking-[0.1em] uppercase transition-all duration-300 transform btn-luxury-press ${
                      isActive
                        ? "bg-[#1c1510] text-[#fcfbf9] shadow-md scale-105"
                        : "bg-white text-[#6b5f54] border border-[#e8e0d5] hover:bg-[#f6f2ea]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Search Bar + Veg Toggle */}
            <div className="bg-white rounded-2xl p-3 border border-[#e8e0d5] editorial-shadow flex flex-col md:flex-row items-center justify-between gap-4 max-w-4xl mx-auto">
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-[#9e9083] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search latte, pizza, sourdough, waffle..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-8 py-2 rounded-xl bg-[#fcfbf8] border border-[#e8e0d5] text-xs text-[#1c1510] focus:outline-none focus:border-[#c59b6d] placeholder:text-[#9e9083]"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9e9083] hover:text-[#1c1510]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between w-full md:w-auto gap-4">
                <span className="text-xs text-[#786c62] hidden sm:inline">
                  Showing <strong>{filteredMenuItems.length}</strong> items
                </span>

                <div className="inline-flex rounded-xl p-1 bg-[#f4eee5] border border-[#e8e0d5]">
                  <button
                    onClick={() => setDietFilter("all")}
                    className={`px-3 py-1.5 text-[11px] font-bold rounded-lg transition ${
                      dietFilter === "all" ? "bg-white text-[#1c1510] shadow-sm" : "text-[#786c62]"
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setDietFilter("veg")}
                    className={`px-3 py-1.5 text-[11px] font-bold rounded-lg transition flex items-center gap-1 ${
                      dietFilter === "veg"
                        ? "bg-white text-green-700 shadow-sm"
                        : "text-[#786c62] hover:text-green-700"
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-green-600 inline-block" />
                    Veg
                  </button>
                  <button
                    onClick={() => setDietFilter("non-veg")}
                    className={`px-3 py-1.5 text-[11px] font-bold rounded-lg transition flex items-center gap-1 ${
                      dietFilter === "non-veg"
                        ? "bg-white text-red-700 shadow-sm"
                        : "text-[#786c62] hover:text-red-700"
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600 inline-block" />
                    Non-Veg
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Menu Cards Grid with Staggered Fade & 3D Tilt */}
          {filteredMenuItems.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-[#e8e0d5] p-8 max-w-lg mx-auto">
              <Coffee className="w-10 h-10 text-[#9e9083] mx-auto mb-2 opacity-50" />
              <h3 className="font-serif-luxury text-xl font-bold text-[#1c1510]">
                No creations found
              </h3>
              <p className="text-xs text-[#786c62] mt-1">
                Try searching for another specialty or clear your filter.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                  setDietFilter("all");
                }}
                className="mt-4 px-5 py-2 bg-[#1c1510] text-white rounded-full text-xs font-bold btn-luxury-press"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div
              key={`${selectedCategory}-${dietFilter}`}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 perspective-1000"
            >
              {filteredMenuItems.map((item, idx) => {
                const qtyInCart = Object.values(cart)
                  .filter((entry) => entry.item.id === item.id)
                  .reduce((sum, entry) => sum + entry.quantity, 0);

                return (
                  <div
                    key={item.id}
                    onClick={() => openItemModal(item)}
                    onMouseMove={handleCardMouseMove}
                    onMouseLeave={handleCardMouseLeave}
                    style={{ animationDelay: `${idx * 45}ms` }}
                    className="animate-menu-grid bg-white rounded-3xl overflow-hidden border border-[#e8e0d5] cursor-pointer group flex flex-col justify-between shadow-sm relative transition-all duration-300"
                  >
                    <div>
                      {/* Card Image */}
                      <div className="relative aspect-[16/11] overflow-hidden bg-[#f4eee5]">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-108 transition duration-700 ease-out"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <span className="px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[#1c1510] text-[11px] font-bold tracking-wider uppercase shadow-lg transform translate-y-2 group-hover:translate-y-0 transition duration-300">
                            View Details
                          </span>
                        </div>

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 flex items-center gap-1.5">
                          <div className="bg-white/95 backdrop-blur-md px-2 py-0.5 rounded-md flex items-center gap-1 shadow-sm border border-[#e8e0d5]">
                            <span
                              className={`w-2 h-2 rounded-full ${
                                item.isVeg ? "bg-green-600" : "bg-red-600"
                              }`}
                            />
                            <span className="text-[9px] font-bold text-[#1c1510]">
                              {item.isVeg ? "VEG" : "NON-VEG"}
                            </span>
                          </div>
                        </div>

                        {item.isPopular && (
                          <div className="absolute top-3 right-3 bg-[#c59b6d] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow">
                            Popular
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-5 space-y-2">
                        <span className="text-[10px] font-semibold text-[#99897c] tracking-widest uppercase block">
                          {item.categoryLabel}
                        </span>
                        <h3 className="font-serif-luxury text-lg font-bold text-[#1c1510] group-hover:text-[#b3824d] transition duration-200 line-clamp-1">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#786c62] leading-relaxed line-clamp-2 font-light">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="p-5 pt-0">
                      <div className="flex items-center justify-between pt-3 border-t border-[#f4eee5]">
                        <div>
                          <span className="font-serif-luxury font-bold text-lg text-[#1c1510]">
                            {item.displayPrice}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          {qtyInCart > 0 ? (
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className="flex items-center gap-1 bg-[#1c1510] text-white rounded-full px-2 py-1 shadow"
                            >
                              <button
                                onClick={(e) => quickRemoveBase(item, e)}
                                className="p-1 hover:text-[#d4a373]"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-bold px-1">{qtyInCart}</span>
                              <button
                                onClick={(e) => quickAddBase(item, e)}
                                className="p-1 hover:text-[#d4a373]"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={(e) => quickAddBase(item, e)}
                              className="p-2 rounded-full bg-[#1c1510] hover:bg-[#c59b6d] text-white transition transform hover:rotate-90 duration-300 shadow-sm btn-luxury-press"
                              title="Add to tray"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 5. QUICK-VIEW & DETAIL MODAL (SPRING ZOOM) */}
      {activeModalItem && (
        <div
          onClick={() => setActiveModalItem(null)}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#e8e0d5] text-[#1c1510] flex flex-col md:flex-row relative animate-in zoom-in-95 duration-300 max-h-[90vh]"
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveModalItem(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 backdrop-blur-md hover:bg-[#1c1510] hover:text-white transition shadow"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image */}
            <div className="md:w-5/12 relative bg-[#1c1510]">
              <img
                src={activeModalItem.image}
                alt={activeModalItem.name}
                className="w-full h-64 md:h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white text-xs">
                <div className="flex items-center gap-1 bg-black/50 px-2 py-0.5 rounded w-fit mb-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{activeModalItem.rating} (5.0)</span>
                </div>
                <span className="text-[11px] text-neutral-300">
                  ⏱️ Prep Time: {activeModalItem.prepTime}
                </span>
              </div>
            </div>

            {/* Modal Content */}
            <div className="md:w-7/12 p-6 sm:p-8 flex-1 flex flex-col justify-between overflow-y-auto max-h-[60vh] md:max-h-[85vh]">
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-bold text-[#b3824d] tracking-widest uppercase block mb-1">
                    {activeModalItem.categoryLabel}
                  </span>
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#1c1510]">
                    {activeModalItem.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#786c62] mt-2 leading-relaxed font-light">
                    {activeModalItem.description}
                  </p>
                </div>

                {/* Ingredients & Flavor Notes */}
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-[#99897c] mb-2">
                    Key Ingredients & Flavor Notes
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeModalItem.ingredients.map((ing, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-[#f6f2ea] text-[#6b5f54] text-xs font-medium border border-[#e8e0d5]"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Sizes Selection */}
                {activeModalItem.sizes && (
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-[#99897c] mb-2">
                      Select Size / Portion
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {activeModalItem.sizes.map((sz, idx) => (
                        <button
                          key={idx}
                          onClick={() => setModalSizeIndex(idx)}
                          className={`p-3 rounded-xl border text-xs font-bold transition flex justify-between items-center ${
                            modalSizeIndex === idx
                              ? "bg-[#1c1510] text-white border-[#1c1810]"
                              : "bg-[#fcfbf8] text-[#6b5f54] border-[#e8e0d5]"
                          }`}
                        >
                          <span>{sz.name}</span>
                          <span className="text-[#d4a373]">
                            {sz.priceDiff === 0 ? "Standard" : `+₹${sz.priceDiff}`}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Add-ons */}
                {activeModalItem.addons && (
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-[#99897c] mb-2">
                      Custom Upgrades
                    </h4>
                    <div className="space-y-1.5">
                      {activeModalItem.addons.map((add, idx) => {
                        const isChecked = modalSelectedAddons.includes(add.name);
                        return (
                          <label
                            key={idx}
                            className={`flex items-center justify-between p-2.5 rounded-xl border text-xs cursor-pointer ${
                              isChecked
                                ? "bg-[#fffaf2] border-[#c59b6d] text-[#1c1510] font-bold"
                                : "bg-[#fcfbf8] border-[#e8e0d5] text-[#6b5f54]"
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setModalSelectedAddons((prev) => [...prev, add.name]);
                                  } else {
                                    setModalSelectedAddons((prev) =>
                                      prev.filter((n) => n !== add.name)
                                    );
                                  }
                                }}
                                className="accent-[#c59b6d]"
                              />
                              <span>{add.name}</span>
                            </div>
                            <span className="text-[#b3824d] font-bold">+₹{add.priceDiff}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="pt-6 mt-6 border-t border-[#e8e0d5] space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-[#786c62] block">Total</span>
                    <span className="font-serif-luxury font-bold text-2xl text-[#1c1510]">
                      ₹
                      {(activeModalItem.price +
                        (activeModalItem.sizes?.[modalSizeIndex]?.priceDiff || 0) +
                        modalSelectedAddons.reduce((sum, name) => {
                          const addon = activeModalItem.addons?.find((a) => a.name === name);
                          return sum + (addon ? addon.priceDiff : 0);
                        }, 0)) *
                        modalQuantity}
                    </span>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center gap-2 bg-[#f6f2ea] rounded-full p-1 border border-[#e8e0d5]">
                    <button
                      onClick={() => setModalQuantity((q) => Math.max(1, q - 1))}
                      className="w-7 h-7 rounded-full bg-white text-[#1c1510] flex items-center justify-center shadow-sm"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-bold text-xs px-2">{modalQuantity}</span>
                    <button
                      onClick={() => setModalQuantity((q) => q + 1)}
                      className="w-7 h-7 rounded-full bg-[#1c1510] text-white flex items-center justify-center shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddModalToCart}
                  className={`w-full py-3.5 rounded-full font-bold text-xs tracking-wider uppercase btn-luxury-press shadow flex items-center justify-center gap-2 ${
                    modalSuccess ? "bg-green-600 text-white" : "bg-[#1c1510] hover:bg-[#2d221a] text-white"
                  }`}
                >
                  {modalSuccess ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Order Tray</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Order Tray</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. ABOUT & STORYTELLING SECTION (WITH HOST & KITCHEN PHOTOS) */}
      <section id="story" className="py-20 md:py-28 bg-[#f6f2ea] border-t border-b border-[#e8e0d5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual Collage with Authentic Brand Photos */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div
                onClick={() => setLightboxImage("/images/sip-vid-bite-host.jpg")}
                className="relative rounded-3xl overflow-hidden border border-[#e8e0d5] aspect-[3/4] shadow-xl group cursor-pointer"
              >
                <img
                  src="/images/sip-vid-bite-host.jpg"
                  alt="Meet Our Welcoming Host at SIP VID BITE"
                  className="w-full h-full object-cover group-hover:scale-108 transition duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#d4a373] block">
                      Warm Hospitality
                    </span>
                    <h4 className="font-serif-luxury text-base font-bold text-white leading-snug">
                      Your Host at the Counter
                    </h4>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-8">
                <div
                  onClick={() => setLightboxImage("/images/sip-vid-bite-kitchen.jpg")}
                  className="relative rounded-3xl overflow-hidden border border-[#e8e0d5] aspect-square shadow-xl group cursor-pointer"
                >
                  <img
                    src="/images/sip-vid-bite-kitchen.jpg"
                    alt="Master Pizza Baking & Packaging"
                    className="w-full h-full object-cover group-hover:scale-108 transition duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#d4a373] block">
                        Kitchen Craft
                      </span>
                      <h4 className="font-serif-luxury text-sm font-bold text-white leading-snug">
                        Handcrafted & Packaged Fresh
                      </h4>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-white border border-[#e8e0d5] text-center shadow-sm">
                  <div className="font-serif-luxury text-3xl font-bold text-[#b3824d]">100%</div>
                  <div className="text-[10px] font-bold tracking-widest uppercase text-[#786c62] mt-1">
                    Direct-Trade Arabica & Pure Dairy
                  </div>
                </div>
              </div>
            </div>

            {/* Story Text */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[11px] font-bold tracking-[0.25em] text-[#b3824d] uppercase block">
                OUR STORY & PEOPLE
              </span>
              <h2 className="font-serif-luxury text-4xl sm:text-5xl font-normal text-[#1c1510] leading-tight">
                Heartfelt Hospitality, <br />
                <span className="italic luxury-gold-text">Passion In Every Recipe</span>
              </h2>
              <p className="text-sm text-[#61544a] leading-relaxed font-light">
                At <strong>SIP VID BITE</strong>, every guest is welcomed like family. From the friendly smile
                at our order counter to the aromatic symphony of fresh stone-baked pizzas and single-origin roasts,
                we have built a sanctuary for food lovers and coffee connoisseurs in Gurdaspur.
              </p>
              <p className="text-sm text-[#786c62] leading-relaxed font-light">
                Our kitchen masters roll fresh dough every morning, generously top each pizza with pure dairy mozzarella
                and hand-picked garden toppings, and package every creation in our signature <em>Sip & Bite</em> box with
                pride and precision.
              </p>

              {/* 3 Pillars */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#e8e0d5]">
                <div>
                  <h4 className="font-serif-luxury font-bold text-lg text-[#1c1510]">Quality</h4>
                  <p className="text-[11px] text-[#786c62] mt-0.5">Ethical single-origin beans</p>
                </div>
                <div>
                  <h4 className="font-serif-luxury font-bold text-lg text-[#1c1510]">Passion</h4>
                  <p className="text-[11px] text-[#786c62] mt-0.5">Trained master baristas</p>
                </div>
                <div>
                  <h4 className="font-serif-luxury font-bold text-lg text-[#1c1510]">Craft</h4>
                  <p className="text-[11px] text-[#786c62] mt-0.5">Small-batch fresh baking</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SPOTLIGHT ON OUR TEAM & SIGNATURE PIZZA */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#16110d] text-white p-8 sm:p-12 lg:p-16 border border-[#2a2019] relative overflow-hidden shadow-2xl">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#c59b6d]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold tracking-widest text-[#d4a373] uppercase">
                  <Award className="w-3.5 h-3.5" />
                  <span>The SIP VID BITE Promise</span>
                </div>

                <h3 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#fcfbf9]">
                  "Crafted with genuine love, <br />
                  <span className="italic luxury-gold-text">served with a heartfelt smile."</span>
                </h3>

                <p className="text-sm text-[#cec3b5] font-light leading-relaxed max-w-xl">
                  Step in for our signature lattes, indulge in our crispy stone-baked crusts, and experience the warmth
                  of true culinary passion right here in Gurdaspur.
                </p>

                <div className="flex flex-wrap gap-4 pt-2">
                  <a
                    href="#menu"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#c59b6d] hover:bg-[#b88651] text-[#120e0b] font-bold text-xs tracking-wider uppercase btn-luxury-press shadow-lg"
                  >
                    <span>Taste The Signature Menu</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs tracking-wider uppercase btn-luxury-press shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Instant WhatsApp Order</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <div
                  onClick={() => setLightboxImage("/images/sip-vid-bite-host.jpg")}
                  className="rounded-2xl overflow-hidden border border-white/15 shadow-xl aspect-[3/4] cursor-pointer group"
                >
                  <img
                    src="/images/sip-vid-bite-host.jpg"
                    alt="Host"
                    className="w-full h-full object-cover group-hover:scale-108 transition duration-700"
                  />
                </div>
                <div
                  onClick={() => setLightboxImage("/images/sip-vid-bite-kitchen.jpg")}
                  className="rounded-2xl overflow-hidden border border-white/15 shadow-xl aspect-[3/4] cursor-pointer group"
                >
                  <img
                    src="/images/sip-vid-bite-kitchen.jpg"
                    alt="Kitchen"
                    className="w-full h-full object-cover group-hover:scale-108 transition duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CAFÉ EXPERIENCE (EDITORIAL GALLERY) */}
      <section id="experience" className="py-20 md:py-28 bg-[#f6f2ea] border-t border-b border-[#e8e0d5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-bold tracking-[0.25em] text-[#b3824d] uppercase block mb-1">
              ATMOSPHERE & MOMENTS
            </span>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl font-normal text-[#1c1510]">
              The Café <span className="italic luxury-gold-text">Experience</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#786c62] mt-2 font-light">
              Designed as an urban sanctuary where light, wood textures, and jazz create a slow, restorative pace.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((item, i) => (
              <div
                key={i}
                onClick={() => setLightboxImage(item.src)}
                className="luxury-card-lift relative rounded-3xl overflow-hidden aspect-[4/3] group cursor-pointer border border-[#e8e0d5] shadow-sm"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="text-white">
                    <span className="text-[10px] font-bold tracking-wider uppercase text-[#d4a373] block">
                      {item.tag}
                    </span>
                    <h4 className="font-serif-luxury text-lg font-bold">{item.title}</h4>
                    <p className="text-xs text-neutral-300 mt-0.5 flex items-center gap-1">
                      <span>Click to enlarge</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. GUEST REVIEWS (INTERACTIVE CAROUSEL SLIDER) */}
      <section
        id="reviews"
        className="py-20"
        onMouseEnter={() => setIsReviewPaused(true)}
        onMouseLeave={() => setIsReviewPaused(false)}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[11px] font-bold tracking-[0.25em] text-[#b3824d] uppercase block mb-1">
              GUEST WORDS
            </span>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl font-normal text-[#1c1510]">
              Loved by <span className="italic luxury-gold-text">Discerning Palates</span>
            </h2>
          </div>

          <div className="relative bg-white rounded-3xl p-8 sm:p-12 border border-[#e8e0d5] shadow-xl overflow-hidden min-h-[260px] flex flex-col justify-between">
            <Quote className="w-12 h-12 text-[#c59b6d]/15 absolute top-6 right-6 pointer-events-none" />

            <div className="space-y-6">
              {/* Star Rating with subtle glow */}
              <div className="flex text-amber-500 gap-1.5">
                {[...Array(TESTIMONIALS[activeReviewIdx].rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current animate-pulse" />
                ))}
              </div>

              {/* Testimonial Quote */}
              <p className="font-serif-luxury text-xl sm:text-2xl text-[#2b211a] leading-relaxed italic font-normal transition-all duration-300">
                "{TESTIMONIALS[activeReviewIdx].quote}"
              </p>
            </div>

            {/* Author details & Carousel Navigation */}
            <div className="flex items-center justify-between pt-6 border-t border-[#f4eee5] mt-6">
              <div>
                <h4 className="font-serif-luxury font-bold text-base text-[#1c1510]">
                  {TESTIMONIALS[activeReviewIdx].name}
                </h4>
                <span className="text-[10px] text-[#8c7e72] tracking-wider uppercase font-semibold">
                  {TESTIMONIALS[activeReviewIdx].role}
                </span>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setActiveReviewIdx(
                      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                    )
                  }
                  className="w-9 h-9 rounded-full border border-[#e8e0d5] bg-[#fcfbf8] hover:bg-[#1c1510] hover:text-white transition flex items-center justify-center btn-luxury-press"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-1 px-2">
                  {TESTIMONIALS.map((_, i) => (
                    <span
                      key={i}
                      onClick={() => setActiveReviewIdx(i)}
                      className={`cursor-pointer rounded-full transition-all duration-300 ${
                        activeReviewIdx === i ? "w-5 h-1.5 bg-[#c59b6d]" : "w-1.5 h-1.5 bg-[#d8cec2]"
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={() =>
                    setActiveReviewIdx((prev) => (prev + 1) % TESTIMONIALS.length)
                  }
                  className="w-9 h-9 rounded-full border border-[#e8e0d5] bg-[#fcfbf8] hover:bg-[#1c1510] hover:text-white transition flex items-center justify-center btn-luxury-press"
                  aria-label="Next review"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. LOCATION, VISIT & CONTACT */}
      <section id="location" className="py-20 md:py-28 bg-[#f6f2ea] border-t border-[#e8e0d5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[11px] font-bold tracking-[0.25em] text-[#b3824d] uppercase block">
                VISIT OUR CAFÉ
              </span>
              <h2 className="font-serif-luxury text-4xl sm:text-5xl font-normal text-[#1c1510] leading-tight">
                We Welcome You <br />
                <span className="italic luxury-gold-text">To Slow Down</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#61544a] font-light leading-relaxed">
                Whether you wish to work quietly in our sunlit atrium, enjoy an intimate breakfast, or grab
                a handcrafted roast to go.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-[#e8e0d5]">
                  <MapPin className="w-5 h-5 text-[#b3824d] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#1c1510]">Address</h4>
                    <p className="text-xs text-[#786c62] mt-0.5">{BRAND.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-[#e8e0d5]">
                  <Clock className="w-5 h-5 text-[#b3824d] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#1c1510]">Opening Hours</h4>
                    <p className="text-xs text-[#786c62] mt-0.5">{BRAND.timing}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-[#e8e0d5]">
                  <Phone className="w-5 h-5 text-[#b3824d] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#1c1510]">Direct Call</h4>
                    <p className="text-xs text-[#786c62] mt-0.5">{BRAND.displayPhone}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={BRAND.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1c1510] hover:bg-[#2d221a] text-white text-xs font-bold tracking-wider uppercase btn-luxury-press shadow"
                >
                  <Compass className="w-4 h-4 text-[#c59b6d]" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold tracking-wider uppercase btn-luxury-press shadow"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white text-xs font-bold tracking-wider uppercase btn-luxury-press shadow"
                >
                  <Instagram className="w-4 h-4" />
                  <span>{BRAND.instagramHandle}</span>
                </a>
              </div>
            </div>

            {/* Map Card */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl overflow-hidden border border-[#e8e0d5] bg-[#1c1510] p-3 shadow-xl">
                <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#241c17] flex items-center justify-center text-center p-8">
                  <img
                    src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=900&q=80"
                    alt="Gurdaspur Map"
                    className="absolute inset-0 w-full h-full object-cover opacity-25"
                  />
                  <div className="relative z-10 space-y-3 text-white">
                    <div className="w-12 h-12 rounded-full bg-[#c59b6d] text-[#1c1510] flex items-center justify-center mx-auto shadow-lg animate-bounce">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif-luxury text-2xl font-bold">SIP VID BITE Gurdaspur</h3>
                    <p className="text-xs text-neutral-300 max-w-sm mx-auto">{BRAND.address}</p>
                    <a
                      href={BRAND.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md text-xs font-bold text-white hover:bg-white hover:text-[#1c1510] transition btn-luxury-press"
                    >
                      <span>Open in Google Maps</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. SOPHISTICATED DARK FOOTER */}
      <footer className="bg-[#140e0a] text-[#998b7e] text-xs py-16 border-t border-[#291f17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-[#291f17]">
            <div className="space-y-3">
              <span className="font-serif-luxury font-bold text-2xl text-[#fcfbf9] tracking-wider block">
                SIP VID <span className="text-[#c59b6d] italic font-normal">BITE</span>
              </span>
              <p className="text-xs text-[#8c7e72] leading-relaxed">
                Specialty coffee bar, sourdough bakery & artisanal kitchen. Crafted for your quiet moments.
              </p>
            </div>

            <div>
              <h4 className="font-serif-luxury font-bold text-sm text-white uppercase tracking-wider mb-3">
                Navigation
              </h4>
              <div className="flex flex-col gap-2">
                <a href="#" className="hover:text-[#c59b6d] transition">
                  Home
                </a>
                <a href="#featured" className="hover:text-[#c59b6d] transition">
                  Signature Favorites
                </a>
                <a href="#menu" className="hover:text-[#c59b6d] transition">
                  Full Menu
                </a>
                <a href="#story" className="hover:text-[#c59b6d] transition">
                  Our Philosophy
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-serif-luxury font-bold text-sm text-white uppercase tracking-wider mb-3">
                Hours & Service
              </h4>
              <p className="text-xs text-[#8c7e72]">Monday – Sunday</p>
              <p className="text-xs text-white font-bold mt-0.5">08:00 AM – 11:00 PM</p>
              <p className="text-[11px] text-[#8c7e72] mt-2">Dine-In • Drive-Through • WhatsApp Delivery</p>
            </div>

            <div>
              <h4 className="font-serif-luxury font-bold text-sm text-white uppercase tracking-wider mb-3">
                Contact
              </h4>
              <p className="text-xs text-[#8c7e72]">{BRAND.address}</p>
              <p className="text-xs text-white mt-1">{BRAND.displayPhone}</p>
              <div className="pt-3 flex flex-col gap-2">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#e4b988] hover:text-white transition flex items-center gap-2 group"
                >
                  <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center text-white shadow-sm group-hover:scale-110 transition">
                    <Instagram className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-semibold">{BRAND.instagramHandle}</span>
                </a>

                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#25D366] hover:underline flex items-center gap-2 group"
                >
                  <div className="w-6 h-6 rounded-md bg-[#25D366] flex items-center justify-center text-white shadow-sm group-hover:scale-110 transition">
                    <MessageCircle className="w-3.5 h-3.5 fill-white" />
                  </div>
                  <span>Order via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[#6e6054]">
            <div>
              © {new Date().getFullYear()} SIP VID BITE. All rights reserved. Designed with luxury precision.
            </div>
            <div className="flex gap-4 text-[11px]">
              <span>Privacy</span>
              <span>•</span>
              <span>Terms of Hospitality</span>
            </div>
          </div>
        </div>
      </footer>

      {/* 12. CART ORDER TRAY DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex justify-end animate-in fade-in">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between p-6 animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between pb-4 border-b border-[#e8e0d5]">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#b3824d]" />
                <h3 className="font-serif-luxury text-lg font-bold text-[#1c1510]">
                  Your Order Tray
                </h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 rounded-full hover:bg-neutral-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {totalCartCount === 0 ? (
                <div className="text-center py-16 space-y-2 text-[#786c62]">
                  <ShoppingBag className="w-10 h-10 mx-auto text-neutral-300" />
                  <p className="text-xs">Your tray is currently empty.</p>
                </div>
              ) : (
                Object.entries(cart).map(([key, entry]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between p-3 rounded-2xl bg-[#fcfbf8] border border-[#e8e0d5]"
                  >
                    <div className="min-w-0 flex-1">
                      <h4 className="font-serif-luxury font-bold text-sm text-[#1c1510] truncate">
                        {entry.item.name}
                      </h4>
                      {entry.sizeName && (
                        <span className="text-[10px] text-[#786c62] block">
                          Size: {entry.sizeName}
                        </span>
                      )}
                      <span className="text-xs font-bold text-[#b3824d]">
                        ₹{entry.unitPrice * entry.quantity}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 bg-white rounded-lg p-1 border border-[#e8e0d5]">
                      <button
                        onClick={() => {
                          setCart((prev) => {
                            const cur = prev[key];
                            if (!cur) return prev;
                            if (cur.quantity > 1) {
                              return { ...prev, [key]: { ...cur, quantity: cur.quantity - 1 } };
                            }
                            const next = { ...prev };
                            delete next[key];
                            return next;
                          });
                        }}
                        className="p-1 text-[#1c1510] hover:bg-neutral-100 rounded"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold px-1">{entry.quantity}</span>
                      <button
                        onClick={() => {
                          setCart((prev) => {
                            const cur = prev[key];
                            if (!cur) return prev;
                            return { ...prev, [key]: { ...cur, quantity: cur.quantity + 1 } };
                          });
                        }}
                        className="p-1 text-[#b3824d] hover:bg-neutral-100 rounded"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {totalCartCount > 0 && (
              <div className="pt-4 border-t border-[#e8e0d5] space-y-3">
                <div className="flex items-center justify-between text-sm font-bold">
                  <span>Subtotal</span>
                  <span className="font-serif-luxury text-xl text-[#1c1510]">₹{totalCartPrice}</span>
                </div>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-full bg-[#25D366] text-white font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 btn-luxury-press shadow-md"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Send Order to WhatsApp</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 13. FULLSCREEN LIGHTBOX */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer animate-in fade-in"
        >
          <div className="relative max-w-4xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <img src={lightboxImage} alt="Gallery Full" className="w-full h-full object-contain" />
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 text-white hover:bg-black transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
      {/* 14. FLOATING ANIMATED SOCIAL DOCK (INSTAGRAM + WHATSAPP) */}
      <div className="fixed right-4 sm:right-6 bottom-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
        {/* Instagram Floating Button with Glow & Slide Text */}
        <a
          href={BRAND.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white rounded-full p-3 shadow-xl animate-float-social animate-glow-instagram hover:scale-105 transition-all duration-300 border-2 border-white/40"
          title="Follow us on Instagram @sip_vid_bite"
        >
          <Instagram className="w-5 h-5 drop-shadow stroke-[2.2]" />
          <div className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:px-2.5 transition-all duration-300 ease-out flex flex-col items-start leading-none">
            <span className="text-[10px] text-white/80 font-medium tracking-wider uppercase">Instagram</span>
            <span className="text-xs font-bold">{BRAND.instagramHandle}</span>
          </div>
        </a>

        {/* WhatsApp Floating Button with Glow & Slide Text */}
        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full p-3 shadow-xl animate-float-social animate-glow-whatsapp hover:scale-105 transition-all duration-300 border-2 border-white/40"
          title="Chat & Order on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 fill-white stroke-[1.5]" />
          <div className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:px-2.5 transition-all duration-300 ease-out flex flex-col items-start leading-none">
            <span className="text-[10px] text-white/85 font-medium tracking-wider uppercase">Instant Order</span>
            <span className="text-xs font-bold">WhatsApp Chat</span>
          </div>
        </a>
      </div>
    </div>
  );
}
