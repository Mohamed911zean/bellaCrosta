export async function sendOrderToTelegram(order) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.warn('Telegram bot not configured — skipping notification');
    return false;
  }

  const now = new Date();
  const timeStr = now.toLocaleString('ar-EG', {
    timeZone: 'Africa/Cairo',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const orderItems = order.cartProducts
    .map(p => {
      let itemName = p.name;
      if (p.size) itemName += ` (${p.size.name})`;
      return itemName;
    })
    .join(', ');

  const paymentLabel = order.paymentMethod === 'vodafone' ? 'Vodafone Cash' : 'InstaPay';

  const caption = `🍕 New Order!

👤 Name: ${order.customerName || 'N/A'}
📞 Phone: ${order.phone || 'N/A'}
📍 Address: ${order.streetAddress || ''}${order.city ? ', ' + order.city : ''}

🛒 Order:
${orderItems}

💰 Payment: ${paymentLabel}
🕐 Time: ${timeStr}`;

  try {
    if (order.paymentScreenshot) {
      // Send photo with caption
      const response = await fetch(
        `https://api.telegram.org/bot${botToken}/sendPhoto`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            photo: order.paymentScreenshot,
            caption: caption,
            parse_mode: 'HTML',
          }),
        }
      );
      const result = await response.json();
      if (!result.ok) {
        console.error('Telegram sendPhoto error:', result);
      }
      return result.ok;
    } else {
      // Send text message only if no screenshot
      const response = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: caption,
            parse_mode: 'HTML',
          }),
        }
      );
      const result = await response.json();
      return result.ok;
    }
  } catch (error) {
    console.error('Telegram notification error:', error);
    return false;
  }
}
