import { useMemo, useState } from 'react';
import { api } from '@appdeploy/client';
import {
  Sparkles, LayoutDashboard, WandSparkles, PencilLine, Store, ShieldCheck,
  ClipboardCheck, FileText, Plus, Search, Bell, ChevronRight,
  Copy, Check, AlertTriangle, Shield, LockKeyhole, RefreshCw, X, UploadCloud,
  File, Package, CircleCheck, ArrowUpRight
} from 'lucide-react';

type Page = 'overview' | 'generator' | 'editor' | 'marketplace' | 'qa' | 'security' | 'documents';
type Product = { id: string; title: string; category: string; description: string; price: string; status: 'Draft' | 'Published'; content: string };
const starterProducts: Product[] = [
  { id: 'p1', title: 'Creator Launch Checklist', category: 'Templates', description: 'A practical launch planner for independent creators.', price: '$12', status: 'Published', content: 'A step-by-step launch checklist for creators.' },
  { id: 'p2', title: 'Social Content Calendar', category: 'Planning', description: 'A reusable 30-day content planning system.', price: '$9', status: 'Draft', content: 'Plan 30 days of useful, engaging content.' },
  { id: 'p3', title: 'Digital Product Workbook', category: 'Workbooks', description: 'Turn an idea into a clear digital product offer.', price: '$18', status: 'Published', content: 'A guided workbook for validating and packaging an idea.' },
];
const navGroups = [
  { label: 'WORKSPACE', items: [{ id: 'overview', label: 'Overview', icon: LayoutDashboard }, { id: 'generator', label: 'AI Product Generator', icon: WandSparkles }, { id: 'editor', label: 'Product Editor', icon: PencilLine }, { id: 'marketplace', label: 'Marketplace', icon: Store }] },
  { label: 'QUALITY & TRUST', items: [{ id: 'qa', label: 'QA Center', icon: ClipboardCheck }, { id: 'security', label: 'Security Baseline', icon: ShieldCheck }, { id: 'documents', label: 'Document Upload', icon: FileText }] }
] as const;

export default function App() {
  const [page, setPage] = useState<Page>('overview');
  const [products, setProducts] = useState<Product[]>(() => {
    try { const saved = localStorage.getItem('bearilly-products'); return saved ? JSON.parse(saved) : starterProducts; } catch { return starterProducts; }
  });
  const [selectedId, setSelectedId] = useState('p1');
  const [search, setSearch] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [idea, setIdea] = useState('A beginner-friendly digital product for new content creators');
  const [audience, setAudience] = useState('New content creators');
  const [format, setFormat] = useState('Digital workbook');
  const [tone, setTone] = useState('Clear and encouraging');
  const [generated, setGenerated] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editContent, setEditContent] = useState('');
  const [files, setFiles] = useState<string[]>([]);
  const [qaDone, setQaDone] = useState(false);
  const [checks, setChecks] = useState([true, true, false, true, false, true]);

  const selected = products.find(p => p.id === selectedId) || products[0];
  const published = products.filter(p => p.status === 'Published').length;
  const filtered = useMemo(() => products.filter(p => (p.title + ' ' + p.category).toLowerCase().includes(search.toLowerCase())), [products, search]);

  function saveProducts(next: Product[]) { setProducts(next); localStorage.setItem('bearilly-products', JSON.stringify(next)); }
  function openEditor(product: Product) { setSelectedId(product.id); setEditTitle(product.title); setEditDescription(product.description); setEditContent(product.content); setPage('editor'); }
  function createDraft() {
    const p: Product = { id: crypto.randomUUID(), title: 'Untitled product', category: 'New product', description: 'Add a short product description.', price: '$0', status: 'Draft', content: '' };
    saveProducts([p, ...products]); openEditor(p);
  }
  function saveEditor() {
    if (!selected) return;
    saveProducts(products.map(p => p.id === selected.id ? { ...p, title: editTitle.trim() || 'Untitled product', description: editDescription, content: editContent } : p));
    setNotice('Your product changes have been saved on this device.');
  }
  async function generateProduct() {
    if (!idea.trim()) { setNotice('Enter a product idea first.'); return; }
    setBusy(true); setNotice('');
    try {
      const response = await api.post('/api/ai/product', { idea, audience, format, tone });
      const text = response.data?.text;
      if (typeof text !== 'string' || !text.trim()) throw new Error('The generator returned an empty result.');
      setGenerated(text);
      setNotice('Draft generated. Review it and send it to the Product Editor when ready.');
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Generation failed. Please try again.');
    } finally { setBusy(false); }
  }
  
