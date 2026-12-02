/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";
import { 
  MapPin, 
  Phone, 
  Leaf, 
  Award, 
  Droplets, 
  Sparkles, 
  ChevronRight,
  Image as ImageIcon,
  Loader2,
  RefreshCw
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useCallback, FormEvent } from "react";

// --- Types ---
interface Flavor {
  name: string;
  color: string;
  bg: string;
  icon: string;
  description: string;
}

// --- Constants ---
const FLAVORS: Flavor[] = [
  { 
    name: "ORANGE JUICE", 
    color: "text-orange-600", 
    bg: "bg-orange-50", 
    icon: "🍊",
    description: "Zesty and packed with vitamin C for your daily energy."
  },
  { 
    name: "APPLE", 
    color: "text-green-600", 
    bg: "bg-green-50", 
    icon: "🍎",
    description: "Crisp, sweet, and naturally refreshing."
  },
  { 
    name: "HIBISCUS", 
    color: "text-red-700", 
    bg: "bg-red-50", 
    icon: "🌺",
    description: "Bold floral notes with a touch of tartness. A Kampala favorite."
  },
  { 
    name: "MANGO", 
    color: "text-yellow-600", 
    bg: "bg-yellow-50", 
    icon: "🥭",
    description: "Tropical goodness in every drop. Rich and smooth."
  },
];

// --- AI Initialization ---
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function App() {
  const [generatedSlogan, setGeneratedSlogan] = useState("Pure Refreshment in Every Drop.");
  const [isGeneratingSlogan, setIsGeneratingSlogan] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [aiImage, setAiImage] = useState<string | null>(null);
  const [imagePrompt, setImagePrompt] = useState("");

  // Form State
  const [formData, setFormData] = useState({ name: "", message: "" });
  const [formErrors, setFormErrors] = useState({ name: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validateForm = () => {
    let valid = true;
    const errors = { name: "", message: "" };

    if (!formData.name.trim()) {
      errors.name = "Name is required";
      valid = false;
    }
    if (!formData.message.trim()) {
      errors.message = "Message is required";
      valid = false;
    }

    setFormErrors(errors);
    return valid;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: "", message: "" });
    
    // Reset success message after 5 seconds
    setTimeout(() => setSubmitted(false), 5000);
  };

  const generateSlogan = async () => {
    setIsGeneratingSlogan(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "Generate a short, catchy, 5-word marketing slogan for HIRABAH juice, a premium concentrated juice brand from Uganda. Focus on quality and refreshment.",
      });
      setGeneratedSlogan(response.text || "Freshness You Can Trust.");
    } catch (error) {
      console.error("Error generating slogan:", error);
    } finally {
      setIsGeneratingSlogan(false);
    }
  };

  const generateAIImage = async () => {
    if (!imagePrompt) return;
    setIsGeneratingImage(true);
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              text: `High quality commercial product photography of HIRABAH juice. ${imagePrompt}. Professional lighting, vibrant colors, advertising style, 4k.`,
            },
          ],
        },
      });
      
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          setAiImage(`data:image/png;base64,${part.inlineData.data}`);
          break;
        }
      }
    } catch (error) {
      console.error("Error generating image:", error);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-slate-900 selection:bg-orange-100">
      {/* Navigation / Top Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">H</div>
            <span className="font-bold tracking-tight text-xl">HIRABAH</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-500">
            <a href="#about" className="hover:text-orange-500 transition-colors">Our Story</a>
            <a href="#flavors" className="hover:text-orange-500 transition-colors">Flavors</a>
            <a href="#contact" className="hover:text-orange-500 transition-colors">Find Us</a>
          </div>
          <button 
            onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
            className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all active:scale-95"
          >
            Order Now
          </button>
        </div>
      </nav>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-white px-6 py-20 lg:py-32">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-100 text-orange-600 text-xs font-bold uppercase tracking-widest mb-6">
                <Sparkles className="w-3 h-3" />
                Premium Quality Concentrated Juice
              </div>
              <h1 className="text-6xl lg:text-8xl font-black tracking-tighter leading-[0.9] mb-8 text-slate-900">
                PAT INTERNATIONAL <span className="text-orange-500">LTD.</span>
              </h1>
              <p className="text-xl text-slate-500 max-w-lg mb-10 leading-relaxed font-medium capitalize">
                Experience {generatedSlogan}
                <button 
                  onClick={generateSlogan}
                  disabled={isGeneratingSlogan}
                  className="ml-3 inline-flex items-center justify-center w-8 h-8 rounded-full border border-slate-200 text-slate-400 hover:text-orange-500 hover:border-orange-200 transition-all"
                  title="Generate new slogan"
                >
                  {isGeneratingSlogan ? <RefreshCw className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
                </button>
              </p>
              
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-600">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold">Premium</div>
                    <div className="text-xs text-slate-400">Export Quality</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-green-600">
                    <Leaf className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold">Natural</div>
                    <div className="text-xs text-slate-400">Purity Guaranteed</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600">
                    <Droplets className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold">Concentrated</div>
                    <div className="text-xs text-slate-400">More Value</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl relative bg-slate-100">
                <AnimatePresence mode="wait">
                  {aiImage ? (
                    <motion.img 
                      key="ai-image"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      src={aiImage} 
                      alt="HIRABAH Marketing" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <motion.img 
                      key="default-image"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      src="https://picsum.photos/seed/juice/1200/1500" 
                      alt="Premium Juice" 
                      className="w-full h-full object-cover blur-sm brightness-75 transition-all"
                      referrerPolicy="no-referrer"
                    />
                  )}
                </AnimatePresence>
                
                {/* AI Overlay Trigger */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-8">
                  <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl">
                    <div className="flex items-center gap-2 text-white font-semibold mb-3">
                      <ImageIcon className="w-5 h-5 text-orange-400" />
                      Generate Professional Visuals
                    </div>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={imagePrompt}
                        onChange={(e) => setImagePrompt(e.target.value)}
                        placeholder="e.g. A person holding a 500ml bottle of HIRABAH juice"
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-orange-500 placeholder:text-white/40"
                      />
                      <button 
                        onClick={generateAIImage}
                        disabled={isGeneratingImage || !imagePrompt}
                        className="bg-orange-500 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-orange-400 transition-all disabled:opacity-50 flex items-center gap-2"
                      >
                        {isGeneratingImage ? <Loader2 className="w-4 h-4 animate-spin" /> : "Create"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 w-32 h-32 bg-orange-500 rounded-full flex flex-col items-center justify-center text-white border-8 border-white shadow-xl rotate-12"
              >
                <div className="text-xs font-black uppercase tracking-widest opacity-80">Taste Of</div>
                <div className="text-xl font-black">PURE</div>
                <div className="text-xs font-bold uppercase tracking-widest opacity-80">Refreshment</div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Flavors Section */}
        <section id="flavors" className="py-24 px-6 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">A Burst of Flavors</h2>
                <p className="text-slate-500 max-w-sm">From the heart of Uganda, we bring you the finest fruit concentrates for every occasion.</p>
              </div>
              <div className="h-px flex-1 bg-slate-200 hidden md:block mb-6 ml-12 mr-12" />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {FLAVORS.map((flavor, idx) => (
                <motion.div 
                  key={flavor.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`group p-8 rounded-[32px] ${flavor.bg} border border-transparent hover:border-slate-200 transition-all duration-500`}
                >
                  <div className="text-5xl mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-transform">{flavor.icon}</div>
                  <h3 className={`text-2xl font-black mb-3 ${flavor.color} tracking-tight`}>{flavor.name}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">{flavor.description}</p>
                  <button className="flex items-center gap-1 text-sm font-bold opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0">
                    Explore Flavor <ChevronRight className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* flavors section end... */}

        {/* Brand Story: The Kabaka's Birthday Run */}
        <section id="about" className="py-24 px-6 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-red-600 text-xs font-bold uppercase tracking-widest mb-6">
                  <Award className="w-3 h-3" />
                  Community & Heritage
                </div>
                <h2 className="text-5xl lg:text-7xl font-black tracking-tighter leading-[0.9] mb-8 text-slate-900">
                  REFRESHING <br />THE <span className="text-red-600">KINGDOM.</span>
                </h2>
                <div className="space-y-6 text-slate-600 leading-relaxed font-medium">
                  <p>
                    The <strong>Kabaka's Birthday Run</strong> at Mengo Palace is more than just a race; it's a heartbeat of Buganda. This year, PAT INTERNATIONAL LTD was honored to participate, fueling the thousands who ran for a cause.
                  </p>
                  <p>
                    In the shadow of the historic palace, our vibrant red bibs matched the energy of the crowds. Our premium concentrated <strong>HIRABAH juice</strong> was there to provide pure refreshment, symbolizing our deep commitment to our community and our shared heritage.
                  </p>
                  <p>
                    As the spirit of Buganda soared, every drop of our Orange, Apple, and Mango juice celebrated life, health, and excellence. We are proud to serve the people of Uganda, one refreshing sip at a time.
                  </p>
                </div>
                
                <div className="mt-10 p-6 rounded-3xl bg-slate-50 border border-slate-100 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white font-bold">
                    B
                  </div>
                  <div className="text-sm font-bold">Official Partner in Refreshment</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 h-full">
                <div className="space-y-4">
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="aspect-square rounded-[32px] overflow-hidden shadow-lg"
                  >
                    <img 
                      src="https://picsum.photos/seed/kabaka-run/600/600" 
                      alt="Kabaka Birthday Run" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="aspect-[3/4] rounded-[32px] overflow-hidden shadow-lg bg-red-100 flex items-center justify-center p-8"
                  >
                    <div className="text-center">
                      <div className="text-4xl mb-4">🧃</div>
                      <div className="font-black text-red-600 text-xl leading-tight">CARTON OF <br />EXCELLENCE</div>
                    </div>
                  </motion.div>
                </div>
                <div className="pt-12">
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="aspect-[3/5] rounded-[32px] overflow-hidden shadow-lg relative"
                  >
                    <img 
                      src="https://picsum.photos/seed/mengo-palace/600/1000" 
                      alt="Mengo Palace Buganda" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 500ml Bottle Spotlight */}
        <section className="py-24 px-6 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-square rounded-[60px] overflow-hidden shadow-xl">
                  <img 
                    src="https://picsum.photos/seed/bottle500/1000/1000" 
                    alt="Person holding HIRABAH 500ml" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[40px] shadow-2xl border border-slate-100 max-w-[280px]">
                  <div className="flex items-center gap-2 text-orange-500 font-bold mb-2">
                    <Sparkles className="w-5 h-5" />
                    Perfect Portion
                  </div>
                  <p className="text-sm font-medium text-slate-500 leading-relaxed">
                    Designed for your active lifestyle. Our 500ml bottle is the perfect companion for your commute or workout.
                  </p>
                </div>
              </motion.div>

              <div>
                <h2 className="text-5xl font-black tracking-tighter mb-8 leading-[0.9]">
                  REFRESHMENT <br />
                  <span className="text-orange-500">ON THE GO.</span>
                </h2>
                <div className="space-y-6 mb-10">
                  <div className="p-6 rounded-3xl bg-slate-50 flex items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center font-black text-2xl text-orange-500">
                      500
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">The 500ml Individual Bottle</h4>
                      <p className="text-sm text-slate-500">Our signature premium concentrated juice, now in a perfectly sized individual portion.</p>
                    </div>
                  </div>
                  <div className="p-6 rounded-3xl bg-slate-50 flex items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center">
                      <ImageIcon className="w-8 h-8 text-orange-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Ergonomic Design</h4>
                      <p className="text-sm text-slate-500">Easy to hold, stylish to carry. Premium quality from cap to base.</p>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    const el = document.getElementById('contact');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:bg-slate-800 transition-all active:scale-95"
                >
                  Bulk Orders Available <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Brand Promise Section */}
        <section className="py-24 px-6 bg-slate-900 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
             {/* Abstract pattern */}
             <div className="grid grid-cols-4 gap-4 transform rotate-12 scale-150">
                {Array.from({length: 16}).map((_, i) => (
                  <div key={i} className="aspect-square bg-orange-500 rounded-full" />
                ))}
             </div>
          </div>
          
          <div className="max-w-7xl mx-auto relative z-10 text-center">
            <h2 className="text-5xl md:text-7xl font-black mb-12 leading-tight tracking-tighter">
              A COMMITMENT TO <br />
              <span className="text-orange-500">EXCELLENCE.</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-12 text-left">
              <div className="space-y-4">
                <div className="text-orange-500 font-mono text-xs font-bold tracking-widest uppercase">01 / Manufacturing</div>
                <p className="text-slate-300 leading-relaxed italic">
                  "At PAT INTERNATIONAL LTD, we believe quality is not an act, but a habit. Our state-of-the-art facility in Kampala ensures every bottle of HIRABAH meets global standards."
                </p>
              </div>
              <div className="space-y-4">
                <div className="text-orange-500 font-mono text-xs font-bold tracking-widest uppercase">02 / Pure Source</div>
                <p className="text-slate-300 leading-relaxed italic">
                  "We source our ingredients from the rich soils of Uganda, ensuring that the natural essence of ORANGE, APPLE, HIBISCUS, and MANGO is preserved."
                </p>
              </div>
              <div className="space-y-4">
                <div className="text-orange-500 font-mono text-xs font-bold tracking-widest uppercase">03 / Community</div>
                <p className="text-slate-300 leading-relaxed italic">
                  "More than just juice, we are part of the Rubaga community. Serving refreshment and excellence to our neighbors since day one."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact/Visit Section */}
        <section id="contact" className="py-24 px-6 bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto">
            <div className="bg-orange-500 rounded-[48px] p-8 md:p-16 text-white grid lg:grid-cols-2 gap-16 items-center shadow-2xl">
              <div>
                <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter leading-[0.9]">
                  VISIT US <br />TODAY.
                </h2>
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm font-bold uppercase tracking-widest opacity-80 mb-1">Our Factory</div>
                      <div className="text-xl font-bold">Rubaga LUSAZE LUBYA</div>
                      <div className="text-orange-100">Kampala, Uganda</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm font-bold uppercase tracking-widest opacity-80 mb-1">Contact Sales</div>
                      <div className="text-xl font-bold">0392969600 / 0756077499</div>
                      <div className="text-orange-100">PAT INTERNATIONAL LTD</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-[40px] p-8 text-slate-900">
                <h3 className="text-2xl font-black mb-1 tracking-tight">Pure Refreshment Awaits</h3>
                <p className="text-sm text-slate-400 mb-6">Send us a message and we'll get back to you shortly.</p>
                
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-green-50 border border-green-100 p-6 rounded-3xl text-center"
                    >
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                        <Sparkles className="w-6 h-6" />
                      </div>
                      <h4 className="font-bold text-green-800 mb-1">Message Sent!</h4>
                      <p className="text-sm text-green-600">Thank you for contacting PAT INTERNATIONAL LTD. We will be in touch soon.</p>
                    </motion.div>
                  ) : (
                    <motion.form 
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-4" 
                      onSubmit={handleSubmit}
                    >
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Full Name</label>
                        <input 
                          type="text" 
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your name"
                          className={`w-full bg-slate-50 border ${formErrors.name ? 'border-red-300' : 'border-slate-100'} rounded-2xl px-5 py-3 outline-none focus:ring-2 focus:ring-orange-500/20 transition-all`} 
                        />
                        {formErrors.name && <p className="text-[10px] text-red-500 font-bold mt-1 uppercase tracking-wider">{formErrors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Message / Inquiry</label>
                        <textarea 
                          rows={4} 
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="How can we help you?"
                          className={`w-full bg-slate-50 border ${formErrors.message ? 'border-red-300' : 'border-slate-100'} rounded-2xl px-5 py-3 outline-none focus:ring-2 focus:ring-orange-500/20 transition-all`}
                        ></textarea>
                        {formErrors.message && <p className="text-[10px] text-red-500 font-bold mt-1 uppercase tracking-wider">{formErrors.message}</p>}
                      </div>
                      <button 
                        disabled={isSubmitting}
                        className="w-full bg-orange-500 text-white font-black py-4 rounded-2xl shadow-lg shadow-orange-500/30 hover:bg-orange-600 transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "SEND MESSAGE"}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold">H</div>
            <span className="font-bold tracking-tight text-sm">HIRABAH JUICE © 2026</span>
          </div>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-slate-400">
            <a href="#" className="hover:text-orange-500">Privacy Policy</a>
            <a href="#" className="hover:text-orange-500">Terms of Service</a>
            <a href="#" className="hover:text-orange-500">Export Info</a>
          </div>
          <div className="text-[10px] text-slate-300 font-medium">
            MANUFACTURED BY PAT INTERNATIONAL LTD
          </div>
        </div>
      </footer>
    </div>
  );
}
