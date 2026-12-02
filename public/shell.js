/* Hekaya Hob shell: header, mobile tab bar, footer and AR/EN i18n (shared by all pages) */
(function () {
  if (window.HK) return;
  const D = {
    ar: {
      search_btn: "بحث", search_placeholder: "ابحث عن هدية أو ذكرى أو تجربة…", search_hint: "اكتب كلمة للبحث · Esc للإغلاق", search_empty: "مفيش نتائج مطابقة. جرّب كلمة تانية.", search_group_create: "صناعة الهدايا", search_group_memories: "الذكريات", search_group_discover: "اكتشف واستمتع", search_group_account: "حسابك", journey_kicker:"عالمك يبدأ من هنا", journey_title:"إيه الحكاية اللي عايز تعيشها النهارده؟", journey_sub:"اختار تجربتك، وإحنا نوصّلك للمكان اللي يحوّل فكرتك للحظة تستاهل تفضل.", journey_badge_create:"الأكثر تميزًا", journey_create_t:"اصنع هدية لا تتنسي", journey_create_d:"رسالة وصور وصوت ومفاجأة بتصميمك، في تجربة واحدة.", journey_create_go:"ابدأ صناعة هديتك", journey_badge_memory:"لحظاتكم الخاصة", journey_memory_t:"احفظ حكايتكم", journey_memory_d:"اجمع الصور والرسائل والتواريخ في مساحة واحدة ترجعولها.", journey_memory_go:"ادخل عالم الذكريات", journey_badge_store:"هدايا على أرض الواقع", journey_store_t:"اختار هدية من المتجر", journey_store_d:"اكتشف منتجات وهدايا تقدر تضيف لها لمستك الشخصية.", journey_store_go:"اكتشف المتجر", journey_badge_play:"شاركوا اللحظة", journey_play_t:"العبوا واكتشفوا بعض", journey_play_d:"أسئلة وتحديات لطيفة تقرّب المسافات وتخلق ذكريات جديدة.", journey_play_go:"ابدأوا اللعب", journey_foot:"مش عارف تبدأ منين؟", journey_foot_link:"استكشف أدوات حكاية حب واكتشف فكرتك", nav_home: "الرئيسية", nav_studio: "اصنع هديتك", nav_stories: "حكايتنا", nav_future: "رسائل المستقبل", nav_album: "ألبوم الذكريات", nav_quiz: "ألعابنا", nav_tools: "استكشف", nav_offers: "العروض", nav_store: "المتجر", nav_gift_experience: "مخطط هديتي", nav_account: "هداياي", nav_admin: "الإدارة",
      lang_btn: "English", foot_tag: "اصنع لحظة، مش رسالة.", world_title:"مشاعر تتحول لحكايات", world_sub:"مساحة واحدة لذكرياتكم ورسائلكم ومفاجآتكم، من أول فكرة لحد ما توصل للشخص اللي بتحبوه.", world_story_t:"حكايتنا", world_story_d:"خط زمني يجمع أول لقاء وأجمل اللحظات والمناسبات.", world_future_t:"رسائل المستقبل", world_future_d:"اكتب رسالة مشفّرة لا تُفتح إلا في الموعد اللي تختاره.", world_album_t:"ألبوم الذكريات", world_album_d:"صور وتعليقات وموسيقى تجمع تفاصيل حكايتكم.", world_quiz_t:"لعبة اعرفني", world_quiz_d:"أسئلة وتحديات تكشف مين عارف التاني أكتر.", world_vouchers_t:"كوبونات المشاعر", world_vouchers_d:"قسائم لطيفة لخروجة أو وقت مميز أو مفاجأة.", world_countdown_t:"عداد المناسبات", world_countdown_d:"عد تنازلي لعيد ميلاد أو ذكرى أو يوم منتظر.", world_daily_t:"مفاجأة كل يوم", world_daily_d:"جهّز رسائل تظهر واحدة كل يوم لحد آخر مفاجأة.", world_cta:"اكتشف عالم الحكايات", foot_priv: "الهدايا تتصنع وتتشفّر داخل جهازك، وكلمة السر ما بتتبعتش لأي سيرفر.", foot_rights: "جميع الحقوق محفوظة",
      meta_title: "حكاية حب | هدايا رقمية فاخرة", meta_desc: "اصنع هدية رقمية مشفّرة بكلمة سر: رسالتك وصورك وصوتك وموسيقاك في رابط واحد تتفتح بلحظة سينمائية.",
      h_kicker: "هدايا رقمية فاخرة", h_title: "اصنع لحظة، مش رسالة",
      h_lead: "هدية مشفّرة بكلمة سر بتتفتح بلحظة سينمائية: رسالتك وصورك وصوتك وموسيقاك، في رابط واحد تبعته لمن تحب.",
      h_cta1: "اصنع لحظتك", h_cta2: "شوف الأفكار", h_t1: "تشفير AES داخل جهازك", h_t2: "تبدأ من غير حساب", h_t3: "يفتح على أي متصفح",
      how_title: "إزاي بتشتغل؟", how_sub: "ثلاث خطوات وهديتك جاهزة.",
      s1_t: "اكتب وأضف", s1_d: "رسالة، صورة، تسجيل بصوتك، وموسيقى.", s2_t: "اقفلها بكلمة سر", s2_d: "الهدية بتتشفّر قبل ما تخرج من جهازك.", s3_t: "ابعتها وشوف اللحظة", s3_d: "رابط أو ملف أو كود QR.",
      ideas_title: "لكل مناسبة حكاية", ideas_sub: "اختار مناسبة وابدأ.",
      i_birthday: "عيد ميلاد", i_love: "عيد الحب", i_wedding: "خطوبة وزواج", i_mother: "عيد الأم", i_sorry: "مصالحة", i_grad: "تخرج",
      feat_title: "كل أدوات الحكاية", feat_sub: "أكتر من مجرد رسالة.",
      f_build_t: "صانع الهدايا", f_build_d: "رسالة وصورة وصوت وكلمة سر، وكبسولة زمن.",
      f_ai_t: "كاتب رسائل الحب", f_ai_d: "اقتراحات رسائل بنبرة تختارها.",
      f_phrases_t: "مكتبة الرسائل والعبارات", f_phrases_d: "13 مناسبة و5 نبرات ورسائل قابلة للحفظ والمشاركة.",
      f_treasure_t: "كنز الحب", f_treasure_d: "ألغاز عن ذكرياتكم تفتح الهدية.",
      f_wed_t: "دعوة فرح", f_wed_d: "عدّ تنازلي وخريطة وردّ بالحضور.",
      f_quiz_t: "تعرفني قد إيه؟", f_quiz_d: "اختبار تبعته وتشوف نتيجة اللي جاوب.",
      f_wheel_t: "عجلة الحظ", f_wheel_d: "لفّة كل يوم وكوبون خصم.",
      f_qr_t: "كود QR", f_qr_d: "حوّل أي رابط لكود تطبعه.",
      f_store_t: "المتجر", f_store_d: "هدايا ومنتجات للتوصيل.",
      offer_t: "عجلة الحظ كل يوم", offer_d: "لفّ واكسب كوبون خصم لحد 20% على طلبك.", offer_cta: "جرّب حظك",
      faq_title: "أسئلة شائعة",
      q1: "هل هديتي آمنة؟", a1: "لو حطيت كلمة سر، المحتوى بيتشفّر في جهازك بتشفير AES. اختار كلمة طويلة، ولو نسيتها مفيش طريقة لاسترجاعها.",
      q2: "هل هي مجانية؟", a2: "صنع الهدية وتنزيلها مجاني. الروابط المحفوظة على السيرفر لها حد يومي، والمنتجات في المتجر بأسعارها.",
      q3: "إزاي أبعتها؟", a3: "بتبعتها كرابط أو ملف أو كود QR، وكلمة السر في رسالة منفصلة.",
      q4: "محتاج حساب؟", a4: "لا، تقدر تصنع هدية من غير حساب. الحساب بيفيدك في متابعة هداياك وطلباتك.",
      cta_t: "جاهز تصنع لحظتك؟", cta_d: "ابدأ دلوقتي، ومش هتاخد دقايق.", cta_btn: "اصنع هديتك",
    },
    en: {
      search_btn: "Search", search_placeholder: "Search gifts, memories or experiences…", search_hint: "Type to search · Esc to close", search_empty: "No matches. Try another search.", search_group_create: "Create", search_group_memories: "Memories", search_group_discover: "Discover & play", search_group_account: "Your account", journey_kicker:"Your world starts here", journey_title:"What kind of moment will you create today?", journey_sub:"Choose an experience and we’ll take you to the place where your idea becomes a moment worth keeping.", journey_badge_create:"A signature experience", journey_create_t:"Create an unforgettable gift", journey_create_d:"Your words, photos, voice and surprise — brought together in one personal experience.", journey_create_go:"Start creating your gift", journey_badge_memory:"Your special moments", journey_memory_t:"Keep your story", journey_memory_d:"Bring photos, letters and meaningful dates together in one place.", journey_memory_go:"Enter your memories", journey_badge_store:"Gifts in the real world", journey_store_t:"Find a gift in the store", journey_store_d:"Discover gifts and products you can make personal with your own touch.", journey_store_go:"Explore the store", journey_badge_play:"Share the moment", journey_play_t:"Play and discover each other", journey_play_d:"Lighthearted questions and challenges that bring you closer and create new memories.", journey_play_go:"Start playing", journey_foot:"Not sure where to begin?", journey_foot_link:"Explore Hekaya tools and find your idea", nav_home: "Home", nav_studio: "Create a gift", nav_stories: "Our story", nav_future: "Future letters", nav_album: "Memory album", nav_quiz: "Games", nav_tools: "Explore", nav_offers: "Offers", nav_store: "Store", nav_gift_experience: "Gift planner", nav_account: "My creations", nav_admin: "Admin",
      lang_btn: "عربي", foot_tag: "Create a moment, not a message.", world_title:"Turn feelings into stories", world_sub:"One place for your memories, letters and surprises — from the first idea to the person you love.", world_story_t:"Our story", world_story_d:"A timeline of your first meeting, favorite moments and milestones.", world_future_t:"Future letters", world_future_d:"Write an encrypted letter that unlocks on the date you choose.", world_album_t:"Memory album", world_album_d:"Photos, captions and music that bring your story together.", world_quiz_t:"Know me game", world_quiz_d:"Questions and challenges to see who knows whom best.", world_vouchers_t:"Feelings vouchers", world_vouchers_d:"Little coupons for a date, special time or surprise.", world_countdown_t:"Occasion countdown", world_countdown_d:"Count down to a birthday, anniversary or long-awaited day.", world_daily_t:"A surprise every day", world_daily_d:"Prepare messages that reveal one by one until the final surprise.", world_cta:"Explore the stories universe", foot_priv: "Gifts are built and encrypted on your device. Your password is never sent to any server.", foot_rights: "All rights reserved",
      meta_title: "Hekaya Hob | Luxury digital gifts", meta_desc: "Create an encrypted, password-protected digital gift: your words, photos, voice and music in one link that opens like a movie moment.",
      h_kicker: "Luxury digital gifts", h_title: "Create a moment, not a message",
      h_lead: "An encrypted, password-protected gift that opens like a movie moment: your words, photos, voice and music in one link to send to someone you love.",
      h_cta1: "Create your moment", h_cta2: "Explore ideas", h_t1: "AES encryption on your device", h_t2: "Start without an account", h_t3: "Opens in any browser",
      how_title: "How it works", how_sub: "Three steps and your gift is ready.",
      s1_t: "Write & add", s1_d: "A message, a photo, your own voice and music.", s2_t: "Lock it with a password", s2_d: "The gift is encrypted before it leaves your device.", s3_t: "Send it and watch the moment", s3_d: "A link, a file or a QR code.",
      ideas_title: "A story for every occasion", ideas_sub: "Pick an occasion and begin.",
      i_birthday: "Birthday", i_love: "Valentine's", i_wedding: "Engagement & wedding", i_mother: "Mother's Day", i_sorry: "Apology", i_grad: "Graduation",
      feat_title: "Everything for your story", feat_sub: "So much more than a message.",
      f_build_t: "Gift builder", f_build_d: "Message, photo, voice, password and a time capsule.",
      f_ai_t: "Love-letter writer", f_ai_d: "Message suggestions in the tone you choose.",
      f_phrases_t: "Message & phrase library", f_phrases_d: "13 occasions, five tones, and messages you can save and share.",
      f_treasure_t: "Love treasure hunt", f_treasure_d: "Riddles about your memories unlock the gift.",
      f_wed_t: "Wedding invitation", f_wed_d: "Countdown, map and RSVP.",
      f_quiz_t: "How well do you know me?", f_quiz_d: "A quiz you send, with the results.",
      f_wheel_t: "Lucky wheel", f_wheel_d: "A daily spin and a discount coupon.",
      f_qr_t: "QR codes", f_qr_d: "Turn any link into a printable code.",
      f_store_t: "Store", f_store_d: "Gifts and products, delivered.",
      offer_t: "Spin the wheel every day", offer_d: "Spin and win a coupon of up to 20% off your order.", offer_cta: "Try your luck",
      faq_title: "FAQ",
      q1: "Is my gift safe?", a1: "If you set a password, the content is encrypted on your device with AES. Choose a long password; if you forget it, it cannot be recovered.",
      q2: "Is it free?", a2: "Creating and downloading a gift is free. Links stored on the server have a daily limit, and store products are priced as listed.",
      q3: "How do I send it?", a3: "Send it as a link, a file or a QR code, and share the password in a separate message.",
      q4: "Do I need an account?", a4: "No, you can create a gift without one. An account helps you track your gifts and orders.",
      cta_t: "Ready to create your moment?", cta_d: "Start now. It takes only minutes.", cta_btn: "Create your gift",
    },
  };
  Object.assign(D.ar, {
    home_up_title:"مناسبات جاية تستاهل التحضير",home_up_sub:"ابدأ بدري، وخلي المفاجأة جاهزة في وقتها.",
    home_bday_t:"عيد ميلاد",home_bday_d:"رسالة شخصية وهدية بتصميمك",home_bday_go:"جهّز المفاجأة ←",
    home_anniv_t:"خطوبة أو ذكرى",home_anniv_d:"احتفلوا ببداية أو محطة جديدة",home_anniv_go:"اصنع لحظتك ←",
    home_occasion_t:"مناسبة خاصة",home_occasion_d:"سجّل موعدكم وابدأ العد التنازلي",home_occasion_go:"أضف مناسبة ←",
    home_inspire_title:"حكايات صغيرة تلهم لحظات كبيرة",home_inspire_sub:"أفكار بسيطة تقدر تحوّلها لذكرى تخصكم.",
    home_tag1:"01 · أول تفصيلة",home_title1:"رسالة عن أول مرة",home_copy1:"احكي عن تفصيلة صغيرة لسه فاكرها: كلمة، مكان، أو ضحكة.",home_link1:"وثّق الحكاية ←",
    home_tag2:"02 · وقتكم",home_title2:"موعد من غير مناسبة",home_copy2:"جهّز كوبون لخروجة أو نشاط تختاروه سوا، وخلي اليوم مفاجأة.",home_link2:"اصنع كوبون مشاعر ←",
    home_tag3:"03 · بعدين",home_title3:"كلمة للمستقبل",home_copy3:"اكتب رسالة تفتح في يوم مهم، وسيب لنفسك فرصة تفاجئ حد بتحبه.",home_link3:"اكتب رسالة مستقبلية ←",
    home_featured_title:"اختيارات من المتجر",home_featured_sub:"هدايا مختارة تضيف للحظة معنى ملموس.",home_all_products:"كل المنتجات ↗",
    home_resume_tag:"نكمل من حيث توقّفنا",home_resume_title:"آخر تجربة ليك مستنياك",home_resume_copy:"ارجع لمسودتك أو افتح ذكرياتك المحفوظة.",home_resume_btn:"استكمل تجربتك"
  });
  Object.assign(D.en, {
    home_up_title:"Moments worth preparing for",home_up_sub:"Start early and have your surprise ready on time.",
    home_bday_t:"Birthday",home_bday_d:"A personal message and a gift made by you",home_bday_go:"Prepare a surprise ←",
    home_anniv_t:"Engagement or anniversary",home_anniv_d:"Celebrate a beginning or a meaningful milestone",home_anniv_go:"Create your moment ←",
    home_occasion_t:"A special occasion",home_occasion_d:"Save your date and start the countdown",home_occasion_go:"Add an occasion ←",
    home_inspire_title:"Little stories inspire big moments",home_inspire_sub:"Simple ideas you can turn into memories of your own.",
    home_tag1:"01 · The first detail",home_title1:"A note about the first time",home_copy1:"Recall one little detail: a word, a place, or a laugh.",home_link1:"Save your story ←",
    home_tag2:"02 · Your time",home_title2:"A date without a reason",home_copy2:"Create a coupon for an outing or an activity to enjoy together.",home_link2:"Create a feelings voucher ←",
    home_tag3:"03 · Someday",home_title3:"A letter to the future",home_copy3:"Write a letter that unlocks on a meaningful day.",home_link3:"Write a future letter ←",
    home_featured_title:"Featured from the store",home_featured_sub:"Thoughtful gifts that make a moment tangible.",home_all_products:"All products ↗",
    home_resume_tag:"Pick up where you left off",home_resume_title:"Your last experience is waiting",home_resume_copy:"Return to your draft or open your saved memories.",home_resume_btn:"Continue your experience"
  });
  let lang = "ar";
  try { const s = localStorage.getItem("hk_lang"); if (s === "en" || s === "ar") lang = s; } catch (e) {}
  const t = (k) => (D[lang] && D[lang][k]) || D.ar[k] || k;
  const dirOf = (l) => (l === "ar" ? "rtl" : "ltr");
  const IC = {
    home: "M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
    gift: "M20 12v9H4v-9M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z",
    star: "M12 2l3 7h7l-5.5 4.5 2 7.5L12 17l-6.5 4 2-7.5L2 9h7z",
    bag: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0",
    user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    calendar: "M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2z",
    image: "M4 4h16v16H4zM4 16l5-5 4 4 3-3 4 4M9 9h.01",
  };
  const LINKS = [["/", "nav_home", "home"], ["/create", "nav_studio", "gift"], ["/stories", "nav_stories", "star"], ["/stories?new=future", "nav_future", "calendar"], ["/stories?new=album", "nav_album", "image"], ["/quiz", "nav_quiz", "star"], ["/studio", "nav_tools", "star"], ["/store", "nav_store", "bag"], ["/gift-experience", "nav_gift_experience", "gift"], ["/account", "nav_account", "user"]];
  const MOBILE_LINKS = [LINKS[0], LINKS[1], LINKS[2], LINKS[7], LINKS[5], LINKS[8]];
  const path = location.pathname.replace(/\/+$/, "") || "/";
  const isOn = (href) => { const target = new URL(href, location.origin).pathname; return target === "/account" ? path === "/account" || path === "/admin" : target === "/" ? path === "/" || path === "/index.html" : path === target; };
  const svg = (d) => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
  const LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="hkg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8d49a"/><stop offset="1" stop-color="#9c7d3e"/></linearGradient></defs><path d="M16 28S4 20.5 4 12.2A6.2 6.2 0 0 1 16 9.6a6.2 6.2 0 0 1 12 2.6C28 20.5 16 28 16 28z" fill="url(#hkg)"/><path d="M9.6 11.6c.7-2.1 2.5-3.1 4.3-2.6" stroke="#fff" stroke-opacity=".4" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>';
  let top, tabs, foot, note, progress, progressFill, topButton, themeButton, searchDialog, searchInput, searchResults, admin = false, inited = false;
  let theme = "dark";
  try { if (localStorage.getItem("hk_theme") === "light") theme = "light"; } catch (e) {}

  function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function build() {
    const head = document.head;
    if (!document.getElementById("hk-journey-styles")) {
      const journeyStyles = el("style");
      journeyStyles.id = "hk-journey-styles";
      journeyStyles.textContent = `.hk-journey{display:grid;grid-template-columns:minmax(180px,.72fr) minmax(0,1.8fr);gap:14px;align-items:center;margin:0 0 22px;padding:15px clamp(14px,2.5vw,24px);border:1px solid rgba(225,198,145,.2);border-radius:20px;background:radial-gradient(ellipse at 100% 0,rgba(212,169,108,.1),transparent 55%),linear-gradient(135deg,rgba(37,32,34,.94),rgba(22,21,25,.94));box-shadow:0 14px 34px rgba(0,0,0,.12)}.hk-journey-copy{display:grid;gap:3px}.hk-journey-copy small{color:var(--gold);font-size:11px;letter-spacing:.12em}.hk-journey-copy strong{font-size:16px}.hk-journey-copy span{font-size:12px;color:var(--mu);line-height:1.6}.hk-journey-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}.hk-journey-step{display:flex;align-items:center;gap:7px;min-width:0;padding:9px 10px;border:1px solid rgba(225,198,145,.13);border-radius:13px;color:var(--mu);text-decoration:none;background:rgba(255,255,255,.018);transition:background .2s,border-color .2s,transform .2s}.hk-journey-step:hover{transform:translateY(-2px);border-color:rgba(225,198,145,.38);color:var(--tx)}.hk-journey-step i{width:25px;height:25px;flex:0 0 25px;display:grid;place-items:center;border-radius:50%;font:600 10px Inter,sans-serif;font-style:normal;background:rgba(225,198,145,.09);color:var(--gold)}.hk-journey-step span{font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hk-journey-step.is-active{border-color:rgba(225,198,145,.58);background:rgba(225,198,145,.09);color:var(--tx);box-shadow:inset 0 0 0 1px rgba(225,198,145,.08)}.hk-journey-step.is-active i{background:linear-gradient(135deg,#e8d49a,#c8a45c);color:#201a12}.hk-journey-step[aria-current=step]{pointer-events:none}@media(max-width:760px){.hk-journey{grid-template-columns:1fr;gap:10px;padding:13px}.hk-journey-steps{grid-template-columns:repeat(2,minmax(0,1fr))}.hk-journey-step{padding:8px}.hk-journey-step span{white-space:normal}}@media(prefers-reduced-motion:reduce){.hk-journey-step{transition:none}.hk-journey-step:hover{transform:none}}`;
      head.appendChild(journeyStyles);
    }
    if (!document.querySelector('link[data-hk-fonts]')) {
      const l = el("link"); l.rel = "stylesheet"; l.setAttribute("data-hk-fonts", "1");
      l.href = "https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Inter:wght@400;500;600&family=Playfair+Display:wght@600;700&family=Tajawal:wght@400;500;700&display=swap";
      head.appendChild(l);
    }
    const theme = document.querySelector('meta[name="theme-color"]') || el("meta"); theme.name = "theme-color"; theme.content = "#100f12"; if (!theme.parentNode) head.appendChild(theme);
    if (!document.querySelector('link[rel="manifest"]')) { const m = el("link"); m.rel = "manifest"; m.href = "/manifest.webmanifest"; head.appendChild(m); }
    if (!document.querySelector('link[rel="icon"]')) { const m = el("link"); m.rel = "icon"; m.type = "image/svg+xml"; m.href = "/icon.svg"; head.appendChild(m); }
    if (!document.querySelector('meta[property="og:title"]')) {
      const m = el("meta"); m.setAttribute("property","og:title"); m.content = "حكاية حب | هدايا رقمية فاخرة"; head.appendChild(m);
      const d = el("meta"); d.setAttribute("property","og:description"); d.content = "اصنع هدية رقمية مشفّرة بكلمة سر: رسالتك وصورك وصوتك في رابط واحد."; head.appendChild(d);
      const u = el("meta"); u.setAttribute("property","og:type"); u.content = "website"; head.appendChild(u);
      const tw = el("meta"); tw.name = "twitter:card"; tw.content = "summary"; head.appendChild(tw);
    }
    if ("serviceWorker" in navigator && location.protocol === "https:") {
      window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js?v=12", { updateViaCache: "none" }).catch(() => {}), { once: true });
    }
    top = el("header", "hk-top"); tabs = el("nav", "hk-tabs"); foot = el("footer", "hk-footer");
    tabs.setAttribute("aria-label", "Main");
    const ph = document.getElementById("hdr");
    if (ph) ph.replaceWith(top); else document.body.prepend(top);
    note = el("div", "hk-note"); note.setAttribute("aria-live", "polite"); note.setAttribute("aria-atomic", "true");
    note.innerHTML = '<span></span>';
    top.after(note);
    progress = el("div", "hk-progress"); progress.setAttribute("aria-hidden", "true");
    progressFill = el("i"); progress.appendChild(progressFill);
    topButton = el("button", "hk-topbtn", "↑"); topButton.type = "button";
    topButton.setAttribute("aria-label", lang === "ar" ? "العودة إلى أعلى الصفحة" : "Back to top");
    topButton.addEventListener("click", () => window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}));

    searchDialog = el("dialog", "hk-search-dialog");
    searchDialog.innerHTML = '<div class="hk-search-panel"><div class="hk-search-top"><span class="hk-search-mark">✦</span><strong></strong><button type="button" class="hk-search-close" aria-label="Close">×</button></div><label class="hk-search-field"><span aria-hidden="true">⌕</span><input type="search" autocomplete="off"><kbd>ESC</kbd></label><p class="hk-search-hint"></p><div class="hk-search-results" role="listbox"></div></div>';
    searchInput = searchDialog.querySelector("input");
    searchResults = searchDialog.querySelector(".hk-search-results");
    searchDialog.querySelector(".hk-search-close").addEventListener("click", closeSearch);
    searchDialog.addEventListener("click", event => { if (event.target === searchDialog) closeSearch(); });
    searchInput.addEventListener("input", renderSearchResults);
    searchInput.addEventListener("keydown", event => {
      if (event.key === "Enter") { const first = searchResults.querySelector("a"); if (first) first.click(); }
      if (event.key === "ArrowDown") { event.preventDefault(); const first = searchResults.querySelector("a"); if (first) first.focus(); }
    });
    searchResults.addEventListener("keydown", event => {
      if (!["ArrowDown","ArrowUp"].includes(event.key)) return;
      const links = Array.from(searchResults.querySelectorAll("a"));
      const index = links.indexOf(document.activeElement);
      const next = event.key === "ArrowDown" ? Math.min(links.length - 1, index + 1) : Math.max(0, index - 1);
      if (links[next]) { event.preventDefault(); links[next].focus(); }
    });
    document.body.append(progress, tabs, foot, topButton, searchDialog);
  }

  function render() {
    const ld = dirOf(lang);
    const localizedPage = !!(document.body && document.body.hasAttribute("data-i18n-page"));
    [top, tabs, foot].forEach((e) => { e.setAttribute("dir", ld); e.setAttribute("lang", lang); });
    const sorted = LINKS;
    top.innerHTML = '<div class="hk-in"><a class="hk-logo" href="/">' + LOGO + '<span>' + (lang === "ar" ? "حكاية حب" : "Hekaya Hob") + '</span></a>' +
      '<nav class="hk-nav" aria-label="Main">' + sorted.map((x) => '<a href="' + x[0] + '"' + (isOn(x[0]) ? ' class="on" aria-current="page"' : "") + ">" + t(x[1]) + "</a>").join("") + (admin ? '<a href="/admin"' + (path === "/admin" ? ' class="on"' : "") + ">" + t("nav_admin") + "</a>" : "") + "</nav>" +
      '<div class="hk-head-actions"><button class="hk-search-open" type="button" id="hk-search-open" aria-label="' + t("search_btn") + '"><span aria-hidden="true">⌕</span><span class="hk-search-label">' + t("search_btn") + '</span><kbd>Ctrl K</kbd></button><button class="hk-theme" type="button" id="hk-theme" aria-label="' + (theme === "dark" ? (lang === "ar" ? "التبديل للوضع الفاتح" : "Switch to light theme") : (lang === "ar" ? "التبديل للوضع الليلي" : "Switch to dark theme")) + '">' + (theme === "dark" ? "☼" : "☾") + '</button>' +
      (localizedPage ? '<button class="hk-lang" type="button" id="hk-lang">' + t("lang_btn") + "</button>" : "") + "</div></div>";
    tabs.innerHTML = MOBILE_LINKS.map((x) => '<a href="' + x[0] + '"' + (isOn(x[0]) ? ' class="on" aria-current="page"' : "") + ">" + svg(IC[x[2]]) + "<span>" + t(x[1]) + "</span></a>").join("") + (admin ? '<a href="/admin"' + (path === "/admin" ? ' class="on" aria-current="page"' : "") + ">" + svg(IC.star) + "<span>" + t("nav_admin") + "</span></a>" : "");
    tabs.style.gridTemplateColumns = "repeat(" + (MOBILE_LINKS.length + (admin ? 1 : 0)) + ", minmax(0, 1fr))";
    foot.innerHTML = '<div class="hk-fin"><div class="hk-logo" style="font-size:20px">' + LOGO + "<span>" + (lang === "ar" ? "حكاية حب" : "Hekaya Hob") + "</span></div><div>" + t("foot_tag") + "</div>" +
      '<div class="hk-flinks"><a href="/create">' + t("nav_studio") + '</a><a href="/gift-experience">' + t("nav_gift_experience") + '</a><a href="/stories">' + t("nav_stories") + '</a><a href="/stories?new=future">' + t("nav_future") + '</a><a href="/stories?new=album">' + t("nav_album") + '</a><a href="/studio">' + t("nav_tools") + '</a><a href="/store">' + t("nav_store") + '</a><a href="/quiz">' + t("nav_quiz") + '</a><a href="/wheel">' + t("nav_offers") + '</a><a href="/account">' + t("nav_account") + "</a>" + (admin ? '<a href="/admin">' + t("nav_admin") + "</a>" : "") + "</div>" +
      "<div>" + t("foot_priv") + "</div><div class=\"hk-flinks\"><a href=\"/privacy\">" + (lang === "ar" ? "الخصوصية" : "Privacy") + "</a><a href=\"/terms\">" + (lang === "ar" ? "الشروط" : "Terms") + "</a></div><div dir=\"ltr\">© 2026 " + (lang === "ar" ? "حكاية حب" : "Hekaya Hob") + " — " + t("foot_rights") + " · Eng: Hamdy Hamada</div></div>";
    const langButton = document.getElementById("hk-lang");
    if (langButton) langButton.onclick = () => HK.setLang(lang === "ar" ? "en" : "ar");
    themeButton = document.getElementById("hk-theme");
    if (themeButton) themeButton.onclick = () => { theme = theme === "dark" ? "light" : "dark"; applyTheme(); render(); };
    if (topButton) topButton.setAttribute("aria-label", lang === "ar" ? "العودة إلى أعلى الصفحة" : "Back to top");

    rotateNote();
    if (searchDialog) {
      searchDialog.setAttribute("aria-label", lang === "ar" ? "البحث في حكاية حب" : "Search Hekaya");
      searchDialog.querySelector(".hk-search-top strong").textContent = lang === "ar" ? "اكتشف حكاية حب" : "Explore Hekaya";
      searchDialog.querySelector(".hk-search-close").setAttribute("aria-label", lang === "ar" ? "إغلاق" : "Close");
      searchInput.placeholder = t("search_placeholder");
      searchInput.setAttribute("aria-label", t("search_placeholder"));
      searchDialog.querySelector(".hk-search-hint").textContent = t("search_hint");
      renderSearchResults();
    }
    const sb = document.getElementById("hk-search-open"); if (sb) sb.onclick = openSearch;
  }

  const SEARCH_ITEMS = [
    ["/create","search_group_create","اصنع هديتك","Create a gift","هدية تصميم رسالة","gift"],
    ["/studio","search_group_create","استوديو حكاية","Hekaya studio","رسائل قوالب تصميم QR","studio"],
    ["/stories","search_group_memories","حكايتنا والخط الزمني","Our story & timeline","ذكريات مناسبات قصة","story"],
    ["/stories?new=future","search_group_memories","رسائل المستقبل","Future letters","رسالة موعد كبسولة الزمن","future"],
    ["/stories?new=album","search_group_memories","ألبوم الذكريات","Memory album","صور موسيقى ألبوم","album"],
    ["/quiz","search_group_discover","لعبة اعرفني","Know me game","أسئلة لعبة تحدي","quiz"],
    ["/wheel","search_group_discover","عجلة الحظ والعروض","Lucky wheel & offers","خصم كوبون جائزة","wheel"],
    ["/store","search_group_discover","المتجر والهدايا","Gift store","منتجات شراء هدية","store"],
    ["/gift-experience","search_group_create","مخطط هديتي","Gift planner","مناسبة ميزانية صندوق هدية مفاجأة","gift"],
    ["/account","search_group_account","حسابي وهداياي","My account & gifts","طلباتي هداياي محفوظات","account"]
  ];
  function renderSearchResults() {
    if (!searchResults) return;
    const q = (searchInput.value || "").trim().toLocaleLowerCase();
    const found = SEARCH_ITEMS.filter(item => !q || item.slice(2,5).join(" ").toLocaleLowerCase().includes(q));
    searchResults.textContent = "";
    if (!found.length) { searchResults.appendChild(el("div","hk-search-empty",t("search_empty"))); return; }
    let lastGroup = "";
    found.forEach(item => {
      const group = t(item[1]);
      if (group !== lastGroup) { searchResults.appendChild(el("div","hk-search-group",group)); lastGroup = group; }
      const link = el("a","hk-search-result"); link.href = item[0]; link.setAttribute("role","option");
      const glyph = item[5] === "gift" ? "✧" : item[5] === "future" ? "⌛" : item[5] === "album" ? "▧" : item[5] === "store" ? "◇" : item[5] === "account" ? "◉" : item[5] === "quiz" ? "✳" : "✦";
      const icon = el("span","hk-search-result-icon",glyph);
      const copy = el("span","hk-search-result-copy");
      copy.append(el("strong","",lang === "ar" ? item[2] : item[3]),el("small","",group));
      link.append(icon,copy,el("span","hk-search-arrow","↗")); searchResults.appendChild(link);
    });
  }
  function openSearch() { if (!searchDialog) return; searchDialog.showModal(); searchInput.value = ""; renderSearchResults(); window.setTimeout(() => searchInput.focus(), 30); }
  function closeSearch() { if (searchDialog && searchDialog.open) searchDialog.close(); }
  document.addEventListener("keydown", event => {
    const target = event.target, typing = target && (target.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(target.tagName));
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); openSearch(); }
    else if (event.key === "/" && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) { event.preventDefault(); openSearch(); }
    else if (event.key === "Escape") closeSearch();
  });

  const NOTES = {
    ar: ["كل هدية حكاية… وكل حكاية تستاهل تتعاش. ✨","في تفاصيل صغيرة، بتستخبى أكبر المشاعر. 🤎","مش لازم تقول كتير… المهم توصل بصدق. 💌","خلّي الذكرى تعيش أطول من اللحظة. 🌙","بعض المفاجآت بتفضل في القلب، مش في الصور. 🎁"],
    en: ["Every gift tells a story worth remembering. ✨","The smallest details often hold the biggest feelings. 🤎","You don't need many words when they come from the heart. 💌","Let the memory outlive the moment. 🌙","Some surprises stay in the heart, not just in photos. 🎁"]
  };
  let noteIndex = 0;
  function rotateNote() {
    if (!note) return;
    const span = note.querySelector("span"); if (!span) return;
    span.textContent = NOTES[lang][noteIndex % NOTES[lang].length];
    noteIndex++;
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-hk-theme", theme);
    try { localStorage.setItem("hk_theme", theme); } catch (e) {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === "dark" ? "#100f12" : "#f5f0e8";
  }

  function apply() {
    const ready = document.body && document.body.hasAttribute("data-i18n-page");
    const root = document.documentElement;
    root.lang = ready ? lang : "ar";
    root.dir = ready ? dirOf(lang) : "rtl";
    document.querySelectorAll("[data-i18n]").forEach((e) => { e.textContent = t(e.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-ph]").forEach((e) => { e.setAttribute("placeholder", t(e.getAttribute("data-i18n-ph"))); });
    document.querySelectorAll("[data-i18n-content]").forEach((e) => { e.setAttribute("content", t(e.getAttribute("data-i18n-content"))); });
    const ti = document.querySelector("title[data-i18n]"); if (ti) document.title = t(ti.getAttribute("data-i18n"));
  }

  function installPageExperience() {
    document.body.classList.add("hk-page-enter");
    const intros = {
      "/store": ["عالم الهدايا المختارة", "اختار هدية تليق بالحكاية", "اكتشف منتجات مختارة، وقارن التفاصيل، واجعل كل هدية تحمل لمستك."],
      "/account": ["مساحتك الخاصة", "كل حكاياتك في مكان واحد", "تابع هداياك وطلباتك وذكرياتك، وارجع بسهولة لآخر تجربة بدأتها."],
      "/studio": ["مساحة الإبداع", "حوّل إحساسك إلى تصميم", "اكتب، خصّص، جرّب القوالب، وشاهد فكرتك قبل ما تشاركها."],
      "/quiz": ["وقتكم مع بعض", "كل سؤال يقرّب المسافات", "ابدأوا لعبة خفيفة، اكتشفوا إجابات بعض، واصنعوا ذكرى جديدة."],
      "/stories": ["مساحة الذكريات", "احفظوا التفاصيل اللي تستاهل", "من أول حكاية لرسالة المستقبل وألبوم الصور، اجمعوا لحظاتكم في مكان واحد."]
    };
    const enIntros = {
      "/store": ["A world of thoughtful gifts", "Find a gift worthy of your story", "Explore selected products, compare details and add your personal touch."],
      "/account": ["Your private space", "All your Hekaya moments in one place", "Follow gifts, orders and memories, then return to your latest experience."],
      "/studio": ["Your creative space", "Turn a feeling into a design", "Write, personalize, explore templates and preview before sharing."],
      "/quiz": ["Your time together", "Every question brings you closer", "Play, discover each other’s answers and create a new memory."],
      "/stories": ["A space for memories", "Keep the details worth remembering", "Bring your story, future letters and photo albums together."]
    };
    const main = document.querySelector("main.w,main");
    let introNode = null;
    function renderIntro(language) {
      const data = language === "en" ? (enIntros[path] || intros[path]) : intros[path];
      if (!data || !main) return;
      if (!introNode) {
        const first = main.firstElementChild;
        const ownHero = first && (["hero","story-hero","quiz-hero","studio-hero"].some(c => first.classList.contains(c)) || !!first.querySelector(".hero,.story-hero,.quiz-hero,.studio-hero"));
        if (ownHero) return;
        introNode = main.querySelector(":scope > .hk-page-intro");
        if (!introNode) {
          introNode = el("section","hk-page-intro");
          introNode.innerHTML = "<small></small><strong></strong><span></span>";
          main.insertBefore(introNode, first || null);
        }
      }
      introNode.querySelector("small").textContent = data[0];
      introNode.querySelector("strong").textContent = data[1];
      introNode.querySelector("span").textContent = data[2];
    }
    renderIntro(lang);
    document.addEventListener("hk:lang", function(event) { renderIntro(event.detail === "en" ? "en" : "ar"); });
    const journeyStep = path === "/gift-experience" ? 0
      : (path === "/store" || path.startsWith("/product/")) ? 1
      : (path === "/stories" || path === "/account") ? 3 : -1;
    if (main && journeyStep >= 0 && !main.querySelector(":scope > .hk-journey")) {
      const journey = el("section","hk-journey");
      journey.setAttribute("aria-label","مسار الهدية");
      journey.innerHTML = '<div class="hk-journey-copy"><small>HEKAYA GIFT JOURNEY</small><strong>من أول فكرة لذكرى تفضل</strong><span>كل خطوة بتكمل اللي قبلها، وتقدر ترجع لأي مرحلة وقت ما تحب.</span></div><nav class="hk-journey-steps" aria-label="خطوات رحلة الهدية"><a class="hk-journey-step" href="/gift-experience"><i>01</i><span>خطّط</span></a><a class="hk-journey-step" href="/store"><i>02</i><span>اختار الهدية</span></a><a class="hk-journey-step" href="/create"><i>03</i><span>خصّص المفاجأة</span></a><a class="hk-journey-step" href="/stories"><i>04</i><span>احفظ الذكرى</span></a></nav>';
      const steps = journey.querySelectorAll(".hk-journey-step");
      if (steps[journeyStep]) { steps[journeyStep].classList.add("is-active"); steps[journeyStep].setAttribute("aria-current","step"); }
      main.insertBefore(journey, main.firstElementChild || null);
    }
    const region = el("div","hk-toast-region");
    region.setAttribute("aria-live","polite");
    region.setAttribute("aria-atomic","true");
    document.body.appendChild(region);
    window.__hkNotify = function(message, kind) {
      const toast = el("div","hk-toast");
      toast.dataset.kind = kind === "error" ? "error" : kind === "success" ? "success" : "info";
      toast.textContent = String(message || "");
      region.appendChild(toast);
      requestAnimationFrame(() => toast.classList.add("is-visible"));
      window.setTimeout(() => {
        toast.classList.remove("is-visible");
        window.setTimeout(() => toast.remove(),240);
      },3200);
    };
  }

  window.HK = {
    t, get lang() { return lang; },
    setLang(l) {
      if (l !== "ar" && l !== "en") return;
      lang = l; try { localStorage.setItem("hk_lang", l); } catch (e) {}
      render(); apply(); document.dispatchEvent(new CustomEvent("hk:lang", { detail: l }));
    },
    add(d) { Object.assign(D.ar, d.ar || {}); Object.assign(D.en, d.en || {}); if (inited) { render(); apply(); } },
    notify(message, kind) { if (typeof window.__hkNotify === "function") window.__hkNotify(message, kind); },
    setUser(u) { const a = !!(u && (u.role === "admin" || u.role === "employee")); if (a !== admin) { admin = a; if (inited) render(); } },
  };

  async function syncUserNav() {
    try {
      const r = await fetch("/api/me", { credentials: "same-origin" });
      if (!r.ok) return;
      const data = await r.json();
      if (data && data.user) HK.setUser(data.user);
    } catch (e) {}
  }
  function init() {
    if (!document.body.hasAttribute("data-i18n-page")) lang = "ar";
    applyTheme(); build(); render(); apply(); inited = true; installPageExperience(); syncUserNav();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) window.setInterval(rotateNote, 6500);
    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressFill) progressFill.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ")";
      if (topButton) topButton.classList.toggle("visible", window.scrollY > 420);
    };
    window.addEventListener("scroll", updateScroll, {passive:true}); window.addEventListener("resize", updateScroll); updateScroll();
    const reveal = document.querySelectorAll(".card,.sec,.feat,.idea,.step,.offer,.final,.store-tools");
    if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const io = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("hk-visible"); io.unobserve(entry.target); }
      }), {threshold:.08,rootMargin:"0px 0px -28px 0px"});
      reveal.forEach(node => { node.classList.add("hk-reveal"); io.observe(node); });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
