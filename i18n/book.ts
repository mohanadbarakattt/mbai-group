import type { Locale } from './types';
import { useI18n } from './context';

/** Copy for the paid consultation page and its band on the home page. */
export interface BookCopy {
  band: { heading: string; text: string; cta: string };
  seo: [title: string, description: string]; title: string; lede: string; free: string; freeMessage: string;
  length: string; min: string; perMin: (n: number) => string;
  when: string; zone: (z: string) => string; pickDay: string; noTimes: string;
  you: string; name: string; email: string; topic: string; topicHint: string; hold: string; holding: string; next: string;
  pay: string; paySteps: string; amount: string; reference: string; referenceHint: string; copy: string; copied: string; until: (t: string) => string;
  proof: string; proofHint: string; send: string; sending: string; replace: string;
  status: Record<'held' | 'review' | 'confirmed' | 'late' | 'expired' | 'cancelled', [string, string]>;
  tell: string; tellMessage: (r: string) => string; another: string; keep: string;
  closed: string; closedText: string; closedCta: string; loading: string; loadFailed: string; retry: string; yours: string;
  errors: Record<'details' | 'time' | 'taken' | 'many' | 'slow' | 'file' | 'big' | 'missing' | 'server', string>;
  refund: [title: string, rules: string[], note: string];
  film: string; pause: string; play: string;
}

const en: BookCopy = {
  band: { heading: 'An hour with the founder', text: 'Bring a plan or a stuck project. 30 minutes is $350, an hour is $500.', cta: 'Pick a time' },
  seo: ['Book an AI and product consultation · MB AI Group', 'A one to one online call with Mohanad Barakat about your website, app, AI agent or product. 30 minutes for $350 or an hour for $500, paid by wire transfer.'],
  title: 'Book a consultation', lede: 'One to one, online, with Mohanad Barakat. Pick a time, pay by wire transfer, attach the proof.',
  free: 'Only want a quote for a project? That is free, message us.', freeMessage: 'Hi MB AI Group, I would like a quote for a project.',
  length: 'How long?', min: 'minutes', perMin: (n) => `$${n}`,
  when: 'When?', zone: (z) => `Times are in your time zone, ${z}.`, pickDay: 'Pick a day to see its times.', noTimes: 'No free times in the next 30 days. Message us and we will find one.',
  you: 'Who is coming?', name: 'Your name', email: 'Your email', topic: 'What do you want to talk about?', topicHint: 'A few lines help us prepare. Links are welcome.', hold: 'Hold this time', holding: 'Holding it', next: 'Next you get the bank details. Your time is held for 24 hours.',
  pay: 'Send the transfer', paySteps: 'Send it from your bank, then attach the receipt below.', amount: 'Amount', reference: 'Reference', referenceHint: 'Write this in the transfer note so we can match it.', copy: 'Copy', copied: 'Copied', until: (t) => `We hold this time until ${t}.`,
  proof: 'Attach proof of payment', proofHint: 'A photo, screenshot or PDF of the receipt, up to 4 MB.', send: 'Send proof', sending: 'Sending', replace: 'Send a different file',
  status: {
    held: ['Your time is held', 'It becomes yours once the transfer arrives.'],
    review: ['We have your proof', 'We check that the transfer arrived, then confirm your call by email.'],
    confirmed: ['Your call is confirmed', 'See you then. We send the link by email.'],
    late: ['We have your proof, but this time was taken', 'Your 24 hours ran out and someone else booked it. Message us and we will agree on another time.'],
    expired: ['This time is no longer held', 'If you already paid, attach the proof below. If not, pick a new time.'],
    cancelled: ['This booking was cancelled', 'If that is a surprise, message us.'],
  },
  tell: 'Tell us on WhatsApp', tellMessage: (r) => `Hi, I booked a consultation. My reference is ${r}.`, another: 'Book another time', keep: 'This page remembers your booking on this device.',
  closed: 'Message us to book', closedText: 'Online booking is not open yet. Send us the day and time you want on WhatsApp.', closedCta: 'Ask for a time',
  loading: 'Finding free times', loadFailed: 'The free times did not load.', retry: 'Try again', yours: 'Your booking',
  errors: { details: 'Check your name, email and topic.', time: 'That time cannot be booked any more. Pick another.', taken: 'Someone just took that time. Pick another.', many: 'You are already holding two times. Pay for one of them first, or message us.', slow: 'Too many tries. Wait a minute, then try again.', file: 'That file did not work. Use a JPG, PNG, WebP or PDF up to 4 MB.', big: 'That file is over 4 MB. Try a screenshot.', missing: 'We could not find this booking. Message us on WhatsApp.', server: 'That did not work. Try again in a moment.' },
  refund: ['Refunds and changes', [
    'Cancel 24 hours or more before the call: full refund, or a new time.',
    'Less than 24 hours: no refund, but you can move the call once if you tell us before it starts.',
    'You miss the call without telling us: no refund.',
    'We cancel, or your time was taken: you choose a full refund or a new time.',
    'We send refunds to the account that paid, within 14 days. We cover our bank\'s fee; yours may charge its own.',
  ], 'Rights your local law gives you still apply.'],
  film: 'A short animation: a day is picked, the transfer is sent, the receipt is attached and the call starts.', pause: 'Pause', play: 'Play',
};

const ar: BookCopy = {
  band: { heading: 'ساعة مع المؤسس', text: 'هات خطتك أو مشروعك المتعثّر. 30 دقيقة بـ 350 دولارًا، والساعة بـ 500 دولار.', cta: 'اختر موعدًا' },
  seo: ['احجز استشارة في الذكاء الاصطناعي والمنتجات · MB AI Group', 'مكالمة فردية أونلاين مع مهند بركات عن موقعك أو تطبيقك أو وكيل الذكاء الاصطناعي. 30 دقيقة بـ 350 دولارًا أو ساعة بـ 500 دولار، بتحويل بنكي.'],
  title: 'احجز استشارة', lede: 'مكالمة فردية أونلاين مع مهند بركات. اختر الموعد، وادفع بتحويل بنكي، وأرفق الإيصال.',
  free: 'تريد عرض سعر لمشروع فقط؟ هذا مجاني، راسلنا.', freeMessage: 'مرحبًا MB AI Group، أريد عرض سعر لمشروع.',
  length: 'كم المدة؟', min: 'دقيقة', perMin: (n) => `${n} دولار`,
  when: 'متى؟', zone: (z) => `المواعيد بتوقيتك المحلي، ${z}.`, pickDay: 'اختر يومًا لتظهر مواعيده.', noTimes: 'لا توجد مواعيد متاحة خلال 30 يومًا. راسلنا وسنجد لك موعدًا.',
  you: 'من سيحضر؟', name: 'اسمك', email: 'بريدك الإلكتروني', topic: 'عمّ تريد أن نتحدث؟', topicHint: 'بضعة أسطر تساعدنا على الاستعداد، ويمكنك إضافة روابط.', hold: 'احجز هذا الموعد مؤقتًا', holding: 'جارٍ الحجز', next: 'بعدها تظهر لك بيانات البنك، ونحتفظ بموعدك 24 ساعة.',
  pay: 'أرسل التحويل', paySteps: 'حوّل المبلغ من بنكك، ثم أرفق الإيصال بالأسفل.', amount: 'المبلغ', reference: 'رقم المرجع', referenceHint: 'اكتبه في ملاحظة التحويل حتى نتعرّف عليه.', copy: 'نسخ', copied: 'تم النسخ', until: (t) => `نحتفظ بهذا الموعد حتى ${t}.`,
  proof: 'أرفق إثبات الدفع', proofHint: 'صورة أو لقطة شاشة أو ملف PDF للإيصال، بحد أقصى 4 ميجابايت.', send: 'أرسل الإثبات', sending: 'جارٍ الإرسال', replace: 'أرسل ملفًا آخر',
  status: {
    held: ['موعدك محجوز مؤقتًا', 'يصبح مؤكدًا عند وصول التحويل.'],
    review: ['وصلنا إثبات الدفع', 'نتحقق من وصول التحويل، ثم نؤكد مكالمتك عبر البريد.'],
    confirmed: ['تم تأكيد مكالمتك', 'نراك في الموعد. نرسل لك الرابط عبر البريد.'],
    late: ['وصلنا إثبات الدفع، لكن الموعد لم يعد متاحًا', 'انتهت مهلة 24 ساعة وحجزه شخص آخر. راسلنا لنتفق على موعد جديد.'],
    expired: ['لم يعد هذا الموعد محجوزًا', 'إن كنت قد دفعت فأرفق الإثبات بالأسفل، وإلا فاختر موعدًا جديدًا.'],
    cancelled: ['أُلغي هذا الحجز', 'إن لم تتوقع ذلك فراسلنا.'],
  },
  tell: 'أخبرنا على واتساب', tellMessage: (r) => `مرحبًا، حجزت استشارة. رقم المرجع ${r}.`, another: 'احجز موعدًا آخر', keep: 'تتذكر هذه الصفحة حجزك على هذا الجهاز.',
  closed: 'راسلنا للحجز', closedText: 'الحجز عبر الموقع لم يُفتح بعد. أرسل لنا اليوم والوقت المناسبين على واتساب.', closedCta: 'اطلب موعدًا',
  loading: 'نبحث عن المواعيد المتاحة', loadFailed: 'لم تظهر المواعيد المتاحة.', retry: 'حاول مرة أخرى', yours: 'حجزك',
  errors: { details: 'راجع الاسم والبريد والموضوع.', time: 'لم يعد هذا الموعد متاحًا للحجز. اختر غيره.', taken: 'حجز شخص آخر هذا الموعد للتو. اختر غيره.', many: 'لديك موعدان محجوزان مؤقتًا. ادفع لأحدهما أولًا أو راسلنا.', slow: 'محاولات كثيرة. انتظر دقيقة ثم حاول.', file: 'لم يعمل هذا الملف. استخدم JPG أو PNG أو WebP أو PDF حتى 4 ميجابايت.', big: 'الملف أكبر من 4 ميجابايت. جرّب لقطة شاشة.', missing: 'لم نجد هذا الحجز. راسلنا على واتساب.', server: 'لم ينجح ذلك. حاول بعد قليل.' },
  refund: ['الإلغاء واسترداد المبلغ', [
    'إذا ألغيت قبل المكالمة بـ 24 ساعة أو أكثر: تسترد المبلغ كاملًا، أو تختار موعدًا جديدًا.',
    'أقل من 24 ساعة: لا يُسترد المبلغ، ويمكنك نقل المكالمة مرة واحدة إذا أخبرتنا قبل بدايتها.',
    'إذا فاتتك المكالمة دون أن تخبرنا: لا يُسترد المبلغ.',
    'إذا ألغينا نحن، أو لم يعد موعدك متاحًا: تختار استرداد المبلغ كاملًا أو موعدًا جديدًا.',
    'نعيد المبلغ إلى الحساب الذي دفع خلال 14 يومًا. نتحمل رسوم بنكنا، وقد يخصم بنكك رسومه.',
  ], 'تبقى الحقوق التي يمنحها لك قانون بلدك سارية.'],
  film: 'رسم متحرك قصير: اختيار يوم، ثم إرسال التحويل، ثم إرفاق الإيصال، ثم بدء المكالمة.', pause: 'إيقاف', play: 'تشغيل',
};

const franco: BookCopy = {
  band: { heading: 'Sa3a ma3 el founder', text: 'Hat el plan aw el project elly wa2ef. 30 de2ee2a b $350, w el sa3a b $500.', cta: 'E5tar ma3ad' },
  seo: ['E7gez consultation · MB AI Group', 'Call online ma3 Mohanad Barakat 3an el website aw el app aw el AI agent bta3ak. 30 de2ee2a b $350 aw sa3a b $500.'],
  title: 'E7gez consultation', lede: 'Call online one to one ma3 Mohanad Barakat. E5tar ma3ad, edfa3 b wire transfer, w erfe2 el receipt.',
  free: '3ayez quote le project bas? Da free, eb3atlena.', freeMessage: 'Hi MB AI Group, 3ayez quote le project.',
  length: '2ad eh?', min: 'de2ee2a', perMin: (n) => `$${n}`,
  when: 'Emta?', zone: (z) => `El mawa3eed b taw2eetak, ${z}.`, pickDay: 'E5tar yom 3ashan tetla3 mawa3eedo.', noTimes: 'Mafeesh mawa3eed fadya fel 30 yom elly gayeen. Eb3atlena w hanla2i wa7ed.',
  you: 'Meen gay?', name: 'Esmak', email: 'El email bta3ak', topic: '3ayez netkallem fi eh?', topicHint: 'Satreen yesa3dona ne7addar. Momken te7ot links.', hold: 'Emsek el ma3ad da', holding: 'Benemseko', next: 'Ba3daha hatetla3lak bayanat el bank. Benemsek el ma3ad 24 sa3a.',
  pay: 'Eb3at el transfer', paySteps: 'Eb3ato men el bank bta3ak, w ba3dein erfe2 el receipt ta7t.', amount: 'El mablagh', reference: 'Reference', referenceHint: 'Ektebo fel note bta3et el transfer 3ashan ne3rafo.', copy: 'Copy', copied: 'Copied', until: (t) => `Maskeen el ma3ad da l7ad ${t}.`,
  proof: 'Erfe2 proof of payment', proofHint: 'Soora aw screenshot aw PDF lel receipt, l7ad 4 MB.', send: 'Eb3at el proof', sending: 'Beyetb3et', replace: 'Eb3at file tani',
  status: {
    held: ['El ma3ad mamsook lek', 'Haykoon bta3ak lamma el transfer yewsal.'],
    review: ['El proof weselna', 'Hanet2akked en el transfer wesel, w ne2akked el call 3al email.'],
    confirmed: ['El call et2akkedet', 'Neshoofak sa3et-ha. Hanb3at el link 3al email.'],
    late: ['El proof weselna, bas el ma3ad et7agaz', 'El 24 sa3a 5elset w 7ad tani 7agazo. Eb3atlena w nettefe2 3ala ma3ad tani.'],
    expired: ['El ma3ad da mab2ash mamsook', 'Law dafa3t erfe2 el proof ta7t. Law la2, e5tar ma3ad gdeed.'],
    cancelled: ['El 7agz da etlagha', 'Law da mofag2a, eb3atlena.'],
  },
  tell: '2olna 3ala WhatsApp', tellMessage: (r) => `Hi, 7agazt consultation. El reference bta3i ${r}.`, another: 'E7gez ma3ad tani', keep: 'El page di btefteker el 7agz bta3ak 3al gehaz da.',
  closed: 'Eb3atlena 3ashan te7gez', closedText: 'El 7agz online lessa mafta7sh. Eb3atlena el yom wel sa3a elly tnasbak 3ala WhatsApp.', closedCta: 'Otlob ma3ad',
  loading: 'Bendawar 3ala mawa3eed fadya', loadFailed: 'El mawa3eed matla3etsh.', retry: 'Garrab tani', yours: 'El 7agz bta3ak',
  errors: { details: 'Rage3 el esm wel email wel mawdoo3.', time: 'El ma3ad da mab2ash yenfa3. E5tar wa7ed tani.', taken: '7ad lessa wa5ed el ma3ad da. E5tar wa7ed tani.', many: 'Enta masek ma3adeen. Edfa3 le wa7ed el awel aw eb3atlena.', slow: 'Mo7awlat keteer. Estanna de2ee2a w garrab.', file: 'El file da manfa3sh. JPG aw PNG aw WebP aw PDF l7ad 4 MB.', big: 'El file akbar men 4 MB. Garrab screenshot.', missing: 'Mal2enash el 7agz da. Eb3atlena 3ala WhatsApp.', server: 'Manfa3sh. Garrab ba3d shwaya.' },
  refund: ['El refund wel taghyeer', [
    'Law laghet 24 sa3a aw aktar 2abl el call: beterga3lak el feloos kolaha, aw te5tar ma3ad gdeed.',
    'A2al men 24 sa3a: mafeesh refund, bas momken ten2el el call marra wa7da law 2oltelna 2abl ma tebda2.',
    'Law ma7adartsh men gheir ma te2ool: mafeesh refund.',
    'Law e7na laghena, aw ma3adak et7agaz: te5tar refund kamel aw ma3ad gdeed.',
    'Benraga3 el feloos lel account elly dafa3, fi 14 yom. E7na benedfa3 rosoom el bank bta3na, w el bank bta3ak momken ye5sem rosoomo.',
  ], 'El 7o2oo2 elly 2anoon baladak bye-deehalak lessa sarya.'],
  film: 'Animation 2osayara: e5teyar yom, eb3at el transfer, erfe2 el receipt, w el call tebda2.', pause: 'Wa22af', play: 'Shaghal',
};

export const BOOK: Record<Locale, BookCopy> = { en, ar, franco };
export const useBook = () => BOOK[useI18n().locale];
