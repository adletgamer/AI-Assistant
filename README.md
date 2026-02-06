# MangoChain AI

Plataforma de trazabilidad con IA para el agro peruano. Analiza lotes de mango con OpenAI Vision, genera QR escaneables y guarda los datos en Supabase.

## Configuración

1. **Instalar dependencias**: `pnpm install` o `npm install`
2. **Supabase**: Sigue las instrucciones en [SUPABASE_SETUP.md](SUPABASE_SETUP.md)
3. **Variables de entorno**: Copia `.env.example` a `.env.local` y configura:
   - `OPENAI_API_KEY` - API key de OpenAI
   - `NEXT_PUBLIC_SUPABASE_URL` - URL del proyecto Supabase
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Anon key de Supabase
   - `NEXT_PUBLIC_APP_URL` - URL base de la app (para QR, ej. `http://localhost:3000`)

## Ejecutar

```bash
pnpm dev
# o
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)