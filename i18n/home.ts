import type { Locale } from './types';
import { useI18n } from './context';

/**
 * Copy for the home page. Same rule as the main dictionaries: the interface
 * forces every key to exist in all three locales.
 */
export type ProductId = 'tut' | 'virlo' | 'autoleadss' | 'ibni' | 'be3ly' | 'clips';
export type NeedId = 'site' | 'leads' | 'app' | 'clips';

export interface HomeCopy {
  hero: { line1: string; line2: string; sub: string; whatsapp: string; work: string; pause: string; play: string; prev: string; next: string; carousel: string };
  products: Record<ProductId, string>;
  ticker: string[];
  dogs: string;
  needs: { heading: string; sub: string; ask: string; items: Record<NeedId, { tab: string; text: string; proof: string; message: string }> };
  ventures: { heading: string; sub: string };
  clips: { heading1: string; heading2: string; text: string; cta: string; all: string; code: string; message: string };
  demos: { heading: string; sub: string };
  process: { heading: string; film: string };
  founder: { quote: string; role: string; story: string };
  open: { heading: string; sub: string; all: string; code: string };
  faq: { heading: string; items: { q: string; a: string }[] };
  contact: { heading: string; text: string; whatsapp: string; message: string };
}

const en: HomeCopy = {
  hero: {
    line1: 'Got an idea?',
    line2: "We'll get it live in weeks.",
    sub: 'We design and build websites, apps, AI agents and video tools from Cairo, in Arabic and English.',
    whatsapp: 'Start on WhatsApp',
    work: 'See the work',
    pause: 'Pause slideshow', play: 'Play slideshow', prev: 'Previous product', next: 'Next product', carousel: 'Our products',
  },
  products: {
    tut: 'A travel guide to Egypt that shows its sources.',
    virlo: 'One sentence in, animated video out, with your own AI.',
    autoleadss: 'AI agents that answer WhatsApp leads in seconds.',
    ibni: 'An online store with WhatsApp orders and bookings.',
    be3ly: 'Share a link, earn on the sale.',
    clips: 'Turns livestreams into captioned vertical clips.',
  },
  ticker: ['Websites', 'Online stores', 'AI agents', 'Mobile-first apps', 'Lead generation', 'Stream clips', 'Arabic and English', 'Built in Cairo'],
  dogs: 'Raad and Spiky, the studio dogs, walking along the banner',
  needs: {
    heading: 'What do you need?',
    sub: 'Pick one. We will show you something we already built like it.',
    ask: 'Ask about this',
    items: {
      site: { tab: 'A website or store', text: 'A fast site with checkout that you own and can edit. We built the Lash Cartel store, which sells online with Stripe checkout.', proof: 'Visit Lash Cartel', message: 'Hi, I need a website or online store.' },
      leads: { tab: 'More leads and bookings', text: 'AutoLeadss builds an AI WhatsApp agent that replies in seconds, asks the right questions and books the visit, plus lead pages for your ads.', proof: 'Visit AutoLeadss', message: 'Hi, I want more leads and bookings.' },
      app: { tab: 'An app or AI agent', text: 'Tell us the job it has to do. TUT answers travellers in twelve languages and names the page behind each answer.', proof: 'Try TUT', message: 'Hi, I want to build an app or AI agent.' },
      clips: { tab: 'Clips from my streams', text: 'We find the moments chat went wild for, crop them to vertical, add captions and send them ready to post.', proof: 'Watch the clips', message: 'Hi, I want clips made from my streams.' },
    },
  },
  ventures: { heading: 'Products we run ourselves', sub: 'We build for clients the same way we build these.' },
  clips: {
    heading1: 'Streams in.', heading2: 'Clips out.',
    text: 'AutoClipper found, cut, cropped and captioned every clip here without manual editing.',
    cta: 'Get clips for your stream', all: 'Watch all clips', code: 'Read the code', message: 'Hi, I want clips made from my streams.',
  },
  demos: { heading: 'Try something', sub: 'Eight small demos that run right on this page.' },
  process: { heading: 'How it goes', film: 'A short animation: an idea becomes a plan, the plan becomes a website and a phone version, and visitors arrive.' },
  founder: {
    quote: 'I worked on the alignment systems behind frontier models. Now I use that same precision to build AI products for businesses here.',
    role: 'Founder. Former Human Data Lead at xAI.',
    story: 'Read the full story',
  },
  open: { heading: 'Free tools from the studio', sub: 'Open source. Clone them and run them on your own machine.', all: 'All open-source projects', code: 'View code' },
  faq: {
    heading: 'Before you message us',
    items: [
      { q: 'How long does it take?', a: 'The first working version usually takes 2 to 4 weeks. We agree the scope in one call before anything is built.' },
      { q: 'Who owns the result?', a: 'You do. Code, domain, accounts and data are handed over at the end of the project. Maintenance is optional.' },
      { q: 'Do you work in Arabic?', a: 'Yes. We work in Egyptian Arabic, formal Arabic and English, and we build products in all three.' },
      { q: 'What does it cost?', a: 'It depends on the scope. Send a few lines about what you need and we will reply with a quote.' },
      { q: 'What is MB AI Group?', a: 'An AI product studio in Cairo and Dubai, founded by Mohanad Barakat, a former Human Data Lead at xAI. We build for clients and run our own products: AutoLeadss, TUT, IBNI, Virlo Studio and Be3ly.' },
    ],
  },
  contact: { heading: 'Tell us what you need.', text: 'A few lines on WhatsApp is enough. We usually reply within a few hours.', whatsapp: 'Message us on WhatsApp', message: 'Hi MB AI Group, I have a project in mind.' },
};

const ar: HomeCopy = {
  hero: {
    line1: 'عندك فكرة؟',
    line2: 'نطلقها لك خلال أسابيع.',
    sub: 'نصمّم ونبني المواقع والتطبيقات ووكلاء الذكاء الاصطناعي وأدوات الفيديو من القاهرة، بالعربية والإنجليزية.',
    whatsapp: 'ابدأ على واتساب',
    work: 'شاهد أعمالنا',
    pause: 'إيقاف العرض', play: 'تشغيل العرض', prev: 'المنتج السابق', next: 'المنتج التالي', carousel: 'منتجاتنا',
  },
  products: {
    tut: 'مرشد سفر لمصر يذكر مصدر كل إجابة.',
    virlo: 'جملة واحدة تصبح فيديو متحركًا، بمساعدة Claude أو ChatGPT.',
    autoleadss: 'وكلاء ذكاء اصطناعي يردّون على عملاء واتساب في ثوانٍ.',
    ibni: 'متجر أونلاين مع طلبات واتساب وحجز المواعيد.',
    be3ly: 'شارك رابطًا واربح من البيع.',
    clips: 'يحوّل البث المباشر إلى مقاطع عمودية مع ترجمة مكتوبة.',
  },
  ticker: ['مواقع', 'متاجر إلكترونية', 'وكلاء ذكاء اصطناعي', 'تطبيقات للموبايل أولًا', 'عملاء جدد', 'مقاطع من البث', 'عربي وإنجليزي', 'صُنع في القاهرة'],
  dogs: 'رعد وسبايكي، كلبا الاستوديو، يمشيان فوق الشريط',
  needs: {
    heading: 'ماذا تحتاج؟',
    sub: 'اختر واحدًا وسنريك شيئًا مشابهًا بنيناه بالفعل.',
    ask: 'اسأل عن هذا',
    items: {
      site: { tab: 'موقع أو متجر', text: 'موقع سريع مع الدفع الإلكتروني، تملكه وتعدّله بنفسك. بنينا متجر Lash Cartel الذي يبيع أونلاين بالدفع عبر Stripe.', proof: 'زر Lash Cartel', message: 'مرحبًا، أحتاج موقعًا أو متجرًا إلكترونيًا.' },
      leads: { tab: 'عملاء وحجوزات أكثر', text: 'يبني AutoLeadss وكيلًا ذكيًا على واتساب يردّ في ثوانٍ ويسأل الأسئلة المناسبة ويحجز الموعد، مع صفحات هبوط لإعلاناتك.', proof: 'زر AutoLeadss', message: 'مرحبًا، أريد عملاء وحجوزات أكثر.' },
      app: { tab: 'تطبيق أو وكيل ذكي', text: 'أخبرنا بالمهمة المطلوبة. TUT يجيب المسافرين باثنتي عشرة لغة ويذكر الصفحة التي جاءت منها كل إجابة.', proof: 'جرّب TUT', message: 'مرحبًا، أريد بناء تطبيق أو وكيل ذكي.' },
      clips: { tab: 'مقاطع من بثّي', text: 'نجد اللحظات التي اشتعل فيها الشات، ونقصّها عموديًا، ونضيف الترجمة المكتوبة، ونرسلها جاهزة للنشر.', proof: 'شاهد المقاطع', message: 'مرحبًا، أريد مقاطع من البث المباشر الخاص بي.' },
    },
  },
  ventures: { heading: 'منتجات نديرها بأنفسنا', sub: 'نبني لعملائنا بالطريقة نفسها التي نبني بها هذه المنتجات.' },
  clips: {
    heading1: 'بث يدخل.', heading2: 'مقاطع تخرج.',
    text: 'كل مقطع هنا وجده AutoClipper وقصّه وأضاف ترجمته المكتوبة دون مونتاج يدوي.',
    cta: 'احصل على مقاطع لبثّك', all: 'شاهد كل المقاطع', code: 'اطّلع على الكود', message: 'مرحبًا، أريد مقاطع من البث المباشر الخاص بي.',
  },
  demos: { heading: 'جرّب بنفسك', sub: 'ثماني تجارب صغيرة تعمل داخل هذه الصفحة.' },
  process: { heading: 'كيف نعمل', film: 'رسم متحرك قصير: فكرة تصبح خطة، ثم موقعًا ونسخة للهاتف، ثم يصل الزوار.' },
  founder: {
    quote: 'عملت على أنظمة المواءمة وراء أكثر النماذج تقدمًا. واليوم أستخدم الدقة نفسها لبناء منتجات ذكاء اصطناعي للأعمال هنا.',
    role: 'المؤسس. قائد سابق لفريق البيانات البشرية في xAI.',
    story: 'اقرأ القصة كاملة',
  },
  open: { heading: 'أدوات مجانية من الاستوديو', sub: 'مفتوحة المصدر. انسخها وشغّلها على جهازك.', all: 'كل المشاريع المفتوحة المصدر', code: 'شاهد الكود' },
  faq: {
    heading: 'قبل أن تراسلنا',
    items: [
      { q: 'كم يستغرق العمل؟', a: 'أول نسخة عاملة تستغرق عادةً من أسبوعين إلى أربعة أسابيع. نتفق على النطاق في مكالمة واحدة قبل البدء.' },
      { q: 'من يملك النتيجة؟', a: 'أنت. نسلّمك الكود والنطاق والحسابات والبيانات في نهاية المشروع، والصيانة اختيارية.' },
      { q: 'هل تعملون بالعربية؟', a: 'نعم. نعمل بالعامية المصرية والفصحى والإنجليزية، ونبني منتجات باللغات الثلاث.' },
      { q: 'كم التكلفة؟', a: 'تعتمد على النطاق. أرسل بضعة أسطر عمّا تحتاجه وسنردّ عليك بعرض سعر.' },
      { q: 'ما هي MB AI Group؟', a: 'استوديو منتجات ذكاء اصطناعي في القاهرة ودبي، أسّسه مهند بركات، القائد السابق لفريق البيانات البشرية في xAI. نبني لعملائنا وندير منتجاتنا: AutoLeadss وTUT وIBNI وVirlo Studio وBe3ly.' },
    ],
  },
  contact: { heading: 'أخبرنا بما تحتاجه.', text: 'بضعة أسطر على واتساب تكفي. نردّ عادةً خلال ساعات قليلة.', whatsapp: 'راسلنا على واتساب', message: 'مرحبًا MB AI Group، لديّ فكرة مشروع.' },
};

const franco: HomeCopy = {
  hero: {
    line1: '3andak fekra?',
    line2: 'Hanetla3ha live fi asabee3.',
    sub: 'Benesammem w nebni websites w apps w AI agents w video tools men el Qahera, bel 3arabi wel English.',
    whatsapp: 'Ebda2 3ala WhatsApp',
    work: 'Shoof shoghlena',
    pause: 'Wa22af el slideshow', play: 'Shaghal el slideshow', prev: 'El product elly 2abl', next: 'El product elly ba3d', carousel: 'El products bta3etna',
  },
  products: {
    tut: 'Guide lel safar fi Masr beywareek el masdar.',
    virlo: 'Gomla wa7da teb2a video animated, b Claude aw ChatGPT.',
    autoleadss: 'AI agents beyrodo 3ala 3omala2 WhatsApp fi sawany.',
    ibni: 'Online store b orders 3ala WhatsApp w 7agz mawa3eed.',
    be3ly: 'Share link, w eksab men el bee3.',
    clips: 'Bey7awel el livestreams le clips toleyya b captions.',
  },
  ticker: ['Websites', 'Online stores', 'AI agents', 'Mobile apps', 'Leads', 'Stream clips', '3arabi w English', 'Ma3mool fel Qahera'],
  dogs: 'Raad w Spiky, kelab el studio, beyetmasho 3ala el banner',
  needs: {
    heading: 'Me7tag eh?',
    sub: 'E5tar wa7da, w hanwareek 7aga shabahha ehna baneynaha.',
    ask: 'Es2al 3an da',
    items: {
      site: { tab: 'Website aw store', text: 'Site saree3 b checkout, melkak w te3addel feh. Baneyna store Lash Cartel, w beybee3 online b Stripe.', proof: 'Zoor Lash Cartel', message: 'Hi, me7tag website aw online store.' },
      leads: { tab: 'Leads w 7ogozat aktar', text: 'AutoLeadss beyebni AI agent 3ala WhatsApp beyrod fi sawany, yes2al el as2ela el sa7, w ye7gez el ma3ad, w kaman lead pages lel ads.', proof: 'Zoor AutoLeadss', message: 'Hi, 3ayez leads w 7ogozat aktar.' },
      app: { tab: 'App aw AI agent', text: '2olna el shoghlana elly el mafrood ye3melha. TUT beyrod 3ala el mosafreen b 12 lugha w bey2ool el page elly gab menha.', proof: 'Garrab TUT', message: 'Hi, 3ayez abni app aw AI agent.' },
      clips: { tab: 'Clips men el streams', text: 'Bnela2i el la7azat elly el chat etgannen feeha, w ne2oss-ha toleyya, w n7ot captions, w neb3atha gahza lel post.', proof: 'Shoof el clips', message: 'Hi, 3ayez clips men el streams bta3ti.' },
    },
  },
  ventures: { heading: 'Products ehna beneshaghalha', sub: 'Benebni lel clients b nafs el taree2a.' },
  clips: {
    heading1: 'Stream yed5ol.', heading2: 'Clips tetla3.',
    text: 'Kol clip hena AutoClipper la2ah w 2assoh w 7at el captions, men gher montage yadawi.',
    cta: 'Hat clips lel stream bta3ak', all: 'Shoof kol el clips', code: 'Shoof el code', message: 'Hi, 3ayez clips men el streams bta3ti.',
  },
  demos: { heading: 'Garrab b nafsak', sub: '8 demos so3ayareen shaghaleen fel page di.' },
  process: { heading: 'Ezay benashtaghal', film: 'Animation 2osayara: el fekra betb2a plan, w el plan yeb2a website w version lel mobile, w ba3dein el nas tewsal.' },
  founder: {
    quote: 'Eshtaghalt 3ala el alignment systems elly wara a2wa el models. Delwa2ti basta5dem nafs el de22a 3ashan abni AI products lel businesses hena.',
    role: 'Founder. Kan Human Data Lead fi xAI.',
    story: 'E2ra el 2essa kamla',
  },
  open: { heading: 'Tools free men el studio', sub: 'Open source. E3mel clone w shaghalha 3ala gehazak.', all: 'Kol el open-source projects', code: 'Shoof el code' },
  faq: {
    heading: '2abl ma teb3atlena',
    items: [
      { q: 'Beya5od 2ad eh wa2t?', a: 'Awel version shaghala 3adatan beta5od 2 le 4 asabee3. Bnettefe2 3ala el scope fi call wa7da 2abl ma nebda2.' },
      { q: 'Meen beyemlek el natiga?', a: 'Enta. El code wel domain wel accounts wel data beyetsalemolak fi akher el project. El maintenance e5tiyari.' },
      { q: 'Beteshtaghalo bel 3arabi?', a: 'Aywa. Bel masry wel fos7a wel English, w benebni products bel talata.' },
      { q: 'Beykallef kam?', a: '3ala 7asab el scope. Eb3at satreen 3an elly me7tago w hanrod 3aleik b quote.' },
      { q: 'Eh heya MB AI Group?', a: 'AI product studio fel Qahera w Dubai, assesha Mohanad Barakat, kan Human Data Lead fi xAI. Benebni lel clients w beneshaghal products bta3etna: AutoLeadss, TUT, IBNI, Virlo Studio w Be3ly.' },
    ],
  },
  contact: { heading: '2olna me7tag eh.', text: 'Satreen 3ala WhatsApp kefaya. 3adatan bnerod fi kam sa3a.', whatsapp: 'Eb3atlena 3ala WhatsApp', message: 'Hi MB AI Group, 3andi fekret project.' },
};

export const HOME: Record<Locale, HomeCopy> = { en, ar, franco };

export function useHome(): HomeCopy {
  return HOME[useI18n().locale];
}
