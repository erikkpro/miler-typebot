/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║              CONFIGURAÇÃO DO MENTORADO                       ║
 * ║  Ao clonar o projeto, edite APENAS este arquivo              ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 * Mentorado: Base (substitua este comentário pelo nome da pessoa)
 */

export const config = {
  /**
   * ID do Pixel UTMify
   *
   * Como achar:
   *   1. Acesse https://app.utmify.com.br
   *   2. Menu lateral → "Pixels"
   *   3. Clique no seu pixel → copie o ID (ex: "6a3f2b1c9d8e7f4a")
   */
  utmifyPixelId: '69b20d9d378b40d3d9f36428',

  /**
   * Link do checkout do funil principal (Kirvano, Hotmart, Kiwify etc.)
   * Exemplo Kirvano:  'https://pay.kirvano.com/xxxx-xxxx-xxxx'
   */
  checkoutUrl: 'https://pay.kirvano.com/e40caa64-899c-4c9e-b4e3-18f0f96a59f3',

  /**
   * Link do checkout do Upsell 1 (/upsell1)
   * Exemplo Kirvano:  'https://pay.kirvano.com/xxxx-xxxx-xxxx'
   */
  upsell1CheckoutUrl: 'https://pay.kirvano.com/20379658-57bb-4851-ad42-48fd8c11ec8c',

  /**
   * Link do checkout do Upsell 2 (/upsell2)
   * Exemplo Kirvano:  'https://pay.kirvano.com/xxxx-xxxx-xxxx'
   */
  upsell2CheckoutUrl: 'https://pay.kirvano.com/de70cbc6-9125-4d4f-b0d2-7b6fecccd477',

  /**
   * Link do checkout do Back Redirect (/back-redirect)
   * Botão "✅ TOQUE AQUI PARA RECEBER SEU DESCONTO"
   * Exemplo Kirvano:  'https://pay.kirvano.com/xxxx-xxxx-xxxx'
   */
  backRedirectCheckoutUrl: 'https://pay.kirvano.com/SEU-BACK-REDIRECT-UUID-AQUI',
};
