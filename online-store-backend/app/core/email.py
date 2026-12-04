
from email.message import EmailMessage

import smtplib
# import aiosmtplib

from app.core.config import settings


async def send_email(to_email: str, subject: str, body: str):
    message = EmailMessage()

    message["From"] = settings.SMTP_FROM
    message["To"] = to_email
    message["Subject"] = subject

    message.set_content(body)

    await aiosmtplib.send(
        message,
        hostname=settings.SMTP_HOST,
        port=settings.SMTP_PORT,
        username=settings.SMTP_USER,
        password=settings.SMTP_PASSWORD,
        start_tls=True,
    )

    return True


async def send_otp_email(to_email: str, otp: str):
    subject = "Your Online Store Verification Code"

    body = f"""
Hello,

Your OTP for Online Store verification is: {otp}

This OTP is valid for 5 minutes.

Please do not share this code with anyone.

Regards,
Online Store Team
"""

    return await send_email(to_email, subject, body)
