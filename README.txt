STARGURU WEBSITE STARTER

Included:
- Responsive black-and-gold cricket information website
- Live-score API server endpoint at /api/live
- Basic login screen preview
- Admin advertisement-management preview

IMPORTANT SECURITY LIMITATIONS:
1. Login is a visual preview only. No real account is created.
2. Admin preview opens by long-pressing/right-clicking the Login button. It is NOT secure authentication.
3. Advertisement settings use this browser's local storage only. They do not publish centrally for all visitors.
4. Before public use, connect a secure authentication provider and database (for example Supabase) and move ad settings into the database.
5. CricketData API access, endpoint availability, quotas and commercial-use rights depend on your provider plan.

DEPLOY:
1. Upload this project to a GitHub repository.
2. Import that repository into Vercel.
3. In Vercel Project Settings > Environment Variables, add:
   Name: CRICKETDATA_API_KEY
   Value: your private CricketData API key
4. Keep the value secret. Never put it in app.js or index.html.
5. Redeploy after adding the variable.

This starter expects the CricketData/CricAPI currentMatches endpoint.
