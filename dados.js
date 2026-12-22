// Dados do portfólio. Para acrescentar um projeto, ferramenta ou
// certificado, é só mexer aqui: o HTML é montado a partir destas listas.

const LINKEDIN = 'https://www.linkedin.com/in/miguel-amaral-41a51b284/';
const GITHUB = 'https://github.com/amaral-code/';
const EMAIL = 'miguel.amaral072@gmail.com';

// Ferramentas: [glifo, nome, estilo do glifo]. A categoria aparece como
// rótulo vermelho no primeiro item de cada grupo.
// Ícone: 'dv:' é do Devicon, 'si:' do Simple Icons, o resto é desenho
// próprio (ICONES) para o que não existe nesses bancos.
const FERRAMENTAS = [
  ['Análise de dados', [['svg:sql', 'SQL'], ['dv:python/python-original', 'Python'], ['dv:pandas/pandas-original', 'pandas'], ['dv:numpy/numpy-original', 'NumPy'], ['dv:jupyter/jupyter-original', 'Jupyter'], ['svg:excel', 'Excel']]],
  ['BI e visualização', [['svg:powerbi', 'Power BI'], ['svg:dax', 'DAX'], ['svg:tableau', 'Tableau'], ['dv:matplotlib/matplotlib-original', 'Matplotlib']]],
  ['Ciência de dados e ML', [['dv:scikitlearn/scikitlearn-original', 'scikit-learn'], ['svg:xgboost', 'XGBoost'], ['si:mlflow', 'MLflow']]],
  ['CRM e Salesforce', [['dv:salesforce/salesforce-original', 'Salesforce'], ['svg:apex', 'Apex'], ['svg:soql', 'SOQL']]],
  ['Engenharia de dados', [['dv:postgresql/postgresql-original', 'PostgreSQL'], ['si:googlebigquery', 'BigQuery'], ['svg:dbt', 'dbt'], ['dv:apacheairflow/apacheairflow-original', 'Airflow'], ['dv:apachespark/apachespark-original', 'PySpark']]],
  ['Nuvem e entrega', [['dv:amazonwebservices/amazonwebservices-original-wordmark', 'AWS'], ['dv:docker/docker-original', 'Docker'], ['dv:git/git-original', 'Git']]],
];

const ICONES = {
  sql: '<path d="M9 11v26c0 2.8 6.7 5 15 5s15-2.2 15-5V11" fill="#2f6fb3"/><path d="M9 20c0 2.8 6.7 5 15 5s15-2.2 15-5M9 29c0 2.8 6.7 5 15 5s15-2.2 15-5" fill="none" stroke="#9cc3f2" stroke-width="1.6"/><ellipse cx="24" cy="11" rx="15" ry="5" fill="#6aa7ee"/>',
  excel: '<rect x="17" y="7" width="25" height="34" rx="3" fill="#33C481"/><path d="M30 7h9a3 3 0 0 1 3 3v31H30z" fill="#21A366"/><rect x="6" y="13" width="22" height="22" rx="3" fill="#107C41"/><path d="M11 18h3.4l2.8 4 2.8-4h3.4l-4.5 6 4.5 6H20l-2.8-4-2.8 4H11l4.5-6z" fill="#fff"/>',
  powerbi: '<rect x="29" y="6" width="9" height="36" rx="2.5" fill="#E6AD10"/><rect x="19.5" y="15" width="9" height="27" rx="2.5" fill="#F2C811"/><rect x="10" y="24" width="9" height="18" rx="2.5" fill="#F8DA59"/>',
  dax: '<rect x="5" y="12" width="38" height="24" rx="5" fill="#F2C811"/><text x="24" y="28.5" font-family="JetBrains Mono,monospace" font-weight="700" text-anchor="middle" font-size="12.5" fill="#1d1d1b">DAX</text>',
  tableau: '<path d="M22.3 13h3.4v9.3h9.3v3.4h-9.3v9.3h-3.4v-9.3h-9.3v-3.4h9.3z" fill="#E97627"/><path d="M22.9 1.5h2.2v4.4h4.4v2.2h-4.4v4.4h-2.2v-4.4h-4.4v-2.2h4.4z" fill="#C72037"/><path d="M22.9 35.5h2.2v4.4h4.4v2.2h-4.4v4.4h-2.2v-4.4h-4.4v-2.2h4.4z" fill="#5B6591"/><path d="M5.9 18.5h2.2v4.4h4.4v2.2h-4.4v4.4h-2.2v-4.4h-4.4v-2.2h4.4z" fill="#59879B"/><path d="M39.9 18.5h2.2v4.4h4.4v2.2h-4.4v4.4h-2.2v-4.4h-4.4v-2.2h4.4z" fill="#0F9CD2"/><path d="M11.2 8.4h1.6v2.8h2.8v1.6h-2.8v2.8h-1.6v-2.8h-2.8v-1.6h2.8z" fill="#EB912B"/><path d="M35.2 8.4h1.6v2.8h2.8v1.6h-2.8v2.8h-1.6v-2.8h-2.8v-1.6h2.8z" fill="#EB912B"/><path d="M11.2 32.4h1.6v2.8h2.8v1.6h-2.8v2.8h-1.6v-2.8h-2.8v-1.6h2.8z" fill="#EB912B"/><path d="M35.2 32.4h1.6v2.8h2.8v1.6h-2.8v2.8h-1.6v-2.8h-2.8v-1.6h2.8z" fill="#EB912B"/>',
  xgboost: '<text x="24" y="27" text-anchor="middle" font-family="Inter Tight,sans-serif" font-weight="800" font-size="17" fill="#189FDD">XGB</text><text x="24" y="37" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="6.5" letter-spacing="1.5" fill="#55575c">BOOST</text>',
  dbt: '<text x="24" y="31" text-anchor="middle" font-family="Inter Tight,sans-serif" font-weight="800" font-size="21" fill="#FF694B">dbt</text>',
  apex: '<rect x="5" y="12" width="38" height="24" rx="5" fill="#0176D3"/><text x="24" y="28.5" font-family="JetBrains Mono,monospace" font-weight="700" text-anchor="middle" font-size="12" fill="#fff">Apex</text>',
  soql: '<rect x="5" y="12" width="38" height="24" rx="5" fill="#032D60"/><text x="24" y="28.5" font-family="JetBrains Mono,monospace" font-weight="700" text-anchor="middle" font-size="12" fill="#fff">SOQL</text>',
};

const MARQUEE = ['Análise de dados', 'SQL', 'Python', 'Estatística', 'Machine learning', 'Power BI', 'Tableau', 'Salesforce', 'CRM', 'NLP', 'Engenharia de dados'];

// O que eu sei fazer: [área, [técnica, projeto que prova, repositório]].
const COMPETENCIAS = [
  ['Análise de dados', [
    ['SQL avançado: CTE recursiva, window functions, LATERAL', 'Cartão corporativo', 'gastos-publicos-sql'],
    ['Coortes, retenção, LTV e segmentação RFM', 'Coortes, LTV e RFM', 'customer-cohorts-rfm'],
    ['Teste A/B: tamanho de amostra, intervalo de confiança', 'Teste A/B de campanha', 'ab-testing-campaigns'],
    ['Detecção de anomalia: Lei de Benford, desvio robusto', 'Cartão corporativo', 'gastos-publicos-sql'],
    ['Atribuição de marketing: Markov e Shapley', 'Atribuição multi-touch', 'marketing-attribution'],
    ['KPIs de SaaS: MRR, NRR, churn, CAC e LTV', 'SQL para RevOps', 'sql-revops-analytics'],
  ]],
  ['Ciência de dados e ML', [
    ['Classificação com validação sem vazamento', 'Previsão de churn', 'churn-prediction'],
    ['Explicação de modelo com SHAP', 'Lead scoring', 'lead-scoring-ml'],
    ['Séries temporais com backtest no tempo', 'Previsão de receita', 'sales-forecasting'],
    ['Inferência causal e uplift (T e X-learner)', 'Uplift de campanha', 'uplift-modeling-campaigns'],
    ['Modelo em produção: API, Docker, MLflow e drift', 'Lead scoring em produção', 'mlops-lead-scoring-aws'],
    ['Sistemas de recomendação', 'Cross-sell', 'cross-sell-recommender'],
  ]],
  ['CRM e Salesforce', [
    ['Modelagem de objetos, regras de validação e Flows', 'CRM de vendas B2B', 'crm-sales-cloud-b2b'],
    ['Migração de dados com deduplicação e Bulk API 2.0', 'Migração para o Salesforce', 'crm-data-migration'],
    ['Segurança: OWD, papéis, perfis e SLA no Service Cloud', 'Service Cloud e segurança', 'crm-service-cloud-security'],
    ['Apex e LWC com 99% de cobertura de testes', 'Insights de lead', 'crm-lwc-apex-lead-insights'],
    ['Integração Salesforce e AWS por eventos (CDC)', 'Eventos em tempo real', 'realtime-crm-events-aws'],
    ['Análise de desconto e aprovação no CPQ', 'CPQ e desconto', 'cpq-pricing-analytics'],
  ]],
  ['IA aplicada', [
    ['NLP em português: sentimento e temas', 'Voz do cliente', 'customer-voice-nlp'],
    ['Busca híbrida: BM25 com embeddings', 'Assistente RAG de vendas', 'rag-sales-knowledge'],
    ['Avaliação de IA com casos de teste medidos', 'Assistente no Salesforce', 'ai-sales-assistant'],
    ['Proteção de dado pessoal antes de chamar o modelo', 'Assistente no Salesforce', 'ai-sales-assistant'],
    ['IA num produto real, com moderação e limite de tempo', 'Mentor Noturno', 'mentor-app'],
  ]],
];

// Áreas dos projetos, na ordem dos filtros.
const AREAS = {
  sql: 'SQL e análise',
  eng: 'Engenharia de dados',
  ml: 'ML e IA',
  crm: 'CRM e Salesforce',
  bi: 'BI e painéis',
  prod: 'Produtos e hackathons',
};

// Projetos: [nome, área, rótulo, entrega, link, destaque, tags].
// Os destaques aparecem primeiro e no filtro "Destaques".
// Um oitavo item, opcional, é o painel publicado: P(repo).
const R = (repo) => GITHUB + repo;
const P = (repo) => `https://amaral-code.github.io/${repo}/`;
const PROJETOS = [
  ['Quanta energia comprar para amanhã?', 'ml', 'Energia · previsão diária', 'Erra 2,2% para o dia seguinte; repetir a semana anterior erra 4,7% e a programação do ONS, 3,2%', R('power-load-forecast'), 1, 'LightGBM · MLflow · GitHub Actions', P('power-load-forecast')],
  ['Emprego e salário em tecnologia', 'sql', 'Trabalho · SQL', '434 milhões de registros oficiais: o mesmo perfil de desenvolvedor ganha 22% menos em Pernambuco que em São Paulo', R('tech-jobs-brazil'), 1, 'DuckDB · Parquet · custo por consulta', P('tech-jobs-brazil')],
  ['Quem vai pedir demissão?', 'ml', 'Pessoas · machine learning', '772 mil registros reais: os 10% com maior risco concentram 23% dos pedidos; sexo e raça quase não mudam o acerto', R('attrition-modeling'), 1, 'LightGBM · XGBoost · validação cruzada', P('attrition-modeling')],
  ['Onde o ônibus fica preso', 'eng', 'Mobilidade · tempo real', 'Posição de cada ônibus do BRT do Rio por minuto: cinco trechos seguram 26 dos 362 ônibus no pico da tarde, e os dois piores são os mesmos o dia todo', R('bus-speed-monitor'), 1, 'asyncio · GeoPandas · GitHub Actions', P('bus-speed-monitor')],
  ['Preço dos combustíveis toda semana', 'eng', 'Combustíveis · pipeline', 'A alta da gasolina chega ao posto em 81 centavos por real; a queda, em 29. A rotina roda sozinha e se testa', R('fuel-price-pipeline'), 1, 'dbt · DuckDB · GitHub Actions', P('fuel-price-pipeline')],
  ['Atraso custa duas estrelas', 'sql', 'E-commerce · SQL', 'Pedido atrasado perde 1,98 estrela. Prazo por rota em quatro estados evita 749 atrasos', R('olist-late-delivery'), 1, 'SQL · regressão · simulação', P('olist-late-delivery')],
  ['Radar de juros, inflação e crédito', 'eng', 'Economia · painel diário', 'O Focus erra a inflação de 12 meses em 1,8 ponto. O painel se atualiza sozinho todo dia útil', R('macro-credit-monitor'), 1, 'API do Banco Central · testes de dados', P('macro-credit-monitor')],
  ['Mercado de seguros', 'bi', 'Seguros · Excel e Power BI', 'Mapfre tem o menor sinistro em auto entre as seis maiores e perde mercado: reduzir a comissão vale R$ 156 mi', R('insurance-market-br'), 1, 'Excel · Power BI · SUSEP', P('insurance-market-br')],
  ['Reclamações que não se resolvem', 'ml', 'Atendimento · risco', '7,9 milhões de reclamações: três problemas concentram 23% dos casos sem solução', R('consumer-complaints-risk'), 1, 'LightGBM · tabela de risco para CRM', P('consumer-complaints-risk')],
  ['Inflação na prateleira', 'sql', 'Varejo · preços', 'Café subiu 39 pontos acima da inflação e sabão em pó ficou 18 abaixo: onde segurar e onde recuperar preço', R('shelf-inflation'), 1, 'IBGE · elasticidade · sazonalidade', P('shelf-inflation')],
  ['Energia jogada fora', 'sql', 'Energia · SQL e otimização', '21,6% da energia eólica e solar foi cortada em 2026. Uma bateria que a aproveite se paga até R$ 269 por kWh', R('cortes-energia-ons'), 1, 'DuckDB · programação linear · 11,4 milhões de linhas'],
  ['Calote novo ou antigo?', 'sql', 'Crédito · SQL', '14,3 milhões de linhas do Banco Central: em 2026 a alta virou calote novo, R$ 47 bi contra R$ 24 bi do antigo', R('credito-inadimplencia-scr'), 1, 'DuckDB · decomposição LMDI · teste no passado'],
  ['Conexão perdida', 'sql', 'Aviação · SQL', '3,8 milhões de voos da ANAC: mínimo de conexão por aeroporto e período perde de 3,7% a 6,5% menos que 60 minutos fixos', R('atrasos-voos-anac'), 1, 'DuckDB · junção por intervalo · bootstrap'],
  ['Aviso antes da recuperação judicial', 'sql', 'Risco · SQL', '7,6 mil balanços da CVM: com alerta do auditor e prejuízo alto, 13% pedem recuperação em um ano; sem os dois, menos de 0,5%', R('balancos-recuperacao-cvm'), 1, 'DuckDB · balanços · perda esperada'],
  ['Rede de postos para frotas', 'sql', 'Frotas · SQL', '2,5 milhões de preços da ANP: escolher pela média de 13 semanas economiza 20 centavos por litro de diesel', R('rede-postos-combustivel'), 1, 'DuckDB · séries de preço · regra testada no futuro'],
  ['Cartão corporativo do governo', 'sql', 'Setor público · SQL', '441 mil transações viram fila de auditoria: limite legal, Lei de Benford e desvio robusto', R('gastos-publicos-sql'), 1, 'PostgreSQL · CTE recursiva · pytest'],
  ['Safra x clima', 'sql', 'Agro · SQL', '17 anos do IBGE contra 940 mil dias do INMET. A seca de 2022 custou 16,1 milhões de toneladas de soja', R('safra-clima-sql'), 1, 'Gaps and islands · haversine · views materializadas'],
  ['Funil e atribuição no GA4', 'sql', 'Marketing · BigQuery', 'Seis modelos de atribuição: tirando a própria loja do crédito, a busca orgânica sobe de 33% para 41,9%', R('funil-atribuicao-sql'), 1, 'BigQuery · PostgreSQL · LATERAL'],
  ['Comex Stat incremental', 'sql', 'Comércio exterior · SQL', '11,8 milhões de linhas com histórico de cada número (SCD2) e MERGE por partição', R('comex-incremental-sql'), 1, 'SCD2 · MERGE · particionamento'],
  ['Migração para o Salesforce', 'crm', 'CRM · Python', '14.320 registros carregados e 639 duplicatas achadas com precisão e recall de 100%', R('crm-data-migration'), 1, 'Bulk API 2.0 · pandas · deduplicação'],
  ['Lead scoring em produção', 'ml', 'ML · AWS', 'AUC de 0,716; ligar para os 20% de maior score alcança 41,5% das conversões. API na Lambda', R('mlops-lead-scoring-aws'), 1, 'FastAPI · Docker · MLflow · drift'],
  ['Painel de RevOps', 'bi', 'SaaS · Power BI', 'MRR, churn, LTV, CAC e acurácia do forecast: 458 de 458 números iguais ao recálculo em pandas', R('powerbi-revops-kpis'), 1, 'DAX · Power Query · TMDL'],
  ['Data warehouse com dbt', 'eng', 'Engenharia · dbt', '16 modelos, 93 testes de dados e 15 de 15 defeitos plantados barrados', R('dbt-novatech-warehouse'), 1, 'dbt · esquema estrela · contratos'],
  ['Mentor Noturno', 'prod', 'Produto · IA na educação', 'Campeão do Hackathon Gemini: plataforma de estudos que mede a sobrecarga e adapta o plano. Web e app mobile', 'https://mentor-app-kappa.vercel.app', 1, 'TypeScript · PostgreSQL · RLS · 1.022 testes'],
  ['Armstrong Maps', 'prod', 'NASA Space Apps', 'Rota desenhada em Marte vira veredito: seguir, cautela ou não ir. Campeão local e Global Nominee', 'https://www.armstrongmaps.us', 1, 'React Native · three.js · APIs da NASA'],

  ['SQL para RevOps', 'sql', 'SaaS · SQL', '27 perguntas de negócio em SQL: funil, NRR de 89,2%, coortes, churn e CAC, com limpeza de dados', R('sql-revops-analytics'), 0, 'PostgreSQL · Supabase · window functions'],
  ['Coortes, LTV e RFM', 'sql', 'Clientes · SQL e pandas', 'Retenção por coorte, LTV pela curva e RFM, com a lista de 562 clientes em risco pronta para o CRM', R('customer-cohorts-rfm'), 0, 'SQLite · pandas · segmentação'],
  ['Teste A/B de campanha', 'sql', 'Marketing · estatística', 'Tamanho de amostra, intervalo de confiança e o custo de espiar o resultado, medido em 20.000 simulações', R('ab-testing-campaigns'), 0, 'Teste de hipótese · simulação'],
  ['Atribuição multi-touch', 'sql', 'Marketing · DuckDB', 'Primeiro, último e linear em SQL contra Markov e Shapley, medidos contra uma verdade plantada', R('marketing-attribution'), 0, 'DuckDB · Markov · Shapley'],
  ['SQL com dados do Kaggle', 'sql', 'E-commerce · SQL', 'Olist, Online Retail II e Netflix em PostgreSQL 16', R('portfolio-sql-kaggle'), 0, 'PostgreSQL · Kaggle'],
  ['Laboratório de performance', 'sql', 'Banco de dados', 'Casos de tuning de PostgreSQL reproduzíveis, com CI que pega regressão de plano', R('pg-perf-lab'), 0, 'EXPLAIN · índices · CI'],
  ['Razão contábil em PostgreSQL', 'sql', 'Finanças · SQL', 'Partidas dobradas com as regras garantidas pelo próprio banco', R('ledgerline'), 0, 'PL/pgSQL · constraints'],
  ['Guia de SQL para entrevista', 'sql', 'Estudo · SQL', 'Padrões, exercícios com gabarito e como explicar a resposta', R('sql-pratica-entrevista'), 0, 'SQL · entrevista'],

  ['Ingestão Salesforce para AWS', 'eng', 'Engenharia · AWS', '8.278 linhas iguais à org, 37 apagados recuperados e 10 de 10 cenários de falha certos', R('aws-salesforce-ingestion'), 0, 'Lambda · S3 · EventBridge · SQS'],
  ['Eventos do CRM em tempo real', 'eng', 'Engenharia · AWS', 'Mudanças do Salesforce na AWS em segundos: p50 de 1,7 s e nenhum regravado em 60 reentregas', R('realtime-crm-events-aws'), 0, 'CDC · EventBridge · Lambda idempotente'],
  ['Pipeline com Airflow e dbt', 'eng', 'Engenharia · orquestração', 'Pipeline diário com novas tentativas, alerta e 5 falhas provocadas num Airflow de verdade', R('airflow-revops-pipeline'), 0, 'Airflow · dbt · Docker'],
  ['Features em escala com PySpark', 'eng', 'Engenharia · Spark', 'De 0,8 a 120 milhões de eventos; partição podada lê 190 MB em vez de 1,59 GB', R('spark-revops-at-scale'), 0, 'PySpark · broadcast · particionamento'],
  ['Data lake na AWS', 'eng', 'Engenharia · AWS', 'Camadas com PySpark, catálogo e Athena no ar; funil de 31 dias conferido', R('aws-data-lake-revops'), 0, 'Glue · Athena · S3'],
  ['Infraestrutura em Terraform', 'eng', 'Cloud · IaC', '5 módulos, ambientes dev e prod, plan no PR e apply com aprovação', R('terraform-novatech-aws'), 0, 'Terraform · AWS · CI'],
  ['Warehouse de varejo', 'eng', 'Engenharia · dbt', '5 milhões de pedidos sujos, SCD2 por snapshot e fato incremental com lookback', R('varejo-warehouse'), 0, 'dbt · DuckDB · slim CI'],
  ['Outbox e CDC', 'eng', 'Engenharia · streaming', 'Outbox transacional com Debezium do PostgreSQL ao ClickHouse, reconciliado em SQL', R('outbox-cdc'), 0, 'Debezium · ClickHouse'],
  ['Observabilidade de dados', 'eng', 'Qualidade de dados', 'Contratos Soda com frescor, volume, histórico de 30 dias e alertas', R('data-quality-observability'), 0, 'Soda · alertas'],
  ['Gerador de dados NovaTech', 'eng', 'Dados sintéticos', '13 tabelas relacionadas, cópia suja com gabarito e relatório HTML: a base de toda a série', R('novatech-data-generator'), 0, 'Python · Faker · SQLite'],
  ['Métricas dos meus commits', 'eng', 'Analytics · GitHub', 'Análise em SQL da minha própria atividade no GitHub', R('commit-metrics'), 0, 'Python · SQL'],
  ['Mini ETL em Python', 'eng', 'ETL', 'Limpeza, agregação e carga do desempenho de alunos em SQLite', R('mini-projeto-etl-python'), 0, 'Python · SQLite'],

  ['Lead scoring', 'ml', 'ML · Salesforce', 'Regressão logística contra XGBoost com protocolo commitado antes do teste e o score de volta no CRM', R('lead-scoring-ml'), 0, 'scikit-learn · XGBoost · SHAP'],
  ['Previsão de churn', 'ml', 'ML · retenção', 'Fotos trimestrais sem vazamento, limiar por custo e benefício e lista de retenção', R('churn-prediction'), 0, 'Classes desbalanceadas · limiar'],
  ['Previsão de receita', 'ml', 'ML · séries temporais', 'Baselines, SARIMA e LightGBM comparados por backtest no tempo', R('sales-forecasting'), 0, 'SARIMA · LightGBM · backtest'],
  ['Uplift de campanha', 'ml', 'ML · causal', 'T e X-learner em 100 campanhas sorteadas; sem sorteio o efeito parece 3,5x maior', R('uplift-modeling-campaigns'), 0, 'causalml · inferência causal'],
  ['Recomendação de cross-sell', 'ml', 'ML · recomendação', 'Regras de associação e filtragem colaborativa conferidas em contas novas', R('cross-sell-recommender'), 0, 'mlxtend · filtragem colaborativa'],
  ['Voz do cliente com NLP', 'ml', 'ML · texto', 'Sentimento, temas e alerta de insatisfação em avaliações e chamados em português', R('customer-voice-nlp'), 0, 'scikit-learn · Hugging Face'],
  ['Assistente RAG de vendas', 'ml', 'IA · RAG', '42 documentos e busca híbrida; a fonte certa entre as 3 primeiras em 35 de 35 perguntas', R('rag-sales-knowledge'), 0, 'BM25 · embeddings · DuckDB'],
  ['Assistente de IA no Salesforce', 'ml', 'IA · CRM', 'Pedido sem dado pessoal, resposta conferida por código e avaliada em 40 casos', R('ai-sales-assistant'), 0, 'LLM · Salesforce · avaliação'],
  ['Sentimento no mercado financeiro', 'ml', 'IA · NLP', 'Análise de sentimento de notícias para o setor de FinTech, projeto da especialização de Michigan', R('FinTech-Sentiment-Analysis'), 0, 'Python · NLP'],

  ['CRM de vendas B2B', 'crm', 'Sales Cloud', 'Objeto Assinatura, 26 campos, 7 regras, 4 Flows, relatórios e painel, tudo em código', R('crm-sales-cloud-b2b'), 0, 'Salesforce DX · Flow · CI'],
  ['Service Cloud e segurança', 'crm', 'Service Cloud', 'SLA por prioridade, filas, escalonamento e matriz de acesso 22 de 22 por papel', R('crm-service-cloud-security'), 0, 'OWD · papéis · perfis'],
  ['Insights de lead no Salesforce', 'crm', 'Apex e LWC', 'Score, 3 motivos do SHAP e próximo passo na tela do lead; 99% de cobertura em Apex', R('crm-lwc-apex-lead-insights'), 0, 'Apex · LWC · testes'],
  ['CPQ e análise de desconto', 'crm', 'CPQ · preços', 'Aprovação acima de 15% e desconto contra taxa de ganho e margem por segmento', R('cpq-pricing-analytics'), 0, 'Salesforce CPQ · análise'],

  ['Funil de vendas no Tableau', 'bi', 'Tableau Public', 'Conversão por etapa, win rate, ciclo, previsão e 3 recomendações calculadas em SQL', 'https://public.tableau.com/app/profile/miguel.amaral4501/viz/NovaTechFunildevendas/Paineldevendas', 0, 'Tableau · SQL'],
  ['Cockpit de receita', 'bi', 'Produto de dados', 'Previsão, pipeline, leads, churn e cross-sell num só lugar, com acesso por papel', R('novatech-revenue-cockpit'), 0, 'Python · contratos de dados'],

  ['OmniBridge', 'prod', 'Inteli Camp · Azul', '2º lugar geral e prêmio Visão de Negócios: agentes de IA que guardam a marca da Azul', R('Intelicamp'), 0, 'Agentes de IA · Python'],
  ['Ampli IA', 'prod', 'Senac · IA na educação', 'Mentoria hiperpersonalizada com IA, projeto apresentado no Senac', R('ampli-IA-completo'), 0, 'IA generativa'],
  ['Caderno de estudos para tablet', 'prod', 'PWA', 'Funciona offline, corrige letras e números escritos à mão e confere contas', R('projeto-tablet-estudo'), 0, 'JavaScript · PWA'],
  ['Consultório com dados', 'prod', 'Full stack · Python', 'MVP de gestão e análise para consultório odontológico', R('consultorio-mvp-portfolio'), 0, 'Flask · Streamlit · SQLite'],
];

// Certificados: [data, nome, emissor, temas, link, nota].
// "esp" são programas e cursos de universidades e empresas (Coursera);
// "cur" são os cursos livres.
const V = (c) => 'https://coursera.org/verify/' + c;

// Insígnias verificáveis: [nome, emissor, data, imagem, link].
// Para cada nova prova aprovada, acrescente uma linha aqui.
const BADGES = [
  ['OCI Architect Associate', 'Oracle', 'Dez 2026', 'assets/badges/oracle-oci-architect-associate-2026.png', 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=02DC5495F4254A8AEBCC7A18916130489F1E63D4615F4B3E41D306FE91546039'],
  ['OCI Foundations Associate', 'Oracle', 'Dez 2026', 'assets/badges/oracle-oci-foundations-2026.png', 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=16351896979236DCFA090924DA3A428DBA840E64D809289C8A458C5366E5AED6'],
  ['AI Database Foundations Associate', 'Oracle', 'Dez 2026', 'assets/badges/oracle-ai-database-foundations-2026.png', 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=5DF4424AE86D266948AB826FBDF29A29C16E878A6D0273D0882E07B903E0008F'],
  ['OCI AI Foundations Associate', 'Oracle', 'Dez 2026', 'assets/badges/oracle-oci-ai-foundations-2026.png', 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=A3751AD0976F0B76AB9601037B3FAF1E21EF41A08814AF550279BEA9AB3365AF'],
  ['Databricks Fundamentals', 'Databricks', 'Dez 2026', 'assets/badges/databricks-fundamentals-2026.png', 'https://credentials.databricks.com/50cb1ccf-a85f-4a28-ae81-757d5a3b249b'],
];

const CERTS = {
  esp: [
    ['Credenciais oficiais', [
      ['Dez 2026', 'Oracle Cloud Infrastructure Certified Architect Associate', 'Oracle', 'Arquitetura · Rede · IAM · Computação · Armazenamento', 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=02DC5495F4254A8AEBCC7A18916130489F1E63D4615F4B3E41D306FE91546039', 'Nível Associate · prova monitorada · 98%'],
      ['Dez 2026', 'Oracle Cloud Infrastructure 2026 Certified Foundations Associate', 'Oracle', 'Nuvem · Rede · Segurança · Banco de dados', 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=16351896979236DCFA090924DA3A428DBA840E64D809289C8A458C5366E5AED6', 'Certificação oficial · prova monitorada'],
      ['Dez 2026', 'Oracle AI Database 2026 Certified Foundations Associate', 'Oracle', 'Banco de dados · SQL · Busca vetorial · IA', 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=5DF4424AE86D266948AB826FBDF29A29C16E878A6D0273D0882E07B903E0008F', 'Certificação oficial · prova monitorada'],
      ['Dez 2026', 'Oracle Cloud Infrastructure 2026 Certified AI Foundations Associate', 'Oracle', 'IA · Machine learning · IA generativa · OCI', 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=A3751AD0976F0B76AB9601037B3FAF1E21EF41A08814AF550279BEA9AB3365AF', 'Certificação oficial · prova monitorada · 95%'],
      ['Dez 2026', 'Databricks Fundamentals Accreditation', 'Databricks', 'Lakehouse · Delta Lake · Databricks SQL', 'https://credentials.databricks.com/50cb1ccf-a85f-4a28-ae81-757d5a3b249b', 'Acreditação · nota 100'],
    ]],
    ['Programas', [
      ['Nov 2026', 'MLOps | Machine Learning Operations', 'Duke University', 'MLOps · MLflow · Python', V('specialization/7IU7FDTQ1TBW'), 'Especialização · 4 cursos'],
      ['Ago 2026', 'Learn SQL Basics for Data Science', 'UC Davis', 'SQL · Ciência de dados', 'https://www.coursera.org/account/accomplishments/specialization/NBQ5S0AD046S', 'Especialização'],
      ['Jul 2026', 'Tableau Business Intelligence Analyst', 'Tableau', 'BI · Tableau · Storytelling', V('professional-cert/VXFI252GCBVC'), 'Certificado profissional · 8 cursos'],
      ['Mai 2026', 'Salesforce Sales Operations', 'Salesforce', 'CRM · Sales Ops', V('professional-cert/8BYCSXW96AZ9'), 'Certificado profissional'],
      ['Mar 2026', 'Statistics with Python', 'University of Michigan', 'Estatística · Inferência · Python', 'https://www.coursera.org/account/accomplishments/specialization/certificate/7706UVXRI8PM', 'Especialização'],
      ['Jan 2026', 'Applied Data Science with Python', 'University of Michigan', 'ML · Visualização · Texto · Redes', V('specialization/SUALX7VJX8LK'), 'Especialização · 5 cursos'],
    ]],
    ['Cursos de universidades e empresas', [
      ['Jul 2026', 'Creating Dashboards and Storytelling with Tableau', 'UC Davis', 'Tableau · Storytelling', 'https://www.coursera.org/account/accomplishments/records/XVSV555VOM68'],
      ['Jul 2026', 'Visual Analytics with Tableau', 'UC Davis', 'Tableau · Visualização', 'https://www.coursera.org/account/accomplishments/records/83NCZRAUN4Z5'],
      ['Jul 2026', 'Essential Design Principles for Tableau', 'UC Davis', 'Tableau · Design', 'https://www.coursera.org/account/accomplishments/records/E0NY5S0EHZZX'],
      ['Jul 2026', 'Fundamentals of Visualization with Tableau', 'UC Davis', 'Tableau · Visualização', 'https://www.coursera.org/account/accomplishments/records/ZAHC6Q472P80'],
      ['Jul 2026', 'Data Visualization with Tableau', 'Tableau', 'Tableau · Visualização', V('JHA50208RUS4')],
      ['Fev 2026', 'Mathematics for Machine Learning: PCA', 'Imperial College London', 'Álgebra linear · PCA', V('5KLLZQQKPLC2')],
      ['Fev 2026', 'Mathematics for Machine Learning: Multivariate Calculus', 'Imperial College London', 'Cálculo · Otimização', V('GN07IR6IWIFZ')],
      ['Jan 2026', 'Introduction to Data Science in Python', 'University of Michigan', 'pandas · NumPy', V('5ZRYIOM8KZZS')],
      ['Dez 2025', 'Prepare Data for Exploration', 'Google', 'Análise de dados · SQL', V('L2LY75MTVV0W')],
      ['Nov 2025', 'Ask Questions to Make Data-Driven Decisions', 'Google', 'Análise de dados', V('QRDDHBJV4T8Z')],
      ['Nov 2025', 'Foundations: Data, Data, Everywhere', 'Google', 'Análise de dados', V('EMS0G2I9MXHI')],
    ]],
  ],
  cur: [
    ['Cursos', [
      ['Jun 2026', 'DevOps: Administração, Operação e Monitoramento de Sistemas', 'FIAP', 'DevOps · Monitoramento', LINKEDIN + 'details/certifications/'],
      ['Mar 2026', 'Introdução à Cibersegurança', 'Cisco Networking Academy', 'Segurança · Senac'],
      ['Out 2025', 'Introdução à automação com n8n', 'Rocketseat', 'n8n · APIs · Automação'],
      ['Ago 2025', 'Desenvolvimento Orientado a Objetos com Python', 'Fundação Bradesco', 'Python · POO · 10 h'],
      ['Ago 2025', 'Introdução à Programação Orientada a Objetos', 'Fundação Bradesco', 'POO · 5 h'],
      ['Ago 2025', 'Linguagem de Programação Python: Básico', 'Fundação Bradesco', 'Python · 18 h'],
      ['Ago 2025', 'Introdução à Análise de Dados: Microsoft Power BI', 'Fundação Bradesco e Microsoft', 'Power BI · 5 h'],
      ['2025', 'Lógica de programação: mergulhe em programação com JavaScript', 'Alura', 'Lógica · JavaScript'],
      ['2025', 'Lógica de programação: explore funções e listas', 'Alura', 'Lógica · JavaScript'],
      ['2025', 'Linux: diretórios, arquivos, permissões e processos', 'Alura', 'Linux · Terminal'],
      ['2025', 'Começando em programação: carreira e primeiros passos', 'Alura', 'Carreira'],
    ]],
  ],
};
