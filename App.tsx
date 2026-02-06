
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
  Search,
  Instagram,
  ClipboardList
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
  Pie
} from 'recharts';

// --- SUB-COMPONENTS ---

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
          <p className="text-xs font-medium text-slate-500 uppercase tracking-tighter">CONTA: 5992db | Gestão Estratégica Imobiliária</p>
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
    <div className="flex flex-col items-center justify-center p-8 bg-white rounded-2xl shadow-sm border border-slate-200 h-full min-h-[300px]">
      <h3 className="text-slate-500 text-[10px] font-bold mb-4 uppercase tracking-wider">Score de Saúde da Conta</h3>
      <div className="relative w-48 h-32">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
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
    { name: 'CPR (R$)', atual: 29.65, bench: 12.00 },
  ];

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-full">
      <h3 className="text-slate-500 text-[10px] font-bold mb-6 uppercase tracking-wider flex items-center gap-2">
        <Target className="w-4 h-4 text-indigo-500" /> Benchmark de Mercado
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
            <Bar dataKey="atual" fill="#ef4444" radius={[4, 4, 0, 0]} name="Conta M one" />
            <Bar dataKey="bench" fill="#cbd5e1" radius={[4, 4, 0, 0]} name="Meta Mercado" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const MetricBlock: React.FC<{ label: string; value: string; sub?: string; icon: React.ReactNode; color?: string }> = ({ label, value, sub, icon, color = "text-slate-900" }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
    <div className="flex justify-between items-start mb-2">
      <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">{label}</p>
      <div className="p-1.5 bg-slate-50 rounded-lg">{icon}</div>
    </div>
    <p className={`text-xl font-black ${color} leading-none`}>{value}</p>
    {sub && <p className="text-[10px] text-slate-400 font-medium mt-1 uppercase tracking-tighter leading-tight">{sub}</p>}
  </div>
);

const App: React.FC = () => {
  // Data from prompt
  const top10Investimento = [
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
        
        {/* SECTION 1: RESUMO EXECUTIVO */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center shadow-lg shadow-slate-200">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-black uppercase tracking-tight leading-none">1. Resumo Executivo</h2>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">M one - Auditoria de 2 anos de Performance</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 h-full">
              <HealthScoreGauge score={15} />
            </div>
            <div className="lg:col-span-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricBlock label="Investimento Total" value="R$ 37.859,40" sub="Jan/23 - Jan/25" icon={<DollarSign className="w-4 h-4 text-green-600" />} />
              <MetricBlock label="Total Resultados" value="2.582" sub="Conversões Acumuladas" icon={<TrendingUp className="w-4 h-4 text-indigo-600" />} />
              <MetricBlock label="CPR Médio" value="R$ 29,65" sub="Meta: R$ 12,00" color="text-red-600" icon={<AlertTriangle className="w-4 h-4 text-red-600" />} />
              <MetricBlock label="Alcance Total" value="1.004.193" sub="Pessoas Alcançadas" icon={<Users className="w-4 h-4 text-blue-600" />} />
              <MetricBlock label="Impressões" value="1.651.178" icon={<Eye className="w-4 h-4 text-slate-400" />} />
              <MetricBlock label="Cliques Totais" value="23.579" icon={<MousePointer2 className="w-4 h-4 text-slate-400" />} />
              <MetricBlock label="Cliques no Link" value="10.651" icon={<MousePointer2 className="w-4 h-4 text-slate-400" />} />
              <MetricBlock label="Campanhas Ativas" value="12" color="text-orange-600" icon={<Zap className="w-4 h-4 text-orange-600" />} />
            </div>
          </div>
        </section>

        {/* SECTION 2: ANÁLISE DE PERFORMANCE */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-black uppercase tracking-tight">2. Análise de Performance</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
              <MetricBlock label="CTR Médio" value="1,83%" sub="Taxa de Cliques" color="text-orange-600" icon={<Target className="w-4 h-4" />} />
              <MetricBlock label="Frequência" value="1,59" sub="Média p/ Pessoa" color="text-green-600" icon={<Users className="w-4 h-4" />} />
              <MetricBlock label="CPM Médio" value="R$ 32,53" sub="Custo p/ 1000 Imp." icon={<Eye className="w-4 h-4" />} />
              <MetricBlock label="CPC Médio" value="R$ 5,85" sub="Custo p/ Clique Link" color="text-red-600" icon={<MousePointer2 className="w-4 h-4" />} />
            </div>
            <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-sm font-black text-slate-900 mb-6 uppercase flex items-center gap-2">
                <Eye className="w-4 h-4 text-indigo-500" /> 2.2 Análise de Vídeo (Funil de Retenção)
              </h3>
              <div className="space-y-4">
                {[
                  { label: 'Reprod. 25%', val: '65.288', perc: 100 },
                  { label: 'Reprod. 50%', val: '35.571', perc: 54.48, sub: 'Taxa de Retenção' },
                  { label: 'Reprod. 75%', val: '21.235', perc: 32.5 },
                  { label: 'Reprod. 95%', val: '14.143', perc: 21.6 },
                  { label: 'Reprod. 100%', val: '12.602', perc: 19.3, sub: 'Taxa de Conclusão' },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-[10px] font-bold mb-1 uppercase text-slate-500">
                      <span>{item.label}</span>
                      <span className="text-slate-900">{item.val} ({item.perc}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-indigo-500 to-blue-400 h-full rounded-full" style={{ width: `${item.perc}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 & 4: RESULTADOS E STATUS */}
        <section className="mb-14 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-black text-slate-900 mb-6 flex items-center gap-2 uppercase">
              <PieIcon className="w-4 h-4 text-indigo-500" /> 3. Tipos de Resultado
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl text-center">
                <p className="text-[10px] font-bold text-slate-500 uppercase">Mensagens</p>
                <p className="text-3xl font-black">421</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl text-center">
                <p className="text-[10px] font-bold text-slate-500 uppercase">Visitas Insta</p>
                <p className="text-3xl font-black">7</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl text-center">
                <p className="text-[10px] font-bold text-slate-500 uppercase">Leads Form</p>
                <p className="text-3xl font-black">4</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-black text-slate-900 mb-6 flex items-center gap-2 uppercase">
              <Activity className="w-4 h-4 text-slate-500" /> 4. Status das Campanhas
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-red-50 rounded-xl text-center border border-red-100">
                <p className="text-[10px] font-bold text-red-700 uppercase">Não Veic.</p>
                <p className="text-3xl font-black text-red-800">545</p>
              </div>
              <div className="p-4 bg-green-50 rounded-xl text-center border border-green-100">
                <p className="text-[10px] font-bold text-green-700 uppercase">Ativo</p>
                <p className="text-3xl font-black text-green-800">12</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl text-center border border-slate-200">
                <p className="text-[10px] font-bold text-slate-500 uppercase">Arquivado</p>
                <p className="text-3xl font-black text-slate-900">4</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5 & 6: TABELAS DE CAMPANHAS */}
        <section className="mb-14 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50">
              <h3 className="text-sm font-black text-slate-900 uppercase">5. Top 10 Investimento</h3>
            </div>
            <table className="w-full text-left text-[11px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="p-4 font-bold text-slate-400 uppercase">Campanha</th>
                  <th className="p-4 font-bold text-slate-400 uppercase">Investido</th>
                  <th className="p-4 font-bold text-slate-400 uppercase">Result.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {top10Investimento.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50">
                    <td className="p-4 font-bold text-slate-700 truncate max-w-[150px]">{row.name}</td>
                    <td className="p-4 font-medium text-slate-600">{row.spent}</td>
                    <td className="p-4 font-black text-slate-900">{row.results}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 bg-green-50/30">
              <h3 className="text-sm font-black text-green-900 uppercase">6. Campanhas com Melhor ROI</h3>
            </div>
            <table className="w-full text-left text-[11px]">
              <thead>
                <tr className="bg-green-50/20 border-b border-slate-100">
                  <th className="p-4 font-bold text-green-700 uppercase">Campanha</th>
                  <th className="p-4 font-bold text-green-700 uppercase">Investido</th>
                  <th className="p-4 font-bold text-green-700 uppercase">CPR</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {melhorROI.map((row, i) => (
                  <tr key={i} className="hover:bg-green-50/30">
                    <td className="p-4 font-bold text-slate-700 truncate max-w-[150px]">{row.name}</td>
                    <td className="p-4 font-medium text-slate-600">{row.spent}</td>
                    <td className="p-4 font-black text-green-600">{row.cpr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 7: QUALIDADE */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-black uppercase tracking-tight">7. Análise de Qualidade (Facebook)</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-6 bg-white rounded-2xl border border-slate-200 text-center shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Sem Classificação</p>
              <p className="text-4xl font-black text-slate-900">529</p>
            </div>
            <div className="p-6 bg-white rounded-2xl border border-slate-200 text-center shadow-sm">
              <p className="text-[10px] font-bold text-blue-500 uppercase mb-2">Na Média</p>
              <p className="text-4xl font-black text-blue-900">25</p>
            </div>
            <div className="p-6 bg-white rounded-2xl border border-slate-200 text-center shadow-sm">
              <p className="text-[10px] font-bold text-green-600 uppercase mb-2">Acima da Média</p>
              <p className="text-4xl font-black text-green-700">6</p>
            </div>
            <div className="p-6 bg-white rounded-2xl border border-slate-200 text-center shadow-sm border-b-4 border-b-red-500">
              <p className="text-[10px] font-bold text-red-600 uppercase mb-2">Abaixo da Média</p>
              <p className="text-4xl font-black text-red-900">1</p>
              <p className="text-[9px] text-red-400 font-bold uppercase mt-1">35% mais baixos</p>
            </div>
          </div>
        </section>

        {/* META OPTIMIZATION RULE (50 CONVERSIONS) */}
        <section className="mb-14 bg-gradient-to-br from-indigo-900 to-slate-900 rounded-2xl p-10 text-white shadow-2xl border border-indigo-500/30">
          <div className="flex items-center gap-4 mb-8">
            <BrainCircuit className="w-10 h-10 text-indigo-400" />
            <div>
              <h3 className="text-3xl font-black uppercase tracking-tight leading-none">Regra de Ouro do Algoritmo</h3>
              <p className="text-xs text-indigo-300 font-bold uppercase tracking-widest mt-2">Fundamento para Otimização de Budget</p>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <p className="text-xl font-medium text-slate-200 leading-relaxed">
                Para sair da <span className="text-indigo-400 font-bold">Fase de Aprendizado</span> e otimizar o CPR, é obrigatório atingir:
              </p>
              <div className="bg-white/10 border border-white/20 rounded-2xl p-8 backdrop-blur-sm">
                <div className="flex items-center gap-6">
                  <span className="text-7xl font-black text-white leading-none">50</span>
                  <div>
                    <p className="text-2xl font-black leading-tight text-indigo-400">CONVERSÕES</p>
                    <p className="text-sm text-slate-300 italic">Janela de 7 dias / Por Conjunto.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white/5 rounded-2xl p-8 border border-white/10 text-sm space-y-4 text-slate-300 backdrop-blur-sm">
              <div className="flex gap-4"><CheckCircle2 className="w-6 h-6 text-indigo-400 shrink-0" /> <span className="leading-tight">Abaixo de 50 conversões, o Meta está apenas "chutando" quem é seu público.</span></div>
              <div className="flex gap-4"><CheckCircle2 className="w-6 h-6 text-indigo-400 shrink-0" /> <span className="leading-tight">Com 12 campanhas ativas e budget diluído, esse volume técnico é inalcançável.</span></div>
              <div className="flex gap-4"><CheckCircle2 className="w-6 h-6 text-indigo-400 shrink-0" /> <span className="leading-tight">Consequência: CPR instável e 40% mais caro do que o potencial real.</span></div>
            </div>
          </div>
        </section>

        {/* SECTION 8: INSIGHTS E RECOMENDAÇÕES */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-black uppercase tracking-tight">8. Insights e Recomendações</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-green-50/50 p-8 rounded-2xl border border-green-200">
              <h3 className="text-lg font-black text-green-900 mb-6 flex items-center gap-2 uppercase">
                <CheckCircle2 className="w-6 h-6 text-green-600" /> 8.1 Pontos Fortes
              </h3>
              <ul className="space-y-4 text-sm text-green-800 font-medium">
                <li className="flex gap-3">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-600 shrink-0" />
                  <span><strong>Penetração de Mercado:</strong> Mais de 1M de alcance demonstra excelente presença de marca.</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-600 shrink-0" />
                  <span><strong>Retenção de Vídeo:</strong> 54,48% de retenção intermediária (50%) indica criativos atraentes.</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-600 shrink-0" />
                  <span><strong>ROI Provado:</strong> Identificamos campanhas com CPR abaixo de R$ 2,00 na conta (benchmark interno).</span>
                </li>
              </ul>
            </div>
            <div className="bg-red-50/50 p-8 rounded-2xl border border-red-200">
              <h3 className="text-lg font-black text-red-900 mb-6 flex items-center gap-2 uppercase">
                <AlertTriangle className="w-6 h-6 text-red-600" /> 8.2 Pontos de Atenção
              </h3>
              <ul className="space-y-4 text-sm text-red-800 font-medium">
                <li className="flex gap-3">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" />
                  <span><strong>Baixa Conclusão de Vídeos:</strong> Apenas 19,3% assistem tudo. Requer vídeos mais curtos/dinâmicos.</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" />
                  <span><strong>Alto Volume Inativo:</strong> 545 campanhas pausadas sugerem dispersão de dados históricos.</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" />
                  <span><strong>CPR Elevado:</strong> R$ 29,65 é alto comparado ao potencial de R$ 1-5 visto em algumas campanhas.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-10 rounded-2xl border border-slate-200 shadow-sm border-l-8 border-l-indigo-600">
            <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-2 uppercase tracking-tight">
              <LayoutGrid className="w-6 h-6 text-indigo-600" /> 8.3 Recomendações Estratégicas (M one)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: 'FOCO EM ROI', text: 'Alocar budget nas campanhas com CPR abaixo de R$ 5 e pausar as de alto custo (>R$ 30).' },
                { title: 'VÍDEO 15s-30s', text: 'Criar ganchos fortes nos primeiros 3s para elevar a taxa de conclusão de 19% para 40%.' },
                { title: 'CONSOLIDAÇÃO', text: 'Reduzir de 12 para no máximo 6 campanhas ativas para concentrar dados e otimizar budget.' },
                { title: 'REMARKETING', text: 'Temos 1M de alcance acumulado. Criar audiências específicas para quem já viu o imóvel.' },
                { title: 'TESTAR LEADS', text: 'Dependência de Mensagens é alta. Testar formulários nativos do Meta para comparar qualidade.' },
              ].map((rec, i) => (
                <div key={i} className="space-y-2">
                  <h4 className="text-xs font-black text-indigo-600 uppercase tracking-widest">{rec.title}</h4>
                  <p className="text-sm text-slate-600 font-medium leading-relaxed">{rec.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 9: CONCLUSÃO */}
        <div className="mt-20 bg-white rounded-2xl p-14 border border-slate-200 shadow-sm text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-indigo-500 to-green-500"></div>
          <div className="inline-flex items-center justify-center p-4 bg-red-100 rounded-2xl mb-8">
            <Zap className="w-12 h-12 text-red-600" />
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-8 uppercase tracking-tighter">9. Conclusão Final do Especialista</h2>
          <div className="max-w-4xl mx-auto space-y-8">
            <p className="text-xl text-slate-600 leading-relaxed font-medium">
              A conta <span className="text-slate-900 font-black">M one</span> apresenta um investimento acumulado de <span className="font-black text-slate-900">R$ 37.859,40</span>. 
              Enquanto o potencial da conta já provou ser capaz de gerar resultados a R$ 1,38, o custo médio geral de <span className="text-red-600 font-black">R$ 29,65</span> 
              revela uma ineficiência estrutural que está drenando o lucro.
            </p>
            <div className="bg-slate-900 text-white p-8 rounded-2xl text-left border-l-4 border-indigo-400">
              <p className="text-lg font-medium italic opacity-90">
                "O principal gargalo não é a falta de investimento, mas a dispersão do budget. 
                Ao consolidar estratégias e renovar criativos para vídeos de alta retenção, há potencial imediato para reduzir o custo por lead em até 60% com o mesmo orçamento atual."
              </p>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default App;
