const $ = (s, r = document) => r.querySelector(s);
function h(t, a, ...k) {
  const e = document.createElement(t);
  for (const [x, v] of Object.entries(a || {})) {
    if (x === "class") e.className = v; else if (x.startsWith("on")) e[x] = v; else e.setAttribute(x, v);
  }
  for (const c of k.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c));
  return e;
}
async function api(path, method = "GET", body) {
  const o = { method, credentials: "same-origin", headers: {} };
  if (method !== "GET") { o.headers["Content-Type"] = "application/json"; o.body = JSON.stringify(body || {}); }
  const r = await fetch("/api" + path, o);
  let j = null; try { j = await r.json(); } catch (e) {}
  if (j && j.detail) window.__detail = j.detail;
  if (!r.ok || j === null) throw Object.assign(new Error((j && j.error) || (r.status === 404 || j === null ? "no_api" : "error")), { status: r.status });
  return j;
}
const ERR = {
  bad_credentials: "الإيميل أو كلمة السر غلط", bad_current_password: "كلمة السر الحالية غير صحيحة", wallet_unavailable: "الدفع بالمحفظة غير متاح حاليًا", email_taken: "الإيميل ده مسجل قبل كده",
  weak_password: "كلمة السر لازم تكون 8 حروف على الأقل", bad_input: "راجع البيانات المكتوبة",
  rate_limited: "محاولات كتير، جرّب بعد شوية", address_limit: "وصلت للحد الأقصى للعناوين المحفوظة (20 عنوانًا).", bad_items: "فيه منتج في السلة مش متاح، حدّث الصفحة",
  online_unavailable: "الدفع الأونلاين مش متاح دلوقتي", payment_failed: "تعذر بدء الدفع، جرّب تاني أو اختار الدفع عند الاستلام",
  unauthorized: "لازم تسجّل دخول الأول", forbidden: "مش مسموح لك بالعملية دي", not_configured: "السيرفر لسه مش متظبط",
  too_large: "الحجم كبير جدًا",
  bad_token: "الرابط منتهي أو غير صحيح، اطلب رابط جديد.",
  referral_invalid: "كود الدعوة غير صحيح", referral_code_unavailable: "تعذر إنشاء كود الدعوة، جرّب لاحقًا",
  coupon_invalid: "الكوبون غير صحيح", coupon_expired: "الكوبون منتهي", coupon_not_started: "الكوبون لسه ميعاد تفعيله مجاش.", coupon_used: "الكوبون اتستخدم كله",
  coupon_owner: "الكوبون ده مش على حسابك", coupon_min: "الطلب أقل من الحد الأدنى للكوبون",
  coupon_login: "سجّل دخول الأول عشان تستخدم الكوبون ده", coupon_first: "الكوبون ده لأول طلب بس", coupon_not_applicable: "الكوبون ده مش شامل المنتجات الموجودة في السلة.", bad_coupon_target: "اختار منتج أو تصنيف موجود ونشط.", review_requires_delivered_purchase: "التقييم متاح بعد استلام المنتج في طلب مكتمل فقط.",
  order_not_ready_for_shipping: "بيانات الشحن تتسجل بعد بدء تجهيز الطلب.", bad_tracking_url: "رابط التتبع لازم يبدأ بـ https:// ويكون صحيحًا.",
  wallet_unavailable: "الدفع بالمحفظة مش متاح دلوقتي", already_spun: "لفّيت العجلة النهاردة، جرّب بكرة 🎡",
  code_taken: "الكود ده موجود قبل كده", bad_image: "الصورة غير مدعومة أو كبيرة، جرّب صورة أصغر",
  out_of_stock: "الكمية المطلوبة غير متاحة حاليًا. حدّث السلة وحاول مرة أخرى.",
  category_slug_taken: "الرابط المختصر للتصنيف مستخدم بالفعل.",
  sku_taken: "كود المنتج مستخدم بالفعل.",
  product_slug_taken: "الرابط المختصر مستخدم لمنتج آخر. اختار رابطًا مختلفًا.",
  stock_tracking_disabled: "تتبع المخزون غير مفعل لهذا المنتج.",
  stock_movement_required: "غيّر الكمية من قسم المخزون لتسجيل حركة صحيحة.",
  stock_tracking_locked: "لا يمكن إيقاف تتبع المخزون بعد بدء حركات البيع.",
  insufficient_stock: "الكمية المطلوب سحبها أكبر من المتاح.",
  stock_limit_exceeded: "الكمية الناتجة أكبر من الحد الأقصى المسموح به للمخزون.",
  stock_conflict: "المخزون اتغير في نفس اللحظة. حدّث البيانات وحاول مرة أخرى.",
  variant_stock_enabled: "فيه متغيرات بتتبع مخزونها بشكل مستقل؛ لا يمكن تفعيل مخزون المنتج الرئيسي معها.",
  too_many_images: "المنتج وصل للحد الأقصى وهو 12 صورة.",
  bad_payment_status: "حالة الدفع غير صحيحة.",
  order_not_cancellable: "الطلب لم يعد قابلًا للإلغاء؛ تواصل مع خدمة العملاء لو محتاج مساعدة.",
  order_status_conflict: "حالة الطلب اتغيرت بالفعل. حدّث الصفحة.", invalid_status_transition: "الانتقال بين حالتي الطلب غير مسموح.", order_not_refundable: "لا يمكن رد مبلغ لهذا الطلب في حالته الحالية.", bad_refund_amount: "اكتب مبلغًا صحيحًا أكبر من صفر.", refund_limit_exceeded: "المبلغ المطلوب أكبر من المبلغ المتبقي القابل للرد.", refund_record_required: "سجّل عملية رد المبلغ من قسم الاسترداد أولًا.", payment_required_before_fulfillment: "لا يمكن تجهيز أو شحن طلب الدفع الإلكتروني أو المحفظة قبل تأكيد التحصيل.", payment_required_before_delivery_completion: "أكد تحصيل قيمة الطلب أولًا قبل تسجيل التسليم النهائي.", gateway_confirmation_required: "لا يمكن تأكيد دفع طلب أونلاين يدويًا؛ لازم تأكيد مزود الدفع يوصل أولًا.", receipt_required: "لا يمكن تأكيد دفع المحفظة قبل رفع إيصال صالح.", refund_required_before_cancellation: "الطلب مدفوع؛ سجّل رد كامل المبلغ أولًا قبل إلغائه.", refunded_order_cannot_progress: "الطلب تم رد كامل قيمته، ولا يمكن استكمال تجهيزه أو شحنه.",
  variant_parent_stock_enabled: "أوقف تتبع مخزون المنتج الرئيسي قبل تفعيل مخزون مستقل للمتغير.",
  variant_exists: "تركيبة اللون والمقاس دي مضافة بالفعل.",
  server_error: "قاعدة البيانات مش جاهزة. نفّذ ملف schema.sql في D1 Console.",
  no_api: "السيرفر مش شغال على الموقع. راجع إن الـ Worker منشور ومربوط بالـ KV وD1.",
};
const msg = (c) => (ERR[c] || "حصل خطأ، جرّب تاني.") + (c === "server_error" && window.__detail ? " [" + window.__detail + "]" : "");
const date = (ms) => new Date(ms).toLocaleDateString("ar-EG");
async function mountHeader() {
  try {
    const r = await api("/me");
    if (window.HK) HK.setUser(r.user);
    return r.user;
  } catch (e) { return null; }
}
function compressImage(file, max, cb, fail) {
  const reject = typeof fail === "function" ? fail : () => {};
  if (!file || (file.type && !/^image\//i.test(file.type))) {
    const error = new Error("bad_image"); error.code = "bad_image"; reject(error); return;
  }
  if (file.size > 15 * 1024 * 1024) {
    const error = new Error("image_too_large"); error.code = "too_large"; reject(error); return;
  }
  let url;
  try { url = URL.createObjectURL(file); } catch (error) { reject(error); return; }
  const im = new Image();
  let released = false;
  const release = () => { if (!released) { released = true; URL.revokeObjectURL(url); } };
  im.onload = () => {
    let data;
    try {
      if (!im.naturalWidth || !im.naturalHeight || im.naturalWidth > 10000 || im.naturalHeight > 10000) {
        throw new Error("bad_image_dimensions");
      }
      const scale = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(im.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(im.naturalHeight * scale));
      const context = canvas.getContext("2d");
      if (!context) throw new Error("canvas_unavailable");
      context.drawImage(im, 0, 0, canvas.width, canvas.height);
      data = canvas.toDataURL("image/jpeg", 0.7);
    } catch (error) {
      release(); reject(error); return;
    }
    release();
    try { cb(data); } catch (error) { reject(error); }
  };
  im.onerror = () => { release(); const error = new Error("bad_image"); error.code = "bad_image"; reject(error); };
  im.src = url;
}
