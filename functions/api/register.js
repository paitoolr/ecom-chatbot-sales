export async function onRequestPost(context) {
    try {
        const { request } = context;
        const data = await request.json();
        const { owner, name, tel, platform, packageVal } = data;

        const botToken = "8201206817:AAE0eVRpWXbJ71ksFCTxT-A0360eL0hiYJ4";
        const chatId = "7572179751";

        const text = `🔔 *[มีลูกค้าใหม่สนใจสมัครใช้งาน!]*\n\n` +
                     `👤 *ชื่อผู้สมัคร/เจ้าของร้าน:* ${owner}\n` +
                     `🏪 *ชื่อร้านค้า:* ${name}\n` +
                     `📞 *เบอร์โทรศัพท์:* ${tel}\n` +
                     `📱 *แพลตฟอร์มที่จำหน่ายหลัก:* ${platform}\n` +
                     `🏷️ *แพ็คเกจที่สนใจ:* ${packageVal}\n\n` +
                     `💬 *หมายเหตุ:* ข้อมูลระบบจะส่งเข้า Telegram เพื่อประสานงานจัดส่งสิทธิ์การดูแลให้ทันที`;

        const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;
        const response = await fetch(telegramUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                chat_id: chatId,
                text: text,
                parse_mode: 'Markdown'
            })
        });

        if (!response.ok) {
            const errText = await response.text();
            return new Response(JSON.stringify({ success: false, error: errText }), {
                headers: { 'Content-Type': 'application/json' },
                status: 500
            });
        }

        return new Response(JSON.stringify({ success: true }), {
            headers: { 'Content-Type': 'application/json' }
        });
    } catch (err) {
        return new Response(JSON.stringify({ success: false, error: err.message }), {
            headers: { 'Content-Type': 'application/json' },
            status: 500
        });
    }
}
