
import React from 'react';
import { 
  AlertTriangle, 
  TrendingDown, 
  BarChart3, 
  CheckCircle2, 
  DollarSign, 
  Target, 
  Zap, 
  Activity, 
  Info, 
  BrainCircuit, 
  Users, 
  Eye, 
  MousePointer2, 
  ShieldCheck,
  TrendingUp,
  FileText,
  PieChart as PieIcon,
  LayoutGrid,
  Filter
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie,
  Legend
} from 'recharts';

// --- COMPONENTS ---

const Header: React.FC = () => (
  <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center w-10 h-10 bg-slate-900 rounded-lg shadow-sm">
          <span className="text-white font-black text-xl italic">M</span>
        </div>
        <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
        <div>
          <h1 className="text-lg font-bold text-slate-900 leading-tight">M one - Auditoria de Performance</h1>
          <p className="text-xs font-medium text-slate-500 uppercase tracking-tighter">CONTA: 5992db | Estratégia Imobiliária</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black bg-red-100 text-red-800 uppercase">
          <Activity className="w-3 h-3 mr-1" /> ESTADO CRÍTICO
        </span>
      </div>
    </div>
  </header>
);

const HealthScoreGauge: React.FC<{ score: number }> = ({ score }) => {
  const data = [
    { name: 'Score', value: score },
    { name: 'Remaining', value: 100 - score },
  ];
  const COLORS = ['#ef4444', '#f1f5f9'];

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white rounded-2xl shadow-sm border border-slate-200 h-full">
      <h3 className="text-slate-500 text-[10px] font-bold mb-4 uppercase tracking-wider">Score de Saúde da Conta</h3>
      <div className="relative w-48 h-32">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <Pie
              data={data}
              innerRadius={65}
              outerRadius={85}
              paddingAngle={0}
              dataKey="value"
              startAngle={180}
              endAngle={0}
              cy="100%"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-2">
          <span className="text-5xl font-black text-slate-900 leading-none">{score}</span>
          <span className="text-xs font-bold text-slate-400">/ 100</span>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-center gap-2 px-4 py-1.5 bg-red-50 rounded-full">
        <AlertTriangle className="w-4 h-4 text-red-600" />
        <span className="text-red-600 font-black text-[10px] uppercase tracking-widest">Atenção Crítica</span>
      </div>
    </div>
  );
};

const BenchmarkChart: React.FC = () => {
  const data = [
    { name: 'CTR (%)', atual: 1.83, bench: 2.50 },
    { name: 'Retenção Víd (%)', atual: 54.48, bench: 40.00 },
    { name: 'CPR (R$)', atual: 29.65, bench: 12.00, inverse: true },
  ];

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-full">
      <h3 className="text-slate-500 text-[10px] font-bold mb-6 uppercase tracking-wider flex items-center gap-2">
        <Target className="w-4 h-4 text-indigo-500" /> Comparações vs. Benchmark de Mercado
      </h3>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} />
            <YAxis hide />
            <Tooltip 
              cursor={{ fill: '#f8fafc' }}
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
            />
            <Bar dataKey="atual" fill="#ef4444" radius={[4, 4, 0, 0]} name="Conta Atual" />
            <Bar dataKey="bench" fill="#cbd5e1" radius={[4, 4, 0, 0]} name="Meta Mercado" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-[10px] text-slate-400 mt-4 italic font-medium">Benchmarks baseados no setor imobiliário de médio/alto padrão.</p>
    </div>
  );
};

const MetricBlock: React.FC<{ label: string; value: string; sub?: string; icon: React.ReactNode; color?: string; trend?: 'up' | 'down' | 'neutral' }> = ({ label, value, sub, icon, color = "text-slate-900", trend }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
    <div className="flex justify-between items-start mb-2">
      <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">{label}</p>
      <div className="p-1.5 bg-slate-50 rounded-lg">{icon}</div>
    </div>
    <div className="flex items-end gap-2">
      <p className={`text-xl font-black ${color} leading-none`}>{value}</p>
      {trend === 'up' && <TrendingUp className="w-4 h-4 text-green-500 mb-0.5" />}
      {trend === 'down' && <TrendingDown className="w-4 h-4 text-red-500 mb-0.5" />}
    </div>
    {sub && <p className="text-[10px] text-slate-400 font-medium mt-1 uppercase tracking-tighter">{sub}</p>}
  </div>
);

const VideoFunnel: React.FC = () => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-full">
    <h3 className="text-slate-500 text-[10px] font-bold mb-6 uppercase tracking-wider flex items-center gap-2">
      <Eye className="w-4 h-4 text-indigo-500" /> Funil de Retenção de Vídeo
    </h3>
    <div className="space-y-4">
      {[
        { label: 'Reproduções 25%', value: '65.288', perc: 100 },
        { label: 'Reproduções 50%', value: '35.571', perc: 54.48, sub: 'Taxa de Retenção' },
        { label: 'Reproduções 75%', value: '21.235', perc: 32.5 },
        { label: 'Reproduções 95%', value: '14.143', perc: 21.6 },
        { label: 'Reproduções 100%', value: '12.602', perc: 19.3, sub: 'Taxa de Conclusão' },
      ].map((item, i) => (
        <div key={i}>
          <div className="flex justify-between text-[10px] mb-1">
            <span className="font-bold text-slate-500 uppercase">{item.label}</span>
            <span className="font-black text-slate-900">{item.value} {item.perc < 100 && `(${item.perc}%)`}</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-500 to-blue-400 h-full rounded-full" style={{ width: `${item.perc}%` }}></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const CampaignTable: React.FC<{ title: string; subtitle: string; icon: React.ReactNode; data: any[]; type: 'spent' | 'roi' }> = ({ title, subtitle, icon, data, type }) => (
  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden h-full">
    <div className="p-5 border-b border-slate-100">
      <h3 className="text-sm font-black text-slate-900 flex items-center gap-2 uppercase">
        {icon} {title}
      </h3>
      <p className="text-[10px] text-slate-500 font-medium uppercase tracking-tighter mt-1">{subtitle}</p>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-slate-50/50 border-b border-slate-100">
          <tr>
            <th className="px-5 py-3 text-[10px] font-bold text-slate-400 uppercase">Campanha</th>
            <th className="px-5 py-3 text-[10px] font-bold text-slate-400 uppercase">Investido</th>
            <th className="px-5 py-3 text-[10px] font-bold text-slate-400 uppercase">Resultados</th>
            <th className="px-5 py-3 text-[10px] font-bold text-slate-400 uppercase">{type === 'spent' ? 'Alcance' : 'CPR'}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {data.map((row, i) => (
            <tr key={i} className="hover:bg-slate-50/50 transition-colors">
              <td className="px-5 py-3.5 text-[11px] font-bold text-slate-700 truncate max-w-[180px]">{row.name}</td>
              <td className="px-5 py-3.5 text-[11px] font-medium text-slate-600">{row.spent}</td>
              <td className="px-5 py-3.5 text-[11px] font-black text-slate-900">{row.results}</td>
              <td className={`px-5 py-3.5 text-[11px] font-bold ${type === 'roi' ? 'text-green-600' : 'text-slate-600'}`}>
                {type === 'spent' ? row.reach : row.cpr}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

// --- MAIN APP ---

const App: React.FC = () => {
  const topInvestimento = [
    { name: 'CP | Alphaville I 107 m² | 15/01/25', spent: 'R$ 583,78', results: '22', reach: '17.118' },
    { name: 'CP | Art Studio Lançamento | Leads', spent: 'R$ 417,09', results: '144', reach: '13.910' },
    { name: 'CP | Casa beira mar Interlagos', spent: 'R$ 349,98', results: '11', reach: '10.806' },
    { name: 'CP | Dom Horto Florestal', spent: 'R$ 261,15', results: '11', reach: '8.118' },
    { name: 'CP | Casa na Praia do Forte 760 m2', spent: 'R$ 240,00', results: '11', reach: '9.084' },
  ];

  const melhorROI = [
    { name: 'CP | Costa Azul 87 m2 | 18/03/25', spent: 'R$ 80,85', results: '80', cpr: 'R$ 1,01' },
    { name: 'CP | Guarajuba Casa | 04/06/25', spent: 'R$ 99,89', results: '75', cpr: 'R$ 1,33' },
    { name: 'CP | Cidade Jardim | Trafego Insta', spent: 'R$ 70,00', results: '129', cpr: 'R$ 1,38' },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24 text-slate-900 antialiased">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        
        {/* SECTION 1: EXECUTIVE SUMMARY */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center shadow-lg shadow-slate-200">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-black uppercase tracking-tight leading-none">1. Resumo Executivo</h2>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1 italic">Período Analisado: 2 Anos (2023-2025)</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 h-full">
              <HealthScoreGauge score={15} />
            </div>
            <div className="lg:col-span-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricBlock label="Investimento Total" value="R$ 37.859,40" sub="Capital Alocado" icon={<DollarSign className="w-4 h-4 text-green-600" />} />
              <MetricBlock label="Resultados Totais" value="2.582" sub="Conversões" icon={<TrendingUp className="w-4 h-4 text-indigo-600" />} />
              <MetricBlock label="CPR Médio" value="R$ 29,65" sub="Meta: R$ 12,00" color="text-red-600" trend="down" icon={<AlertTriangle className="w-4 h-4 text-red-600" />} />
              <MetricBlock label="Alcance Total" value="1.0M+" sub="Pessoas Únicas" icon={<Users className="w-4 h-4 text-blue-600" />} />
              <MetricBlock label="Impressões Totais" value="1.6M" sub="Visualizações" icon={<Eye className="w-4 h-4 text-slate-600" />} />
              <MetricBlock label="Cliques Totais" value="23.579" sub="Engajamento" icon={<MousePointer2 className="w-4 h-4 text-slate-600" />} />
              <MetricBlock label="Cliques Link" value="10.651" sub="Interesse Real" icon={<MousePointer2 className="w-4 h-4 text-slate-600" />} />
              <MetricBlock label="Campanhas Ativas" value="12" sub="Operação Atual" color="text-orange-600" icon={<Zap className="w-4 h-4 text-orange-600" />} />
            </div>
          </div>
        </section>

        {/* SECTION 2: PERFORMANCE ANALYSIS */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-black uppercase tracking-tight">2. Análise de Performance</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <MetricBlock label="CTR Médio" value="1,83%" sub="Benchmark: 2,5%" color="text-orange-600" icon={<Target className="w-4 h-4" />} />
              <MetricBlock label="Frequência Média" value="1,59" sub="Pessoas/Visualizações" color="text-green-600" icon={<Users className="w-4 h-4" />} />
              <MetricBlock label="CPM Médio" value="R$ 32,53" sub="Custo p/ 1000 Imp." icon={<Eye className="w-4 h-4" />} />
              <MetricBlock label="CPC Médio" value="R$ 5,85" sub="Custo p/ Clique Link" color="text-red-600" icon={<MousePointer2 className="w-4 h-4" />} />
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              <BenchmarkChart />
              <VideoFunnel />
            </div>
          </div>
        </section>

        {/* SECTION 3 & 4: TYPES & STATUS */}
        <section className="mb-14 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-black text-slate-900 mb-6 flex items-center gap-2 uppercase tracking-tight">
              <PieIcon className="w-4 h-4 text-indigo-500" /> 3. Tipos de Resultado (Mix Estratégico)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-center">
                <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Mensagens Iniciadas</p>
                <p className="text-3xl font-black text-slate-900">421</p>
                <p className="text-[9px] text-green-600 font-bold uppercase mt-1 tracking-widest">97% do Mix</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-center">
                <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Visitas Perfil</p>
                <p className="text-3xl font-black text-slate-900">7</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-center">
                <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Leads Formulário</p>
                <p className="text-3xl font-black text-slate-900">4</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-black text-slate-900 mb-6 flex items-center gap-2 uppercase tracking-tight">
              <Activity className="w-4 h-4 text-slate-500" /> 4. Status das Campanhas
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex flex-col items-center justify-center p-4 bg-red-50/50 rounded-xl border border-red-100">
                <span className="text-[10px] font-bold text-red-700 uppercase mb-1">Não Veiculando</span>
                <span className="text-3xl font-black text-red-800">545</span>
              </div>
              <div className="flex flex-col items-center justify-center p-4 bg-green-50/50 rounded-xl border border-green-100">
                <span className="text-[10px] font-bold text-green-700 uppercase mb-1">Ativo</span>
                <span className="text-3xl font-black text-green-800">12</span>
              </div>
              <div className="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] font-bold text-slate-500 uppercase mb-1">Arquivado</span>
                <span className="text-3xl font-black text-slate-900">4</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5 & 6: CAMPAIGN TABLES */}
        <section className="mb-14 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CampaignTable 
            title="5. Top 10 por Investimento" 
            subtitle="As maiores apostas da conta no período"
            icon={<DollarSign className="w-5 h-5 text-indigo-500" />} 
            data={topInvestimento} 
            type="spent"
          />
          <CampaignTable 
            title="6. Campanhas com Melhor ROI" 
            subtitle="Os maiores retornos sobre investimento (Menor CPR)"
            icon={<TrendingUp className="w-5 h-5 text-green-500" />} 
            data={melhorROI} 
            type="roi"
          />
        </section>

        {/* SECTION 7: QUALITY ANALYSIS */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-black uppercase tracking-tight">7. Análise de Qualidade (Meta Ads)</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-6 bg-white rounded-2xl border border-slate-200 text-center shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Sem Classificação</p>
              <p className="text-4xl font-black text-slate-900 leading-none">529</p>
              <p className="text-[9px] text-slate-400 mt-2 font-medium">Baixo volume ou recentes</p>
            </div>
            <div className="p-6 bg-white rounded-2xl border border-slate-200 text-center shadow-sm">
              <p className="text-[10px] font-bold text-blue-500 uppercase mb-2">Na Média</p>
              <p className="text-4xl font-black text-blue-900 leading-none">25</p>
            </div>
            <div className="p-6 bg-white rounded-2xl border border-slate-200 text-center shadow-sm border-b-4 border-b-green-500">
              <p className="text-[10px] font-bold text-green-600 uppercase mb-2">Acima da Média</p>
              <p className="text-4xl font-black text-green-700 leading-none">6</p>
            </div>
            <div className="p-6 bg-white rounded-2xl border border-slate-200 text-center shadow-sm border-b-4 border-b-red-500">
              <p className="text-[10px] font-bold text-red-600 uppercase mb-2">Abaixo da Média</p>
              <p className="text-4xl font-black text-red-900 leading-none">1</p>
              <p className="text-[9px] text-red-400 mt-2 font-bold uppercase">35% mais baixos</p>
            </div>
          </div>
        </section>

        {/* META OPTIMIZATION INSIGHT (CRITICAL) */}
        <section className="mb-14 bg-gradient-to-br from-indigo-900 to-slate-900 rounded-2xl p-10 text-white shadow-2xl border border-indigo-500/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="flex items-center gap-4 mb-8 relative z-10">
            <BrainCircuit className="w-10 h-10 text-indigo-400" />
            <div>
              <h3 className="text-3xl font-black uppercase tracking-tight leading-none">A Regra de Ouro do Algoritmo</h3>
              <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-[0.2em] mt-2">Fundamento Técnico de Otimização</p>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10">
            <div className="space-y-6">
              <p className="text-xl font-medium text-slate-200 leading-relaxed">
                Para que a IA do Meta saia da <span className="text-indigo-400 font-bold">Fase de Aprendizado</span> e otimize o CPR, é obrigatório atingir:
              </p>
              <div className="bg-white/10 border border-white/20 rounded-2xl p-8 backdrop-blur-sm">
                <div className="flex items-center gap-6">
                  <span className="text-7xl font-black text-white leading-none">50</span>
                  <div>
                    <p className="text-2xl font-black leading-tight text-indigo-400">CONVERSÕES</p>
                    <p className="text-sm text-slate-300 font-medium italic">Janela de 7 dias / Por Conjunto.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white/5 rounded-2xl p-8 border border-white/10 text-sm space-y-5 text-slate-300 backdrop-blur-sm">
              <div className="flex gap-4"><CheckCircle2 className="w-6 h-6 text-indigo-400 shrink-0" /> <span className="leading-tight"><strong>Diagnóstico:</strong> Abaixo de 50 conversões, o Meta está apenas "tentando adivinhar" quem é seu público ideal.</span></div>
              <div className="flex gap-4"><CheckCircle2 className="w-6 h-6 text-indigo-400 shrink-0" /> <span className="leading-tight"><strong>Gargalo Atual:</strong> Com 12 campanhas ativas e budget diluído, esse volume técnico é matematicamente impossível.</span></div>
              <div className="flex gap-4"><CheckCircle2 className="w-6 h-6 text-indigo-400 shrink-0" /> <span className="leading-tight"><strong>Consequência:</strong> Você paga caro e o algoritmo nunca aprende.</span></div>
            </div>
          </div>
        </section>

        {/* SECTION 8: INSIGHTS & RECOMMENDATIONS */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-black uppercase tracking-tight">8. Insights e Recomendações Estratégicas</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-green-50/50 p-8 rounded-2xl border border-green-200 shadow-sm">
              <h3 className="text-lg font-black text-green-900 mb-6 flex items-center gap-2 uppercase">
                <CheckCircle2 className="w-6 h-6 text-green-600" /> 8.1 Pontos Fortes
              </h3>
              <ul className="space-y-4 text-sm text-green-800 font-medium">
                <li className="flex gap-3">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-green-600 shrink-0" />
                  <span><strong>Penetração de Mercado:</strong> Mais de 1M de alcance demonstra excelente presença de marca.</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-green-600 shrink-0" />
                  <span><strong>Retenção Intermediária:</strong> 54% de retenção aos 50% prova que o início do criativo é bom.</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-green-600 shrink-0" />
                  <span><strong>Estratégia de ROI:</strong> Identificamos campanhas com CPR abaixo de R$ 2,00 (Ouro da conta).</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-red-50/50 p-8 rounded-2xl border border-red-200 shadow-sm">
              <h3 className="text-lg font-black text-red-900 mb-6 flex items-center gap-2 uppercase">
                <AlertTriangle className="w-6 h-6 text-red-600" /> 8.2 Pontos de Atenção
              </h3>
              <ul className="space-y-4 text-sm text-red-800 font-medium">
                <li className="flex gap-3">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-red-600 shrink-0" />
                  <span><strong>Abandono de Vídeo:</strong> Apenas 19% assistem tudo. O conteúdo perde força após 5 segundos.</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-red-600 shrink-0" />
                  <span><strong>Inatividade Crônica:</strong> 545 campanhas pausadas indicam excesso de dispersão histórica.</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-red-600 shrink-0" />
                  <span><strong>Eficiência de Custo:</strong> CPR médio de R$ 29 é alto para a escala da conta.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm border-l-8 border-l-indigo-600">
            <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2 uppercase">
              <LayoutGrid className="w-6 h-6 text-indigo-600" /> 8.3 Recomendações Táticas (M one)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'FOCO EM ROI', text: 'Alocar budget das campanhas de R$ 29+ para as que entregam abaixo de R$ 5,00.' },
                { title: 'VÍDEO 15s', text: 'Criar vídeos curtos com gancho fortíssimo de 3s para subir retenção de 19% para 40%.' },
                { title: 'CONSOLIDAÇÃO', text: 'Reduzir de 12 para no máximo 6 campanhas ativas para forçar a regra das 50 conversões.' },
                { title: 'REMARKETING', text: 'Temos 1M de alcance acumulado. Hora de rodar anúncios específicos para quem já viu o imóvel.' },
                { title: 'MIX DE OBJETIVOS', text: 'Testar formulários nativos do Meta para comparar qualidade vs. WhatsApp direto.' },
              ].map((rec, i) => (
                <div key={i} className="space-y-2">
                  <h4 className="text-xs font-black text-indigo-600 uppercase tracking-widest">{rec.title}</h4>
                  <p className="text-sm text-slate-600 font-medium leading-relaxed">{rec.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 9: CONCLUSION */}
        <div className="mt-20 bg-white rounded-2xl p-12 border border-slate-200 shadow-sm text-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
          <div className="inline-flex items-center justify-center p-4 bg-red-100 rounded-2xl mb-8">
            <Zap className="w-12 h-12 text-red-600" />
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-8 uppercase tracking-tighter">9. Conclusão do Especialista</h2>
          <div className="max-w-4xl mx-auto space-y-6">
            <p className="text-xl text-slate-600 leading-relaxed font-medium">
              A conta <span className="text-slate-900 font-black">M one</span> apresenta um investimento robusto e alcance expressivo. 
              Enquanto o ROI de campanhas isoladas é fenomenal (CPR R$ 1,38), o custo médio geral de <span className="text-red-600 font-black">R$ 29,65</span> indica um desperdício estrutural evitável.
            </p>
            <p className="text-lg text-slate-500 leading-relaxed italic">
              "O caminho para o lucro não é investir mais, mas sim investir melhor. 
              A consolidação estratégica e a renovação criativa baseada em dados de retenção podem reduzir o custo por lead em até 60% nos próximos 30 dias."
            </p>
          </div>
        </div>

      </main>
    </div>
  );
};

export default App;
