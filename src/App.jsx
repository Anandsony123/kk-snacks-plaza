import React, { useEffect, useMemo, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import {
  Leaf, Search, ShoppingBag, Plus, Minus, Trash2, Phone, MapPin,
  Clock, Bike, Utensils, CalendarDays, X, Menu as MenuIcon, ArrowRight,
  MessageCircle, ShieldCheck, LogOut, Save, ImagePlus, PackageCheck,
  CreditCard, Wallet, CheckCircle2, ChevronDown
} from "lucide-react";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

const PHONE = "919288320044";
const DISPLAY_PHONE = "+91 9288320044";
const EMAIL = "kksnacksplaza@gmail.com";
const ADDRESS = "Chaputoli, Opposite Axis Bank, Pundag, Ranchi, Jharkhand 834002";
const CATEGORIES = [
  "All", "Snacks", "Chaat", "Pav Bhaji", "Sandwich", "Pizza", "Breakfast",
  "South Indian", "Roll", "Pulao", "Chinese", "Chilli", "Biryani",
  "Fruit Juice", "Milk Shake", "Summer Special", "Falooda", "Shake", "Ice Cream"
];

// Menu transcribed from the restaurant's uploaded printed menu.
// Category photos are used so every menu card has a relevant food image.
const MENU_PHOTOS = {
  "Snacks": "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700",
  "Chaat": "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=700",
  "Pav Bhaji": "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=700",
  "Sandwich": "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700",
  "Pizza": "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700",
  "Breakfast": "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=700",
  "South Indian": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=700",
  "Roll": "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=700",
  "Pulao": "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700",
  "Chinese": "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=700",
  "Chilli": "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700",
  "Biryani": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700",
  "Fruit Juice": "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700",
  "Milk Shake": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=700",
  "Summer Special": "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=700",
  "Falooda": "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=700",
  "Shake": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=700",
  "Ice Cream": "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=700"
};
const MENU_ROWS = [
  ["Samosa","Snacks",15],["Kachori","Snacks",15],["Aloo Chop","Snacks",15],["Guguni","Snacks",15],
  ["Jalebi","Snacks",12],["Bread Cutlet","Snacks",20],["Veg Patty","Snacks",25],["Chinese Samosa","Snacks",25],
  ["Bread Chop","Snacks",20],["Paneer Patty","Snacks",40],["Dhokla","Snacks",25],["Aloo Kachori","Snacks",20],
  ["Kachori Kadhi","Snacks",40],
  ["Samosa Chaat","Chaat",40],["Kachori Chaat","Chaat",40],["Chur Chur Chaat","Chaat",40],
  ["Papdi Chaat","Chaat",50],["Bread Chaat","Chaat",50],["Murmura Chaat","Chaat",80],
  ["Dahi Papdi Chaat","Chaat",60],["Masala Papdi Chaat","Chaat",50],["Bhel Puri","Chaat",50],
  ["Dahi Bhel Puri","Chaat",60],["Crispy Aloo Tikki","Chaat",40],["Dahi Tikki","Chaat",60],
  ["Aloo Tikki","Chaat",60],["Sev Puri","Chaat",50],["Dahi Kachori","Chaat",50],
  ["Dahi Samosa","Chaat",50],["Dahi Puri (6 pcs)","Chaat",50],["Palak Puri","Chaat",40],
  ["Raj Kachori","Chaat",70],["Dahi Bhalla","Chaat",50],["Chaat Papdi","Chaat",25],
  ["Pani Puri (5 pcs)","Chaat",20],["Cutlet Masala","Chaat",50],
  ["Pav Bhaji","Pav Bhaji",80],["Paneer Pav Bhaji","Pav Bhaji",100],
  ["Masala Pav Bhaji","Pav Bhaji",100],["Masala Pav","Pav Bhaji",90],
  ["Veg Grill Sandwich","Sandwich",80],["Mix Grill Sandwich","Sandwich",80],
  ["Aloo Sandwich","Sandwich",90],["Mumbai Sandwich","Sandwich",70],
  ["Cheese Sandwich","Sandwich",100],["Paneer Sandwich","Sandwich",90],
  ["Club Sandwich","Sandwich",100],["Corn Cheese Sandwich","Sandwich",90],
  ["Veg Pizza","Pizza",120],["Cheese Pizza","Pizza",160],["Paneer Pizza","Pizza",170],
  ["Tomato Cheese Pizza","Pizza",150],["Onion Capsicum Pizza","Pizza",160],
  ["Mushroom Pizza","Pizza",170],["Veg Mix Pizza","Pizza",200],
  ["Chole Bhature","Breakfast",90],["Puri Sabji","Breakfast",50],["Aloo Paratha","Breakfast",50],
  ["Gobi Paratha","Breakfast",60],["Paneer Paratha","Breakfast",80],["Onion Paratha","Breakfast",50],
  ["Methi Paratha","Breakfast",50],["Mooli Paratha","Breakfast",60],
  ["Idli","South Indian",17],["Sambar Vada","South Indian",20],["Dahi Vada","South Indian",40],
  ["Masala Dosa","South Indian",100],["Onion Dosa","South Indian",110],
  ["Paneer Dosa","South Indian",140],["Cheese Dosa","South Indian",150],
  ["Plain Dosa","South Indian",70],["Mysore Dosa","South Indian",160],["Butter Dosa","South Indian",140],
  ["Veg Roll","Roll",80],["Paneer Roll","Roll",130],["Mushroom Roll","Roll",140],["Mix Roll","Roll",160],
  ["Tawa Pulao","Pulao",110],["Paneer Tawa Pulao","Pulao",130],["Mushroom Tawa Pulao","Pulao",130],
  ["Chowmein","Chinese",100],["Paneer Chowmein","Chinese",140],["Mushroom Chowmein","Chinese",150],
  ["Mix Chowmein","Chinese",180],["Fried Rice","Chinese",120],["Paneer Fried Rice","Chinese",180],
  ["Mushroom Fried Rice","Chinese",160],["Mix Fried Rice","Chinese",200],
  ["Veg Chilli","Chilli",100],["Paneer Chilli","Chilli",140],["Mushroom Chilli","Chilli",160],
  ["Baby Corn Chilli","Chilli",160],["Veg Manchurian","Chilli",120],
  ["Paneer Manchurian","Chilli",160],["Mushroom Manchurian","Chilli",180],
  ["Veg Biryani","Biryani",140],["Veg Shahi Biryani","Biryani",180],
  ["Mosambi Juice","Fruit Juice",70],["Orange Juice","Fruit Juice",70],
  ["Pineapple Juice","Fruit Juice",70],["Apple Juice","Fruit Juice",110],
  ["Papaya Juice","Fruit Juice",90],["Butter Milk","Fruit Juice",80],
  ["Muskmelon Juice","Fruit Juice",80],["Chikoo Juice","Fruit Juice",120],
  ["Banana Juice","Fruit Juice",80],["Pomegranate Juice","Fruit Juice",110],
  ["Mix Juice","Fruit Juice",110],["Grape Black Juice","Fruit Juice",90],
  ["Vanilla Milk Shake","Milk Shake",80],["Chocolate Milk Shake","Milk Shake",80],
  ["Mango Milk Shake","Milk Shake",80],["Chikoo Vanilla Shake","Milk Shake",80],
  ["Butter Scotch Shake","Milk Shake",90],["Black Currant Shake","Milk Shake",90],
  ["Pista Shake","Milk Shake",100],
  ["Chhass","Summer Special",30],["Butter Milk Special","Summer Special",35],
  ["Lassi","Summer Special",40],["Mango Lassi","Summer Special",50],
  ["Sweet Lassi","Summer Special",40],["Salted Lassi","Summer Special",40],
  ["Sweet Curd","Summer Special",50],["Salted Lemon","Summer Special",30],
  ["Sweet Lemon","Summer Special",30],
  ["Dry Fruit Falooda","Falooda",120],["Mango Falooda","Falooda",110],
  ["Strawberry Falooda","Falooda",100],["Rose Falooda","Falooda",100],
  ["Kesari Falooda","Falooda",100],
  ["Oreo Master Shake","Shake",100],["KitKat Master Shake","Shake",110],
  ["Fruit Master Shake","Shake",110],["Vanilla Milk Shake","Shake",110],
  ["Pista Milk Shake","Shake",110],["Chocolate Milk Shake","Shake",110],
  ["Mango Milk Shake","Shake",110],["Choco Vanilla Milk Shake","Shake",110],
  ["Strawberry Milk Shake","Shake",80],["Pineapple Milk Shake","Shake",90],
  ["Papaya Milk Shake","Shake",90],["Apple Milk Shake","Shake",120],
  ["Pomegranate Milk Shake","Shake",120],["Banana Milk Shake","Shake",80],
  ["Chikoo Milk Shake","Shake",100],
  ["Vanilla Ice Cream","Ice Cream",60],["Strawberry Ice Cream","Ice Cream",60],
  ["Tutty Fruity Ice Cream","Ice Cream",60],["Butter Scotch Ice Cream","Ice Cream",70],
  ["Kesar Pista Ice Cream","Ice Cream",80],["Dum Malai Ice Cream","Ice Cream",120],
  ["Mango Ice Cream","Ice Cream",60],["Chocolate Ice Cream","Ice Cream",70],
  ["Black Label Ice Cream","Ice Cream",70],["Choco Chips Ice Cream","Ice Cream",70],
  ["Fruit Kulfi","Ice Cream",70],["Black Currant Ice Cream","Ice Cream",80],
  ["Choco Chips","Ice Cream",80],["Diary Milk Chocolate","Ice Cream",80],
  ["Dark Belgian Chocolate","Ice Cream",80]
];
const STARTER_MENU = MENU_ROWS.map(([name, category, price], index) => ({
  id: `kk-menu-${index + 1}`, name, category, price,
  image: MENU_PHOTOS[category] || MENU_PHOTOS.Snacks,
  description: `${name} – freshly prepared vegetarian item.`,
  veg: true
}));

const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;
const waLink = (message, number = PHONE) => `https://wa.me/${String(number).replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

function App() {
  const [menuItems, setMenuItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem("kk-menu-v2")) || STARTER_MENU; }
    catch { return STARTER_MENU; }
  });
  const [brand, setBrand] = useState(() => {
    try { return JSON.parse(localStorage.getItem("kk-brand")) || { name: "KK Snacks Plaza", tagline: "100% Pure Vegetarian" }; }
    catch { return { name: "KK Snacks Plaza", tagline: "100% Pure Vegetarian" }; }
  });
  const [site, setSite] = useState(() => {
    try { return JSON.parse(localStorage.getItem("kk-site")) || { phone: DISPLAY_PHONE, whatsapp: PHONE, email: EMAIL, address: ADDRESS, hours: "11 AM – 11 PM", announcement: "Book for Marriage Party & Events | Free Home Delivery Above ₹399 | 100% Pure Veg", heroTitle: "Good Food. Great Moments.", heroText: "Discover delicious vegetarian snacks, meals and treats. Freshly prepared and served with care in Pundag, Ranchi.", logoUrl: "", mapQuery: "Chaputoli Pundag Ranchi Jharkhand", deliveryFreeAbove: 399, deliveryFee: 40 }; }
    catch { return { phone: DISPLAY_PHONE, whatsapp: PHONE, email: EMAIL, address: ADDRESS, hours: "11 AM – 11 PM", announcement: "Book for Marriage Party & Events | Free Home Delivery Above ₹399 | 100% Pure Veg", heroTitle: "Good Food. Great Moments.", heroText: "Discover delicious vegetarian snacks, meals and treats. Freshly prepared and served with care in Pundag, Ranchi.", logoUrl: "", mapQuery: "Chaputoli Pundag Ranchi Jharkhand", deliveryFreeAbove: 399, deliveryFee: 40 }; }
  });
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [orderType, setOrderType] = useState("Delivery");
  const [payment, setPayment] = useState("Cash on Delivery");
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "" });
  const [notice, setNotice] = useState("");
  const [reservation, setReservation] = useState({ name: "", phone: "", date: "", time: "", guests: "2", occasion: "" });
  const [adminOpen, setAdminOpen] = useState(window.location.hash === "#admin");
  const [adminEmail, setAdminEmail] = useState(EMAIL);
  const [adminPassword, setAdminPassword] = useState("");
  const [adminAuthed, setAdminAuthed] = useState(false);
  const [adminTab, setAdminTab] = useState("Menu");
  const [popup, setPopup] = useState(() => {
    try { return JSON.parse(localStorage.getItem("kk-popup")) || { enabled: true, title: "Special Offer!", text: "Free Home Delivery on orders above ₹399", button: "Explore Menu", image: "", animation: "pulse", delay: 3 }; }
    catch { return { enabled: true, title: "Special Offer!", text: "Free Home Delivery on orders above ₹399", button: "Explore Menu", image: "", animation: "pulse", delay: 3 }; }
  });
  const [popupVisible, setPopupVisible] = useState(false);
  const [locationUrl, setLocationUrl] = useState("");
  const [locationCoords, setLocationCoords] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [newItem, setNewItem] = useState({ name: "", category: "Snacks", price: "", image: "", description: "" });
  const [orders, setOrders] = useState([]);
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    localStorage.setItem("kk-menu-v2", JSON.stringify(menuItems));
  }, [menuItems]);
  useEffect(() => {
    localStorage.setItem("kk-brand", JSON.stringify(brand));
  }, [brand]);
  useEffect(() => { localStorage.setItem("kk-site", JSON.stringify(site)); }, [site]);
  useEffect(() => {
    localStorage.setItem("kk-popup", JSON.stringify(popup));
  }, [popup]);
  useEffect(() => {
    if (!popup.enabled) return;
    const delayMs = Math.max(0, Number(popup.delay) || 0) * 1000;
    const timer = window.setTimeout(() => setPopupVisible(true), delayMs);
    return () => window.clearTimeout(timer);
  }, [popup.enabled, popup.delay]);
  useEffect(() => {
    const onHash = () => setAdminOpen(window.location.hash === "#admin");
    const onKey = (e) => { if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") { window.location.hash = "admin"; } };
    window.addEventListener("hashchange", onHash);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("hashchange", onHash); window.removeEventListener("keydown", onKey); };
  }, []);
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setAdminAuthed(Boolean(data.session)));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => setAdminAuthed(Boolean(session)));
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (adminAuthed && supabase) loadAdminData();
  }, [adminAuthed]);

  async function loadAdminData() {
    const [o, r] = await Promise.all([
      supabase.from("orders").select("*").order("created_at", { ascending: false }).limit(50),
      supabase.from("reservations").select("*").order("created_at", { ascending: false }).limit(50)
    ]);
    if (!o.error) setOrders(o.data || []);
    if (!r.error) setReservations(r.data || []);
  }

  const visibleItems = useMemo(() => menuItems.filter((item) =>
    (category === "All" || (category === "Offers / Discount" ? item.offer : item.category === category)) &&
    `${item.name} ${item.category}`.toLowerCase().includes(search.toLowerCase())
  ), [menuItems, category, search]);

  const cartItems = Object.entries(cart).map(([id, qty]) => {
    const item = menuItems.find((x) => String(x.id) === String(id));
    return item ? { ...item, qty } : null;
  }).filter(Boolean);
  const itemCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = orderType === "Delivery" && subtotal > 0 && subtotal < Number(site.deliveryFreeAbove || 399) ? Number(site.deliveryFee || 40) : 0;
  const total = subtotal + deliveryFee;

  function changeQty(id, delta) {
    setCart((prev) => {
      const next = { ...prev };
      const qty = (next[id] || 0) + delta;
      if (qty <= 0) delete next[id]; else next[id] = qty;
      return next;
    });
  }
  function addItem(item) { changeQty(item.id, 1); setNotice(`${item.name} added to cart`); setTimeout(() => setNotice(""), 1800); }

  async function placeOrder() {
    if (!cartItems.length) return setNotice("Please add items to your cart.");
    if (!customer.name.trim() || !customer.phone.trim()) return setNotice("Please enter your name and phone number.");
    if (orderType === "Delivery" && !customer.address.trim()) return setNotice("Please enter your delivery address.");
    const order = {
      customer_name: customer.name, phone: customer.phone, address: customer.address,
      order_type: orderType, payment_method: payment, items: cartItems,
      subtotal, delivery_fee: deliveryFee, total, status: "New"
    };
    let orderId = `KK${Date.now().toString().slice(-7)}`;
    if (supabase) {
      const { data, error } = await supabase.from("orders").insert(order).select("id").single();
      if (error) setNotice("Order database save nahi hua. WhatsApp se order bhej sakte hain.");
      else orderId = data?.id || orderId;
    }
    const lines = cartItems.map((i) => `${i.name} x ${i.qty}`).join("\n");
    const msg = `*New Order - ${brand.name}*\nOrder ID: ${orderId}\nName: ${customer.name}\nPhone: ${customer.phone}\nType: ${orderType}\nAddress: ${customer.address || "Not applicable"}\n\n*Items:*\n${lines}\nPayment preference: ${payment}`;
    window.open(waLink(msg, site.whatsapp), "_blank");
    setCart({});
    setCartOpen(false);
    setNotice(`Order ${orderId} prepared. WhatsApp par Send dabayein.`);
  }

  async function submitReservation(e) {
    e.preventDefault();
    if (!reservation.name || !reservation.phone || !reservation.date || !reservation.time) return setNotice("Please fill required reservation details.");
    if (supabase) {
      const { error } = await supabase.from("reservations").insert(reservation);
      if (error) setNotice("Reservation database mein save nahi hui. WhatsApp se request bhejein.");
    }
    const msg = `*Table / Event Reservation*\nName: ${reservation.name}\nPhone: ${reservation.phone}\nDate: ${reservation.date}\nTime: ${reservation.time}\nGuests: ${reservation.guests}\nOccasion: ${reservation.occasion || "Not specified"}`;
    window.open(waLink(msg, site.whatsapp), "_blank");
    setNotice("Reservation request WhatsApp par ready hai. Send dabayein.");
  }

  function captureLocation() {
    if (!navigator.geolocation) return setNotice("Is device par location support nahi hai.");
    setNotice("Location permission ka wait ho raha hai...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const url = `https://www.google.com/maps?q=${pos.coords.latitude},${pos.coords.longitude}`;
        setLocationUrl(url);
        setLocationCoords({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
        setCustomer((prev) => ({ ...prev, address: `Current GPS location: ${url}` }));
        setNotice("Current location order mein add ho gayi.");
      },
      () => setNotice("Location nahi mili. Browser location permission allow karein."),
      { enableHighAccuracy: true, timeout: 15000 }
    );
  }

  async function adminLogin(e) {
    e.preventDefault();
    if (!supabase) return setNotice("Supabase URL aur anon key configure nahi hain.");
    const { error } = await supabase.auth.signInWithPassword({ email: adminEmail.trim(), password: adminPassword });
    if (error) return setNotice(`Login failed: ${error.message}`);
    setAdminAuthed(true);
    setAdminPassword("");
    setNotice("Admin login successful.");
  }

  async function adminLogout() {
    if (supabase) await supabase.auth.signOut();
    setAdminAuthed(false);
    setAdminPassword("");
  }

  async function uploadMenuImage(file) {
    if (!file || !supabase) return setNotice("Image upload ke liye Supabase connect hona chahiye.");
    if (!file.type.startsWith("image/")) return setNotice("Please select an image file.");
    if (file.size > 5 * 1024 * 1024) return setNotice("Image 5 MB se chhoti honi chahiye.");
    setUploadingImage(true);
    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "-")}`;
    const { data, error } = await supabase.storage.from("menu-images").upload(safeName, file, { upsert: true, contentType: file.type });
    setUploadingImage(false);
    if (error) return setNotice(`Upload failed: ${error.message}. Supabase mein menu-images bucket aur upload policy check karein.`);
    const { data: publicData } = supabase.storage.from("menu-images").getPublicUrl(data.path);
    setNewItem(prev => ({ ...prev, image: publicData.publicUrl }));
    setNotice("Photo upload ho gayi. Ab Add Item dabayein.");
  }
  function saveNewItem(e) {
    e.preventDefault();
    if (!newItem.name || !newItem.price) return;
    setMenuItems((prev) => [...prev, { ...newItem, id: Date.now(), price: Number(newItem.price), image: newItem.image || "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600", veg: true }]);
    setNewItem({ name: "", category: "Snacks", price: "", image: "", description: "" });
    setNotice("Menu item saved on this browser.");
  }
  function deleteItem(id) { setMenuItems((prev) => prev.filter((x) => x.id !== id)); }

  return (
    <div className="min-h-screen bg-[#fffaf0] text-[#17251b]">
      <div className="overflow-hidden bg-[#064b25] px-3 py-2 text-xs font-semibold tracking-wide text-white">
        <div className="kk-marquee">{site.announcement} · Table & Party Booking Available · Call / WhatsApp: {site.phone} · 100% PURE VEG · {site.announcement}</div>
      </div>

      <header className="sticky top-0 z-30 border-b border-amber-100 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <a href="#" className="flex min-w-0 items-center gap-2">
            <span className="rounded-2xl bg-green-50 p-2 text-[#087331]">{site.logoUrl ? <img src={site.logoUrl} alt="Restaurant logo" className="h-10 w-10 rounded-xl object-contain"/> : <Leaf size={30} />}</span>
            <span className="min-w-0"><span className="block truncate text-xl font-black text-[#064b25] sm:text-2xl">{brand.name}</span><span className="block text-xs font-bold tracking-wide text-green-700">{brand.tagline}</span></span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-bold md:flex">
            <a href="#home" className="hover:text-green-700">Home</a><a href="#menu" className="hover:text-green-700">Menu</a><a href="#offers" className="hover:text-green-700">Offers</a><a href="#reservation" className="hover:text-green-700">Reservation</a><a href="#contact" className="hover:text-green-700">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hidden items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-sm font-bold text-[#064b25] sm:flex"><Phone size={16} /> {site.phone}</a>
            <button onClick={() => setCartOpen(true)} className="relative rounded-full bg-[#075329] p-3 text-white shadow-md" aria-label="Open cart"><ShoppingBag size={20} />{itemCount > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1 text-xs font-black text-green-950">{itemCount}</span>}</button>
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="relative overflow-hidden bg-gradient-to-r from-[#fff1c8] via-[#fffaf0] to-[#e8f3df]">
          <div className="mx-auto grid max-w-7xl items-center gap-5 px-4 py-10 md:grid-cols-2 md:py-14">
            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#075329] px-4 py-2 text-xs font-bold text-white"><Leaf size={14} /> Pure Veg • Freshly Prepared</span>
              <h1 className="mt-5 max-w-xl text-4xl font-black leading-[1.08] text-[#064b25] sm:text-6xl">{site.heroTitle.split(".")[0]}.<br /><span className="text-[#d39117]">{site.heroTitle.split(".").slice(1).join(".").trim()}</span></h1>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-stone-700">{site.heroText}</p>
              <div className="mt-6 flex flex-wrap gap-3"><a href="#menu" className="inline-flex items-center gap-2 rounded-full bg-[#075329] px-6 py-3 font-bold text-white shadow-lg hover:bg-green-800">Explore Menu <ArrowRight size={18} /></a><a href="#reservation" className="rounded-full border-2 border-[#075329] px-6 py-3 font-bold text-[#075329] hover:bg-green-50">Book a Table</a></div>
              <div className="mt-6 flex flex-wrap gap-5 text-sm font-bold text-stone-700"><span className="flex items-center gap-2"><Clock size={18} className="text-green-800" /> {site.hours}</span><span className="flex items-center gap-2"><Bike size={19} className="text-green-800" /> Free delivery above ₹399</span></div>
            </div>
            <div className="relative">
              <div className="absolute inset-5 rounded-full bg-amber-300/40 blur-3xl" />
              <img src="https://images.unsplash.com/photo-1579751626657-72bc17010498?w=1200" alt="Fresh paneer pizza" className="relative h-[290px] w-full rounded-[2rem] object-cover shadow-2xl sm:h-[410px]" />
              <div className="absolute bottom-5 right-5 rounded-2xl border-4 border-amber-200 bg-[#075329] px-5 py-3 text-center font-black text-white shadow-xl"><span className="block text-3xl">100%</span><span className="text-xs">PURE VEG</span></div>
            </div>
          </div>
        </section>

        <section id="offers" className="mx-auto max-w-7xl px-4 pt-6">
          <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-amber-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
            <div><p className="text-xs font-black uppercase tracking-widest text-amber-700">Special delivery benefit</p><h2 className="text-xl font-black text-[#064b25]">Free Home Delivery Above {money(site.deliveryFreeAbove)}</h2><p className="text-sm text-stone-600">Orders below {money(site.deliveryFreeAbove)} have a delivery charge of {money(site.deliveryFee)}.</p></div>
            <a href="#menu" className="rounded-full bg-[#075329] px-5 py-2.5 text-sm font-bold text-white">Explore Offers <ArrowRight className="ml-1 inline" size={16} /></a>
          </div>
        </section>

        <section id="menu" className="mx-auto max-w-7xl px-4 py-10">
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><p className="text-xs font-black uppercase tracking-[.2em] text-amber-700">Freshly prepared</p><h2 className="mt-1 text-3xl font-black text-[#064b25]">Our Menu</h2><p className="text-sm text-stone-600">Delicious vegetarian favourites, made with care.</p></div>
            <div className="relative w-full sm:max-w-xs"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search your favourite dish..." className="w-full rounded-full border border-stone-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100" /></div>
          </div>
          <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
            {CATEGORIES.map((c) => <button key={c} onClick={() => setCategory(c)} className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${category === c ? "bg-[#075329] text-white shadow" : "border border-stone-200 bg-white text-stone-700 hover:border-green-700 hover:text-green-800"}`}>{c}</button>)}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            {visibleItems.map((item) => <article key={item.id} className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="relative"><img src={item.image} alt={item.name} className="h-32 w-full object-cover sm:h-48" loading="lazy" /><span className="absolute left-2 top-2 rounded-full bg-white/95 px-2 py-1 text-[10px] font-black text-green-800">PURE VEG</span>{item.offer && <span className="absolute right-2 top-2 rounded-full bg-amber-400 px-2 py-1 text-[10px] font-black text-green-950">OFFER</span>}</div>
              <div className="p-3 sm:p-4"><p className="text-[10px] font-bold uppercase tracking-wide text-green-700">{item.category}</p><h3 className="mt-1 line-clamp-1 text-sm font-black text-stone-900 sm:text-lg">{item.name}</h3><p className="mt-1 hidden min-h-10 text-xs text-stone-500 sm:block">{item.description}</p><div className="mt-3 flex items-center justify-between gap-2"><span className="text-base font-black text-[#075329] sm:text-xl">{money(item.price)}</span><button onClick={() => addItem(item)} className="rounded-full bg-[#075329] p-2.5 text-white shadow hover:bg-green-800" aria-label={`Add ${item.name}`}><Plus size={18} /></button></div></div>
            </article>)}
          </div>
          {visibleItems.length === 0 && <p className="rounded-2xl bg-white p-8 text-center text-stone-500">No dishes found. Try another search.</p>}
          <p className="mt-5 text-center text-xs text-stone-500">Menu items and listed prices are transcribed from the restaurant menu photo. Please confirm any item affected by glare before publishing.</p>
        </section>

        <section id="reservation" className="mx-auto grid max-w-7xl gap-5 px-4 pb-12 md:grid-cols-2">
          <div className="overflow-hidden rounded-3xl"><img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200" alt="Restaurant dining space" className="h-full min-h-64 w-full object-cover" /></div>
          <form onSubmit={submitReservation} className="rounded-3xl border border-amber-100 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-black uppercase tracking-widest text-amber-700">Celebrate with us</p><h2 className="mt-2 text-3xl font-black text-[#064b25]">Book Your Table & Events</h2><p className="mt-2 text-sm text-stone-600">Planning a family gathering, marriage party or special event? Send us your booking request.</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <input required placeholder="Your Name" value={reservation.name} onChange={e => setReservation({...reservation, name:e.target.value})} className="rounded-xl border border-stone-200 px-3 py-3 text-sm outline-none focus:border-green-700" />
              <input required placeholder="Phone Number" value={reservation.phone} onChange={e => setReservation({...reservation, phone:e.target.value})} className="rounded-xl border border-stone-200 px-3 py-3 text-sm outline-none focus:border-green-700" />
              <input required type="date" value={reservation.date} onChange={e => setReservation({...reservation, date:e.target.value})} className="rounded-xl border border-stone-200 px-3 py-3 text-sm outline-none focus:border-green-700" />
              <input required type="time" value={reservation.time} onChange={e => setReservation({...reservation, time:e.target.value})} className="rounded-xl border border-stone-200 px-3 py-3 text-sm outline-none focus:border-green-700" />
              <select value={reservation.guests} onChange={e => setReservation({...reservation, guests:e.target.value})} className="rounded-xl border border-stone-200 px-3 py-3 text-sm"><option value="2">2 Guests</option><option value="4">4 Guests</option><option value="6">6 Guests</option><option value="10">10 Guests</option><option value="20+">20+ Guests</option></select>
              <input placeholder="Occasion (optional)" value={reservation.occasion} onChange={e => setReservation({...reservation, occasion:e.target.value})} className="rounded-xl border border-stone-200 px-3 py-3 text-sm outline-none focus:border-green-700" />
            </div>
            <button className="mt-4 w-full rounded-full bg-[#075329] px-5 py-3 font-bold text-white hover:bg-green-800">Send Reservation Request <ArrowRight className="ml-1 inline" size={17} /></button>
          </form>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-12">
          <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white">
            <iframe title="KK Snacks Plaza map" src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`} className="h-64 w-full border-0" loading="lazy" />
            <div className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"><div><h3 className="font-black text-[#064b25]">Find KK Snacks Plaza</h3><p className="text-sm text-stone-600">{site.address}</p></div><a target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`} className="rounded-full border border-green-800 px-5 py-2 text-sm font-bold text-green-800">Get Directions</a></div>
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-[#043b1d] text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <div><div className="flex items-center gap-2 text-2xl font-black text-amber-300"><Leaf /> {brand.name}</div><p className="mt-2 text-sm font-semibold text-green-100">{brand.tagline}</p><p className="mt-4 text-sm leading-relaxed text-green-100">Pure vegetarian food, freshly prepared and served with care.</p></div>
          <div><h3 className="mb-3 font-black text-amber-300">Contact Us</h3><p className="mb-2 flex gap-2 text-sm"><MapPin size={17} /> {site.address}</p><p className="mb-2 flex gap-2 text-sm"><Phone size={17} /> <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></p><p className="mb-2 flex gap-2 text-sm">{site.email}</p><p className="flex gap-2 text-sm"><Clock size={17} /> {site.hours}</p></div>
          <div><h3 className="mb-3 font-black text-amber-300">Quick Links</h3><div className="grid gap-2 text-sm text-green-100"><a href="#menu">Menu</a><a href="#offers">Offers</a><a href="#reservation">Reservation</a><a href="#contact">Contact</a><button onClick={() => {window.location.hash = "admin";}} className="w-fit text-left text-green-200">Admin Login</button></div></div>
          <div><h3 className="mb-3 font-black text-amber-300">Order on WhatsApp</h3><p className="mb-4 text-sm text-green-100">For orders, delivery and event enquiries, contact our team.</p><a href={waLink(`Hello ${brand.name}, I would like to enquire.`, site.whatsapp)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-green-900"><MessageCircle size={18} /> WhatsApp Us</a></div>
        </div>
        <div className="border-t border-green-800 px-4 py-4 text-center text-xs text-green-100">© {new Date().getFullYear()} {brand.name}. All rights reserved.</div>
      </footer>

      <button onClick={() => setCartOpen(true)} className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#075329] px-5 py-4 font-bold text-white shadow-2xl md:hidden"><ShoppingBag size={19} /> Cart {itemCount > 0 ? `(${itemCount})` : ""}</button>
      <a href={waLink(`Hello ${brand.name}, I need help.`, site.whatsapp)} target="_blank" rel="noreferrer" className="fixed bottom-24 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#20c766] text-white shadow-2xl ring-4 ring-white" aria-label="WhatsApp Support"><MessageCircle size={27} /></a>

      {popupVisible && popup.enabled && <div className="fixed inset-0 z-[45] flex items-center justify-center bg-black/45 p-4"><div className={`relative w-full max-w-sm overflow-hidden rounded-3xl border border-amber-200 bg-white shadow-2xl ${popup.animation==="pulse"?"animate-pulse":popup.animation==="bounce"?"animate-bounce":""}`}><button onClick={()=>setPopupVisible(false)} className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2"><X size={18}/></button>{popup.image && <img src={popup.image} alt="Offer" className="h-40 w-full object-cover"/>}<div className="p-6 text-center"><p className="text-xs font-black uppercase tracking-widest text-amber-700">{brand.name} Offer</p><h2 className="mt-2 text-2xl font-black text-[#064b25]">{popup.title}</h2><p className="mt-2 text-sm text-stone-600">{popup.text}</p><a href="#menu" onClick={()=>setPopupVisible(false)} className="mt-5 inline-block rounded-full bg-[#075329] px-6 py-3 font-bold text-white">{popup.button}</a></div></div></div>}
      {notice && <div className="fixed left-1/2 top-20 z-[70] -translate-x-1/2 rounded-full bg-[#123d25] px-5 py-3 text-center text-sm font-bold text-white shadow-xl">{notice}</div>}

      {cartOpen && <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={() => setCartOpen(false)}>
        <aside onClick={e => e.stopPropagation()} className="flex h-full w-full max-w-md flex-col bg-[#fffaf0] shadow-2xl">
          <div className="flex items-center justify-between border-b border-amber-100 bg-white p-5"><div><h2 className="text-xl font-black text-[#064b25]">Your Cart</h2><p className="text-xs text-stone-500">{itemCount} item(s)</p></div><button onClick={() => setCartOpen(false)} className="rounded-full p-2 hover:bg-stone-100"><X /></button></div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {cartItems.length === 0 ? <div className="py-16 text-center text-stone-500"><ShoppingBag className="mx-auto mb-3" size={38} /><p>Your cart is empty.</p><button onClick={() => setCartOpen(false)} className="mt-4 font-bold text-green-800">Explore menu</button></div> : cartItems.map(item => <div key={item.id} className="flex gap-3 rounded-2xl border border-stone-200 bg-white p-3"><img src={item.image} alt="" className="h-20 w-20 rounded-xl object-cover" /><div className="min-w-0 flex-1"><h3 className="font-bold">{item.name}</h3><p className="font-black text-green-800">{money(item.price)}</p><div className="mt-2 flex items-center gap-3"><button onClick={() => changeQty(item.id,-1)} className="rounded-lg border p-1"><Minus size={14} /></button><span className="text-sm font-bold">{item.qty}</span><button onClick={() => changeQty(item.id,1)} className="rounded-lg border p-1"><Plus size={14} /></button></div></div><button onClick={() => setCart(p => {const n={...p};delete n[item.id];return n;})} className="self-start p-2 text-red-600"><Trash2 size={17} /></button></div>)}
          </div>
          {cartItems.length > 0 && <div className="space-y-3 border-t border-amber-100 bg-white p-5">
            <div className="grid grid-cols-3 gap-2">{["Delivery","Takeaway","Dine-In"].map(t => <button key={t} onClick={() => setOrderType(t)} className={`rounded-xl border px-2 py-2 text-xs font-bold ${orderType===t?"border-green-800 bg-green-50 text-green-900":"border-stone-200"}`}>{t}</button>)}</div>
            <input placeholder="Your Name *" value={customer.name} onChange={e=>setCustomer({...customer,name:e.target.value})} className="w-full rounded-xl border px-3 py-3 text-sm" />
            <input placeholder="Phone Number *" value={customer.phone} onChange={e=>setCustomer({...customer,phone:e.target.value})} className="w-full rounded-xl border px-3 py-3 text-sm" />
            {orderType==="Delivery" && <textarea placeholder="Full delivery address *" value={customer.address} onChange={e=>setCustomer({...customer,address:e.target.value})} className="w-full rounded-xl border px-3 py-3 text-sm" rows={2} />}
            {orderType==="Delivery" && <button type="button" onClick={captureLocation} className="w-full rounded-xl border border-green-700 bg-green-50 px-3 py-2.5 text-sm font-bold text-green-900"><MapPin className="mr-2 inline" size={16}/> Use my current location</button>}
            <div className="grid grid-cols-3 gap-2">{["Cash on Delivery","UPI","Pay at Shop"].map(p=><button key={p} onClick={()=>setPayment(p)} className={`rounded-xl border p-2 text-xs font-bold ${payment===p?"border-green-800 bg-green-50 text-green-900":"border-stone-200"}`}>{p}</button>)}</div>
            <div className="space-y-1 border-t pt-3 text-sm"><div className="flex justify-between"><span>Subtotal</span><b>{money(subtotal)}</b></div><div className="flex justify-between"><span>Delivery Fee</span><b className={deliveryFee===0?"text-green-700":""}>{deliveryFee===0?"FREE":money(deliveryFee)}</b></div><div className="flex justify-between text-lg font-black"><span>Total</span><span>{money(total)}</span></div></div>
            {orderType==="Delivery" && subtotal>0 && subtotal<Number(site.deliveryFreeAbove || 399) && <p className="text-xs text-amber-700">Add {money(Number(site.deliveryFreeAbove || 399)-subtotal)} more for free delivery.</p>}
            <button onClick={placeOrder} className="w-full rounded-full bg-[#075329] py-3 font-black text-white hover:bg-green-800"><MessageCircle className="mr-2 inline" size={18} /> Place Order via WhatsApp</button>
            <p className="text-center text-[10px] text-stone-500">WhatsApp will open with item names and quantities. Please press Send to confirm.</p>
          </div>}
        </aside>
      </div>}

      {adminOpen && <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/60 p-3">
        <div className="my-6 max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-[#fffaf0] shadow-2xl">
          <div className="flex items-center justify-between bg-[#064b25] p-5 text-white"><div className="flex items-center gap-2"><ShieldCheck /><div><h2 className="font-black">Admin Panel</h2><p className="text-xs text-green-100">Restaurant management</p></div></div><button onClick={() => {setAdminOpen(false);setAdminAuthed(false);setAdminPin("");window.location.hash="";}} className="rounded-full p-2 hover:bg-white/10"><X /></button></div>
          {!adminAuthed ? <form onSubmit={adminLogin} className="mx-auto max-w-sm p-8 text-center"><ShieldCheck className="mx-auto mb-3 text-green-800" size={42} /><h3 className="text-xl font-black">Admin Login</h3><p className="mb-5 mt-1 text-sm text-stone-500">Secure Supabase account</p><input type="email" required autoComplete="username" value={adminEmail} onChange={e=>setAdminEmail(e.target.value)} placeholder="Admin email" className="mb-3 w-full rounded-xl border p-3" /><input type="password" required autoComplete="current-password" value={adminPassword} onChange={e=>setAdminPassword(e.target.value)} placeholder="Admin password" className="w-full rounded-xl border p-3" /><button className="mt-3 w-full rounded-full bg-[#075329] p-3 font-bold text-white">Login</button><p className="mt-4 text-xs text-stone-500">Use the email and password created in Supabase Authentication.</p></form> :
          <div className="p-4 sm:p-6">
            <div className="mb-5 flex flex-wrap gap-2">{["Menu","Orders","Reservations","Branding","Popup"].map(t=><button key={t} onClick={()=>setAdminTab(t)} className={`rounded-full px-4 py-2 text-sm font-bold ${adminTab===t?"bg-[#075329] text-white":"border bg-white text-stone-700"}`}>{t}</button>)}<button onClick={adminLogout} className="ml-auto rounded-full border bg-white px-4 py-2 text-sm font-bold"><LogOut className="mr-1 inline" size={15}/> Logout</button></div>
            {adminTab==="Menu" && <div className="grid gap-5 md:grid-cols-2"><form onSubmit={saveNewItem} className="rounded-2xl border bg-white p-4"><h3 className="mb-3 font-black text-green-900">Add Menu Item</h3><div className="grid gap-2"><input required placeholder="Item name" value={newItem.name} onChange={e=>setNewItem({...newItem,name:e.target.value})} className="rounded-lg border p-2.5 text-sm"/><select value={newItem.category} onChange={e=>setNewItem({...newItem,category:e.target.value})} className="rounded-lg border p-2.5 text-sm">{CATEGORIES.filter(c=>c!=="All"&&c!=="Offers / Discount").map(c=><option key={c}>{c}</option>)}</select><input required type="number" min="1" placeholder="Price (₹)" value={newItem.price} onChange={e=>setNewItem({...newItem,price:e.target.value})} className="rounded-lg border p-2.5 text-sm"/><label className="rounded-lg border border-dashed p-3 text-sm"><span className="mb-2 block font-semibold">Upload item photo (max 5 MB)</span><input type="file" accept="image/*" onChange={e=>uploadMenuImage(e.target.files?.[0])} className="w-full text-xs"/><span className="mt-1 block text-xs text-stone-500">{uploadingImage ? "Uploading…" : newItem.image ? "Photo selected and uploaded" : "Choose photo from device"}</span></label><input placeholder="Description" value={newItem.description} onChange={e=>setNewItem({...newItem,description:e.target.value})} className="rounded-lg border p-2.5 text-sm"/><button className="rounded-full bg-[#075329] p-3 font-bold text-white"><Plus className="mr-1 inline" size={16}/> Add Item</button></div></form><div className="rounded-2xl border bg-white p-4"><h3 className="mb-3 font-black text-green-900">Current Menu ({menuItems.length})</h3><div className="max-h-80 space-y-2 overflow-y-auto">{menuItems.map(i=><div key={i.id} className="flex items-center justify-between gap-2 border-b pb-2 text-sm"><span className="min-w-0 truncate">{i.name} <b className="text-green-800">{money(i.price)}</b></span><button onClick={()=>deleteItem(i.id)} className="rounded-lg p-2 text-red-600 hover:bg-red-50"><Trash2 size={16}/></button></div>)}</div></div></div>}
            {adminTab==="Orders" && <div className="rounded-2xl border bg-white p-4"><div className="mb-3 flex items-center justify-between"><h3 className="font-black text-green-900">Recent Orders</h3><button onClick={loadAdminData} className="text-sm font-bold text-green-800">Refresh</button></div>{!supabase && <p className="text-sm text-amber-700">Connect Supabase to load live orders.</p>}{orders.map((o,i)=><pre key={o.id||i} className="mb-2 overflow-x-auto rounded-xl bg-stone-50 p-3 text-xs">{JSON.stringify(o,null,2)}</pre>)}</div>}
            {adminTab==="Reservations" && <div className="rounded-2xl border bg-white p-4"><div className="mb-3 flex items-center justify-between"><h3 className="font-black text-green-900">Reservations</h3><button onClick={loadAdminData} className="text-sm font-bold text-green-800">Refresh</button></div>{!supabase && <p className="text-sm text-amber-700">Connect Supabase to load live reservations.</p>}{reservations.map((r,i)=><pre key={r.id||i} className="mb-2 overflow-x-auto rounded-xl bg-stone-50 p-3 text-xs">{JSON.stringify(r,null,2)}</pre>)}</div>}
            {adminTab==="Popup" && <div className="max-w-xl rounded-2xl border bg-white p-4"><h3 className="mb-3 font-black text-green-900">Offer Popup Control</h3><label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={popup.enabled} onChange={e=>setPopup({...popup,enabled:e.target.checked})}/> Show popup on website</label><label className="mb-1 mt-3 block text-xs font-bold">Popup heading</label><input value={popup.title} onChange={e=>setPopup({...popup,title:e.target.value})} className="mb-3 w-full rounded-lg border p-3 text-sm"/><label className="mb-1 block text-xs font-bold">Offer text</label><textarea value={popup.text} onChange={e=>setPopup({...popup,text:e.target.value})} className="mb-3 w-full rounded-lg border p-3 text-sm" rows={3}/><label className="mb-1 block text-xs font-bold">Image URL</label><input value={popup.image} onChange={e=>setPopup({...popup,image:e.target.value})} placeholder="Paste image URL" className="mb-3 w-full rounded-lg border p-3 text-sm"/><label className="mb-1 block text-xs font-bold">Button text</label><input value={popup.button} onChange={e=>setPopup({...popup,button:e.target.value})} className="mb-3 w-full rounded-lg border p-3 text-sm"/><label className="mb-1 block text-xs font-bold">Animation</label><select value={popup.animation} onChange={e=>setPopup({...popup,animation:e.target.value})} className="mb-3 w-full rounded-lg border p-3 text-sm"><option value="pulse">Pulse</option><option value="bounce">Bounce</option><option value="none">No animation</option></select><label className="mb-1 block text-xs font-bold">Show after (seconds)</label><input type="number" min="0" value={popup.delay} onChange={e=>setPopup({...popup,delay:e.target.value})} className="mb-3 w-full rounded-lg border p-3 text-sm"/><button onClick={()=>{localStorage.setItem("kk-popup",JSON.stringify(popup));setPopupVisible(false);setNotice("Popup settings saved in this browser.");}} className="rounded-full bg-[#075329] px-5 py-3 font-bold text-white">Save Popup Settings</button><p className="mt-3 text-xs text-stone-500">Abhi popup settings isi browser mein save hoti hain. Sab devices par sync karne ke liye Supabase table/backend integration chahiye.</p></div>}\n            {adminTab==="Branding" && <div className="grid max-w-3xl gap-4 rounded-2xl border bg-white p-4 sm:grid-cols-2"><h3 className="sm:col-span-2 font-black text-green-900">Full Website Content & Contact Controls</h3><label className="text-xs font-bold">Restaurant name<input value={brand.name} onChange={e=>setBrand({...brand,name:e.target.value})} className="mt-1 w-full rounded-lg border p-3 text-sm"/></label><label className="text-xs font-bold">Tagline<input value={brand.tagline} onChange={e=>setBrand({...brand,tagline:e.target.value})} className="mt-1 w-full rounded-lg border p-3 text-sm"/></label><label className="text-xs font-bold">Logo image URL<input value={site.logoUrl} onChange={e=>setSite({...site,logoUrl:e.target.value})} placeholder="Paste logo image URL" className="mt-1 w-full rounded-lg border p-3 text-sm"/></label><label className="text-xs font-bold">Phone number<input value={site.phone} onChange={e=>setSite({...site,phone:e.target.value})} className="mt-1 w-full rounded-lg border p-3 text-sm"/></label><label className="text-xs font-bold">WhatsApp number (country code)<input value={site.whatsapp} onChange={e=>setSite({...site,whatsapp:e.target.value})} className="mt-1 w-full rounded-lg border p-3 text-sm"/></label><label className="text-xs font-bold">Email<input value={site.email} onChange={e=>setSite({...site,email:e.target.value})} className="mt-1 w-full rounded-lg border p-3 text-sm"/></label><label className="text-xs font-bold sm:col-span-2">Full address<textarea value={site.address} onChange={e=>setSite({...site,address:e.target.value})} rows={2} className="mt-1 w-full rounded-lg border p-3 text-sm"/></label><label className="text-xs font-bold">Opening hours<input value={site.hours} onChange={e=>setSite({...site,hours:e.target.value})} className="mt-1 w-full rounded-lg border p-3 text-sm"/></label><label className="text-xs font-bold">Google Maps search/location<input value={site.mapQuery} onChange={e=>setSite({...site,mapQuery:e.target.value})} className="mt-1 w-full rounded-lg border p-3 text-sm"/></label><label className="text-xs font-bold sm:col-span-2">Top announcement text<textarea value={site.announcement} onChange={e=>setSite({...site,announcement:e.target.value})} rows={2} className="mt-1 w-full rounded-lg border p-3 text-sm"/></label><label className="text-xs font-bold sm:col-span-2">Homepage hero heading<input value={site.heroTitle} onChange={e=>setSite({...site,heroTitle:e.target.value})} className="mt-1 w-full rounded-lg border p-3 text-sm"/></label><label className="text-xs font-bold sm:col-span-2">Homepage hero description<textarea value={site.heroText} onChange={e=>setSite({...site,heroText:e.target.value})} rows={3} className="mt-1 w-full rounded-lg border p-3 text-sm"/></label><label className="text-xs font-bold">Free delivery threshold (₹)<input type="number" value={site.deliveryFreeAbove} onChange={e=>setSite({...site,deliveryFreeAbove:Number(e.target.value)})} className="mt-1 w-full rounded-lg border p-3 text-sm"/></label><label className="text-xs font-bold">Delivery fee below threshold (₹)<input type="number" value={site.deliveryFee} onChange={e=>setSite({...site,deliveryFee:Number(e.target.value)})} className="mt-1 w-full rounded-lg border p-3 text-sm"/></label><p className="text-xs text-amber-700 sm:col-span-2">Settings are currently saved in this browser only. To manage the live site from other devices, connect Supabase storage/database and secure admin authentication.</p></div>}
          </div>}
        </div>
      </div>}
    </div>
  );
}

export default App;
