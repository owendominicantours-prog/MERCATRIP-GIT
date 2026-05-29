# Google Play Data Safety - Funjet Mobile

Use this as the Play Console Data safety form source of truth for the current mobile app.

## Overview

- The app collects user data: **Yes**.
- The app shares user data with third parties: **Yes**.
- Data is encrypted in transit: **Yes**. Production mobile API calls use HTTPS.
- Users can request deletion: **Yes**. The app has account deletion and the public page is `/account-deletion`.
- Data is required only where needed for account, booking, payment, support, security, or reservation fulfillment.

## Data Types To Declare

### Location

Declare:

- **Precise location**: collected and shared.

Why: the app asks for hotel, airport, villa, pickup, delivery, or return points for tours, transfers, and rent car. This is not GPS permission, but it is a user-provided service location.

Purposes:

- App functionality
- Fraud prevention, security, and compliance

Required or optional:

- Required when booking services that need pickup, delivery, or flight coordination.

### Personal Info

Declare:

- **Name**: collected and shared.
- **Email address**: collected and shared.
- **Phone number**: collected and shared.
- **User IDs**: collected and shared.
- **Address**: collected and shared, if Google Play treats hotel/villa/pickup/dropoff as an address.
- **Other info**: collected and shared, for travel notes, special requirements, preferences, and support details.

Purposes:

- App functionality
- Account management
- Developer communications
- Fraud prevention, security, and compliance

Required or optional:

- Name, email, and phone are required for bookings and payments.
- Preferences, notes, and Google login are optional.

### Financial Info

Declare:

- **User payment info**: collected and shared.
- **Purchase history**: collected and shared.

Why: Stripe processes card details. Funjet stores booking totals, payment status, Stripe identifiers, card brand, and last four digits when the user saves a payment method.

Purposes:

- App functionality
- Payments
- Account management
- Fraud prevention, security, and compliance

Required or optional:

- Payment info is required for paid bookings.
- Saved card is optional.

### App Activity

Declare:

- **App interactions**: collected.
- **In-app search history**: collected.
- **Other user-generated content**: collected and shared.

Why: the app sends search queries for transfer locations, saves preferences/favorites, records notification-read actions, and lets users submit reviews and booking notes.

Purposes:

- App functionality
- Personalization
- Account management
- Developer communications
- Fraud prevention, security, and compliance

Required or optional:

- Search and preferences are optional.
- Booking notes and reviews are optional.

### App Info and Performance

Declare:

- **Diagnostics**: collected and shared.

Why: payment/auth SDKs and backend requests can include technical information needed for payment reliability, fraud checks, and troubleshooting.

Purposes:

- App functionality
- Analytics
- Fraud prevention, security, and compliance

Required or optional:

- Collected automatically when using relevant app/payment flows.

### Device or Other IDs

Declare:

- **Device or other IDs**: collected and shared.

Why: mobile SDKs, payment processing, account sessions, and fraud prevention can use identifiers, tokens, or device-related IDs.

Purposes:

- App functionality
- Fraud prevention, security, and compliance
- Analytics

Required or optional:

- Collected automatically where needed for secure sessions, payments, and SDK operation.

## Data Types Not Currently Used

Do not declare these unless the app changes:

- Photos and videos
- Audio files
- Contacts
- Calendar
- Files and documents
- Health and fitness
- SMS or MMS

## Sharing Notes

Declare sharing because the app can pass necessary booking/payment data to:

- Stripe, for payment processing and saved payment methods.
- Google, when the user chooses Google Sign-In.
- Tour, transfer, rent car, hotel, or support providers when needed to fulfill reservations.
- External communication apps or services when the user opens WhatsApp, email, phone, or social links.

## Store Listing Summary Text

Recommended short wording:

> Funjet collects account, contact, booking, payment, service-location, preference, review, and technical data to create reservations, process payments, provide support, secure accounts, prevent fraud, and improve app reliability. Payment data is processed by Stripe. Users can delete their account in the app or at `/account-deletion`.

