import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Só é `true` quando roda dentro do container (ver docker-compose.yml).
const rodandoNoDocker = process.env.VITE_DOCKER === 'true'

export default defineConfig({
  plugins: [react()],
  server: {
    // Sem isso o Vite escuta só em 127.0.0.1 *de dentro* do container,
    // e o mapeamento de porta do Docker não alcança ele.
    host: true,
    port: 5173,
    watch: {
      // Docker Desktop no macOS não propaga eventos de arquivo do bind mount
      // para o container: sem polling o HMR simplesmente não dispara.
      // Polling gasta CPU, então fica desligado quando você roda direto no host.
      usePolling: rodandoNoDocker,
    },
  },
})
