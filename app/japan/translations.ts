export type Lang = 'en' | 'ja';

export const t = {
  hero: {
    badge: { en: 'Premier Japan Destination 2025', ja: '2025年 日本プレミア送り出し' },
    title1: { en: 'Work in', ja: '' },
    titleHighlight: { en: 'Japan', ja: '日本で働く' },
    subtitle: {
      en: 'Clean, premium Japan pathways with separate TITP and SSW experience. We provide full support from interview to airport pickup in Japan.',
      ja: 'TITPと特定技能(SSW)を明確に分けたプレミアムな日本への道。面接から日本での空港出迎えまで完全サポート。'
    },
    statusLabel: { en: 'Update', ja: '最新情報' },
    statusText: { en: 'Recruitment Currently Full', ja: '現在募集定員に達しています' },
    cta1: { en: 'Contact Us', ja: 'お問い合わせ' },
    cta2: { en: 'Our Services', ja: 'サービス内容' },
  },
  purpose: {
    badge: { en: 'Our Purpose', ja: '私たちの目的' },
    title: {
      en: 'Breaking the boundaries of work, to create possibilities for more people',
      ja: 'すべての「はたらく」に境界をなくし、より多くの人に、より多くの可能性を'
    },
    body: {
      en: 'The environment surrounding how people "work" is undergoing unprecedented change. Mismatches in labor supply and demand, skill gaps, and differences in values are expanding the boundaries of "work." At Inspire, we aim to build a one-of-a-kind global platform that allows people from Nepal and other countries to access the best and most diverse job opportunities in Japan. By maximizing the potential of as many individuals as possible, we strive to generate new value for society.',
      ja: '人々の「はたらく」を取り巻く環境には、かつてない変化が起きています。国や地域間における労働需給ギャップ、人々のスキルや経験に対する市場ニーズとのミスマッチ、多様化する働き方と従来の価値観との相違など、多くの「はたらく」に関する境界が拡大し、人々の最適なキャリアの形成を阻害しています。私たちは、ネパールをはじめ様々な国や地域の人が、日本で最適かつ多様な働く機会を得られるように伴走し、唯一無二のグローバルな人材プラットフォームを構築し「はたらく」に境界をなくしていきます。'
    },
  },
  whyJapan: {
    badge: { en: 'Program Overview', ja: 'プログラムの概要' },
    title: { en: 'Two Pathways to Japan', ja: '日本への2つの道' },
    subtitle: {
      en: 'Our office supports two different Japan pathways. TITP is for technical training and structured work experience. SSW is for skilled work in Japan.',
      ja: '私たちは2つの異なる日本へのルートをサポートします。TITPは技能実習と体系的な就労経験のため、SSWは日本での特定技能就労のためのものです。'
    },
  },
  whyCards: [
    {
      title: { en: 'TITP Focus', ja: 'TITPの焦点' },
      desc: {
        en: 'Technical training and practical work exposure. Tone: stable, disciplined, reliable and employer-oriented.',
        ja: '技術訓練と実践的な作業体験。安定・規律・信頼・雇用主指向。'
      },
      icon: 'building',
    },
    {
      title: { en: 'SSW Focus', ja: 'SSWの焦点' },
      desc: {
        en: 'Job-ready skilled workers for Japan. Tone: aspirational, skilled, career-focused and premium.',
        ja: '日本向けの即戦力となる技能労働者。意欲的・熟練・キャリア重視・プレミアム。'
      },
      icon: 'users',
    },
    {
      title: { en: 'Trust & Support', ja: '信頼とサポート' },
      desc: {
        en: 'We screen candidates properly, handle the legal process in Nepal, and support a smooth deployment.',
        ja: '候補者を適切に審査し、ネパールでの法的手続きを処理し、スムーズな派遣をサポートします。'
      },
      icon: 'shield',
    },
  ],
  titp: {
    badge: { en: 'Program 01', ja: 'プログラム 01' },
    title: { en: 'Technical Intern Training Program (TITP)', ja: '技能実習制度（TITP）' },
    subtitle: { en: 'Build practical skills in Japan and prepare for a stronger future.', ja: '日本で実践的な技能を学び、将来につなげる。' },
    overview: { en: 'The Technical Intern Training Program allows Nepalese candidates to gain practical work skills and workplace discipline in Japan for a fixed period. It is designed to support skill development, technical learning and international work exposure.', ja: '技能実習制度は、ネパール人材が一定期間日本で働きながら、実務能力、職場規律、専門技術を身につけるための制度です。技能向上と国際的な職業経験の形成を目的としています。' },
    bestFor: { en: 'Candidates who want structured work training and employer-supported deployment.', ja: '体系的な訓練を受けながら、日本で実践経験を積みたい方に適しています。' },
    sectors: { en: 'Construction, agriculture, manufacturing, welding, plumbing, packaging, caregiving and related fields.', ja: '建設、農業、製造、溶接、配管、梱包、介護など。' },
    eligibilityTitle: { en: 'Eligibility Criteria', ja: '応募資格' },
    eligibility: [
      { label: { en: 'Age Limit', ja: '年齢制限' }, value: { en: 'Typically 18 to 35 years old', ja: '通常18歳〜35歳' } },
      { label: { en: 'Education', ja: '学歴' }, value: { en: 'Minimum SLC/SEE or equivalent', ja: 'SLC/SEE（中卒）以上または同等' } },
      { label: { en: 'Language', ja: '語学力' }, value: { en: 'Basic Japanese (JLPT N5 or equivalent)', ja: '基本的な日本語（JLPT N5または同等）' } },
      { label: { en: 'Skills', ja: 'スキル' }, value: { en: 'No prior experience needed; physical fitness essential', ja: '経験不問。体力と意欲が必須' } },
    ]
  },
  ssw: {
    badge: { en: 'Program 02', ja: 'プログラム 02' },
    title: { en: 'Specified Skilled Worker (SSW)', ja: '特定技能（SSW）' },
    subtitle: { en: 'Work in Japan through a skills-based pathway with stronger career potential.', ja: '技能と日本語力を活かして、日本でキャリアを築く。' },
    overview: { en: 'The SSW visa allows foreign workers to work in approved sectors in Japan where labour shortages exist. It is suitable for candidates who meet Japanese language and skills requirements and want a more professional work pathway.', ja: '特定技能ビザは、人手不足が深刻な分野で外国人が日本で働くための制度です。日本語能力と分野別技能を備えた人材に適した就労ルートです。' },
    bestFor: { en: 'Candidates ready for skills tests, company interviews and structured long-term work planning.', ja: '技能試験、日本語試験、企業面接に対応できる方に適しています。' },
    sectors: { en: 'Caregiving, agriculture, construction and building cleaning, with caregiving as a priority sector for Nepal.', ja: '介護、農業、建設、ビルクリーニングなど。特に介護分野はネパール人材に大きな機会があります。' },
    eligibilityTitle: { en: 'Eligibility Criteria', ja: '応募資格' },
    eligibility: [
      { label: { en: 'Age Limit', ja: '年齢制限' }, value: { en: 'Usually 18 to 35 years old', ja: '通常18歳〜35歳' } },
      { label: { en: 'Education', ja: '学歴' }, value: { en: 'High school (10+2) graduates or higher preferred', ja: '高校卒業（10+2）以上を推奨' } },
      { label: { en: 'Language', ja: '語学力' }, value: { en: 'JLPT N4 or JFT-Basic required (for SSW-1)', ja: 'JLPT N4またはJFT-Basic必須（特定技能1号）' } },
      { label: { en: 'Skills', ja: 'スキル' }, value: { en: 'Must pass a Skills Proficiency Test in approved industry', ja: '指定分野の技能評価試験に合格すること' } },
    ]
  },
  comparison: {
    badge: { en: 'Which is Right for You?', ja: 'どちらがあなたに合っていますか？' },
    title: { en: 'TITP vs SSW Comparison', ja: 'TITPと特定技能(SSW)の比較' },
    subtitle: {
      en: 'Choosing between TITP and SSW depends on your personal situation, goals, and readiness. Find the situation that matches yours to see our recommendation.',
      ja: 'TITPとSSWの選択は、あなたの個人的な状況、目標、準備状況によって異なります。あなたに合った状況を見つけて、お勧めのプログラムを確認してください。'
    },
    col1: { en: 'Your Situation', ja: 'あなたの状況' },
    col2: { en: 'Recommended Program', ja: 'お勧めのプログラム' }
  },
  comparisonRows: [
    { situation: { en: 'Just passed +2, no technical skills, and no Japanese language', ja: '高校卒業直後で、専門的なスキルや日本語能力がない' }, recommendation: 'TITP' },
    { situation: { en: 'You want to go to Japan quickly without preparing for tests', ja: '試験の準備なしで早く日本に行きたい' }, recommendation: 'TITP' },
    { situation: { en: 'You want to get skilled and then earn more with job flexibility', ja: 'スキルを身につけ、より高い給与と仕事の柔軟性を得たい' }, recommendation: 'SSW' },
    { situation: { en: 'You already have some skills (e.g., caregiving, construction, food service)', ja: 'すでにスキルを持っている（介護、建設、外食産業など）' }, recommendation: 'SSW' },
    { situation: { en: 'You can pass the Japanese Language (JLPT N4) and skills test', ja: '日本語能力試験（JLPT N4）と技能試験に合格できる' }, recommendation: 'SSW' },
    { situation: { en: 'You want to stay and work in Japan for more than 5 years', ja: '日本に5年以上滞在して働きたい' }, recommendation: 'SSW (Type 2)' },
    { situation: { en: 'You plan to bring your spouse and children to Japan', ja: '配偶者や子供を日本に呼び寄せたい' }, recommendation: 'SSW (Type 2)' },
    { situation: { en: 'You want better labor rights and job flexibility options', ja: 'より良い労働権と仕事の柔軟性が欲しい' }, recommendation: 'SSW' },
    { situation: { en: 'You only want a short work experience, then return to Nepal', ja: '短期の就労経験のみを求め、その後ネパールに帰国したい' }, recommendation: 'TITP' },
    { situation: { en: 'You want to build a long-term life or future in Japan', ja: '日本で長期的な生活や将来を築きたい' }, recommendation: 'SSW (Type 2)' },
  ],
  support: {
    badge: { en: 'Full Support', ja: '完全サポート' },
    title: { en: 'Comprehensive Services', ja: '包括的なサービス' },
    subtitle: { en: 'We do more than just recruitment. From language preparation to Japan arrival.', ja: '単なる採用活動にとどまらず、語学の準備から日本到着までサポートします。' },
  },
  supportCards: [
    {
      title: { en: 'Before interview', ja: '面接前' },
      desc: {
        en: 'Candidate counselling, Japanese communication basics, interview practice and employer expectation guidance.',
        ja: '候補者カウンセリング、日本語コミュニケーションの基礎、面接練習、雇用主の期待に関するガイダンス。'
      },
    },
    {
      title: { en: 'Before departure', ja: '出発前' },
      desc: {
        en: 'Visa support, labour approval, final documentation, travel coordination and pre-departure briefing.',
        ja: 'ビザサポート、労働承認、最終書類作成、渡航調整、出発前ブリーフィング。'
      },
    },
    {
      title: { en: 'After arrival', ja: '到着後' },
      desc: {
        en: 'Airport pickup coordination, settlement support and handover into the employer or training environment in Japan.',
        ja: '空港出迎えの調整、生活立ち上げサポート、日本での雇用主または研修環境への引き継ぎ。'
      },
    },
  ],
  process: {
    badge: { en: 'Your Journey', ja: 'あなたの旅路' },
    title: { en: 'Process to', ja: '' },
    titleHighlight: { en: 'Japan', ja: '日本への道のり' },
    subtitle: {
      en: 'This sits under both TITP and SSW, with a clean timeline. It makes your service feel complete and managed.',
      ja: 'TITPとSSWの両方に共通する明確なタイムライン。私たちのサービスが完全に管理されていることを示します。'
    },
    timeline: { en: 'Average Timeline', ja: '平均所要期間' },
    timelineValue: { en: '3-6 months', ja: '3〜6ヶ月' },
  },
  processSteps: [
    { title: { en: 'Pre-interview', ja: '事前面接' }, desc: { en: 'Candidate screening, document check and basic orientation before employer interaction.', ja: '雇用主との面会前の候補者審査、書類確認、および基本的なオリエンテーション。' } },
    { title: { en: 'Company interview', ja: '企業面接' }, desc: { en: 'Arrange online or physical interviews and guide candidates through presentation and response style.', ja: 'オンラインまたは対面での面接を手配し、候補者のプレゼンテーションと回答スタイルを指導します。' } },
    { title: { en: 'Selection', ja: '選考' }, desc: { en: 'Confirm shortlist, employer result and next-step preparation with clear communication.', ja: '候補者リスト、雇用主の選考結果、および次のステップの準備を明確なコミュニケーションで確認します。' } },
    { title: { en: 'Visa process', ja: 'ビザ手続き' }, desc: { en: 'Handle supporting paperwork, embassy steps and coordination for application progress.', ja: 'サポート書類、大使館での手続き、および申請の進捗に関する調整を処理します。' } },
    { title: { en: 'Labour approval', ja: '労働承認' }, desc: { en: 'Support Nepal-side legal and labour documents required before final departure.', ja: '最終出発前に必要なネパール側の法的および労働関連書類をサポートします。' } },
    { title: { en: 'Departure & arrival', ja: '出発と到着' }, desc: { en: 'Flight coordination, departure support and airport pickup arrangement in Japan.', ja: 'フライトの調整、出発のサポート、および日本での空港送迎の手配。' } },
  ],
  partnership: {
    badge: { en: 'Our Partnerships', ja: 'パートナーシップ' },
    title: { en: 'Building Strong Nepal-Japan Relations', ja: 'ネパール・日本の強い関係構築' },
    subtitle: {
      en: 'Real training, interview, departure and airport arrival photos from our history of successful placements.',
      ja: '私たちの成功した配置の歴史から、実際の研修、面接、出発、空港到着の写真。'
    },
  },
  stats: [
    { value: '50+', label: { en: 'Japanese Employers', ja: '日本企業' } },
    { value: '10+', label: { en: 'Supervising Organizations', ja: '監理団体' } },
    { value: '500+', label: { en: 'Workers Deployed', ja: '派遣労働者数' } },
    { value: '5+', label: { en: 'Years Partnership', ja: '年間パートナーシップ' } },
  ],
  salary: {
    badge: { en: 'Salary & Benefits', ja: '給与・福利厚生' },
    title: { en: 'What to Expect in Japan', ja: '日本での待遇' },
    subtitle: {
      en: 'Transparent compensation and comprehensive benefits for all workers deployed to Japan.',
      ja: '日本に派遣されるすべての労働者への透明な報酬と包括的な福利厚生。'
    },
  },
  salaryItems: [
    { label: { en: 'Monthly Salary Range', ja: '月収範囲' }, value: '¥170,000 – ¥250,000', sub: { en: '~NPR 170,000 – 250,000', ja: '約17万〜25万ネパールルピー' } },
    { label: { en: 'Overtime Pay', ja: '残業手当' }, value: '125% – 150%', sub: { en: 'of base hourly rate', ja: '基本時給の' } },
    { label: { en: 'Health Insurance', ja: '健康保険' }, value: '✓', sub: { en: 'National coverage included', ja: '国民健康保険加入' } },
    { label: { en: 'Housing Support', ja: '住居サポート' }, value: '✓', sub: { en: 'Company dormitory or subsidy', ja: '社員寮または住宅補助' } },
    { label: { en: 'Annual Leave', ja: '年次有給休暇' }, value: '10+ days', sub: { en: 'Paid holidays per year', ja: '年間有給休暇' } },
    { label: { en: 'Return Flights', ja: '帰国航空券' }, value: '✓', sub: { en: 'Contract completion bonus', ja: '契約満了ボーナス' } },
  ],
  faq: {
    badge: { en: 'FAQ', ja: 'よくある質問' },
    title: { en: 'Frequently Asked Questions', ja: 'よくある質問' },
  },
  faqs: [
    {
      q: { en: 'Is Japanese language mandatory?', ja: '日本語は必須ですか？' },
      a: { en: 'Yes, for most visas (TITP, SSW), JLPT N4 or JFT-Basic is required. It ensures safety and better career growth.', ja: 'はい、ほとんどのビザ（TITP、SSW）ではJLPT N4またはJFT-Basicが必要です。安全性とキャリアの成長を確保します。' },
    },
    {
      q: { en: 'Can I change jobs in Japan?', ja: '日本で転職できますか？' },
      a: { en: 'Yes, if it falls under the same visa category. You must notify immigration and ensure the new employer is authorized.', ja: 'はい、同じビザカテゴリーに該当する場合は可能です。入管に届け出て、新しい雇用主が認定されていることを確認する必要があります。' },
    },
    {
      q: { en: 'Can I bring my family?', ja: '家族を連れて行けますか？' },
      a: { en: 'TITP does not allow family. SSW Type 2 allows family sponsorship, including spouse and children.', ja: 'TITPでは家族帯同不可。特定技能2号では配偶者と子供の帯同が可能です。' },
    },
    {
      q: { en: 'Is it safe to work in Japan?', ja: '日本で働くのは安全ですか？' },
      a: { en: 'Yes, Japan has strong labor laws protecting foreign workers. Always recruit through legal, government-approved channels.', ja: 'はい、日本には外国人労働者を保護する強力な労働法があります。必ず政府認定の合法的なルートで応募してください。' },
    },
    {
      q: { en: 'What is the cost to the worker?', ja: '労働者の費用負担は？' },
      a: { en: 'We follow ethical recruitment practices. Costs are transparent and regulated by the Department of Foreign Employment.', ja: '私たちは倫理的な採用慣行に従っています。費用は透明で、海外雇用局によって規制されています。' },
    },
    {
      q: { en: 'How long is the training period?', ja: '研修期間はどのくらいですか？' },
      a: { en: 'Typically 3-6 months for language and skill training before deployment to Japan.', ja: '通常、日本への派遣前に3〜6ヶ月の語学・技能研修を行います。' },
    },
  ],
  cta: {
    title: { en: 'Contact us for Japan programs', ja: '日本プログラムに関するお問い合わせ' },
    subtitle: {
      en: 'Use a clean final section with direct contact details. Make it easy for candidates, families and Japanese partners to reach your office quickly.',
      ja: '候補者、ご家族、日本のパートナーがあなたのオフィスに迅速に連絡できるようにします。'
    },
    contacts: [
      { label: { en: 'Phone', ja: '電話番号' }, value: '+977-1-5919190' },
      { label: { en: 'Email', ja: 'メール' }, value: 'inspireintl025@gmail.com' },
      { label: { en: 'Website', ja: 'ウェブサイト' }, value: 'www.inspireintl.com.np' },
      { label: { en: 'Address', ja: '住所' }, value: 'Kathmandu Metropolitan City-9, Kathmandu, Nepal' }
    ],
    btn1: { en: 'Contact Us', ja: 'お問い合わせ' },
    btn2: { en: 'Our Services', ja: 'サービス一覧' },
    license: { en: 'Gov. License No.: 1363', ja: '政府許可番号: 1363' },
  },
  /* === BREXA Content (restored) === */
  services: {
    badge: { en: 'Our Services', ja: '事業内容' },
    title: {
      en: 'Comprehensive Human Resources Services Connecting Nepal and Japan',
      ja: 'ネパールと日本をつなぐ総合人材サービス'
    },
    subtitle: {
      en: 'From recruiting overseas personnel to supporting life after entering Japan — we provide consistent, high-quality services.',
      ja: 'ネパールからの人材募集から入国後の生活サポートまで、一貫した高品質なサービスを提供しています。'
    },
  },
  serviceCards: [
    {
      title: { en: 'Personnel Recruitment & Dispatch', ja: '人材紹介・派遣' },
      desc: {
        en: 'We recruit, screen, and deploy qualified Nepali workers to verified Japanese employers across manufacturing, agriculture, and construction sectors.',
        ja: '製造業、農業、建設分野の認定された日本の雇用主に、資格のあるネパール人労働者を募集、審査、派遣します。'
      },
    },
    {
      title: { en: 'Visa & Immigration Services', ja: 'ビザ・入管サービス' },
      desc: {
        en: 'Complete visa processing including COE applications, TITP and SSW documentation, and immigration compliance support.',
        ja: 'COE申請、TITP・SSWの書類作成、入管法遵守サポートなど、ビザ手続きを完全にサポートします。'
      },
    },
    {
      title: { en: 'Japanese Language Training', ja: '日本語研修' },
      desc: {
        en: 'JLPT N4/N5 preparation and JFT-Basic training taught by both Japanese and Nepali teachers for superior cultural understanding. Pre-departure briefings included.',
        ja: '日本人とネパール人の両方の講師によるJLPT N4/N5対策およびJFT-Basic研修。優れた文化理解を提供し、出発前ブリーフィングも含まれます。'
      },
    },
    {
      title: { en: 'HR & Labor Management', ja: '人事労務管理' },
      desc: {
        en: 'Ongoing HR support, payroll management, contract compliance, and worker welfare monitoring throughout the employment period.',
        ja: '雇用期間を通じた継続的な人事サポート、給与管理、契約遵守、労働者の福利厚生モニタリング。'
      },
    },
    {
      title: { en: 'Interpretation & Translation', ja: '通訳・翻訳' },
      desc: {
        en: 'Professional Nepali-Japanese-English interpretation and translation services for contracts, training materials, and daily communication.',
        ja: '契約書、研修資料、日常のコミュニケーションのためのネパール語・日本語・英語の通訳・翻訳サービス。'
      },
    },
    {
      title: { en: 'Post-Arrival Support', ja: '入国後サポート' },
      desc: {
        en: 'Welcome assistance, accommodation arrangement, cultural adjustment support, and 24/7 helpline for workers in Japan.',
        ja: '日本での歓迎サポート、宿泊施設の手配、文化適応支援、24時間ヘルプライン。'
      },
    },
  ],
  visa: {
    badge: { en: 'Visa Pathways', ja: 'ビザの種類' },
    title: { en: 'Your Path to Japan', ja: '日本への道' },
  },
  visaTypes: [
    {
      title: { en: 'TITP (Technical Intern Training)', ja: '技能実習制度 (TITP)' },
      desc: {
        en: 'Entry-level skill development program for gaining hands-on experience in Japanese industries. Structured training with clear progression.',
        ja: '日本の産業で実践的な経験を積むための入門レベルのスキル開発プログラム。明確な進路を持つ体系的な研修。'
      },
      duration: { en: '1–5 years', ja: '1〜5年' },
      sectors: { en: 'Agriculture, Construction, Manufacturing', ja: '農業、建設、製造業' },
    },
    {
      title: { en: 'SSW Type 1 (Specified Skilled Worker)', ja: '特定技能1号 (SSW1)' },
      desc: {
        en: 'For workers with specific skills and Japanese language ability. Renewable up to 5 years with potential transition to Type 2.',
        ja: '特定のスキルと日本語能力を持つ労働者向け。最長5年更新可能で、2号への移行の可能性あり。'
      },
      duration: { en: 'Up to 5 years', ja: '最長5年' },
      sectors: { en: '14 designated industries', ja: '14の指定産業分野' },
    },
    {
      title: { en: 'SSW Type 2 (Advanced)', ja: '特定技能2号' },
      desc: {
        en: 'Advanced skills category. Renewable indefinitely with family sponsorship options. Path to permanent residency.',
        ja: '高度技能カテゴリー。家族帯同可能で無期限更新可能。永住権への道。'
      },
      duration: { en: 'Indefinite', ja: '無期限' },
      sectors: { en: 'Construction, Shipbuilding, and more', ja: '建設、造船など' },
    },
  ],
  whyJapanOriginal: {
    badge: { en: 'Why Japan?', ja: 'なぜ日本？' },
    title: { en: 'A blend of tradition and innovation', ja: '伝統と革新の融合' },
    subtitle: {
      en: 'Japan offers unique benefits for Nepali workers through its culture of harmony, cutting-edge technology, and strong worker protections.',
      ja: '日本は、調和の文化、最先端の技術、そして強固な労働者保護を通じて、ネパール人労働者に独自のメリットを提供します。'
    },
  },
  whyJapanOriginalCards: [
    {
      title: { en: 'Legal Protection', ja: '法的保護' },
      desc: {
        en: 'Strong labor laws ensured by the Japanese government. Binding contracts, regulated hours, and clear salary structures protect every worker.',
        ja: '日本政府が保証する強力な労働法。拘束力のある契約、規制された労働時間、明確な給与体系がすべての労働者を保護します。'
      },
    },
    {
      title: { en: 'Global Brands', ja: 'グローバルブランド' },
      desc: {
        en: 'Home to Toyota, Sony, and Honda. Working here means exposure to world-class technology, industrial discipline, and career-defining experience.',
        ja: 'トヨタ、ソニー、ホンダの本拠地。世界トップクラスの技術、産業規律、キャリアを決定づける経験に触れることができます。'
      },
    },
    {
      title: { en: 'Respect & Harmony (和)', ja: '敬意と調和（和）' },
      desc: {
        en: 'Experience the culture of "Wa" (Harmony). Safe work environments with a focus on precision, punctuality, and mutual respect.',
        ja: '「和」の文化を体験。精密さ、時間厳守、相互尊重を重視した安全な職場環境。'
      },
    },
  ],
  network: {
    badge: { en: 'Global Network', ja: 'グローバルネットワーク' },
    title: { en: 'Domestic and International Network', ja: '国内外ネットワーク' },
    subtitle: {
      en: 'Connected across Asia with trusted partners ensuring quality placement and worker welfare.',
      ja: 'アジア全域の信頼できるパートナーと連携し、質の高い配置と労働者の福祉を確保。'
    },
  },
  industries: {
    badge: { en: 'Our Expertise', ja: '私たちの専門性' },
    title: { en: 'Target Sectors', ja: '対象分野' },
    subtitle: {
      en: 'We specialize in recruiting top-tier talent for high-demand sectors in Japan.',
      ja: '日本の需要が高い分野向けに、トップクラスの人材の採用に特化しています。'
    },
  },
  industryCards: [
    { title: { en: 'Tourism & Hospitality', ja: '宿泊・外食産業' }, desc: { en: 'Hotels, resorts, and food service professionals.', ja: 'ホテル、リゾート、外食サービスの専門人材。' } },
    { title: { en: 'Construction', ja: '建設' }, desc: { en: 'Plumbers, welders, masons, carpenters, and steel workers.', ja: '配管工、溶接工、石工、大工、鉄鋼作業員。' } },
    { title: { en: 'Nursing Care', ja: '介護' }, desc: { en: 'Compassionate aged care and nursing professionals.', ja: '思いやりのある高齢者ケアと介護の専門家。' } },
    { title: { en: 'Agriculture', ja: '農業' }, desc: { en: 'Skilled farm and agricultural workers.', ja: '熟練した農業および農場労働者。' } },
    { title: { en: 'Manufacturing', ja: '製造業' }, desc: { en: 'Factory, packaging, and industrial production staff.', ja: '工場、梱包、および工業生産スタッフ。' } },
    { title: { en: 'Transportation', ja: '自動車運送業' }, desc: { en: 'Professional drivers and transport personnel.', ja: 'プロのドライバーおよび輸送関連人材。' } },
  ],
  whyChooseUs: {
    badge: { en: 'Why Inspire', ja: 'インスパイアが選ばれる理由' },
    title: { en: 'Ethical & Professional Agency', ja: '倫理的でプロフェッショナルなエージェンシー' },
    subtitle: {
      en: 'We are committed to standard staffing, zero information gaps, and strictly avoiding financial exploitation.',
      ja: '標準的な人員配置、情報ギャップの排除、そして金銭的搾取の厳格な防止に取り組んでいます。'
    },
  },
  whyChooseCards: [
    { title: { en: 'Avoid Information Gaps', ja: '情報ギャップの排除' }, desc: { en: 'Transparent communication between employers and candidates to ensure perfect expectations.', ja: '雇用主と候補者間の透明なコミュニケーションにより、期待の完全な一致を保証します。' } },
    { title: { en: 'Zero Financial Exploitation', ja: '金銭的搾取ゼロ' }, desc: { en: 'Ethical recruitment practices prioritizing the financial safety and welfare of every worker.', ja: 'すべての労働者の金銭的安全と福祉を優先する倫理的な採用慣行。' } },
    { title: { en: 'Proficient Workers', ja: '熟練した労働者' }, desc: { en: 'Rigorous selection and continuous language/skills training before deployment.', ja: '派遣前の厳格な選考と継続的な語学・技能研修。' } },
    { title: { en: 'Standard Staffing', ja: '標準的な人員配置' }, desc: { en: 'Systematic and efficient shortlisting to remove unnecessary delays in hiring.', ja: '採用の不必要な遅延をなくすための体系的かつ効率的な候補者選定。' } },
  ],
  /* === Training & Classes === */
  training: {
    badge: { en: 'Training & Education', ja: '研修・教育' },
    title: { en: 'Comprehensive Training Programs', ja: '総合的な研修プログラム' },
    subtitle: {
      en: 'From Japanese language classes to hands-on technical skill training — we prepare every candidate for success before and after arriving in Japan.',
      ja: '日本語教育から実践的な技能訓練まで ─ 日本到着前後に候補者の成功を全面的にサポートします。'
    },
  },
  trainingCategories: [
    {
      tag: { en: 'Pre-Entry', ja: '入国前' },
      title: { en: 'Japanese Language Classes', ja: '日本語クラス' },
      desc: {
        en: 'Intensive JLPT N5/N4 preparation and JFT-Basic training conducted by both Japanese native speakers and experienced Nepali instructors. Classes cover reading, writing, listening, and conversation with a focus on workplace-relevant vocabulary and cultural etiquette.',
        ja: '日本人ネイティブスピーカーと経験豊富なネパール人講師による集中的なJLPT N5/N4対策およびJFT-Basic研修。職場関連の語彙と文化的なマナーに重点を置いた読み書き、リスニング、会話をカバーします。'
      },
      photos: [
        '/images/japan/photos/Pre Entry class (1).png',
        '/images/japan/photos/Pre Entry class (2).png',
        '/images/japan/photos/Pre Entry class (5).png',
        '/images/japan/photos/Pre Entry class (6).png',
      ],
    },
    {
      tag: { en: 'Pre-Entry', ja: '入国前' },
      title: { en: 'Technical Skill Training', ja: '技能実習訓練' },
      desc: {
        en: 'Practical pre-entry skill training including welding, construction work, physical fitness drills, and industry-specific preparation at certified training centers. Candidates build competence, discipline, and safety awareness before deployment.',
        ja: '溶接、建設作業、体力訓練、業種別の事前準備など、認定訓練センターでの実践的な入国前技能訓練。派遣前に能力、規律、安全意識を養います。'
      },
      photos: [
        '/images/japan/photos/Pre Entry Skill Training (1).png',
        '/images/japan/photos/Pre Entry Skill Training (3).png',
        '/images/japan/photos/Pre Entry Skill Training (4).png',
        '/images/japan/photos/train.png',
      ],
    },
    {
      tag: { en: 'Post-Entry', ja: '入国後' },
      title: { en: 'Post-Arrival Training in Japan', ja: '日本到着後の研修' },
      desc: {
        en: 'After arriving in Japan, workers receive structured orientation and ongoing Japanese language classes led by native Japanese instructors. Training covers workplace communication, daily life skills, safety protocols, and cultural adaptation to ensure smooth integration.',
        ja: '日本到着後、労働者は日本人講師による体系的なオリエンテーションと継続的な日本語クラスを受講します。職場コミュニケーション、日常生活スキル、安全プロトコル、文化適応をカバーし、スムーズな統合を確保します。'
      },
      photos: [
        '/images/japan/photos/Post Entry class.png',
        '/images/japan/photos/Training.png',
        '/images/japan/photos/Training2.png',
        '/images/japan/photos/Pre Entry class (3).png',
      ],
    },
  ],
  /* === Recruitment Process === */
  recruitment: {
    badge: { en: 'Our Process', ja: '採用プロセス' },
    title: { en: 'Recruitment Process', ja: '採用の流れ' },
    subtitle: {
      en: 'A transparent, step-by-step journey from your first inquiry to arriving in Japan. We manage every stage with professionalism and care.',
      ja: '最初のお問い合わせから日本到着まで、透明性のあるステップバイステップの流れ。すべての段階をプロフェッショナリズムと丁寧さで管理します。'
    },
  },
  recruitmentSteps: [
    {
      num: '01',
      title: { en: 'Inquiry & Counselling', ja: 'お問い合わせ・カウンセリング' },
      desc: { en: 'Candidates contact our office for initial consultation. We assess goals, eligibility, and recommend the best pathway (TITP or SSW).', ja: '候補者が当オフィスに連絡し、初回相談を行います。目標、適格性を評価し、最適なルート（TITPまたはSSW）を推薦します。' },
      icon: '📞',
    },
    {
      num: '02',
      title: { en: 'Document Collection', ja: '書類収集' },
      desc: { en: 'We gather all required documents including education certificates, passport, photos, and health reports for processing.', ja: '教育証明書、パスポート、写真、健康診断書など、手続きに必要な書類をすべて収集します。' },
      icon: '📋',
    },
    {
      num: '03',
      title: { en: 'Japanese Language Training', ja: '日本語研修' },
      desc: { en: 'Candidates enroll in our intensive Japanese language program with native and local teachers to reach N5/N4 level.', ja: '候補者はネイティブおよびローカル講師による集中日本語プログラムに参加し、N5/N4レベルを目指します。' },
      icon: '🔤',
    },
    {
      num: '04',
      title: { en: 'Skill & Fitness Training', ja: '技能・体力訓練' },
      desc: { en: 'Industry-specific skill training at certified centers including welding, construction, agriculture, and physical fitness.', ja: '溶接、建設、農業、体力訓練を含む認定センターでの業種別技能訓練。' },
      icon: '🏋️',
    },
    {
      num: '05',
      title: { en: 'Company Interview', ja: '企業面接' },
      desc: { en: 'We arrange interviews with verified Japanese employers — online or in-person. Candidates are coached on presentation and etiquette.', ja: '認定された日本の雇用主との面接を手配します（オンラインまたは対面）。候補者にはプレゼンテーションとマナーの指導を行います。' },
      icon: '🤝',
    },
    {
      num: '06',
      title: { en: 'Visa & Legal Processing', ja: 'ビザ・法的手続き' },
      desc: { en: 'Full visa application support including COE, labour approval, and coordination with the Department of Foreign Employment.', ja: 'COE申請、労働承認、海外雇用局との調整を含む完全なビザ申請サポート。' },
      icon: '🛂',
    },
    {
      num: '07',
      title: { en: 'Pre-Departure Orientation', ja: '出発前オリエンテーション' },
      desc: { en: 'Final briefing on Japanese workplace culture, safety rules, rights and responsibilities, and travel preparation.', ja: '日本の職場文化、安全規則、権利と義務、渡航準備に関する最終ブリーフィング。' },
      icon: '✈️',
    },
    {
      num: '08',
      title: { en: 'Arrival & Settlement', ja: '到着・定着サポート' },
      desc: { en: 'Airport pickup coordination in Japan, accommodation setup, and handover to the employer or supervising organization.', ja: '日本での空港送迎の調整、宿泊施設のセットアップ、雇用主または監理団体への引き継ぎ。' },
      icon: '🏠',
    },
  ],
  langToggle: { en: 'English', ja: '日本語' },
};
