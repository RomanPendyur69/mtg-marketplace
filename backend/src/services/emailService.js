const nodemailer = require("nodemailer");

const isEmailEnabled = () => {
  return (
    process.env.SMTP_USER &&
    process.env.SMTP_USER !== "your_email@gmail.com" &&
    process.env.SMTP_PASSWORD &&
    process.env.SMTP_PASSWORD !== "your_app_password"
  );
};

exports.sendOrderNotificationToSeller = async (
  sellerEmail,
  sellerName,
  buyerName,
  cardName,
  price,
) => {
  if (!isEmailEnabled()) {
    console.log(` [TEST MODE] Пропускаем письмо продавцу: ${sellerEmail}`);
    console.log(`   Карточка: ${cardName}, Цена: ${price} ₽`);
    console.log(`   Покупатель: ${buyerName}`);
    return;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: process.env.SMTP_PORT || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    const mailOptions = {
      from: `"MTG Marketplace" <${process.env.SMTP_USER}>`,
      to: sellerEmail,
      subject: "Новый заказ на вашу карточку!",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Привет, ${sellerName}!</h2>
          <p style="font-size: 16px; line-height: 1.6;">
            Пользователь <strong>${buyerName}</strong> заказал вашу карточку:
          </p>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin: 0 0 10px 0;">${cardName}</h3>
            <p style="margin: 5px 0; color: #666;">Цена: <strong>${price} ₽</strong></p>
          </div>
          <p style="font-size: 16px; line-height: 1.6;">
            Свяжитесь с покупателем для уточнения деталей доставки и оплаты.
          </p>
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
          <p style="font-size: 14px; color: #999;">
            Это автоматическое уведомление от платформы MTG Marketplace.
          </p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Письмо отправлено продавцу: ${sellerEmail}`);
  } catch (error) {
    console.error("Ошибка отправки письма продавцу:", error);
  }
};

exports.sendOrderNotificationToBuyer = async (
  buyerEmail,
  buyerName,
  sellerName,
  cardName,
  price,
) => {
  if (!isEmailEnabled()) {
    console.log(`   [TEST MODE] Пропускаем письмо покупателю: ${buyerEmail}`);
    console.log(`   Карточка: ${cardName}, Цена: ${price} ₽`);
    console.log(`   Продавец: ${sellerName}`);
    return;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: process.env.SMTP_PORT || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    const mailOptions = {
      from: `"MTG Marketplace" <${process.env.SMTP_USER}>`,
      to: buyerEmail,
      subject: "Заказ оформлен успешно!",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Привет, ${buyerName}!</h2>
          <p style="font-size: 16px; line-height: 1.6;">
            Ваш заказ успешно оформлен!
          </p>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin: 0 0 10px 0;">${cardName}</h3>
            <p style="margin: 5px 0; color: #666;">Цена: <strong>${price} ₽</strong></p>
            <p style="margin: 5px 0; color: #666;">Продавец: <strong>${sellerName}</strong></p>
          </div>
          <p style="font-size: 16px; line-height: 1.6;">
            Продавец скоро свяжется с вами для уточнения деталей доставки и оплаты.
          </p>
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
          <p style="font-size: 14px; color: #999;">
            Это автоматическое уведомление от платформы MTG Marketplace.
          </p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Письмо отправлено покупателю: ${buyerEmail}`);
  } catch (error) {
    console.error("Ошибка отправки письма покупателю:", error);
  }
};

exports.sendRegistrationConfirmation = async (email, name) => {
  if (!isEmailEnabled()) {
    console.log(
      ` [TEST MODE] Пропускаем письмо подтверждения регистрации: ${email}`,
    );
    console.log(`   Пользователь: ${name}`);
    return;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: process.env.SMTP_PORT || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    const mailOptions = {
      from: `"MTG Marketplace" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "🎉 Добро пожаловать на MTG Marketplace!",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Привет, ${name}!</h2>
          <p style="font-size: 16px; line-height: 1.6;">
            Добро пожаловать на платформу <strong>MTG Marketplace</strong>!
          </p>
          <p style="font-size: 16px; line-height: 1.6;">
            Теперь вы можете:
          </p>
          <ul style="font-size: 16px; line-height: 1.6;">
            <li>Выставлять свои карточки на продажу</li>
            <li>Покупать карточки у других игроков</li>
            <li>Искать карточки по названию и городу</li>
          </ul>
          <p style="font-size: 16px; line-height: 1.6;">
            Удачной торговли! 🃏
          </p>
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
          <p style="font-size: 14px; color: #999;">
            Это автоматическое уведомление от платформы MTG Marketplace.
          </p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Письмо подтверждения регистрации отправлено: ${email}`);
  } catch (error) {
    console.error("Ошибка отправки письма подтверждения регистрации:", error);
  }
};
