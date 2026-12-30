# KK Snacks Plaza

React + Vite + Supabase restaurant ordering website.

## Setup
1. Copy `.env.example` to `.env` and fill `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. Never use service_role in frontend.
2. Back up your Supabase database, then run `supabase/schema.sql` in SQL Editor.
3. Confirm the Supabase Auth admin UID is `e879385d-5047-4e46-b46b-c1036d12a57e`.
4. Run `npm install` and `npm run build`, then deploy the tested project to Vercel.

## Order flow
- Clicking Save order & continue first inserts the order into Supabase. WhatsApp opens only after the insert succeeds.
- COD orders are stored with status New and payment_status COD.
- PhonePe QR orders are stored with payment_status PENDING and shown in Admin > Orders. Admin uploads the QR in Settings. Customer pays using their PhonePe app and manually attaches the screenshot in WhatsApp.
- Static QR payments cannot be verified automatically. Admin must check the merchant account and manually update the payment/order status. The WhatsApp button does not prove payment.

## Admin
Open `/#admin` and sign in using the pre-created Supabase Auth admin account. Admin UID is checked by the app. Admin can manage menu, orders, reservations, settings and PhonePe QR upload.

## Storage
SQL creates public-read `menu-images` and `payment-qr` buckets. Only the configured admin UID can upload/update/delete files.

## Important
A successful dependency install/build has not been confirmed in this environment. Test the complete customer/admin flow in Supabase before production deployment.
