# Discipleranium Setup Guide

## Google OAuth (Manual Step Required)

Google Sign-In needs OAuth 2.0 credentials from Google Cloud Console:

1. Go to: https://console.cloud.google.com/apis/credentials?project=discipleranium-15260
2. Click "Create Credentials" > "OAuth client ID"
3. Application type: **Web application**
4. Name: `Discipleranium Web`
5. Authorized redirect URIs:
   - `https://qannauxiuhhhdjdfkjkl.supabase.co/auth/v1/callback`
6. Copy the **Client ID** and **Client Secret**
7. Run this to enable Google auth in Supabase (replace `$SUPABASE_TOKEN` with your access token):
   ```bash
   curl -X PATCH \
     -H "Authorization: Bearer $SUPABASE_TOKEN" \
     -H "Content-Type: application/json" \
     "https://api.supabase.com/v1/projects/qannauxiuhhhdjdfkjkl/config/auth" \
     -d '{"external_google_enabled": true, "external_google_client_id": "YOUR_CLIENT_ID", "external_google_secret": "YOUR_CLIENT_SECRET"}'
   ```

## App Store Connect API

The production key `AuthKey_W25N69WZ76.p8` is set up. To use the API:

1. Get your **Issuer ID** from App Store Connect > Users and Access > Integrations > App Store Connect API
2. Store it as `APP_STORE_CONNECT_ISSUER_ID` environment variable
3. Key ID: `W25N69WZ76`
4. Key file: `~/Downloads/AuthKey_W25N69WZ76.p8`

## Play Store Setup

1. Create a Google Play service account in Google Cloud Console
2. Download the JSON key file
3. Set `GOOGLE_PLAY_JSON_KEY` env var pointing to the file
4. Run `bundle install` then `bundle exec fastlane android beta`

## Build Commands

| Command | Description |
|---------|-------------|
| `npm run build` | Web (SSR) build for Vercel |
| `npm run build:mobile` | Client-only build for mobile |
| `npm run cap:ios` | Build + open iOS in Xcode |
| `npm run cap:android` | Build + open Android in Android Studio |
| `npm run electron:dev` | Run macOS Electron app locally |
| `npm run electron:build` | Build macOS DMG |

## Apple Sign-In

Already configured in Supabase:
- Service ID: `signin.com.app.discipleranium`
- Key ID: `322JSHSYF4` (dev)
- Production Key: `W25N69WZ76`
- Team ID: `A4JB6C34MQ`
