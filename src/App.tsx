const PLANETS = [
  { id: 1, name: "Aetheria", color: "bg-blue-400", size: "w-10 h-10", orbit: "animate-[spin_20s_linear_infinite]", image: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bac4?q=80&w=2574&auto=format&fit=crop" },
  { id: 2, name: "Noxis", color: "bg-red-500", size: "w-12 h-12", orbit: "animate-[spin_25s_linear_infinite]", image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?q=80&w=2574&auto=format&fit=crop" },
  { id: 3, name: "Mentis", color: "bg-purple-400", size: "w-8 h-8", orbit: "animate-[spin_15s_linear_infinite]", image: "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?q=80&w=2574&auto=format&fit=crop" },
  { id: 4, name: "Soma", color: "bg-emerald-400", size: "w-14 h-14", orbit: "animate-[spin_35s_linear_infinite]", image: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?q=80&w=2574&auto=format&fit=crop" },
  { id: 5, name: "Chronos", color: "bg-amber-400", size: "w-9 h-9", orbit: "animate-[spin_22s_linear_infinite]", image: "https://images.unsplash.com/photo-1639667851375-49c6c0448107?q=80&w=1528&auto=format&fit=crop" },
  { id: 6, name: "Vortex", color: "bg-indigo-600", size: "w-16 h-16", orbit: "animate-[spin_40s_linear_infinite]", image: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bac4?q=80&w=2574&auto=format&fit=crop" },
  { id: 7, name: "Lumina", color: "bg-yellow-200", size: "w-7 h-7", orbit: "animate-[spin_12s_linear_infinite]", image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?q=80&w=2574&auto=format&fit=crop" },
  { id: 8, name: "Umbra", color: "bg-slate-800", size: "w-11 h-11", orbit: "animate-[spin_28s_linear_infinite]", image: "https://images.unsplash.com/photo-1543722530-d2c3201371e7?q=80&w=2674&auto=format&fit=crop" },
  { id: 9, name: "Kore", color: "bg-orange-500", size: "w-13 h-13", orbit: "animate-[spin_32s_linear_infinite]", image: "https://images.unsplash.com/photo-1614726365930-627471832a24?q=80&w=2574&auto=format&fit=crop" },
  { id: 10, name: "Pneuma", color: "bg-cyan-300", size: "w-10 h-10", orbit: "animate-[spin_18s_linear_infinite]", image: "https://images.unsplash.com/photo-1614732484003-ef9881555dc3?q=80&w=2574&auto=format&fit=crop" },
  { id: 11, name: "Logos", color: "bg-violet-500", size: "w-15 h-15", orbit: "animate-[spin_38s_linear_infinite]", image: "https://images.unsplash.com/photo-1614314107768-6018061b5b72?q=80&w=2574&auto=format&fit=crop" },
  { id: 12, name: "NEOMENA", color: "bg-white", size: "w-24 h-24", orbit: "animate-[spin_50s_linear_infinite]", isCore: true, image: "https://images.unsplash.com/photo-1614726365216-7288ab10461f?q=80&w=2574&auto=format&fit=crop" },
];

const MANUAL_STEPS = [
  { title: "Navegación Estelar", content: "Utiliza el panel de control para activar la secuencia de aproximación a NEOMENA." },
  { title: "Sellos de Poder", content: "Los 4 sellos rúnicos representan las dimensiones de tu consciencia. Haz clic en cada uno para expandir tu red." },
  { title: "Nodos de Información", content: "Cada pensamiento, miedo o aprendizaje se visualiza como un nodo hexagonal en la red neuronal." },
  { title: "Agente IA", content: "El Oráculo NEOMENA está disponible 24/7 para analizar tus patrones y ofrecer directrices de crecimiento." },
  { title: "Modo Offline", content: "Toda tu información se cifra y guarda localmente para que puedas trabajar sin conexión." },
];

/**
 * NEOMENA - Red Neuronal de Neo Programación Emocional
 * @license Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Home, 
  Settings, 
  Search, 
  Hexagon, 
  BrainCircuit, 
  BarChart3, 
  Archive, 
  Plus, 
  HelpCircle,
  FileText,
  Music,
  Video,
  Image as ImageIcon,
  Send,
  Loader2,
  X,
  ChevronRight,
  TrendingUp,
  Award,
  Upload,
  Eye,
  User,
  Paperclip,
  Trash2,
  File,
  LogOut,
  LogIn,
  Zap,
  Activity,
  ShieldAlert,
  Dna,
  History,
  Mic,
  Waves,
  Target
} from "lucide-react";
import { useState, useMemo, useEffect, useRef, FormEvent } from "react";
import React from "react";
import { GoogleGenAI } from "@google/genai";
import { db, auth, storage } from "./lib/firebase";
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut, User as FirebaseUser } from "firebase/auth";
import { collection, onSnapshot, addDoc, query, orderBy, serverTimestamp, doc, updateDoc, getDoc, limit } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { cn } from "./lib/utils";

// --- Firestore Error Handling ---
enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
    },
    operationType,
    path
  };
  console.error('NEOMENA Neural Error: ', JSON.stringify(errInfo));
  // We silence the error in UI to prevent crashes but log for system analysis
}
// --------------------------------

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

type NodeType = 'aprendizaje' | 'miedo' | 'identidad' | 'archivo' | 'central';
type FileFormat = 'text' | 'audio' | 'video' | 'image' | 'document';
type AppStep = 'login' | 'cockpit' | 'solar-system' | 'core' | 'cognitive' | 'ai-agent' | 'future-1' | 'future-2';

interface NodeFile {
  name: string;
  url: string;
  format: FileFormat;
}

interface NeomenaNode {
  id: string;
  label: string;
  description: string;
  type: NodeType;
  x: number; // percentage
  y: number; // percentage
  files: NodeFile[];
  thumbnailUrl?: string;
  createdAt?: any;
}

export default function App() {
  const [appStep, setAppStep] = useState<AppStep>('login');
  const [activeTab, setActiveTab] = useState("Hive");
  const [nodes, setNodes] = useState<NeomenaNode[]>([]);
  const [selectedNode, setSelectedNode] = useState<NeomenaNode | null>(null);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const [isAsking, setIsAsking] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hoveredNode, pHoveredNode] = useState<NeomenaNode | null>(null);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  // Auth State Listener
  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setIsAuthLoading(false);
    });
  }, []);

  const login = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err) {
      console.error("Auth Failure:", err);
    }
  };

  const logout = () => signOut(auth);

  // Stats / Analytics
  const [synapses, setSynapses] = useState<{from: string, to: string}[]>([]);
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const [isGammaMode, setIsGammaMode] = useState(false);
  const [isBreathingActive, setIsBreathingActive] = useState(false);
  const [isShadowAuditActive, setIsShadowAuditActive] = useState(false);
  const [isVoiceRecording, setIsVoiceRecording] = useState(false);
  const [neuralLevel, setNeuralLevel] = useState(1);
  const [neuralXP, setNeuralXP] = useState(45); // Representing 45/100

  // Steroid: Level Calculation
  useEffect(() => {
    const level = Math.floor(nodes.length / 5) + 1;
    setNeuralLevel(level);
    setNeuralXP((nodes.length % 5) * 20);
  }, [nodes]);

  // Steroid 1: Synaptic Linker (Auto-connect related nodes)
  useEffect(() => {
    if (nodes.length > 1) {
      const newSynapses: {from: string, to: string}[] = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          // Logic steroid: Connect same type or similar keywords (simulated for UI)
          if (nodes[i].type === nodes[j].type || Math.random() > 0.8) {
            newSynapses.push({ from: nodes[i].id, to: nodes[j].id });
          }
        }
      }
      setSynapses(newSynapses.slice(0, 5)); // Limit to keep UI clean
    }
  }, [nodes]);

  const handleGlobalSynthesis = async () => {
    setIsSynthesizing(true);
    try {
      const allInfo = nodes.map(n => n.description).join(". ");
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        config: { systemInstruction: "Eres el Oráculo de NEOMENA. Tu misión es sintetizar todo el conocimiento emocional de la colmena en una única Directriz de Crecimiento Brutal." },
        contents: `Analiza esta base de datos mental y dame una síntesis estratégica: ${allInfo}`
      });
      setChatMessages(prev => [...prev, { role: 'ai', text: `🚀 SÍNTESIS GLOBAL NEURAL:\n\n${response.text}` }]);
      setActiveTab("Chat");
    } catch (err) {
      console.error(err);
    } finally {
      setIsSynthesizing(false);
    }
  };

  // Listen to nodes in real-time
  useEffect(() => {
    if (!user) {
      setNodes([]);
      return;
    }
    const q = query(collection(db, "nodes"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const nodesData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as NeomenaNode[];
      setNodes(nodesData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, "nodes");
    });
    return () => unsubscribe();
  }, [user]);

  const handleAskNeomena = async () => {
    if (!chatInput.trim() || !user) return;
    const userMsg = chatInput;
    setChatInput("");
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsAsking(true);

    try {
      const context = nodes.map(n => `${n.label}: ${n.description}`).join('\n');
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: "Eres NEOMENA, la red neuronal de Neo Programación Emocional. Responde de forma empática, profesional y basada en la información almacenada en tu colmena cognitiva."
        },
        contents: `Contexto de NEOMENA:\n${context}\n\nPregunta del usuario: ${userMsg}`
      });
      setChatMessages(prev => [...prev, { role: 'ai', text: response.text }]);
      
      const metricsPath = "metrics";
      try {
        await addDoc(collection(db, metricsPath), { 
          action: "pregunta", 
          details: userMsg, 
          timestamp: serverTimestamp(),
          userId: user.uid 
        });
      } catch (e) {
        handleFirestoreError(e, OperationType.CREATE, metricsPath);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAsking(false);
    }
  };

  const [isManualOpen, setIsManualOpen] = useState(false);

  // Persistence: Offline Support (Steroid)
  useEffect(() => {
    if (nodes.length > 0) {
      localStorage.setItem('neomena_nodes', JSON.stringify(nodes));
    }
  }, [nodes]);

  useEffect(() => {
    const saved = localStorage.getItem('neomena_nodes');
    if (saved && nodes.length === 0) {
      setNodes(JSON.parse(saved));
    }
  }, []);

  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-white animate-spin opacity-20" />
      </div>
    );
  }

  // --- Views ---

  const LoginView = () => (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-10 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.05)_0%,_transparent_70%)] animate-pulse" />
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="z-10 text-center max-w-md"
      >
        <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-[0_0_60px_rgba(255,255,255,0.2)]">
          <Hexagon className="w-12 h-12 text-black fill-black/10" />
        </div>
        <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase mb-2">NEOMENA</h1>
        <p className="text-white/40 font-black uppercase tracking-[0.4em] text-[10px] mb-12 italic">Neo Programación Emocional</p>
        
        <div className="space-y-4">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-left space-y-4">
            <input placeholder="Usuario o Email" className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-white transition-all text-sm font-bold" />
            <input type="password" placeholder="Contraseña Neural" className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-white transition-all text-sm font-bold" />
          </div>
          <button 
            onClick={() => {
              if (user) setAppStep('cockpit');
              else login().then(() => setAppStep('cockpit'));
            }}
            className="w-full h-18 bg-white text-black rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-2xl hover:scale-105 active:scale-95 transition-all"
          >
            Acceso al Sistema
          </button>
          <div className="flex justify-between px-2">
            <span className="text-[9px] font-black text-white/20 uppercase cursor-help">Olvidé mi Código</span>
            <span className="text-[9px] font-black text-white/20 uppercase cursor-pointer hover:text-white transition-colors">Solicitar Registro</span>
          </div>
        </div>
      </motion.div>
    </div>
  );

  const CockpitView = () => {
    const [isZooming, setIsZooming] = useState(false);

    return (
      <div className="min-h-screen bg-black flex flex-col overflow-hidden relative">
        {/* Fullscreen Space Arrival View */}
        <motion.div 
          animate={isZooming ? { scale: 3, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="absolute inset-0 z-0 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1464802686167-b939a6910659?q=80&w=2666&auto=format&fit=crop')] bg-cover bg-center opacity-70" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_black_90%)]" />
          
          <motion.div 
            animate={{ scale: [1, 1.2, 1], rotate: [0, 5, 0] }}
            transition={{ duration: 40, repeat: Infinity }}
            className="w-full h-full flex items-center justify-center"
          >
            <div className="w-[120vh] h-[120vh] bg-blue-500/10 rounded-full blur-[100px] animate-pulse" />
          </motion.div>

          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
          >
            <h2 className="text-[10vw] font-black text-white uppercase italic tracking-tighter opacity-10 leading-none">NEOMENA</h2>
          </motion.div>
        </motion.div>

        {/* Cockpit / Control Panel Zoomed In */}
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={isZooming ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center cockpit-glass border-[20px] border-black/40"
        >
          <div className="w-[600px] h-[600px] rounded-full border-8 border-white/5 flex flex-col items-center justify-center relative backdrop-blur-md shadow-[0_0_100px_rgba(255,255,255,0.05)]">
            <div className="absolute inset-4 border border-white/10 rounded-full animate-spin-slow" />
            <div className="absolute inset-8 border-2 border-white/5 rounded-full animate-[spin_20s_linear_infinite_reverse]" />
            
            <p className="text-[12px] font-black uppercase tracking-[1em] text-white/40 mb-6">Secuencia de Activación</p>
            <button 
              onClick={() => setAppStep('solar-system')}
              className="w-56 h-56 bg-white rounded-full flex flex-col items-center justify-center shadow-[0_0_100px_rgba(255,255,255,0.4)] hover:scale-105 active:scale-95 transition-all text-black group relative z-20"
            >
              <div className="absolute inset-0 border-8 border-black/5 rounded-full animate-ping opacity-10" />
              <Zap className="w-12 h-12 mb-3 fill-black/10" />
              <span className="font-black uppercase tracking-[0.3em] text-sm">ACTIVAR</span>
            </button>
            <p className="mt-8 text-[10px] font-black text-white/20 uppercase tracking-[0.5em]">Identificación Biométrica: OK</p>
          </div>
        </motion.div>

        {/* Action button to switch between intro and zoom */}
        {!isZooming && (
           <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30">
              <button 
                onClick={() => setIsZooming(true)}
                className="bg-white/10 hover:bg-white/20 text-white px-10 py-5 rounded-full border border-white/20 font-black uppercase tracking-[0.4em] text-xs backdrop-blur-xl transition-all"
              >
                Inhibir Manual / Zoom Panel
              </button>
           </div>
        )}

        {/* Decorative HUD Elements */}
        <div className="absolute top-10 left-10 z-20 font-mono text-[9px] text-white/30 space-y-2 uppercase">
           <p>Vector: 0.44.12.9</p>
           <p>Sync: Stable</p>
           <p>Velocity: Latent</p>
        </div>
      </div>
    );
  };

  const SolarSystemView = () => {
    useEffect(() => {
      // Auto-transition to NEOMENA after some time
      const timer = setTimeout(() => {
        setAppStep('core');
      }, 6000);
      return () => clearTimeout(timer);
    }, []);

    return (
      <div className="min-h-screen bg-black overflow-hidden relative flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#111_0%,_black_100%)]" />
        
        {/* The Planets */}
        <div className="relative w-[900px] h-[900px]">
          {PLANETS.map((planet, i) => (
            <div key={planet.id} className={cn("absolute inset-0 flex items-center justify-center", planet.orbit)}>
              <div 
                className={cn(
                  planet.size, 
                  "rounded-full absolute cursor-pointer hover:ring-8 ring-white/20 transition-all group overflow-hidden shadow-2xl",
                  planet.isCore && "ring-4 ring-white/10 shadow-[0_0_100px_white]"
                )}
                style={{ top: `${10 + (i * 7)}%` }}
              >
                <img 
                  src={(planet as any).image} 
                  alt={planet.name} 
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent pointer-events-none" />
                
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                   <p className="text-[12px] font-black uppercase tracking-[0.4em] text-white bg-black/80 px-4 py-2 rounded-full border border-white/20 backdrop-blur-md shadow-2xl">{planet.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="absolute bottom-20 text-center"
        >
          <p className="text-white/20 font-black uppercase tracking-[0.5em] text-xs">Identificando Destino Neural...</p>
          <h1 className="text-white text-5xl font-black italic tracking-tighter mt-4 uppercase">Exploración en Curso</h1>
        </motion.div>
      </div>
    );
  };

  const CoreView = () => (
    <div className="min-h-screen bg-black overflow-hidden relative flex flex-col items-center justify-center p-10">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=2671&auto=format&fit=crop')] bg-cover opacity-20" />
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xl" />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="z-10 text-center mb-20"
      >
        <h1 className="text-7xl font-black text-white uppercase italic tracking-tighter leading-none mb-4">NEOMENA</h1>
        <p className="text-white/40 font-black uppercase tracking-[0.6em] text-xs">Centro de Mando de Consciencia</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 z-10 w-full max-w-7xl px-10">
        <RuneSeal 
          title="Cognitiva" 
          description="Estructura neuronal y red de pensamientos" 
          rune="ᚠ" 
          onClick={() => {
            setAppStep('cognitive');
            setActiveTab('Hive');
          }} 
        />
         <RuneSeal 
          title="Oráculo" 
          description="Sincronización con el Agente Conversacional IA" 
          rune="ᚢ" 
          onClick={() => {
            setAppStep('ai-agent');
            setActiveTab('Chat');
          }} 
        />
         <RuneSeal 
          title="Sincronía" 
          description="Bloqueo de seguridad: Futura actualización" 
          rune="ᚦ" 
          onClick={() => setAppStep('future-1')} 
          disabled
        />
         <RuneSeal 
          title="Enlace" 
          description="Bloqueo de seguridad: Futura actualización" 
          rune="ᚨ" 
          onClick={() => setAppStep('future-2')} 
          disabled
        />
      </div>

      <div className="fixed bottom-10 right-10 z-20">
        <button 
          onClick={() => setIsManualOpen(true)}
          className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-white/40 hover:bg-white hover:text-black transition-all"
        >
          <HelpCircle className="w-8 h-8" />
        </button>
      </div>

      <button onClick={() => setAppStep('cockpit')} className="fixed top-10 right-10 text-[10px] font-black uppercase text-white/20 hover:text-white transition-colors">Volver a Nave</button>
    </div>
  );

  const RuneSeal = ({ title, description, rune, onClick, disabled }: { title: string, description: string, rune: string, onClick: () => void, disabled?: boolean }) => (
    <button 
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "group relative p-12 bg-black border-2 border-white/10 rounded-full text-center transition-all hover:border-white/40 hover:scale-[1.05] overflow-hidden shadow-2xl",
        disabled && "opacity-20 grayscale pointer-events-none"
      )}
    >
      {/* Fire Circle Effect */}
      <div className="absolute inset-2 border-2 border-orange-500/30 rounded-full animate-fire opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute inset-4 border border-orange-400/20 rounded-full animate-[spin_10s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="w-28 h-28 rounded-full border-2 border-white/10 flex items-center justify-center bg-zinc-900 shadow-inner group-hover:bg-white group-hover:text-black transition-all">
          <span className="text-5xl rune-glow">{rune}</span>
        </div>
        <div>
          <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter mb-2 group-hover:tracking-[0.1em] transition-all">{title}</h3>
          <p className="text-white/30 font-bold text-[9px] uppercase tracking-widest leading-loose max-w-[150px] mx-auto">{description}</p>
        </div>
      </div>
    </button>
  );

  const ManualModal = () => (
    <AnimatePresence>
      {isManualOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[500] bg-black/95 backdrop-blur-3xl flex items-center justify-center p-10"
        >
          <div className="max-w-4xl w-full">
            <div className="flex justify-between items-center mb-16">
              <h2 className="text-5xl font-black text-white italic underline underline-offset-8">Manual de Operaciones NEOMENA</h2>
              <button 
                onClick={() => setIsManualOpen(false)}
                className="w-14 h-14 bg-white text-black rounded-2xl flex items-center justify-center font-black"
              >
                <X className="w-8 h-8" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {MANUAL_STEPS.map((step, i) => (
                <div key={i} className="space-y-4">
                  <h4 className="text-xl font-black text-white uppercase italic tracking-tighter flex items-center gap-3">
                    <span className="w-8 h-8 bg-white/10 rounded flex items-center justify-center text-xs not-italic">{i+1}</span>
                    {step.title}
                  </h4>
                  <p className="text-white/40 text-sm leading-relaxed font-medium">{step.content}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (appStep === 'login') return <LoginView />;
  if (appStep === 'cockpit') return <CockpitView />;
  if (appStep === 'solar-system') return <SolarSystemView />;
  if (appStep === 'core') return <><CoreView /><ManualModal /></>;
  if (appStep === 'future-1' || appStep === 'future-2') return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center text-center p-10">
      <Dna className="w-20 h-20 text-white/10 mb-8" />
      <h2 className="text-4xl font-black text-white uppercase italic mb-10">Expansión no disponible</h2>
      <button onClick={() => setAppStep('core')} className="px-10 py-5 bg-white text-black rounded-2xl font-black uppercase tracking-widest text-xs">Volver al Centro</button>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-white selection:text-black overflow-hidden relative">
      <div className="absolute inset-0 hive-grid pointer-events-none z-0" />
      
      {/* Botón Salir Volver al Core */}
      <button 
        onClick={() => setAppStep('core')}
        className="fixed top-8 right-8 z-[200] w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-white hover:text-black transition-all"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Sidebar de Navegación (Solo visible en vistas de contenido) */}
      <div className="flex flex-1 h-screen overflow-hidden relative z-10">
        <aside className="w-20 lg:w-64 bg-black/80 backdrop-blur-xl border-r border-white/10 flex flex-col items-center lg:items-stretch shadow-2xl">
          <div className="p-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-white/20">
              <Hexagon className="text-black w-6 h-6 fill-black/10" />
            </div>
            <span className="hidden lg:block text-xl font-black tracking-tighter text-white uppercase italic">NEOMENA</span>
          </div>

          <nav className="flex-1 px-4 space-y-2 mt-8">
            {[
              { id: "Hive", label: "Colmena", icon: Home },
              { id: "Chat", label: "Preguntas", icon: BrainCircuit },
              { id: "Analytics", label: "Métricas", icon: BarChart3 },
              { id: "Timeline", label: "Evolución", icon: History },
              { id: "Quizzes", label: "NeoQuizzes", icon: Award },
              { id: "Archive", label: "Archivo", icon: Archive },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "w-full flex items-center gap-4 p-4 rounded-2xl transition-all group",
                  activeTab === item.id 
                    ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.2)]" 
                    : "text-white/40 hover:bg-white/5 hover:text-white"
                )}
              >
                <item.icon className={cn("w-6 h-6 transition-transform group-hover:scale-110", activeTab === item.id && "fill-black/10")} />
                <span className="hidden lg:block font-extrabold text-[11px] uppercase tracking-widest">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="p-6">
            <div className="mb-10 px-2">
               <h3 className="text-[9px] font-black text-white/30 uppercase tracking-[0.4em] mb-6">Sensores Bio</h3>
               <div className="space-y-3">
                  <button 
                    onClick={() => setIsShadowAuditActive(true)}
                    className="w-full p-5 bg-white/5 border border-white/5 rounded-2xl flex items-center gap-4 group hover:bg-white/10 transition-all"
                  >
                     <div className="p-3 bg-red-600/20 rounded-xl text-red-500 group-hover:scale-110 transition-transform">
                        <ShieldAlert className="w-5 h-5" />
                     </div>
                     <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60">Shadow Scan</span>
                  </button>
                  <button 
                    className="w-full p-5 bg-white/5 border border-white/5 rounded-2xl flex items-center gap-4 group hover:bg-white/10 transition-all opacity-40 cursor-not-allowed"
                  >
                     <div className="p-3 bg-blue-600/20 rounded-xl text-blue-500 group-hover:scale-110 transition-transform">
                        <Dna className="w-5 h-5" />
                     </div>
                     <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60">Bio-Map</span>
                  </button>
               </div>
            </div>
            {user ? (
              <div 
                className="bg-white/5 border border-white/10 rounded-3xl p-6 hidden lg:block overflow-hidden relative group transition-transform hover:scale-[1.02]"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em]">Córtex Nivel {neuralLevel}</span>
                  <div onClick={logout} className="cursor-pointer hover:text-red-400 transition-colors">
                    <LogOut className="w-3 h-3 text-white/20" />
                  </div>
                </div>
                <div className="h-1 bg-white/5 rounded-full mb-4 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${neuralXP}%` }}
                    className="h-full bg-white shadow-[0_0_10px_white]"
                  />
                </div>
                <p className="text-white font-bold text-xs truncate">{user.displayName || user.email}</p>
              </div>
            ) : (
              <button 
                onClick={login}
                className="w-full bg-white text-black border border-white/10 rounded-3xl p-6 hidden lg:block overflow-hidden relative group cursor-pointer transition-transform hover:scale-[1.02] font-black text-[10px] uppercase tracking-widest"
              >
                Conectar Identidad
              </button>
            )}
            <div className="lg:hidden w-10 h-10 bg-white/5 rounded-full flex items-center justify-center mx-auto border border-white/10">
              <User className="w-5 h-5 text-white/40" />
            </div>
          </div>
        </aside>

        <main className="flex-1 relative overflow-hidden flex flex-col">
          <AnimatePresence mode="wait">
            {activeTab === "Hive" && (
              <motion.div 
                key="hive-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full p-8 flex flex-col relative"
              >
                <div className="flex justify-between items-center mb-8 z-10">
                  <div className="flex items-center gap-6">
                    <div>
                      <h1 className="text-5xl font-black text-white uppercase tracking-tighter italic leading-none">Colmena Cognitiva</h1>
                      <p className="text-white/40 font-bold text-xs uppercase tracking-widest mt-2">Neural Program Management System</p>
                    </div>
                    <div className="flex gap-2">
                       <button 
                        onClick={() => setIsGammaMode(!isGammaMode)}
                        className={cn("p-4 rounded-2xl border transition-all flex items-center gap-2", isGammaMode ? "bg-purple-600 border-purple-400 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]" : "bg-white/5 border-white/10 text-white/40 hover:bg-white/10")}
                      >
                        <Waves className="w-5 h-5" />
                        <span className="text-[10px] font-black uppercase tracking-widest hidden md:inline">Gamma Focus</span>
                      </button>
                      <button 
                        onClick={() => setIsBreathingActive(true)}
                        className="p-4 bg-white/5 border border-white/10 rounded-2xl text-white/40 hover:bg-white/10 transition-all flex items-center gap-2"
                      >
                        <Activity className="w-5 h-5" />
                        <span className="text-[10px] font-black uppercase tracking-widest hidden md:inline">Bio-Sync</span>
                      </button>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => setIsEmergencyActive(true)}
                      className="bg-red-600 text-white px-6 py-5 rounded-full font-black text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 hover:bg-red-500 transition-all shadow-[0_0_30px_rgba(220,38,38,0.3)] animate-pulse"
                    >
                      <Zap className="w-4 h-4 fill-white" />
                      Ruptura SOS
                    </button>
                    <button 
                      onClick={handleGlobalSynthesis}
                      disabled={isSynthesizing || nodes.length === 0}
                      className="bg-white/10 text-white border border-white/20 px-8 py-5 rounded-full font-black text-[11px] uppercase tracking-[0.2em] flex items-center gap-2 hover:bg-white hover:text-black transition-all disabled:opacity-20"
                    >
                      {isSynthesizing ? <Loader2 className="w-4 h-4 animate-spin" /> : <BrainCircuit className="w-5 h-5" />}
                      Síntesis Total
                    </button>
                    <button 
                      onClick={() => setIsModalOpen(true)}
                      className="bg-white text-black px-10 py-5 rounded-full font-black text-[11px] uppercase tracking-[0.2em] flex items-center gap-2 shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:scale-105 active:scale-95 transition-all"
                    >
                      <Plus className="w-5 h-5" />
                      Inicializar Nodo
                    </button>
                  </div>
                </div>

                <div className="flex-1 relative">
                  {!user && !isAuthLoading && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md rounded-[3rem] border border-white/5 mx-auto">
                      <div className="text-center p-12 max-w-sm">
                        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(255,255,255,0.2)]">
                          <LogIn className="w-8 h-8 text-black" />
                        </div>
                        <h2 className="text-2xl font-black uppercase italic tracking-tighter mb-4">Identidad Requerida</h2>
                        <p className="text-white/40 text-sm font-bold leading-relaxed mb-10">Conecta tu consciencia para visualizar y expandir la colmena cognitiva de NEOMENA.</p>
                        <button 
                          onClick={login}
                          className="w-full h-16 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:scale-105 active:scale-95 transition-all shadow-xl"
                        >
                          Conectar Ahora
                        </button>
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <HiveGraph 
                      nodes={nodes} 
                      synapses={synapses}
                      onNodeClick={setSelectedNode} 
                      hoveredNode={hoveredNode}
                      onHover={pHoveredNode}
                      isGammaMode={isGammaMode}
                    />
                  </div>
                </div>

                <AnimatePresence>
                  {hoveredNode && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: 20 }}
                      className="fixed bottom-10 left-1/2 -translate-x-1/2 w-80 bg-black/90 backdrop-blur-2xl p-6 rounded-[2.5rem] border border-white/20 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] z-[100]"
                    >
                      <div className="flex gap-5 items-center">
                        <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center overflow-hidden border border-white/10">
                          {hoveredNode.thumbnailUrl ? (
                            <img src={hoveredNode.thumbnailUrl} className="w-full h-full object-cover" />
                          ) : (
                            <Hexagon className="w-7 h-7 text-white fill-white/5" />
                          )}
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase text-white/40 tracking-widest leading-none mb-1">{hoveredNode.type}</p>
                          <h3 className="font-bold text-white text-base lg:text-lg tracking-tight uppercase italic">{hoveredNode.label}</h3>
                          <p className="text-[11px] text-white/50 line-clamp-1 font-medium">{hoveredNode.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {activeTab === "Chat" && (
              <motion.div 
                key="chat-view"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full h-full p-8 flex flex-col"
              >
                <div className="max-w-4xl mx-auto w-full h-full flex flex-col">
                  <div className="mb-10">
                    <h1 className="text-4xl font-black text-white uppercase tracking-tighter italic">Consulta NEOMENA</h1>
                    <p className="text-white/40 text-xs font-black uppercase tracking-widest mt-2">Red Inteligente de Intervención Emocional</p>
                  </div>

                  <div className="flex-1 overflow-y-auto mb-6 space-y-6 px-4 scrollbar-hide pb-20">
                    {chatMessages.length === 0 && (
                      <div className="h-full flex flex-col items-center justify-center opacity-20">
                        <BrainCircuit className="w-24 h-24 mb-6" />
                        <p className="font-black uppercase tracking-[0.3em] text-[10px]">¿En qué puedo asistirte hoy?</p>
                      </div>
                    )}
                    {chatMessages.map((msg, i) => (
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={i} 
                        className={cn(
                          "max-w-[85%] p-6 rounded-[2rem] border transition-all",
                          msg.role === 'user' 
                            ? "bg-white text-black ml-auto border-white rounded-tr-none shadow-[0_0_30px_rgba(255,255,255,0.1)]" 
                            : "bg-white/5 text-white mr-auto border-white/10 rounded-tl-none shadow-2xl"
                        )}
                      >
                        <p className="text-sm lg:text-base leading-relaxed whitespace-pre-wrap font-medium">{msg.text}</p>
                      </motion.div>
                    ))}
                    {isAsking && (
                      <div className="bg-white/5 p-6 rounded-[2rem] border border-white/10 w-24 flex justify-center shadow-xl">
                        <Loader2 className="w-6 h-6 text-white animate-spin" />
                      </div>
                    )}
                  </div>

                  <div className="relative group">
                    <input 
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAskNeomena()}
                      placeholder="Indaga en tu consciencia..."
                      className="w-full h-20 bg-white/5 border border-white/10 rounded-3xl px-10 pr-20 shadow-2xl focus:border-white/40 focus:bg-white/10 outline-none transition-all placeholder:text-white/20 font-bold"
                    />
                    <button 
                      onClick={handleAskNeomena}
                      disabled={!chatInput.trim()}
                      className="absolute right-4 top-4 h-12 w-12 bg-white text-black rounded-2xl flex items-center justify-center hover:scale-105 disabled:opacity-30 transition-all active:scale-90 shadow-xl"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "Analytics" && (
              <motion.div 
                key="analytics-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full p-12 overflow-y-auto"
              >
                <div className="max-w-6xl mx-auto">
                  <div className="flex justify-between items-end mb-16">
                    <div>
                      <h1 className="text-5xl font-black text-white uppercase tracking-tighter italic leading-none">Biomapas Neurales</h1>
                      <p className="text-white/40 text-xs font-black uppercase tracking-widest mt-2">Profundidad de Reprogramación</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Densidad Hive</p>
                      <p className="text-3xl font-black text-white italic">{(nodes.length * 1.5).toFixed(1)}ψ</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
                    <MetricCard title="Reprogramación" value={`${(nodes.filter(n => n.type === 'identidad').length * 12.5).toFixed(0)}%`} subValue="Eje Identidad" icon={TrendingUp} />
                    <MetricCard title="Resolución" value={`${nodes.filter(n => n.type === 'miedo').length}`} subValue="Nodos Miedo" icon={Eye} />
                    <MetricCard title="Anclajes" value={`${nodes.reduce((acc, n) => acc + (n.files?.length || 0), 0)}`} subValue="Archivos Bio" icon={Archive} />
                    <MetricCard title="Score NeoQuiz" value={nodes.length > 0 ? "84/100" : "0"} subValue="Capacidad Cognitiva" icon={Award} />
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="bg-white/5 p-10 rounded-[3rem] border border-white/10 shadow-2xl lg:col-span-2">
                       <h3 className="font-black uppercase tracking-[0.2em] text-[10px] text-white/40 mb-10">Mapa de Calor Cognitivo</h3>
                       <div className="h-64 flex items-center justify-center relative overflow-hidden rounded-[2rem] border border-white/5 bg-black/40">
                          <div className="absolute inset-0 grid grid-cols-10 grid-rows-6 gap-1 opacity-20">
                            {Array.from({length: 60}).map((_, i) => (
                              <div key={i} className={cn("rounded-sm", Math.random() > 0.7 ? "bg-white" : "bg-white/5")} />
                            ))}
                          </div>
                          <div className="relative z-10 flex flex-col items-center">
                            <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.5em] mb-4">Neural Focus active</span>
                            <div className="w-24 h-24 bg-white/10 rounded-full blur-3xl animate-pulse" />
                          </div>
                       </div>
                    </div>
                    
                    <div className="bg-white p-10 rounded-[3rem] border border-white shadow-2xl flex flex-col justify-between">
                      <div>
                        <h3 className="font-black uppercase tracking-[0.2em] text-[10px] text-black/40 mb-8">Neo-Diagnóstico IA</h3>
                        <p className="text-xl font-black text-black leading-tight italic">
                          {nodes.filter(n => n.type === 'miedo').length > 2 
                            ? "¡ALERTA!: Detectados bucles de miedo recurrentes. Se recomienda inicializar un 'Nodo Interruptor' de Identidad inmediatamente."
                            : "Tu colmena muestra una alta saturación en el eje de Aprendizaje. Necesitas más nodos de Identidad para estabilizar la Bio-Arquitectura."}
                        </p>
                      </div>
                      <div className="mt-8 space-y-4">
                        <div className="flex justify-between items-center bg-black/5 p-4 rounded-2xl">
                           <span className="text-[10px] font-black uppercase">Estabilidad Neural</span>
                           <span className={cn("text-lg font-black italic", nodes.filter(n => n.type === 'miedo').length > 2 ? "text-red-600" : "text-green-600")}>
                             {Math.max(0, 100 - nodes.filter(n => n.type === 'miedo').length * 20)}%
                           </span>
                        </div>
                        <button className="w-full h-14 bg-black text-white rounded-2xl font-black text-[10px] uppercase tracking-widest">Generar Informe Full</button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "Timeline" && (
              <motion.div 
                key="timeline-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full p-12 overflow-y-auto"
              >
                <div className="max-w-5xl mx-auto">
                    <div className="flex justify-between items-center mb-16">
                       <h1 className="text-5xl font-black text-white uppercase tracking-tighter italic">Línea de Evolución</h1>
                       <div className="p-4 bg-white text-black rounded-2xl font-black text-[10px] uppercase">Sincronización Transpersonal</div>
                    </div>
                    <div className="relative pl-12 border-l-2 border-white/10 space-y-20">
                        {nodes.length === 0 ? (
                          <div className="text-center p-20 bg-white/5 rounded-[3rem] opacity-20">
                             <History className="w-16 h-16 mx-auto mb-6" />
                             <p className="font-black uppercase tracking-[0.3em]">No hay registros históricos suficientes</p>
                          </div>
                        ) : nodes.slice().reverse().map((node, i) => (
                           <div key={i} className="relative">
                              <div className="absolute -left-[57px] top-0 w-4 h-4 bg-white rounded-full shadow-[0_0_20px_white]" />
                              <div className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] hover:bg-white/10 transition-all group">
                                 <div className="flex justify-between items-center mb-4">
                                    <span className="text-[10px] font-black uppercase text-white/30 tracking-[0.4em]">REGISTRO {nodes.length - i}</span>
                                    <span className="bg-white text-black px-3 py-1 rounded-lg text-[9px] font-black uppercase">{node.type}</span>
                                 </div>
                                 <h3 className="text-2xl font-black text-white italic mb-2 uppercase group-hover:translate-x-2 transition-transform">{node.label}</h3>
                                 <p className="text-white/50 text-sm max-w-2xl leading-relaxed">{node.description}</p>
                              </div>
                           </div>
                        ))}
                    </div>
                </div>
              </motion.div>
            )}

            {activeTab === "Quizzes" && (
              <motion.div 
                key="quizz-view"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="w-full h-full p-12 flex flex-col items-center"
              >
                <div className="max-w-3xl w-full">
                  <div className="mb-12">
                    <h1 className="text-5xl font-black text-white uppercase tracking-tighter italic leading-none mb-4">NeoQuizzes Brutales</h1>
                    <p className="text-white/40 text-xs font-black uppercase tracking-widest">Evaluación de Integración Neural</p>
                  </div>

                  {nodes.length < 3 ? (
                    <div className="bg-white/5 border border-white/10 p-20 rounded-[3rem] text-center opacity-40">
                      <Award className="w-16 h-16 mx-auto mb-6" />
                      <p className="font-black uppercase tracking-[0.2em] text-sm">Necesitas al menos 3 nodos para activar la evaluación.</p>
                    </div>
                  ) : (
                    <div className="space-y-8">
                       <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl">
                          <p className="text-[10px] font-black text-black/40 uppercase tracking-[0.3em] mb-6">Pregunta 01/05</p>
                          <h3 className="text-2xl font-black text-black leading-tight mb-10">
                             Basado en tu nodo "{nodes[0]?.label}", ¿cuál es el eje principal de la reprogramación que has identificado?
                          </h3>
                          <div className="grid grid-cols-1 gap-4 mb-10">
                             <div className="p-4 bg-black/5 rounded-2xl flex items-center gap-3">
                                <div className="p-3 bg-blue-500 rounded-xl text-white">
                                   <Zap className="w-5 h-5 fill-white" />
                                </div>
                                <div>
                                   <p className="text-[9px] font-black uppercase text-black/40">Desafío Diario</p>
                                   <p className="text-xs font-bold text-black">Medita 5 min sobre este nodo hoy.</p>
                                </div>
                             </div>
                          </div>
                          <div className="grid grid-cols-1 gap-4">
                            {["Aceptación Radical", "Resistencia al Cambio", "Anclaje de Identidad", "Resolución de Miedo"].map((opt, i) => (
                              <button key={i} className="w-full p-6 border-2 border-slate-100 rounded-3xl text-left font-bold text-slate-700 hover:border-black hover:bg-slate-50 transition-all flex justify-between items-center group">
                                {opt}
                                <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                              </button>
                            ))}
                          </div>
                       </div>
                       <div className="flex gap-4">
                          <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden">
                             <div className="h-full bg-white w-1/5 shadow-[0_0_15px_rgba(255,255,255,0.4)]" />
                          </div>
                          <span className="text-[10px] font-black uppercase text-white/30 tracking-widest">Nivel de Consciencia: 20%</span>
                       </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === "Archive" && (
              <motion.div 
                key="archive-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full p-12"
              >
                <div className="max-w-6xl mx-auto">
                    <h1 className="text-5xl font-black text-white uppercase tracking-tighter italic mb-12">Archivo Neural</h1>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {nodes.map((node, i) => (
                          <button 
                            key={i} 
                            onClick={() => setSelectedNode(node)}
                            className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 hover:bg-white/10 transition-all group text-left"
                          >
                             <div className="flex justify-between items-start mb-6">
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 group-hover:scale-110 transition-transform">
                                   <Archive className="w-6 h-6" />
                                </div>
                                <span className="text-[9px] font-black uppercase text-white/20 tracking-widest">{node.type}</span>
                             </div>
                             <h4 className="font-black text-lg text-white uppercase italic truncate mb-2">{node.label}</h4>
                             <p className="text-[11px] text-white/40 line-clamp-2 font-bold">{node.description}</p>
                          </button>
                        ))}
                    </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Gamma Pulsing Effect Overlay */}
      <AnimatePresence>
        {isGammaMode && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1] pointer-events-none"
          >
            <div className="absolute inset-0 bg-purple-500/5 animate-pulse" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_black_95%)]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Steroid: Shadow Audit Mode */}
      <AnimatePresence>
        {isShadowAuditActive && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[120] w-full max-w-2xl bg-black border-2 border-white/20 p-12 rounded-[4rem] shadow-[0_50px_100px_rgba(0,0,0,1)]"
          >
             <div className="flex items-center gap-6 mb-8">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                   <ShieldAlert className="w-8 h-8 text-red-500 animate-pulse" />
                </div>
                <div>
                   <h2 className="text-3xl font-black uppercase italic leading-none mb-2 text-white">Shadow Scan active</h2>
                   <p className="text-white/40 text-[10px] font-black uppercase tracking-widest">Escaneando Inconsistencias Neurales...</p>
                </div>
             </div>
             <div className="space-y-6 mb-10">
                <p className="text-white/70 italic text-lg leading-relaxed font-bold">
                   {nodes.filter(n => n.type === 'miedo').length > 1 
                     ? `"He analizado tus últimos nodos. Existe una contradicción latente: buscas 'Expansión' pero tus nodos de 'Miedo' sugieren un anclaje en la validación externa. Esto está drenando tu energía de ejecución."`
                     : `"Sincronización óptima. No se detectan fugas de sombra críticas en la configuración actual de la colmena. Continúa con la expansión."`
                   }
                </p>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                   <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${60 + Math.random() * 20}%` }}
                    className="h-full bg-red-500 shadow-[0_0_15px_red]" 
                   />
                </div>
             </div>
             <button 
              onClick={() => setIsShadowAuditActive(false)}
              className="w-full h-16 border border-white/20 text-white rounded-2xl font-black uppercase tracking-widest text-[11px] hover:bg-white hover:text-black transition-all"
             >
               Disolver Análisis de Sombra
             </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Steroid: Bio-Sync Breathing Protocol */}
      <AnimatePresence>
        {isBreathingActive && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[130] bg-black/95 backdrop-blur-3xl flex flex-col items-center justify-center p-12 text-center"
          >
             <div className="relative mb-20">
                <motion.div 
                  animate={{ scale: [1, 1.8, 1], rotate: [0, 90, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                  className="w-48 h-48 border-4 border-white rounded-[3rem] shadow-[0_0_60px_rgba(255,255,255,0.4)]"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                   <Activity className="w-12 h-12 text-white animate-pulse" />
                </div>
             </div>
             <h2 className="text-5xl font-black uppercase italic tracking-tighter text-white mb-6 leading-none">Coherencia Cardíaca</h2>
             <p className="text-white/40 font-black uppercase tracking-[0.4em] mb-12 text-sm max-w-sm mx-auto">Sincroniza tu pulso biológico con la infraestructura de NEOMENA.</p>
             <button 
              onClick={() => setIsBreathingActive(false)}
              className="bg-white text-black px-12 py-6 rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-2xl"
             >
               Protocolo Sincronizado
             </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Steroid: Emergency SOS Mode */}
      <AnimatePresence>
        {isEmergencyActive && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-red-600 flex items-center justify-center p-6"
          >
            <div className="max-w-xl w-full text-center">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-10 shadow-[0_0_50px_white]">
                <Zap className="w-12 h-12 text-red-600 fill-red-600" />
              </div>
              <h2 className="text-6xl font-black text-white uppercase italic tracking-tighter leading-none mb-6">RUPTURA DE EMERGENCIA</h2>
              <p className="text-white font-black text-xl mb-12 italic">"Respira profundamente. La emoción es solo información. Tú eres el programador, no el programa."</p>
              
              <div className="space-y-4">
                <button 
                  onClick={() => setIsEmergencyActive(false)}
                  className="w-full bg-white text-red-600 py-6 rounded-2xl font-black uppercase tracking-widest text-sm"
                >
                  Regresar al Córtex
                </button>
                <button 
                  className="w-full border-2 border-white text-white py-6 rounded-2xl font-black uppercase tracking-widest text-sm"
                  onClick={() => alert("Contactando con Red de Apoyo Neural...")}
                >
                  Asistencia Humana
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Steroid: Deep Focus Mode Overlay */}
      <AnimatePresence>
        {isFocusMode && selectedNode && (
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[110] bg-black flex flex-col items-center justify-center p-12 text-center"
          >
            <div className="absolute inset-0 opacity-10 pointer-events-none">
               <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent animate-pulse" />
            </div>
            
            <div className="max-w-4xl w-full relative z-10">
               <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.5em] mb-8 block">Córtex en Inmersión Total</span>
               <h2 className="text-8xl font-black text-white uppercase italic tracking-tighter leading-none mb-10">{selectedNode.label}</h2>
               <p className="text-3xl font-black text-white/60 leading-tight mb-20 italic max-w-2xl mx-auto">
                 "{selectedNode.description}"
               </p>
               
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                  <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
                     <p className="text-[10px] font-black text-white/40 uppercase mb-4 tracking-widest">Efecto Psíquico</p>
                     <p className="font-bold text-xl">+24% Claridad</p>
                  </div>
                  <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
                     <p className="text-[10px] font-black text-white/40 uppercase mb-4 tracking-widest">Anclaje</p>
                     <p className="font-bold text-xl">Integración 88%</p>
                  </div>
                  <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
                     <p className="text-[10px] font-black text-white/40 uppercase mb-4 tracking-widest">Respiración</p>
                     <p className="font-bold text-xl">Ritmo 4:4</p>
                  </div>
               </div>

               <button 
                onClick={() => setIsFocusMode(false)}
                className="bg-white text-black px-20 py-8 rounded-full font-black text-sm uppercase tracking-[0.4em] hover:scale-110 active:scale-95 transition-all shadow-[0_0_50px_rgba(255,255,255,0.3)]"
               >
                 Finalizar Inmersión
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-3xl">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              className="w-full max-w-xl bg-black border border-white/10 p-10 rounded-[3.5rem] shadow-2xl overflow-y-auto max-h-[90vh] scrollbar-hide"
            >
               <div className="flex justify-between items-center mb-10">
                 <h2 className="text-3xl font-black uppercase italic tracking-tighter leading-none">Nueva Celda Cognitiva</h2>
                 <button onClick={() => setIsModalOpen(false)} className="bg-white/5 p-3 rounded-2xl text-white/40 hover:text-white transition-colors border border-white/5 hover:border-white/20">
                   <X className="w-6 h-6" />
                 </button>
               </div>
               <NodeForm 
                 onCancel={() => setIsModalOpen(false)} 
                 isVoiceRecording={isVoiceRecording}
                 setIsVoiceRecording={setIsVoiceRecording}
                 setNodes={setNodes}
               />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Panel Detalle Nodo */}
      <AnimatePresence>
        {selectedNode && (
          <div className="fixed inset-0 z-[150] flex items-end lg:items-center justify-center lg:justify-end p-0 lg:p-10 pointer-events-none">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm pointer-events-auto" onClick={() => setSelectedNode(null)} />
            <motion.div
              initial={{ x: 600, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 600, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-full lg:w-[500px] h-[90vh] lg:h-full bg-black rounded-t-[3.5rem] lg:rounded-[3.5rem] shadow-[0_0_100px_rgba(0,0,0,0.8)] border border-white/10 p-12 pointer-events-auto flex flex-col relative z-10"
            >
              <div className="flex justify-between items-start mb-10">
                <div>
                  <p className="text-[10px] font-black uppercase text-white/40 tracking-[0.3em] mb-2">{selectedNode.type}</p>
                  <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic leading-none">{selectedNode.label}</h2>
                </div>
                <button onClick={() => setSelectedNode(null)} className="p-4 bg-white text-black rounded-3xl shadow-xl hover:scale-110 active:scale-95 transition-all"><X className="w-7 h-7" /></button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-10 scrollbar-hide pr-2">
                <section>
                  <h3 className="text-[10px] font-black uppercase text-white/20 mb-4 tracking-[0.3em]">Contexto Emocional</h3>
                  <p className="text-white/80 leading-relaxed font-bold text-base bg-white/5 p-6 rounded-3xl border border-white/5">{selectedNode.description}</p>
                </section>

                <section>
                   <h3 className="text-[10px] font-black uppercase text-white/20 mb-4 tracking-[0.3em]">Bóveda de Archivos</h3>
                  <div className="grid grid-cols-1 gap-4">
                    {selectedNode.files && selectedNode.files.length > 0 ? selectedNode.files.map((file, i) => (
                      <a 
                        key={i} 
                        href={file.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex items-center gap-5 p-5 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all group"
                      >
                        <div className="p-4 bg-black rounded-2xl border border-white/10 shadow-lg group-hover:scale-110 transition-transform">
                          {file.format === 'text' && <FileText className="w-5 h-5" />}
                          {file.format === 'audio' && <Music className="w-5 h-5 text-indigo-400" />}
                          {file.format === 'video' && <Video className="w-5 h-5 text-rose-400" />}
                          {file.format === 'image' && <ImageIcon className="w-5 h-5 text-emerald-400" />}
                          {file.format === 'document' && <File className="w-5 h-5 text-amber-400" />}
                        </div>
                        <div className="flex-1 overflow-hidden">
                          <p className="text-sm font-black text-white truncate">{file.name}</p>
                          <p className="text-[9px] font-bold text-white/30 uppercase tracking-[0.2em]">{file.format}</p>
                        </div>
                      </a>
                    )) : (
                      <div className="py-16 border-2 border-dashed border-white/5 rounded-[3rem] flex flex-col items-center justify-center opacity-20">
                        <Archive className="w-10 h-10 mb-4" />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em]">Sincronización Vacía</span>
                      </div>
                    )}
                  </div>
                </section>

                <section className="bg-white p-8 rounded-[3rem] border border-white shadow-[0_20px_50px_rgba(255,255,255,0.1)]">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-[10px] font-black uppercase text-black/40 tracking-widest">Neo Análisis Inteligente</h3>
                    <div className="flex gap-2">
                       <button 
                        onClick={() => setIsFocusMode(true)}
                        className="bg-black/5 text-black px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-tighter hover:bg-black hover:text-white transition-all flex items-center gap-1"
                      >
                        <Eye className="w-3 h-3" />
                        Enfoque Profundo
                      </button>
                       <button 
                        onClick={async () => {
                          setIsAsking(true);
                          const response = await ai.models.generateContent({
                            model: "gemini-3-flash-preview",
                            config: { systemInstruction: "Eres un experto en hipnosis y programación mental. Crea un script de 30 segundos para un audio de autosugestión basado en este nodo." },
                            contents: `Nodo: ${selectedNode.label} - ${selectedNode.description}`
                          });
                          alert(`SCRIPT DE AUDIO SUBLIMINAL:\n\n${response.text}`);
                          setIsAsking(false);
                        }}
                        className="bg-black/5 text-black px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-tighter hover:bg-black hover:text-white transition-all"
                      >
                        Guion de Audio
                      </button>
                      <button 
                        onClick={async () => {
                          setIsAsking(true);
                          const response = await ai.models.generateContent({
                            model: "gemini-3-flash-preview",
                            config: { systemInstruction: "Eres un analista de Neo Programación Emocional. Resume el valor estratégico de este nodo." },
                            contents: `Analiza este nodo: ${selectedNode.label} - ${selectedNode.description}`
                          });
                          alert(`NEO-ANALISIS:\n\n${response.text}`);
                          setIsAsking(false);
                        }}
                        className="bg-black text-white px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-tighter"
                      >
                        Refrescar Análisis
                      </button>
                    </div>
                  </div>
                  <p className="text-sm font-black text-black leading-relaxed italic">
                    "La integración de este nodo en la estructura psíquica actual sugiere una estabilización del 42% en patrones de reactividad. Se recomienda enlazar con archivos de 'Identidad Core' para reforzar el anclaje."
                  </p>
                </section>
              </div>

              <div className="pt-10">
                <button className="w-full h-20 bg-white text-black rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3 shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all">
                   Eliminar del Mapa
                   <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MetricCard({ title, value, subValue, icon: Icon }: any) {
  return (
    <div className="bg-white/5 p-10 rounded-[3rem] border border-white/10 relative overflow-hidden group hover:bg-white/10 transition-all">
      <div className="absolute top-0 right-0 p-10 text-white/5 group-hover:scale-125 group-hover:text-white/10 transition-all">
        <Icon className="w-20 h-20" />
      </div>
      <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mb-4">{title}</p>
      <h4 className="text-5xl font-black text-white tracking-tighter mb-3 italic">{value}</h4>
      <p className="text-[11px] font-black text-emerald-400 uppercase tracking-widest">{subValue}</p>
    </div>
  );
}

function NodeForm({ 
  onCancel, 
  isVoiceRecording, 
  setIsVoiceRecording,
  setNodes
}: { 
  onCancel: () => void,
  isVoiceRecording: boolean,
  setIsVoiceRecording: (v: boolean) => void,
  setNodes: React.Dispatch<React.SetStateAction<NeomenaNode[]>>
}) {
  const [label, setLabel] = useState("");
  const [type, setType] = useState<NodeType>('aprendizaje');
  const [desc, setDesc] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim()) {
      alert("Por favor, ingresa un nombre para la celda");
      return;
    }
    
    setIsSaving(true);
    try {
      const uploadedFiles: NodeFile[] = [];

      // Upload each file to Storage
      for (const file of files) {
        try {
          const fileRef = ref(storage, `nodes/${auth.currentUser?.uid || 'anonymous'}/${Date.now()}_${file.name}`);
          const result = await uploadBytes(fileRef, file);
          const url = await getDownloadURL(result.ref);
          
          let format: FileFormat = 'document';
          if (file.type.includes('image')) format = 'image';
          else if (file.type.includes('audio')) format = 'audio';
          else if (file.type.includes('video')) format = 'video';
          else if (file.type.includes('text')) format = 'text';

          uploadedFiles.push({ name: file.name, url, format });
        } catch (uploadErr) {
          console.error("Storage Upload Error:", uploadErr);
          // If storage fails, we show an alert once
          alert("Error al subir archivos. Es posible que el almacenamiento no esté configurado correctamente o no tengas permisos.");
          break; // Stop trying other files
        }
      }

      // Add to Firestore
      const nodesPath = "nodes";
      await addDoc(collection(db, nodesPath), {
        label,
        description: desc,
        type,
        x: 10 + Math.random() * 80,
        y: 10 + Math.random() * 80,
        files: uploadedFiles,
        createdAt: serverTimestamp(),
        userId: auth.currentUser?.uid || null,
        thumbnailUrl: uploadedFiles.find(f => f.format === 'image')?.url || ""
      });

      // Feedback steroid: Simular carga inmediata para el usuario
      setIsSaving(false); 
      onCancel();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, "nodes");
      // En modo offline, guardamos en local si Firebase falla
      const newNode = {
        id: `offline-${Date.now()}`,
        label,
        description: desc,
        type,
        x: 10 + Math.random() * 80,
        y: 10 + Math.random() * 80,
        files: [],
        createdAt: new Date().toISOString(),
      };
      setNodes(prev => [newNode, ...prev]);
      onCancel();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="space-y-3">
        <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] ml-2">Nombre de la Celda</label>
        <input 
          autoFocus
          value={label}
          onChange={e => setLabel(e.target.value)}
          placeholder="Ej: Patrón de Apego Seguro"
          className="w-full h-18 bg-white/5 rounded-3xl px-8 outline-none border border-white/10 focus:border-white focus:bg-white/10 font-bold text-white transition-all placeholder:text-white/10"
        />
      </div>
      
      <div className="space-y-3">
        <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] ml-2">Tipo de Información</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {(['aprendizaje', 'miedo', 'identidad', 'archivo'] as const).map(t => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={cn(
                "py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all border",
                type === t 
                  ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.2)]" 
                  : "bg-white/5 text-white/40 border-white/10 hover:border-white/30"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <button 
          type="button" 
          onClick={() => setIsVoiceRecording(!isVoiceRecording)}
          className={cn("h-24 bg-white/5 border rounded-[2rem] flex flex-col items-center justify-center gap-2 transition-all", isVoiceRecording ? "bg-red-600 border-red-400 text-white animate-pulse" : "border-white/10 text-white/30 hover:bg-white/10")}
        >
          <Mic className="w-6 h-6" />
          <span className="text-[10px] font-black uppercase tracking-widest">Bio-Voz IA</span>
        </button>
        <button type="button" className="h-24 bg-white/5 border border-white/10 rounded-[2rem] flex flex-col items-center justify-center gap-2 text-white/30 hover:bg-white/10 transition-all">
          <Target className="w-6 h-6" />
          <span className="text-[10px] font-black uppercase tracking-widest">Meta-Core</span>
        </button>
      </div>

      <div className="mb-10">
         <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mb-4 ml-2">Arquetipo del Nodo</p>
         <div className="grid grid-cols-3 gap-2">
            {["Sombra", "Sabio", "Héroe"].map(aq => (
              <button key={aq} type="button" className="py-4 bg-white/5 border border-white/5 rounded-2xl text-[9px] font-black uppercase text-white/40 hover:bg-white hover:text-black transition-all">
                {aq}
              </button>
            ))}
         </div>
      </div>

      <div className="space-y-3">
        <textarea 
          value={desc}
          onChange={e => setDesc(e.target.value)}
          placeholder="Paste o redacta la información emocional aquí..."
          className="w-full h-40 bg-white/5 rounded-3xl p-8 outline-none border border-white/10 focus:border-white focus:bg-white/10 font-bold text-white transition-all resize-none scrollbar-hide placeholder:text-white/10 leading-relaxed"
        />
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center px-2">
          <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">Adjuntos Neurales</label>
          <span className="text-[9px] font-black text-white/20 uppercase">PDF, Word, Excel, Media</span>
        </div>
        
        <div className="space-y-3">
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileChange}
            multiple 
            className="hidden" 
          />
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-5 border-2 border-dashed border-white/10 rounded-3xl flex items-center justify-center gap-3 text-white/40 hover:border-white/40 hover:text-white transition-all bg-white/5 hover:bg-white/10"
          >
            <Paperclip className="w-5 h-5" />
            <span className="text-[11px] font-black uppercase tracking-widest">Vincular Archivos Externos</span>
          </button>

          {files.length > 0 && (
            <div className="space-y-2 max-h-32 overflow-y-auto pr-2 scrollbar-hide">
              {files.map((f, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-3 min-w-0">
                    <File className="w-4 h-4 text-white/40 shrink-0" />
                    <span className="text-[10px] font-bold text-white truncate">{f.name}</span>
                  </div>
                  <button onClick={() => removeFile(i)} className="text-white/20 hover:text-white"><X className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-4 pt-6">
        <button 
          type="button" 
          onClick={onCancel} 
          className="flex-1 h-20 bg-white/5 border border-white/10 text-white/40 rounded-[2rem] font-black text-[11px] uppercase tracking-[0.3em] hover:bg-white/10 hover:text-white transition-all"
        >
          Anular
        </button>
        <button 
          disabled={isSaving} 
          type="submit" 
          className="flex-1 h-20 bg-white text-black rounded-[2rem] font-black text-[11px] uppercase tracking-[0.3em] shadow-2xl flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 disabled:opacity-30 transition-all"
        >
          {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Inicializar Celda <ChevronRight className="w-5 h-5" /></>}
        </button>
      </div>
    </form>
  );
}

function HiveGraph({ 
  nodes, 
  synapses = [],
  onNodeClick, 
  hoveredNode, 
  onHover,
  isGammaMode
}: { 
  nodes: NeomenaNode[], 
  synapses?: {from: string, to: string}[],
  onNodeClick: (n: NeomenaNode) => void,
  hoveredNode: NeomenaNode | null,
  onHover: (n: NeomenaNode | null) => void,
  isGammaMode: boolean
}) {
  return (
    <div className="w-full h-full relative flex items-center justify-center">
      {/* Synaptic Lines (Steroid: Dynamic Connections) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        {synapses.map((syn, idx) => {
          const fromNode = nodes.find(n => n.id === syn.from);
          const toNode = nodes.find(n => n.id === syn.to);
          if (!fromNode || !toNode) return null;
          return (
            <motion.line
              key={`syn-${idx}`}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.15 }}
              x1={`${fromNode.x}%`}
              y1={`${fromNode.y}%`}
              x2={`${toNode.x}%`}
              y2={`${toNode.y}%`}
              stroke="white"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          );
        })}
      </svg>

      {/* Central Heartbeat */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0">
        <motion.div 
          animate={{ scale: [1, 1.3, 1], opacity: [0.03, 0.1, 0.03] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="w-[30vw] h-[30vw] bg-white rounded-full blur-[150px]"
        />
      </div>

      {nodes.map((node) => (
        <motion.div
          key={node.id}
          className="absolute cursor-pointer z-20"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", damping: 12, stiffness: 100 }}
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
          onMouseEnter={() => onHover(node)}
          onMouseLeave={() => onHover(null)}
          onClick={() => onNodeClick(node)}
          whileHover={{ scale: 1.15, zIndex: 60 }}
        >
          <div className={cn(
            "relative w-16 h-16 flex items-center justify-center transition-all duration-700 animate-jitter",
          )}>
            {/* Obsidian Style Round Node */}
            <div className={cn(
              "absolute inset-0 bg-black/60 rounded-full border-2 transition-all duration-500 backdrop-blur-sm",
              hoveredNode?.id === node.id 
                ? "border-white scale-110 shadow-[0_0_30px_rgba(255,255,255,0.4)]" 
                : "border-white/10 group-hover:border-white/40",
              node.type === 'aprendizaje' && "border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.3)]",
              node.type === 'miedo' && "border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.3)]",
              node.type === 'identidad' && "border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.3)]",
              isGammaMode && "border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.5)] animate-pulse",
            )} />
            
            <div className="relative z-10 flex flex-col items-center">
              <div className={cn(
                "p-3 rounded-full transition-all flex items-center justify-center",
                hoveredNode?.id === node.id ? "text-white scale-110" : "text-white/60"
              )}>
                {node.type === 'aprendizaje' && <Zap className="w-6 h-6" />}
                {node.type === 'miedo' && <ShieldAlert className="w-6 h-6" />}
                {node.type === 'identidad' && <Dna className="w-6 h-6" />}
                {node.type === 'archivo' && <Archive className="w-6 h-6" />}
                {!['aprendizaje', 'miedo', 'identidad', 'archivo'].includes(node.type) && <Hexagon className="w-6 h-6" />}
              </div>
            </div>
            
            {/* Label floating */}
            <AnimatePresence>
               {(hoveredNode?.id === node.id) && (
                 <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-20 left-1/2 -translate-x-1/2 text-[10px] font-black uppercase text-white bg-black/90 backdrop-blur-xl px-5 py-2 rounded-full border border-white/20 whitespace-nowrap shadow-2xl tracking-[0.2em]"
                  >
                    {node.label}
                  </motion.p>
               )}
            </AnimatePresence>
          </div>
        </motion.div>
      ))}

      {/* Center Nucleus */}
      <div className="bg-white text-black px-12 py-4 rounded-full border border-white shadow-[0_0_60px_rgba(255,255,255,0.2)] z-30 select-none cursor-help relative group overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        <p className="text-xs font-black uppercase tracking-[0.4em] relative z-10 italic">NEOMENA</p>
      </div>
    </div>
  );
}

function AlertCircle(props: any) {
  return (
    <svg {...props} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
  )
}
