const login = require("fca-unofficial");

// بيانات تسجيل الدخول
const credentials = {
  email: "animegoldpro@gmail.com",
  password: "YYAASSIIRR22001100y"
};

// إعدادات إضافية
const options = {
  logLevel: "silent",
  forceLogin: true,
  listenEvents: true,
  selfListen: false,
  autoMarkDelivery: true,
  autoReconnect: true,
  online: true,
  timeout: 60000 // 60 ثانية مهلة
};

// دالة تسجيل الدخول مع إعادة المحاولة
function startBot(retries = 3) {
  login(credentials, options, (err, api) => {
    if (err) {
      console.error("❌ خطأ في تسجيل الدخول:", err.error || err);

      if (retries > 0) {
        console.log(`🔄 إعادة المحاولة... باقي ${retries} محاولة`);
        setTimeout(() => startBot(retries - 1), 10000); // إعادة المحاولة بعد 10 ثواني
      } else {
        console.log("⛔ فشلت كل المحاولات، تحقق من الإنترنت أو البيانات.");
      }
      return;
    }

    console.log("✅ تم تسجيل الدخول بنجاح!");

    // الاستماع للرسائل
    api.listenMqtt((err, message) => {
      if (err) return console.error("خطأ في الاستماع:", err);

      if (message.type === "message" && message.body) {
        const text = message.body.trim();

        // أوامر البوت
        if (text === ".الاوامر") {
          api.sendMessage(
            "📌 قائمة الأوامر:\n\n" +
            "1️⃣ .الاوامر → عرض قائمة الأوامر\n" +
            "2️⃣ رسالة عادية → رد تجريبي",
            message.threadID
          );
        } else {
          api.sendMessage("👋 مرحبا! جرب تكتب: .الاوامر", message.threadID);
        }
      }
    });
  });
}

// تشغيل البوت
startBot();
